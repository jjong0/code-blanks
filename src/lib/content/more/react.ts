import { b, o, q, x, type LessonItem } from "../q";

/** 유닛마다 두 번째 레슨: [단계][유닛][문제]. 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩 */
export const reactMore: LessonItem[][][] = [
  // 1단계 JSX와 컴포넌트
  [
    // JSX 기본
    [
      q("두 수를 더한 값을 화면에 보여 주세요", "<p>합계: @@0@@a + b@@1@@</p>", ["{", "}"], ["{", "}", "(", ")"], "중괄호 안에는 변수뿐 아니라 계산식도 쓸 수 있습니다."),
      q("줄바꿈 태그를 JSX에 맞게 쓰세요", "<p>\n  첫 줄@@0@@둘째 줄\n</p>", ["<br />"], ["<br />", "<br>", "\\n", "</br>"], "안에 내용이 없는 태그도 꼭 닫아야 합니다."),
      q("빈 태그 이름 대신 쓸 수 있는 이름을 적으세요", "<React.@@0@@>\n  <h1>제목</h1>\n  <p>글</p>\n</React.Fragment>", ["Fragment"], ["Fragment", "Empty", "Group", "div"], "<>...</>는 Fragment를 짧게 쓴 것입니다."),
      q("컴포넌트가 화면에 그릴 것을 돌려주세요", "function Title() {\n  @@0@@ <h1>안녕</h1>;\n}", ["return"], ["return", "render", "show", "print"], "return이 없으면 화면에 아무것도 나오지 않습니다."),
      q("글자를 대문자로 바꿔 보여 주세요", "<b>{name.@@0@@()}</b>", ["toUpperCase"], ["toUpperCase", "upper", "capitalize", "toUpper"], "중괄호 안에서 메서드를 불러도 됩니다."),
      o("참과 null은 화면에 어떻게 보일까요?", 'function App() {\n  return <p>[{true}{null}{"글"}{0}]</p>;\n}', "[글0]", ["[true글0]", "[글]", "[truenull글0]"], "true, false, null은 그려지지 않지만 숫자 0은 그대로 보입니다."),
      x("제목과 글이 보여야 하는데 부모가 하나여야 한다는 에러가 나요", "function App() {\n  return (\n¦    <h1>제목</h1><p>글</p>\n  );\n}", "    <><h1>제목</h1><p>글</p></>", "컴포넌트는 하나의 요소만 돌려줄 수 있습니다. 빈 태그로 감싸세요."),
      b("h1 안에 변수 title을 보여 주는 JSX를 만드세요", "<h1>¦{¦title¦}¦</h1>", ["${", '"title"', "<h1 />"], "중괄호가 없으면 title이라는 글자가 그대로 보입니다."),
    ],
    // 속성과 스타일
    [
      q("이미지 주소를 변수로 넣으세요", '<img src=@@0@@ alt="사진" />', ["{photo}"], ["{photo}", '"photo"', "photo", "${photo}"], "따옴표로 감싸면 photo라는 글자가 주소가 됩니다."),
      q("글자 크기를 정하는 스타일 이름을 적으세요", "<p style={{ @@0@@: 20 }}>안녕</p>", ["fontSize"], ["fontSize", "font-size", "size", "fontsize"], "JSX의 스타일은 붙여 쓰고 둘째 단어부터 대문자로 씁니다."),
      q("새 탭에서 열리는 링크를 만드세요", '<a href="https://react.dev" @@0@@="_blank">문서</a>', ["target"], ["target", "open", "tab", "rel"], "HTML 속성을 대부분 그대로 쓸 수 있습니다."),
      q("변수로 클래스 이름을 이어 붙이세요", "<div className={`card ${@@0@@}`} />", ["size"], ["size", '"size"', "{size}", "$size"], "템플릿 문자열로 고정된 이름과 변수를 섞습니다."),
      q("입력칸에 안내 글을 넣으세요", '<input @@0@@="이름을 쓰세요" />', ["placeholder"], ["placeholder", "hint", "value", "label"], "아직 아무것도 쓰지 않았을 때 흐리게 보입니다."),
      o("클래스와 글자 중 화면에 보이는 것은 무엇일까요?", 'function App() {\n  const on = true;\n  return <p className={on ? "bold" : "thin"} title="설명">{on ? "켜짐" : "꺼짐"}</p>;\n}', "켜짐", ["bold", "켜짐 설명", "꺼짐"], "className과 title은 속성이라 글자로 보이지 않습니다."),
      x("버튼이 눌리지 않아야 하는데 잠기지 않아요", 'function App() {\n  const sending = true;\n  return (\n¦    <button className="disabled">보내기</button>\n  );\n}', "    <button disabled={sending}>보내기</button>", "className은 모양만 바꿉니다. 버튼을 잠그려면 disabled 속성을 쓰세요."),
      b("alt가 '로고'이고 주소가 /logo.png인 이미지를 만드세요 (주소 먼저)", '<img¦ src="/logo.png"¦ alt="로고"¦ />', ['href="/logo.png"', ">", "<image"], "alt는 이미지를 볼 수 없는 사람에게 읽어 주는 글입니다."),
    ],
    // 컴포넌트와 props
    [
      q("다른 파일에서 쓸 수 있게 내보내세요", "@@0@@ default function Card() {\n  return <div>카드</div>;\n}", ["export"], ["export", "import", "public", "return"], "파일마다 대표 컴포넌트를 하나 내보내는 방식이 흔합니다."),
      q("만들어 둔 Card 컴포넌트를 화면에 쓰세요", "function App() {\n  return @@0@@;\n}", ["<Card />"], ["<Card />", "Card", "<card />", "Card.render"], "첫 글자가 소문자면 HTML 태그로 봅니다."),
      q("숫자를 props로 넘기세요", "<Stars count=@@0@@ />", ["{5}"], ["{5}", '"5"', "5", "(5)"], '"5"로 넘기면 숫자가 아니라 문자열이 됩니다.'),
      q("참 값을 짧게 넘기세요", "<Button @@0@@>저장</Button>\n// big={true}와 같다", ["big"], ["big", '"big"', "{big}", "!big"], "속성 이름만 쓰면 true를 넘긴 것과 같습니다."),
      q("받은 props 객체에서 title을 읽으세요", "function Card(props) {\n  return <h2>{@@0@@}</h2>;\n}", ["props.title"], ["props.title", "title", "this.title", "props(title)"], "구조 분해를 쓰지 않으면 props. 을 붙여 읽습니다."),
      o("같은 컴포넌트에 다른 값을 넘기면 무엇이 보일까요?", "const Tag = ({ text, count = 1 }) => <b>{text}{count} </b>;\n\nfunction App() {\n  return <p><Tag text=\"가\" count={3} /><Tag text=\"나\" /></p>;\n}", "가3 나1", ["가3 나", "가1 나1", "가3 나3"], "컴포넌트마다 받은 값으로 따로 그리고, 안 넘긴 count는 기본값 1입니다."),
      x("1,000원이 보여야 하는데 '원'만 보여요", "function Price({ won }) {\n  return <b>{won}원</b>;\n}\nfunction App() {\n¦  return <Price price=\"1,000\" />;\n}", '  return <Price won="1,000" />;', "넘기는 이름과 받는 이름이 같아야 합니다."),
      b("title을 받아 h2로 보여 주는 Card 컴포넌트를 만드세요", "function Card(¦{ title }¦)¦ {¦\n  return¦ <h2>{title}</h2>¦;¦\n}", ["title", "<h2>title</h2>", "render"], "props는 객체 하나로 들어오므로 중괄호로 꺼냅니다."),
    ],
    // 조건과 목록
    [
      q("로그인했으면 이름, 아니면 '손님'을 보여 주세요", '<p>{user @@0@@ user.name @@1@@ "손님"}</p>', ["?", ":"], ["?", ":", "&&", "else"], "JSX 안에서는 if 대신 조건식을 씁니다."),
      q("품절이 아닐 때만 버튼을 보여 주세요", "{@@0@@soldOut && <button>담기</button>}", ["!"], ["!", "?", "not ", "!!"], "!로 뒤집으면 품절이 아닐 때 참이 됩니다."),
      q("완료한 할 일만 골라 그리세요", "{todos.@@0@@((t) => t.done).map((t) => <li key={t.id}>{t.title}</li>)}", ["filter"], ["filter", "map", "find", "some"], "먼저 거른 뒤 그립니다."),
      q("목록에 순서 번호를 붙이세요", "{names.map((name, i) => <li key={name}>{@@0@@}. {name}</li>)}", ["i + 1"], ["i + 1", "i", "key", "name + 1"], "map의 번호는 0부터라 1을 더합니다."),
      q("할 일이 없을 때 안내를 보여 주세요", "{todos.length @@0@@ 0 && <p>할 일이 없어요</p>}", ["==="], ["===", "=", ">", "!=="], "비교 결과가 true일 때만 뒤의 요소를 그립니다."),
      o("거른 목록은 어떻게 보일까요?", 'const menu = [\n  { id: 1, name: "라떼", hot: true },\n  { id: 2, name: "에이드", hot: false },\n];\n\nfunction App() {\n  return <ul>{menu.filter((m) => !m.hot).map((m) => <li key={m.id}>{m.name}</li>)}</ul>;\n}', "에이드", ["라떼", "라떼에이드", "false"], "hot이 false인 것만 남깁니다."),
      x("이름들이 보여야 하는데 객체는 그릴 수 없다는 에러가 나요", 'const users = [{ id: 1, name: "민지" }];\n\nfunction App() {\n  return (\n    <ul>\n¦      {users.map((u) => <li key={u.id}>{u}</li>)}\n    </ul>\n  );\n}', "      {users.map((u) => <li key={u.id}>{u.name}</li>)}", "객체는 화면에 바로 그릴 수 없습니다. 보여 줄 속성을 고르세요."),
      b("isNew가 참일 때만 NEW 배지를 보여 주세요", "{¦isNew¦ &&¦ <b>NEW</b>¦}", ["||", "if (isNew)", "?"], "&& 앞이 참일 때만 뒤의 요소를 그립니다."),
    ],
  ],
  // 2단계 상태와 이벤트
  [
    // 상태 만들기
    [
      q("useState를 가져오세요", 'import { @@0@@ } from "react";', ["useState"], ["useState", "state", "setState", "React"], "훅은 react에서 중괄호로 가져옵니다."),
      q("이름 상태를 빈 문자열로 시작하세요", 'const [name, @@0@@] = useState("");', ["setName"], ["setName", "name", "useName", "changeName"], "바꾸는 함수는 관례로 set + 상태 이름으로 짓습니다."),
      q("상태를 0으로 되돌리세요", "<button onClick={() => @@0@@(0)}>초기화</button>", ["setCount"], ["setCount", "count", "useState", "resetState"], "count = 0으로 바꾸면 화면이 다시 그려지지 않습니다."),
      q("한 번 누를 때 2씩 오르게 하세요", "function add2() {\n  setCount((c) => c + 1);\n  setCount((c) => @@0@@);\n}", ["c + 1"], ["c + 1", "count + 1", "c", "2"], "함수로 넘기면 바로 앞에서 바꾼 값을 이어받습니다."),
      q("아직 고르지 않은 상태로 시작하세요", "const [selected, setSelected] = useState(@@0@@);", ["null"], ["null", "0", '"null"', "false"], "아직 값이 없다는 뜻으로 null을 자주 씁니다."),
      o("set을 부른 바로 다음 줄에서 상태는 얼마일까요?", "function App() {\n  const [n, setN] = useState(0);\n  const [log, setLog] = useState(\"\");\n  const click = () => { setN(5); setLog(`${n}`); };\n  return <button onClick={click}>{n} / {log}</button>;\n}\n// 버튼을 한 번 누른 뒤", "5 / 0", ["5 / 5", "0 / 0", "0 / 5"], "set은 다음에 그릴 때 값을 바꿉니다. 지금 실행 중인 함수의 n은 그대로 0이에요."),
      x("누르면 1이 되어야 하는데 화면이 그대로예요", "function App() {\n  let [count, setCount] = useState(0);\n  const add = () => {\n¦    count = count + 1;\n  };\n  return <button onClick={add}>{count}</button>;\n}", "    setCount(count + 1);", "변수를 직접 바꾸면 React가 모릅니다. set 함수로 바꿔야 다시 그립니다."),
      b("닫힌 상태로 시작하는 open 상태를 만드세요", "const¦ [open, setOpen]¦ =¦ useState(¦false¦)¦;", ["{ open, setOpen }", "true", "useEffect("], "useState는 [값, 바꾸는 함수] 배열을 돌려줍니다."),
    ],
    // 이벤트 다루기
    [
      q("눌렀을 때 id를 넘겨 지우세요", "<button onClick={@@0@@ remove(id)}>삭제</button>", ["() =>"], ["() =>", "=>", "return", "function"], "화살표 함수로 감싸지 않으면 그릴 때 바로 실행됩니다."),
      q("이벤트가 일어난 입력칸의 값을 읽으세요", "function onChange(e) {\n  setText(e.@@0@@.value);\n}", ["target"], ["target", "input", "this", "event"], "target은 이벤트가 일어난 요소입니다."),
      q("두 번 눌렀을 때 고치기를 켜세요", "<span @@0@@={() => setEditing(true)}>제목</span>", ["onDoubleClick"], ["onDoubleClick", "onClick2", "ondblclick", "onTwice"], "React의 이벤트 이름은 on 뒤 단어마다 대문자로 씁니다."),
      q("Esc를 누르면 닫으세요", 'function onKeyDown(e) {\n  if (e.key === @@0@@) close();\n}', [['"Escape"', "'Escape'"]], ['"Escape"', '"Esc"', "27", "Escape"], "Esc 키의 이름은 Escape입니다."),
      q("만들어 둔 함수를 눌렀을 때 실행하게 넘기세요", "<button onClick={@@0@@}>저장</button>", ["save"], ["save", "save()", '"save"', "{save}"], "괄호를 붙이면 그릴 때 바로 실행됩니다."),
      o("안쪽 버튼을 누르면 무엇이 보일까요?", 'function App() {\n  const [log, setLog] = useState("");\n  return (\n    <div onClick={() => setLog((l) => l + "밖")}>\n      <button onClick={() => setLog((l) => l + "안")}>{log || "누르기"}</button>\n    </div>\n  );\n}\n// 버튼을 한 번 누른 뒤', "안밖", ["안", "밖안", "밖"], "이벤트는 안쪽에서 바깥으로 퍼집니다. 안쪽만 처리하려면 stopPropagation을 부르세요."),
      x("누를 때 '저장됨'이 보여야 하는데 아무 일도 없어요", 'function App() {\n  const [msg, setMsg] = useState("대기");\n  const save = () => setMsg("저장됨");\n¦  return <button onclick={save}>{msg}</button>;\n}', "  return <button onClick={save}>{msg}</button>;", "React에서는 onClick처럼 C를 대문자로 써야 합니다."),
      b("누르면 close를 부르는 '닫기' 버튼을 만드세요", "<button¦ onClick=¦{close}¦>¦닫기¦</button>", ["{close()}", " onclick=", '"close"'], "함수는 부르지 말고 그대로 넘깁니다."),
    ],
    // 입력칸과 폼
    [
      q("입력칸과 상태를 양쪽으로 연결하세요", "<input @@0@@={name} @@1@@={(e) => setName(e.target.value)} />", ["value", "onChange"], ["value", "onChange", "text", "onInputed"], "상태를 보여 주고, 바뀌면 상태를 고칩니다."),
      q("여러 줄을 쓰는 입력칸을 만드세요", "<@@0@@ value={memo} onChange={(e) => setMemo(e.target.value)} />", ["textarea"], ["textarea", "input", "text", "memo"], "HTML과 달리 내용도 value로 넣습니다."),
      q("제출한 뒤 입력칸을 비우세요", "function submit(e) {\n  e.preventDefault();\n  addTodo(text);\n  setText(@@0@@);\n}", ['""'], ['""', "null", "text", "0"], "null을 넣으면 React가 경고합니다. 빈 문자열로 비우세요."),
      q("빈 글이면 보내지 못하게 하세요", "<button disabled={text.trim() @@0@@ \"\"}>보내기</button>", ["==="], ["===", "!==", "=", "&&"], "공백만 쓴 경우도 trim으로 걸러 냅니다."),
      q("필드 이름으로 폼 상태를 고치세요", "function change(e) {\n  setForm({ ...form, @@0@@: e.target.value });\n}", ["[e.target.name]"], ["[e.target.name]", "e.target.name", "name", '"name"'], "대괄호를 쓰면 입력칸의 name 값이 속성 이름이 됩니다."),
      o("입력값을 바꿔서 넣으면 무엇이 보일까요?", 'function App() {\n  const [code, setCode] = useState("ab");\n  const upper = code.toUpperCase();\n  return <p>{upper} {upper.length < 4 ? "짧아요" : "좋아요"}</p>;\n}', "AB 짧아요", ["ab 짧아요", "AB 좋아요", "AB"], "상태에서 계산할 수 있는 값은 따로 상태로 두지 않습니다."),
      x("글을 쳐도 입력칸이 바뀌지 않아요", 'function App() {\n  const [text, setText] = useState("");\n  const change = (e) => setText(e.target.value);\n  return (\n¦    <input value={text} onClick={change} />\n  );\n}', "    <input value={text} onChange={change} />", "value를 정한 입력칸은 onChange로 상태를 바꿔야 글이 써집니다."),
      b("제출하면 save를 부르는 폼을 만드세요", '<form¦ onSubmit={save}¦>¦\n  <input name="title" />¦\n  <button>저장</button>¦\n</form>', ["onClick={save}", "onSubmit={save()}", "<submit>"], "폼 안의 버튼을 누르거나 Enter를 치면 onSubmit이 실행됩니다."),
    ],
    // 상태로 화면 그리기
    [
      q("목록 상태의 맨 앞에 새 항목을 넣으세요", "setItems([newItem, @@0@@items]);", ["..."], ["...", "+", "&", "push"], "새 배열을 만들어야 React가 바뀐 것을 압니다."),
      q("고른 탭의 내용만 보여 주세요", '{tab @@0@@ "home" && <Home />}', ["==="], ["===", "=", "!==", "=>"], "상태 하나로 어떤 화면을 보여 줄지 정합니다."),
      q("고른 항목에만 active 클래스를 붙이세요", 'className={id === selected @@0@@ "active" @@1@@ ""}', ["?", ":"], ["?", ":", "&&", "||"], "고른 id만 상태로 두고 모양은 계산합니다."),
      q("중첩된 주소의 도시만 바꾸세요", 'setUser({ ...user, address: { ...@@0@@, city: "부산" } });', ["user.address"], ["user.address", "address", "user", "city"], "안쪽 객체도 따로 펼쳐야 다른 속성이 남습니다."),
      q("고른 id로 상품을 찾으세요", "const picked = items.@@0@@((i) => i.id === selectedId);", ["find"], ["find", "filter", "map", "get"], "상품 전체 대신 id만 상태로 두면 값이 어긋날 일이 없습니다."),
      o("버튼을 누르면 목록은 어떻게 보일까요?", 'function App() {\n  const [list, setList] = useState(["a", "b"]);\n  return (\n    <button onClick={() => setList(["c", ...list])}>\n      {list.join("-")}\n    </button>\n  );\n}\n// 버튼을 한 번 누른 뒤', "c-a-b", ["a-b-c", "c", "a-b"], "새 배열의 맨 앞에 c를 넣고 나머지를 펼칩니다."),
      x("이름만 바꿔야 하는데 나이가 사라져요", 'function App() {\n  const [user, setUser] = useState({ name: "민지", age: 20 });\n  const rename = () =>\n¦    setUser({ name: "준호" });\n  return <button onClick={rename}>{user.name} {user.age}</button>;\n}', '    setUser({ ...user, name: "준호" });', "set은 객체를 합치지 않고 통째로 바꿉니다. 먼저 펼치세요."),
      b("loading이면 '로딩', 아니면 List를 보여 주세요", '{¦loading¦ ?¦ "로딩"¦ :¦ <List />¦}', ["&&", "else", "if"], "상태에 따라 둘 중 하나를 그립니다."),
    ],
  ],
  // 3단계 이펙트와 ref
  [
    // 이펙트 실행하기
    [
      q("그릴 때마다 실행하지 않게 빈 배열을 넣으세요", "useEffect(() => {\n  load();\n}, @@0@@);", ["[]"], ["[]", "{}", "null", "()"], "두 번째 인자를 빼면 그릴 때마다 실행됩니다."),
      q("roomId가 바뀔 때마다 다시 연결하세요", "useEffect(() => {\n  connect(roomId);\n}, [@@0@@]);", ["roomId"], ["roomId", "connect", "room", "null"], "이펙트 안에서 쓰는 값은 배열에 적습니다."),
      q("탭 제목에 개수를 보여 주세요", "useEffect(() => {\n  document.@@0@@ = `알림 ${count}개`;\n}, [count]);", ["title"], ["title", "name", "head", "text"], "React 바깥의 것을 상태와 맞출 때 이펙트를 씁니다."),
      q("합계는 이펙트 대신 바로 계산하세요", "// 이펙트로 setTotal을 부르지 않는다\nconst total = items.@@0@@((s, i) => s + i.price, 0);", ["reduce"], ["reduce", "map", "filter", "sum"], "상태에서 계산할 수 있는 값은 이펙트도 상태도 필요 없습니다."),
      q("화면에 처음 나타날 때 입력칸을 선택하세요", "@@0@@(() => {\n  inputRef.current.focus();\n}, []);", ["useEffect"], ["useEffect", "useState", "useRef", "useMemo"], "요소가 화면에 생긴 뒤에 실행되므로 ref를 쓸 수 있습니다."),
      o("상태가 바뀌면 이펙트는 몇 번 실행될까요?", "function App() {\n  const [n, setN] = useState(0);\n  const [runs, setRuns] = useState(0);\n  useEffect(() => {\n    setRuns((r) => r + 1);\n  }, []);\n  return <button onClick={() => setN(n + 1)}>{n} / {runs}</button>;\n}\n// 버튼을 두 번 누른 뒤", "2 / 1", ["2 / 3", "2 / 0", "2 / 2"], "빈 배열이라 처음 한 번만 실행됩니다. (개발용 StrictMode에서는 한 번 더 실행돼요)"),
      x("탭 이름이 바뀌면 제목도 바뀌어야 하는데 처음 것만 보여요", 'function App() {\n  const [tab, setTab] = useState("홈");\n  const [title, setTitle] = useState("");\n  useEffect(() => {\n    setTitle(tab + " 화면");\n¦  }, []);\n  return <button onClick={() => setTab("설정")}>{title}</button>;\n}', "  }, [tab]);", "이펙트가 쓰는 tab이 배열에 없으면 바뀌어도 다시 실행되지 않습니다."),
      b("query가 바뀔 때마다 search(query)를 부르세요", "useEffect(¦() =>¦ {¦\n  search(query);¦\n},¦ [query]¦);", ["[]", "[search()]", "async"], "배열의 값이 바뀔 때 이펙트가 다시 실행됩니다."),
    ],
    // 정리와 구독
    [
      q("이펙트가 정리할 일을 돌려주게 하세요", "useEffect(() => {\n  const chat = connect(id);\n  @@0@@ () => chat.close();\n}, [id]);", ["return"], ["return", "finally", "cleanup", "after"], "돌려준 함수는 다시 실행되기 전과 사라질 때 불립니다."),
      q("예약한 타이머를 취소하세요", "useEffect(() => {\n  const id = setTimeout(hide, 3000);\n  return () => @@0@@(id);\n}, []);", ["clearTimeout"], ["clearTimeout", "clearInterval", "stopTimeout", "removeTimer"], "컴포넌트가 사라진 뒤 hide가 실행되는 일을 막습니다."),
      q("키보드 이벤트를 등록하고 정리하세요", 'window.addEventListener("keydown", onKey);\nreturn () => window.@@0@@("keydown", @@1@@);', ["removeEventListener", "onKey"], ["removeEventListener", "onKey", "offEvent", "null"], "등록할 때와 같은 함수를 넘겨야 떼어집니다."),
      q("화면에 보이는지 지켜보다가 그만두세요", "const io = new IntersectionObserver(onSee);\nio.observe(el);\nreturn () => io.@@0@@();", ["disconnect"], ["disconnect", "stop", "remove", "close"], "지켜보는 도구도 다 쓰면 정리합니다."),
      q("이미 사라진 화면이면 상태를 바꾸지 마세요", "let alive = true;\nload().then((d) => { if (@@0@@) setData(d); });\nreturn () => { alive = false; };", ["alive"], ["alive", "!alive", "d", "data"], "정리될 때 false로 바꿔 늦게 온 응답을 무시합니다."),
      o("화면에서 사라지면 무엇이 남을까요?", 'const log = [];\n\nfunction Child() {\n  useEffect(() => { log.push("연결"); return () => log.push("해제"); }, []);\n  return null;\n}\nfunction App() {\n  const [on, setOn] = useState(true);\n  return <button onClick={() => setOn(false)}>{log.join() || "없음"}{on && <Child />}</button>;\n}\n// 버튼을 한 번 누른 뒤 log의 내용', "연결,해제", ["연결", "해제", "해제,연결"], "나타날 때 연결하고, 사라질 때 정리 함수가 실행됩니다."),
      x("사라질 때 연결을 끊어야 하는데 나타나자마자 끊겨요", 'const connect = (log) => ({ close: () => log("끊김") });\n\nfunction App() {\n  const [msg, setMsg] = useState("연결됨");\n  useEffect(() => {\n    const c = connect(setMsg);\n¦    c.close();\n  }, []);\n  return <p>{msg}</p>; }', "    return () => c.close();", "정리할 일은 바로 부르지 말고 함수로 돌려주세요."),
      b("1초 뒤 hide를 부르고, 사라지면 취소하는 이펙트를 만드세요", "useEffect(() => {¦\n  const id =¦ setTimeout(hide, 1000);¦\n  return¦ () => clearTimeout(id);¦\n}, []);", ["clearTimeout(id);", "setTimeout(hide(), 1000);", "finally"], "정리 함수를 돌려주면 React가 알맞은 때에 부릅니다."),
    ],
    // ref로 붙잡기
    [
      q("요소를 붙잡을 ref를 만드세요", "const boxRef = @@0@@(null);", ["useRef"], ["useRef", "useState", "createBox", "useElement"], "처음에는 null이고, 화면에 그려진 뒤 요소가 담깁니다."),
      q("ref를 요소에 연결하세요", "<video @@0@@={videoRef} />", ["ref"], ["ref", "id", "key", "bind"], "연결한 요소는 videoRef.current로 씁니다."),
      q("영상을 재생하세요", "<button onClick={() => videoRef.@@0@@.play()}>재생</button>", ["current"], ["current", "value", "element", "target"], "ref에 담긴 것은 항상 current로 꺼냅니다."),
      q("타이머 번호를 기억했다가 멈추세요", "const timer = useRef(null);\nfunction start() {\n  timer.current = setInterval(tick, 1000);\n}\nfunction stop() {\n  clearInterval(@@0@@);\n}", ["timer.current"], ["timer.current", "timer", "tick", "current"], "화면에 보여 주지 않는 값은 상태 대신 ref에 둡니다."),
      q("상자의 너비를 재세요", "const width = boxRef.current.@@0@@().width;", ["getBoundingClientRect"], ["getBoundingClientRect", "getSize", "measure", "getWidth"], "요소의 위치와 크기를 알려 주는 브라우저 기능입니다."),
      o("ref와 상태를 함께 바꾸면 무엇이 보일까요?", "function App() {\n  const clicks = useRef(0);\n  const [n, setN] = useState(0);\n  const click = () => { clicks.current += 1; setN(n + 10); };\n  return <button onClick={click}>{n} / {clicks.current}</button>;\n}\n// 버튼을 두 번 누른 뒤", "20 / 2", ["20 / 0", "20 / 1", "10 / 2"], "ref는 화면을 다시 그리게 하지 않지만, 상태 때문에 다시 그릴 때는 최신 값이 보입니다."),
      x("누를 때마다 1, 2, 3으로 올라야 하는데 1에서 안 올라가요", "function App() {\n  const [shown, setShown] = useState(0);\n¦  const count = { current: 0 };\n  const click = () => {\n    count.current += 1;\n    setShown(count.current);\n  };\n  return <button onClick={click}>{shown}</button>;\n}", "  const count = useRef(0);", "보통 변수는 다시 그릴 때마다 새로 만들어집니다. useRef는 같은 상자를 계속 돌려줘요."),
      b("ref로 붙잡은 상자를 맨 아래로 스크롤하세요", "boxRef¦.current¦.scrollTop¦ =¦ boxRef.current.scrollHeight¦;", [".value", "==", ".scrollDown()"], "채팅창처럼 새 글이 아래에 붙을 때 씁니다."),
    ],
    // 빠르게 반응하기
    [
      q("무거운 계산 결과를 기억해 두세요", "const stats = @@0@@(() => analyze(data), [data]);", ["useMemo"], ["useMemo", "useEffect", "useState", "useRef"], "data가 그대로면 다시 계산하지 않습니다."),
      q("같은 함수를 계속 쓰게 기억해 두세요", "const onSelect = @@0@@((id) => setSelected(id), []);", ["useCallback"], ["useCallback", "useMemo", "useFunction", "useRef"], "memo로 감싼 자식에게 넘길 때 의미가 있습니다."),
      q("전환 중이면 목록을 흐리게 하세요", "const [isPending, startTransition] = useTransition();\nreturn <List style={{ opacity: @@0@@ ? 0.5 : 1 }} />;", ["isPending"], ["isPending", "startTransition", "true", "loading"], "급하지 않은 업데이트가 진행 중인지 알려 줍니다."),
      q("늦게 따라오는 값이 아직 옛것인지 확인하세요", "const deferred = useDeferredValue(query);\nconst stale = query @@0@@ deferred;", ["!=="], ["!==", "===", "=", "&&"], "둘이 다르면 새 결과를 그리는 중입니다."),
      q("가벼운 계산은 그냥 하세요", "// useMemo 없이도 충분히 빠르다\nconst full = first @@0@@ last;", ["+"], ["+", "&&", ",", "=>"], "기억하는 데도 비용이 듭니다. 느린 것이 확인된 곳에만 쓰세요."),
      o("useMemo는 언제 다시 계산할까요?", "let runs = 0;\n\nfunction App() {\n  const [a, setA] = useState(1);\n  const [b, setB] = useState(1);\n  const twice = useMemo(() => { runs++; return a * 2; }, [a]);\n  return <button onClick={() => setB(b + 1)}>{twice} {b} {runs}</button>;\n}\n// 버튼을 한 번 누른 뒤", "2 2 1", ["2 2 2", "4 2 2", "2 1 1"], "b만 바뀌었으므로 a에 기대는 계산은 다시 하지 않습니다."),
      x("항목을 더해도 개수가 1개 그대로예요", 'function App() {\n  const [items, setItems] = useState(["a"]);\n  const text = useMemo(() => `${items.length}개`,\n¦    []\n  );\n  return <button onClick={() => setItems([...items, "b"])}>{text}</button>;\n}', "    [items]", "계산에 쓰는 items를 배열에 적어야 바뀔 때 다시 계산합니다."),
      b("탭을 바꾸는 일을 급하지 않은 업데이트로 표시하세요", 'startTransition(¦() =>¦ {¦\n  setTab("posts");¦\n}¦);', ["useTransition(", "await", "[tab]"], "그리는 데 오래 걸려도 다른 클릭이 막히지 않습니다."),
    ],
  ],
  // 4단계 컴포넌트 설계
  [
    // 컴포넌트 조립하기
    [
      q("Card로 내용을 감싸세요", "<Card>\n  <p>안녕</p>\n@@0@@", ["</Card>"], ["</Card>", "<Card />", "<Card>", "/Card"], "태그 사이의 내용이 children으로 들어갑니다."),
      q("받은 className을 기본 클래스 뒤에 붙이세요", "function Button({ className, ...rest }) {\n  return <button className={`btn ${@@0@@}`} {...rest} />;\n}", ["className"], ["className", "rest", '"className"', "class"], "쓰는 쪽에서 모양을 조금씩 바꿀 수 있습니다."),
      q("그릴 내용을 함수로 받아 부르세요", "function List({ items, renderItem }) {\n  return <ul>{items.map((i) => @@0@@(i))}</ul>;\n}", ["renderItem"], ["renderItem", "List", "items", "children"], "목록의 틀은 같고 항목 모양만 다를 때 씁니다."),
      q("부모의 상태를 바꾸는 함수를 자식에게 넘기세요", "<Search value={query} onChange={@@0@@} />", ["setQuery"], ["setQuery", "query", "setQuery()", '"setQuery"'], "상태는 부모에 두고 바꾸는 함수를 내려 줍니다."),
      q("태그 이름을 바꿔 그릴 수 있게 하세요", 'function Text({ as: @@0@@ = "p", children }) {\n  return <Tag>{children}</Tag>;\n}', ["Tag"], ["Tag", "tag", "p", "as"], "변수 이름이 대문자로 시작해야 컴포넌트로 봅니다."),
      o("두 자식이 부모 상태를 함께 쓰면 무엇이 보일까요?", "const Plus = ({ onAdd }) => <button onClick={onAdd}>+</button>;\nconst Show = ({ n }) => <b>{n}개</b>;\n\nfunction App() {\n  const [n, setN] = useState(1);\n  return <div><Plus onAdd={() => setN(n + 1)} /><Show n={n} /></div>;\n}\n// 버튼을 한 번 누른 뒤", "+2개", ["+1개", "2개+", "+n개"], "상태를 부모로 올리면 한쪽에서 바꾼 값이 다른 쪽에도 보입니다."),
      x("버튼 글자가 보여야 하는데 빈 버튼만 나와요", 'function Button({ children }) {\n  return <button>{children}</button>;\n}\nfunction App() {\n¦  return <Button text="저장" />;\n}', "  return <Button>저장</Button>;", "children은 태그 사이에 넣은 내용입니다. text라는 props는 받지 않아요."),
      b("제목과 내용을 받아 감싸는 Panel을 만드세요", "function Panel(¦{ title, children }¦)¦ {¦\n  return <section><h2>{title}</h2>{children}</section>;¦\n}", ["title, children", "(children)", "return children;"], "children도 다른 props처럼 꺼내 씁니다."),
    ],
    // 컨텍스트
    [
      q("컨텍스트를 만드는 함수를 가져오세요", 'import { @@0@@, useContext } from "react";', ["createContext"], ["createContext", "makeContext", "Context", "useCreate"], "createContext로 만들고 useContext로 읽습니다."),
      q("값과 바꾸는 함수를 함께 내려 주세요", "<ThemeContext value={@@0@@ theme, setTheme @@1@@}>\n  {children}\n</ThemeContext>", ["{", "}"], ["{", "}", "[", "("], "바깥 중괄호는 JSX, 안쪽 중괄호는 객체입니다."),
      q("컨텍스트에서 테마만 꺼내세요", "const { @@0@@ } = useContext(ThemeContext);", ["theme"], ["theme", "ThemeContext", "value", "this"], "객체로 내려 준 값은 구조 분해로 꺼냅니다."),
      q("컨텍스트를 훅으로 감싸 쓰기 쉽게 하세요", "export function @@0@@() {\n  return useContext(UserContext);\n}", ["useUser"], ["useUser", "getUser", "User", "contextUser"], "훅을 부르는 함수의 이름은 use로 시작해야 합니다."),
      q("Provider 밖에서 쓰면 알려 주세요", 'const user = useContext(UserContext);\nif (user === @@0@@) throw new Error("UserProvider가 필요해요");', ["null"], ["null", '""', "0", "user"], "createContext(null)로 만들면 Provider가 없을 때 null입니다."),
      o("Provider가 겹치면 어느 값이 보일까요?", 'const Color = createContext("검정");\nconst Text = () => <b>{useContext(Color)} </b>;\n\nfunction App() {\n  return (\n    <Color value="빨강"><Text />\n      <Color value="파랑"><Text /></Color>\n    </Color>\n  );\n}', "빨강 파랑", ["빨강 빨강", "검정 파랑", "파랑 파랑"], "가장 가까운 바깥 Provider의 값을 씁니다."),
      x("dark가 보여야 하는데 항상 light예요", 'const Theme = createContext("light");\n¦const Text = () => <p>{useContext(createContext("light"))}</p>;\n\nfunction App() {\n  return <Theme value="dark"><Text /></Theme>;\n}', "const Text = () => <p>{useContext(Theme)}</p>;", "Provider와 같은 컨텍스트 객체를 읽어야 합니다. 새로 만들면 다른 컨텍스트예요."),
      b("기본값이 \"ko\"인 언어 컨텍스트를 만드세요", 'const¦ LangContext¦ =¦ createContext(¦"ko"¦)¦;', ["useContext(", "ko", "langContext()"], "기본값은 Provider가 없을 때만 쓰입니다."),
    ],
    // 커스텀 훅과 리듀서
    [
      q("리듀서와 처음 상태로 상태를 만드세요", "const [state, dispatch] = @@0@@(reducer, { count: 0 });", ["useReducer"], ["useReducer", "useState", "useDispatch", "createStore"], "바꾸는 방법이 여러 가지인 상태를 한곳에 모을 때 씁니다."),
      q("동작에 값을 담아 보내세요", 'dispatch({ type: "add", @@0@@: "우유" });', ["text"], ["text", "type", "add", "state"], "type 말고 필요한 값도 함께 담아 보냅니다."),
      q("리듀서에서 모르는 동작이면 상태를 그대로 두세요", "default:\n  return @@0@@;", ["state"], ["state", "null", "action", "{}"], "undefined를 돌려주면 상태가 사라집니다."),
      q("훅이 입력값과 바꾸는 함수를 함께 돌려주게 하세요", "function useInput(first) {\n  const [value, setValue] = useState(first);\n  return { value, @@0@@: (e) => setValue(e.target.value) };\n}\n// <input {...useInput(\"\")} />", ["onChange"], ["onChange", "setValue", "change", "onInputed"], "입력칸에 그대로 펼칠 수 있게 속성 이름을 맞춥니다."),
      q("훅은 조건문 밖에서 부르세요", "const user = @@0@@();\nif (!user) return null;", ["useUser"], ["useUser", "getUser", "User", "ifUser"], "훅은 그릴 때마다 같은 순서로 불려야 해서 맨 위에 둡니다."),
      o("같은 훅을 두 번 쓰면 상태를 함께 쓸까요?", "function useCount() {\n  const [n, setN] = useState(0);\n  return [n, () => setN((v) => v + 1)];\n}\nfunction App() {\n  const [a, addA] = useCount();\n  const [b] = useCount();\n  return <button onClick={addA}>{a} {b}</button>;\n}\n// 버튼을 한 번 누른 뒤", "1 0", ["1 1", "0 0", "2 0"], "훅은 로직을 나눌 뿐입니다. 부를 때마다 상태는 따로 생깁니다."),
      x("눌러도 숫자가 0에서 바뀌지 않아요", "const reducer = (state, action) => {\n¦  if (action.type === \"add\") { state.n += 1; }\n  return state;\n};\nfunction App() {\n  const [s, dispatch] = useReducer(reducer, { n: 0 });\n  return <button onClick={() => dispatch({ type: \"add\" })}>{s.n}</button>;\n}", '  if (action.type === "add") return { n: state.n + 1 };', "같은 객체를 고쳐 돌려주면 React가 바뀐 줄 모릅니다. 새 객체를 돌려주세요."),
      b("add 동작이면 count를 1 올린 새 상태를 돌려주세요", 'case¦ "add"¦:¦\n  return¦ { count: state.count + 1 }¦;', ["state.count++", "dispatch", "if"], "리듀서는 원래 상태를 고치지 않고 새 상태를 돌려줍니다."),
    ],
    // 앱 띄우고 지키기
    [
      q("앱을 붙일 HTML 요소의 id를 적으세요", '// <div id="root"></div>\nconst root = createRoot(document.getElementById(@@0@@));', ['"root"'], ['"root"', "root", '"#root"', '"app"'], "getElementById에는 #을 붙이지 않습니다."),
      q("Vite로 새 React 프로젝트를 만드세요", "npm create @@0@@@latest my-app -- --template react", ["vite"], ["vite", "react", "app", "next"], "Vite는 가볍고 빠른 개발 도구입니다."),
      q("컴포넌트를 필요할 때만 불러오세요", 'const Chart = @@0@@(() => import("./Chart"));', ["lazy"], ["lazy", "memo", "async", "load"], "첫 화면에 필요 없는 코드를 나중에 받습니다."),
      q("오류가 난 부분만 대신할 화면을 두세요", "<@@0@@ fallback={<p>문제가 생겼어요</p>}>\n  <Chart />\n</ErrorBoundary>", ["ErrorBoundary"], ["ErrorBoundary", "Suspense", "TryCatch", "Fallback"], "전체 앱이 하얗게 사라지는 일을 막습니다."),
      q("오류 내용을 기록하세요", "class ErrorBoundary extends React.Component {\n  @@0@@(error, info) {\n    report(error, info);\n  }\n}", ["componentDidCatch"], ["componentDidCatch", "onError", "catch", "useError"], "오류 화면을 위한 기능은 아직 클래스 컴포넌트로 만듭니다."),
      o("memo로 감싼 자식은 몇 번 그려질까요?", "let draws = 0;\nconst Child = memo(() => { draws++; return null; });\n\nfunction App() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}><Child />{n} / {draws}</button>;\n}\n// 버튼을 한 번 눌러 다시 그린 뒤 draws", "1", ["2", "0", "3"], "props가 바뀌지 않았으므로 부모가 다시 그려져도 자식은 건너뜁니다."),
      x("오류가 나면 안내가 보여야 하는데 화면이 비어요", "class Guard extends React.Component {\n  state = { bad: false };\n¦  static onError() { return { bad: true }; }\n  render() { return this.state.bad ? \"안내\" : this.props.children; }\n}\nconst Broken = () => { throw new Error(\"x\"); };\nfunction App() { return <Guard><Broken /></Guard>; }", "  static getDerivedStateFromError() { return { bad: true }; }", "React가 정한 이름의 메서드여야 오류가 났을 때 불립니다."),
      b("StrictMode로 App을 감싸 그리세요", "root.render(¦\n  <StrictMode>¦\n    <App />¦\n  </StrictMode>¦\n);", ["App", "<Strict>", "root.mount("], "개발 중에만 검사를 더 하고, 배포한 앱에는 영향이 없습니다."),
    ],
  ],
  // 5단계 실전
  [
    // 목록 상태 바꾸기
    [
      q("누른 항목의 수량만 1 늘리세요", "setCart(cart.map((i) =>\n  i.id === id ? { @@0@@i, qty: i.qty + 1 } : i\n));", ["..."], ["...", "+", "&", "[]"], "원래 항목을 펼친 뒤 바꿀 속성만 덮어씁니다."),
      q("모두 완료로 바꾸세요", "setTodos(todos.@@0@@((t) => ({ ...t, done: true })));", ["map"], ["map", "filter", "forEach", "every"], "forEach는 새 배열을 돌려주지 않습니다."),
      q("완료한 것을 모두 지우세요", "setTodos(todos.filter((t) => @@0@@));", ["!t.done"], ["!t.done", "t.done", "done", "t.id"], "filter는 남길 조건을 적습니다."),
      q("새 항목에 겹치지 않는 id를 붙이세요", "const item = { id: crypto.@@0@@(), text };", ["randomUUID"], ["randomUUID", "random", "uuid", "newId"], "배열 길이를 id로 쓰면 지운 뒤에 번호가 겹칠 수 있습니다."),
      q("한 번에 여러 개를 고를 수 있게 하세요", "const next = new Set(selected);\nnext.@@0@@(id) ? next.delete(id) : next.@@1@@(id);\nsetSelected(next);", ["has", "add"], ["has", "add", "includes", "push"], "Set도 새로 만들어야 React가 바뀐 것을 압니다."),
      o("함수로 이어서 더하면 몇 개가 될까요?", "function App() {\n  const [list, setList] = useState([]);\n  const add = () => {\n    setList((l) => [...l, 1]);\n    setList((l) => [...l, 2]);\n  };\n  return <button onClick={add}>{list.length}개 {list.join(\"\")}</button>;\n}\n// 버튼을 한 번 누른 뒤", "2개 12", ["1개 2", "1개 1", "2개 21"], "함수형 업데이트는 앞에서 바꾼 배열을 이어받습니다."),
      x("가격순으로 눌러도 화면이 그대로예요", "function App() {\n  const [nums, setNums] = useState([3, 1, 2]);\n  const sort = () => {\n¦    setNums(nums.sort());\n  };\n  return <button onClick={sort}>{nums.join()}</button>;\n}", "    setNums([...nums].sort());", "sort는 같은 배열을 고칩니다. 복사한 새 배열을 넘겨야 다시 그립니다."),
      b("고른 할 일 하나를 목록에서 빼세요", "setTodos(¦todos¦.filter(¦(t) =>¦ t.id !== id¦)¦);", ["t.id === id", ".splice(", ".map("], "지울 것을 뺀 나머지를 남깁니다."),
    ],
    // 폼 액션
    [
      q("액션 결과를 다루는 훅을 가져오세요", 'import { @@0@@ } from "react";\n\nconst [state, action, pending] = useActionState(save, null);', ["useActionState"], ["useActionState", "useFormStatus", "useAction", "useState"], "결과, 폼에 넘길 액션, 진행 중 여부를 돌려줍니다."),
      q("보내는 동안 버튼을 잠그세요", "const [state, action, pending] = useActionState(save, null);\nreturn <button disabled={@@0@@}>저장</button>;", ["pending"], ["pending", "state", "action", "true"], "두 번 눌러 두 번 저장되는 일을 막습니다."),
      q("액션이 이전 결과와 폼 데이터를 받게 하세요", "async function save(@@0@@, formData) {\n  return { ok: true };\n}", ["prev"], ["prev", "event", "e", "this"], "useActionState에 넘긴 액션은 첫 번째로 이전 결과를 받습니다."),
      q("화면에 안 보이는 값을 폼에 담으세요", '<input type=@@0@@ name="id" value={id} readOnly />', ['"hidden"'], ['"hidden"', '"none"', '"secret"', '"text"'], "숨겨도 사용자가 바꿀 수 있으니 서버에서 권한을 꼭 확인하세요."),
      q("좋아요를 응답 전에 먼저 보여 주세요", "const [shown, @@0@@] = useOptimistic(likes);\nasync function like() {\n  addLike(shown + 1);\n  await sendLike();\n}", ["addLike"], ["addLike", "setLikes", "likes", "like"], "실패하면 원래 값으로 저절로 돌아갑니다."),
      o("같은 이름의 값이 여러 개면 무엇이 나올까요?", 'function App() {\n  const data = new FormData();\n  data.append("tag", "빨강");\n  data.append("tag", "파랑");\n  return <p>{data.get("tag")} {data.getAll("tag").length}</p>;\n}', "빨강 2", ["파랑 2", "빨강,파랑 2", "빨강 1"], "get은 첫 번째 값만, getAll은 모두 돌려줍니다."),
      x("입력한 이름이 나와야 하는데 null이 나와요", 'function App() {\n  const [name, setName] = useState("대기");\n  const save = (data) => setName(String(data.get("name")));\n  return (\n    <form action={save}>\n¦      <input id="name" defaultValue="민지" /><button>{name}</button>\n    </form>\n  );\n}', '      <input name="name" defaultValue="민지" /><button>{name}</button>', "FormData는 id가 아니라 name으로 값을 모읍니다."),
      b("폼 데이터에서 email을 꺼내 저장하는 액션을 만드세요", 'async function¦ join(¦formData¦)¦ {¦\n  await save(formData.get("email"));¦\n}', ["event", "formData.email", "return"], "form의 action에 넘긴 함수는 FormData를 받습니다."),
    ],
    // 불러오고 저장하기
    [
      q("불러오기에 실패하면 오류 상태를 켜세요", "fetchPosts()\n  .then(setPosts)\n  .@@0@@(() => setError(true));", ["catch"], ["catch", "then", "error", "finally"], "로딩, 성공, 실패 세 가지 화면을 모두 준비하세요."),
      q("저장된 값으로 상태를 시작하세요", 'const [memo, setMemo] = useState(\n  () => localStorage.@@0@@("memo") ?? ""\n);', ["getItem"], ["getItem", "get", "read", "setItem"], "함수로 넘기면 처음 한 번만 읽습니다."),
      q("취소로 난 오류는 무시하세요", 'catch (e) {\n  if (e.name !== @@0@@) setError(true);\n}', ['"AbortError"'], ['"AbortError"', '"CancelError"', '"Error"', '"Timeout"'], "우리가 일부러 취소한 것은 실패가 아닙니다."),
      q("Promise의 결과를 컴포넌트에서 바로 읽으세요", 'import { use } from "react";\n\nfunction Posts({ postsPromise }) {\n  const posts = @@0@@(postsPromise);\n}', ["use"], ["use", "await", "useEffect", "then"], "기다리는 동안 가까운 Suspense의 fallback이 보입니다."),
      q("불러오는 동안 보일 화면을 정하세요", "<Suspense @@0@@={<Spinner />}>\n  <Posts />\n</Suspense>", ["fallback"], ["fallback", "loading", "wait", "else"], "안쪽이 준비되면 저절로 바뀝니다."),
      o("오류와 로딩 중 무엇이 보일까요?", 'function View({ error, loading, data }) {\n  if (error) return <p>실패</p>;\n  if (loading) return <p>로딩</p>;\n  return <p>{data.length}개</p>;\n}\nfunction App() {\n  return <View error={false} loading={false} data={[]} />;\n}', "0개", ["로딩", "실패", "아무것도 안 보인다"], "오류도 로딩도 아니면 빈 배열의 개수 0이 보입니다. 빈 화면 안내도 따로 두면 좋아요."),
      x("불러오면 '2개'가 보여야 하는데 계속 로딩이에요", 'const load = async () => ["a", "b"];\n\nfunction App() {\n  const [data, setData] = useState(null);\n  useEffect(() => {\n¦    load().then((d) => { data = d; });\n  }, []);\n  return <p>{data ? `${data.length}개` : "로딩"}</p>; }', "    load().then((d) => { setData(d); });", "상태는 set 함수로 바꿔야 화면이 다시 그려집니다."),
      b("theme이 바뀔 때마다 브라우저에 저장하세요", 'useEffect(() => {¦\n  localStorage.setItem(¦"theme"¦, theme¦);¦\n}, [theme]);', ["localStorage.getItem(", "}, []);", "theme()"], "이펙트로 상태와 저장소를 맞춥니다."),
    ],
    // 누구나 쓰는 화면
    [
      q("오류 글을 스크린 리더가 바로 읽게 하세요", '<p role=@@0@@>비밀번호가 틀렸어요</p>', ['"alert"'], ['"alert"', '"error"', '"text"', '"read"'], "나타나는 순간 읽어 줍니다."),
      q("장식용 이미지는 읽지 않게 하세요", '<img src="/line.png" alt=@@0@@ />', ['""'], ['""', '"장식"', "null", '"none"'], "alt를 아예 빼면 파일 이름을 읽을 수 있으니 빈 글로 두세요."),
      q("메뉴가 열렸는지 알려 주세요", "<button @@0@@={open} onClick={toggle}>메뉴</button>", ["aria-expanded"], ["aria-expanded", "aria-open", "expanded", "ariaOpen"], "aria-로 시작하는 속성은 JSX에서도 하이픈을 그대로 씁니다."),
      q("누를 수 있는 것은 알맞은 태그로 만드세요", "<@@0@@ onClick={save}>저장</button>", ["button"], ["button", "div", "span", "p"], "button은 키보드로도 누를 수 있지만 div는 그렇지 않습니다."),
      q("입력칸과 오류 글을 이어 주세요", '<input aria-describedby=@@0@@ />\n<p id="pw-error">8자 이상이어야 해요</p>', ['"pw-error"'], ['"pw-error"', '"#pw-error"', '"p"', '"error"'], "입력칸을 선택하면 설명 글도 함께 읽어 줍니다."),
      o("체크박스 상태에 따라 무엇이 보일까요?", 'function App() {\n  const [agree, setAgree] = useState(false);\n  return (\n    <label>\n      <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />\n      {agree ? "동의함" : "동의 안 함"}\n    </label>\n  );\n}\n// 글자를 한 번 누른 뒤', "동의함", ["동의 안 함", "true", "on"], "label로 감싸면 글자를 눌러도 체크박스가 바뀝니다."),
      x("체크하면 '켜짐'이 보여야 하는데 바뀌지 않아요", 'function App() {\n  const [on, setOn] = useState(false);\n¦  const change = (e) => setOn(e.target.value === true);\n  return (\n    <label>\n      <input type="checkbox" checked={on} onChange={change} />\n      {on ? "켜짐" : "꺼짐"}\n    </label> ); }', "  const change = (e) => setOn(e.target.checked);", "체크박스의 켜짐은 value가 아니라 checked에 들어 있습니다."),
      b("'검색'이라는 이름을 가진 아이콘 버튼을 만드세요", '<button¦ aria-label="검색"¦>¦<SearchIcon />¦</button>', ['title={검색}', 'alt="검색"', "<div>"], "아이콘만 있는 버튼은 무엇을 하는지 이름이 필요합니다."),
    ],
  ],
];
