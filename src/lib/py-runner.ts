/** public/pyodide/<버전>. scripts/copy-python.mjs가 복사하고, check:content가 설치된 버전과 같은지 본다 */
export const PYODIDE_VERSION = "314.0.8";

/**
 * 사용자의 Python을 실행하고 비교하는 Python 코드. 브라우저의 워커와 check:content가 같이 쓴다.
 * - start(code, fn, check): 코드를 실행해 두고, 시작도 못 했으면 이유를 돌려준다
 * - call(args, want): 검사 하나. 결과와 화면에 보여 줄 글(Python 모양)을 JSON으로 돌려준다
 */
export const PY_RUNNER = String.raw`
import json, sys, traceback

FILE = "main.py"
HELP = {
    "IndentationError": "들여쓰기가 맞지 않아요",
    "TabError": "들여쓰기에 탭과 공백이 섞였어요",
    "SyntaxError": "문법이 맞지 않아요",
    "NameError": "없는 이름을 썼어요",
    "UnboundLocalError": "값을 넣기 전에 읽었어요",
    "TypeError": "값의 종류나 개수가 맞지 않아요",
    "ValueError": "값이 맞지 않아요",
    "KeyError": "딕셔너리에 없는 키예요",
    "IndexError": "없는 번호예요",
    "AttributeError": "없는 속성이나 메서드예요",
    "ZeroDivisionError": "0으로 나눴어요",
    "RecursionError": "함수가 자기 자신을 끝없이 불러요",
    "ModuleNotFoundError": "없는 모듈이에요",
}
state = {"run": None, "fn": "", "logs": []}


class Log:
    """print로 찍은 줄을 모은다"""

    def __init__(self):
        self.text = ""

    def write(self, text):
        if len(self.text) < 5000:
            self.text += text
        return len(text)

    def flush(self):
        pass


def explain(e):
    if isinstance(e, SyntaxError):
        line = e.lineno if e.filename == FILE else None
        text = e.msg
    else:
        lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == FILE]
        line = lines[-1] if lines else None
        text = str(e)
    name = type(e).__name__
    where = f"{line}번째 줄: " if line else ""
    help_text = f"{HELP[name]}. " if name in HELP else ""
    return f"{where}{help_text}{name}: {text}"


def start(code, fn, check):
    sys.stdout = Log()
    space = {"__name__": "main"}
    try:
        exec(compile(code, FILE, "exec"), space)
    except BaseException as e:
        return explain(e)
    if not callable(space.get(fn)):
        return f"{fn}을(를) 찾을 수 없어요. 이름을 바꾸지 마세요."
    run = space[fn]
    if check:
        helper = {fn: run}
        exec(compile(check, "check.py", "exec"), helper)
        run = helper["check"]
    state.update(run=run, fn=fn)
    return ""


def same(a, b):
    if isinstance(a, bool) or isinstance(b, bool) or a is None or b is None:
        return a is b
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in b)
    return a == b


def call(args, want):
    args, want = json.loads(args), json.loads(want)
    text = {"call": f"{state['fn']}({', '.join(map(repr, args))})", "want": repr(want)}
    try:
        value = state["run"](*args)
        ok = bool(same(value, want))
        shown = "" if value is None else repr(value)[:2000]
        return json.dumps({"ok": ok, "text": {**text, "value": shown}})
    except BaseException as e:
        return json.dumps({"ok": False, "error": explain(e), "text": {**text, "value": ""}})


def take_logs():
    text = sys.stdout.text if isinstance(sys.stdout, Log) else ""
    sys.stdout = sys.__stdout__
    return json.dumps(text.splitlines()[:30])
`;
