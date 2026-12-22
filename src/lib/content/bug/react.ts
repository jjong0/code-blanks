import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const reactBugs: Bug[][] = [
  // 1단계 JSX와 컴포넌트
  [
    x("'안녕, 민지'가 보여야 하는데 에러가 나요", '¦function Greet(name) {\n  return <p>안녕, {name}</p>;\n}\nfunction App() {\n  return <Greet name="민지" />;\n}', "function Greet({ name }) {", "컴포넌트는 props 객체 하나를 받습니다. { name }으로 꺼내야 해요."),
    x("목록이 보여야 하는데 아무것도 안 보여요", 'function App() {\n  const items = ["a", "b"];\n  return (\n    <ul>\n¦      {items.map((i) => { <li key={i}>{i}</li>; })}\n    </ul>\n  );\n}', "{items.map((i) => <li key={i}>{i}</li>)}", "{ }로 감싼 화살표 함수는 return이 없으면 아무것도 돌려주지 않습니다."),
    x("빨간 글씨가 보여야 하는데 에러가 나요", 'function App() {\n  return (\n    <div>\n¦      <p style="color: red">주의</p>\n    </div>\n  );\n}', '<p style={{ color: "red" }}>주의</p>', "JSX의 style에는 문자열이 아니라 객체를 넘깁니다."),
    x("이름이 보여야 하는데 name이라는 글자가 보여요", 'function App() {\n  const name = "민지";\n  return (\n    <div>\n¦      <p>안녕, name</p>\n      <p>{name.length}글자</p>\n    </div>\n  );\n}', "<p>안녕, {name}</p>", "JSX에서 변수 값을 보여 주려면 { }로 감싸야 합니다."),
  ],
  // 2단계 상태와 이벤트
  [
    x("누를 때만 올라야 하는데 렌더가 너무 많다는 에러가 나요", "function App() {\n  const [n, setN] = useState(0);\n  const add = () => setN(n + 1);\n¦  return <button onClick={add()}>{n}</button>;\n}", "return <button onClick={add}>{n}</button>;", "add()는 그리는 동안 바로 실행됩니다. 함수 자체를 넘기세요."),
    x("누르면 2개가 되어야 하는데 숫자가 사라져요", 'function App() {\n  const [items, setItems] = useState(["a"]);\n  function add() {\n¦    setItems(items.push("b"));\n  }\n  return <button onClick={add}>{items.length}개</button>;\n}', 'setItems([...items, "b"]);', "push는 새 길이(숫자)를 돌려줍니다. 펼침 연산자로 새 배열을 만드세요."),
    x("입력한 글자가 보여야 하는데 치면 에러가 나요", 'function App() {\n  const [name, setName] = useState("");\n  return (\n    <div>\n¦      <input value={name} onChange={(e) => setName(e)} />\n      <p>{name}</p>\n    </div>\n  );\n}', "<input value={name} onChange={(e) => setName(e.target.value)} />", "e는 이벤트 객체입니다. 입력한 글자는 e.target.value에 있어요."),
    x("다시 누르면 닫혀야 하는데 계속 열려 있어요", 'function App() {\n  const [open, setOpen] = useState(false);\n¦  const toggle = () => setOpen(true);\n  return <button onClick={toggle}>{open ? "열림" : "닫힘"}</button>;\n}', "const toggle = () => setOpen(!open);", "항상 true를 넣으면 닫히지 않습니다. 지금 값의 반대를 넣으세요."),
  ],
  // 3단계 이펙트와 참조
  [
    x("id가 2로 바뀌어도 화면은 글 1에 머물러요", 'function Post({ id }) {\n  const [text, setText] = useState("");\n  useEffect(() => {\n    setText("글 " + id);\n¦  }, []);\n  return <p>{text}</p>;\n}', "}, [id]);", "빈 배열이면 처음 한 번만 실행됩니다. 이펙트에서 쓰는 id를 의존성에 넣으세요."),
    x("처음에만 더해야 하는데 숫자가 끝없이 올라가요", "function App() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    setN((c) => c + 1);\n¦  });\n  return <p>{n}</p>;\n}", "}, []);", "의존성 배열이 없으면 그릴 때마다 실행되고, 상태를 바꿔 또 그리게 됩니다."),
    x("1초마다 올라야 하는데 0에서 멈춰 있어요", "function Timer() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setN((c) => c + 1), 1000);\n¦    return clearInterval(id);\n  }, []);\n  return <p>{n}</p>;\n}", "return () => clearInterval(id);", "정리할 일은 함수로 돌려줘야 합니다. 그대로 부르면 타이머가 바로 꺼져요."),
    x("버튼을 누르면 입력칸으로 가야 하는데 에러가 나요", "function App() {\n  const box = useRef(null);\n¦  const focus = () => box.focus();\n  return (\n    <div>\n      <input ref={box} /><button onClick={focus}>입력</button>\n    </div>\n  );\n}", "const focus = () => box.current.focus();", "ref가 가리키는 요소는 .current에 들어 있습니다."),
  ],
  // 4단계 구조와 재사용
  [
    x("dark가 보여야 하는데 Provider의 값이 전달되지 않아요", 'const Theme = createContext("light");\nconst Child = () => <p>{useContext(Theme)}</p>;\nfunction App() {\n  return (\n¦    <Theme.Provider theme="dark">\n      <Child />\n    </Theme.Provider>\n  );\n}', '<Theme.Provider value="dark">', "Provider는 value라는 이름의 props로만 값을 전달합니다."),
    x("카드 안의 글이 보여야 하는데 children이 없다는 에러가 나요", '¦function Card({ title }) {\n  return <div>{title}: {children}</div>;\n}\nfunction App() {\n  return <Card title="공지">내용</Card>;\n}', "function Card({ title, children }) {", "태그 사이의 내용도 props로 들어옵니다. children을 함께 꺼내야 해요."),
    x("좋아요를 눌러도 숫자가 오르지 않아요", "function Like({ onLike }) {\n¦  return <button onClick={() => onLike}>좋아요</button>;\n}\nfunction App() {\n  const [n, setN] = useState(0);\n  return <div>{n}<Like onLike={() => setN(n + 1)} /></div>;\n}", "return <button onClick={onLike}>좋아요</button>;", "() => onLike는 함수를 돌려주기만 하고 부르지 않습니다."),
    x("접속한 사람이 2명인데 0명으로 보여요", "const users = [{ on: true }, { on: false }, { on: true }];\nfunction App() {\n¦  const active = users.filter((u) => { u.on; });\n  return <p>{active.length}명</p>;\n}", "const active = users.filter((u) => u.on);", "{ } 안에 return이 없어 모두 undefined, 즉 거짓으로 걸러집니다."),
  ],
  // 5단계 실전 패턴
  [
    x("목록이 비면 아무것도 안 보여야 하는데 0이 보여요", "function App() {\n  const items = [];\n  return (\n    <div>\n¦      {items.length && <p>목록</p>}\n    </div>\n  );\n}", "{items.length > 0 && <p>목록</p>}", "0 && ...의 값은 0이고, React는 숫자 0을 화면에 그립니다."),
    x("보내기를 누르면 완료가 보여야 하는데 페이지가 새로고침돼요", 'function App() {\n  const [sent, setSent] = useState(false);\n¦  const submit = () => setSent(true);\n  return (\n    <form onSubmit={submit}>\n      <button>{sent ? "완료" : "보내기"}</button>\n    </form>\n  );\n}', "const submit = (e) => { e.preventDefault(); setSent(true); };", "폼은 기본으로 페이지를 새로 불러옵니다. e.preventDefault()로 막으세요."),
    x("누른 과일만 지워야 하는데 그것만 남아요", 'function App() {\n  const [items, setItems] = useState(["사과", "배", "귤"]);\n¦  const remove = (name) => setItems(items.filter((i) => i === name));\n  return items.map((i) => (\n    <button key={i} onClick={() => remove(i)}>{i}</button>\n  ));\n}', "const remove = (name) => setItems(items.filter((i) => i !== name));", "filter는 조건이 참인 것을 남깁니다. 지울 것과 다른 것만 남겨야 해요."),
    x("나이만 올라야 하는데 이름이 사라져요", 'function App() {\n  const [user, setUser] = useState({ name: "민지", age: 20 });\n¦  const birthday = () => setUser({ age: user.age + 1 });\n  return <button onClick={birthday}>{user.name} {user.age}</button>;\n}', "const birthday = () => setUser({ ...user, age: user.age + 1 });", "set 함수는 객체를 합치지 않고 통째로 바꿉니다. 나머지 값은 펼쳐서 넣으세요."),
  ],
];
