import { q, type Language } from "./q";

export const python: Language = {
  name: "Python",
  ext: "py",
  file: "main.py",
  color: "#2b7a4b",
  topics: "기본 문법부터 실전 관용구까지",
  tiers: [
    {
      title: "변수와 출력",
      questions: [
        q("화면에 인사를 출력하세요", '@@0@@("안녕")', ["print"], ["print", "console.log", "echo", "puts"], "파이썬의 출력 함수는 print 입니다."),
        q("문자열 안에 name 값을 넣으세요", 'msg = @@0@@"안녕, {name}"', ["f"], ["f", "$", "r", "b"], "문자열 앞에 f를 붙이면 { } 안에 값을 넣을 수 있습니다 (f-string)."),
        q("입력받은 나이를 정수로 바꾸세요", 'age = @@0@@(input("나이: "))', ["int"], ["int", "str", "num", "Integer"], "input()은 항상 문자열을 돌려주므로 int()로 바꿉니다."),
        q("리스트에 든 이름 수를 구하세요", "n = @@0@@(names)", ["len"], ["len", "size", "count", "length"], "len()은 리스트, 문자열, 딕셔너리 등의 길이를 돌려줍니다."),
        q("이 줄을 주석으로 만드세요", "@@0@@ 이 줄은 실행되지 않아요", ["#"], ["#", "//", "--", "/*"], "파이썬 주석은 # 으로 시작합니다."),
        q("7을 2로 나눈 몫(3)을 구하세요", "half = 7 @@0@@ 2  # 3", ["//"], ["//", "/", "%", "div"], "// 는 몫, / 는 소수까지(3.5), % 는 나머지입니다."),
      ],
    },
    {
      title: "조건과 반복",
      questions: [
        q("점수에 따라 등급을 매기세요", 'if score >= 90:\n    grade = "A"\n@@0@@ score >= 80:\n    grade = "B"\n@@1@@:\n    grade = "C"', ["elif", "else"], ["elif", "else", "else if", "otherwise"], "파이썬은 else if 대신 elif 를 씁니다."),
        q("0, 1, 2를 출력하세요", "@@0@@ i in @@1@@(3):\n    print(i)", ["for", "range"], ["for", "while", "range", "len"], "range(3)은 0부터 2까지 숫자를 만듭니다."),
        q("n이 0보다 클 동안 1씩 줄이세요", "while n @@0@@ 0:\n    n -= 1", [">"], [">", "<", "=>", "!="], "while 조건: 은 조건이 참인 동안 반복합니다."),
        q("성인이고 표가 있을 때만", "if age >= 20 @@0@@ has_ticket:\n    enter()", ["and"], ["and", "&&", "&", "also"], "파이썬의 논리 연산자는 영어 단어 and, or, not 입니다."),
        q('fruits에 "apple"이 있는지 확인하세요', 'if "apple" @@0@@ fruits:\n    print("있어요")', ["in"], ["in", "has", "of", "contains"], "in 은 리스트, 문자열, 딕셔너리 키에 값이 있는지 확인합니다."),
        q("음수를 만나면 반복을 멈추세요", "for n in nums:\n    if n < 0:\n        @@0@@\n    print(n)", ["break"], ["break", "continue", "stop", "pass"], "break는 반복을 끝냅니다. continue는 이번 차례만 건너뛰어요."),
      ],
    },
    {
      title: "함수와 자료구조",
      questions: [
        q("이름을 받아 인사말을 돌려주는 함수", '@@0@@ greet(name):\n    return f"Hi, {name}"', ["def"], ["def", "function", "fn", "lambda"], "파이썬 함수는 def 로 정의합니다."),
        q("0~4의 제곱 리스트를 한 줄로 만드세요", "squares = [x * x @@0@@ x @@1@@ range(5)]", ["for", "in"], ["for", "in", "of", "each"], "리스트 컴프리헨션: [식 for 변수 in 반복가능객체]"),
        q('"a"가 없으면 0을 쓰세요', 'count = counts.@@0@@("a", 0)', ["get"], ["get", "find", "value", "default"], "dict.get(키, 기본값) 은 키가 없어도 오류 없이 기본값을 돌려줍니다."),
        q("리스트 끝에 이름을 추가하세요", 'names.@@0@@("민수")', ["append"], ["append", "push", "add", "insert"], "리스트에 하나 붙일 땐 append 입니다."),
        q("이름이 없으면 '손님'을 쓰세요", 'def greet(name@@0@@"손님"):\n    print(name)', ["="], ["=", ":", "??", "||"], "매개변수=기본값 으로 기본 인자를 정합니다."),
        q("a와 b의 값을 서로 바꾸세요", "a, b = @@0@@, @@1@@", ["b", "a"], ["b", "a", "tmp", "None"], "튜플 대입으로 임시 변수 없이 값을 바꿀 수 있습니다."),
      ],
    },
    {
      title: "클래스와 예외",
      questions: [
        q("객체를 만들 때 이름을 저장하세요", "class Dog:\n    def @@0@@(self, name):\n        self.name = name", ["__init__"], ["__init__", "constructor", "init", "__new__"], "__init__ 은 객체가 만들어질 때 불리는 초기화 메서드입니다."),
        q("메서드에서 자기 자신의 이름을 출력하세요", "def bark(@@0@@):\n    print(self.name)", ["self"], ["self", "this", "cls", "me"], "인스턴스 메서드의 첫 매개변수는 관례적으로 self 입니다."),
        q("Puppy가 Dog를 상속하게 하세요", "class Puppy(@@0@@):\n    pass", ["Dog"], ["Dog", "extends Dog", "super", "object"], "class 자식(부모): 형태로 상속합니다."),
        q("숫자로 못 바꾸면 0을 쓰세요", "@@0@@:\n    n = int(text)\n@@1@@ ValueError:\n    n = 0", ["try", "except"], ["try", "except", "catch", "finally"], "파이썬은 catch 대신 except 를 씁니다."),
        q("나이가 음수면 오류를 일으키세요", 'if age < 0:\n    @@0@@ ValueError("나이는 0 이상")', ["raise"], ["raise", "throw", "error", "except"], "예외를 일으킬 땐 raise 입니다."),
        q("파일을 열고 다 쓰면 자동으로 닫히게 하세요", 'with @@0@@("a.txt") @@1@@ f:\n    text = f.read()', ["open", "as"], ["open", "as", "read", "in", "file"], "with open(...) as f 는 블록이 끝나면 파일을 닫아 줍니다."),
      ],
    },
    {
      title: "실전 관용구",
      questions: [
        q("직접 실행했을 때만 main()을 부르세요", 'if __name__ == "@@0@@":\n    main()', ["__main__"], ["__main__", "main", "__init__", "__name__"], '직접 실행된 모듈의 __name__ 은 "__main__" 입니다.'),
        q("datetime 모듈에서 date만 가져오세요", "@@0@@ datetime @@1@@ date", ["from", "import"], ["from", "import", "as", "require"], "from 모듈 import 이름 으로 필요한 것만 가져옵니다."),
        q("나이순으로 정렬하세요", 'users.sort(key=@@0@@ u: u["age"])', ["lambda"], ["lambda", "def", "fn", "=>"], "lambda 매개변수: 식 은 한 줄짜리 이름 없는 함수입니다."),
        q("번호와 이름을 함께 돌며 출력하세요", "for i, name in @@0@@(names):\n    print(i, name)", ["enumerate"], ["enumerate", "range", "zip", "items"], "enumerate는 (번호, 값) 쌍을 돌려줍니다."),
        q("딕셔너리의 키와 값을 함께 도세요", "for key, value in scores.@@0@@():\n    print(key, value)", ["items"], ["items", "entries", "keys", "pairs"], "dict.items()는 (키, 값) 쌍을 돌려줍니다."),
        q("int를 받아 int를 돌려준다고 표시하세요", "def add(a: int, b: int) @@0@@ int:\n    return a + b", ["->"], ["->", ":", "=>", "returns"], "반환 타입 힌트는 -> 타입 으로 씁니다."),
      ],
    },
  ],
};
