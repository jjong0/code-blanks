import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const reactBugs: Bug[][] = [
  // 1단계 JSX와 컴포넌트
  [
    x("이름이 보여야 하는데 name이라는 글자가 보여요", 'function App() {\n  const name = "민지";\n  return (\n    <div>\n¦      <p>안녕, name</p>\n      <p>{name.length}글자</p>\n    </div>\n  );\n}', "<p>안녕, {name}</p>", "JSX에서 변수 값을 보여 주려면 { }로 감싸야 합니다."),
    x("빨간 글씨가 보여야 하는데 에러가 나요", 'function App() {\n  return (\n    <div>\n¦      <p style="color: red">주의</p>\n    </div>\n  );\n}', '<p style={{ color: "red" }}>주의</p>', "JSX의 style에는 문자열이 아니라 객체를 넘깁니다."),
    x("'안녕, 민지'가 보여야 하는데 에러가 나요", '¦function Greet(name) {\n  return <p>안녕, {name}</p>;\n}\nfunction App() {\n  return <Greet name="민지" />;\n}', "function Greet({ name }) {", "컴포넌트는 props 객체 하나를 받습니다. { name }으로 꺼내야 해요."),
    x("목록이 보여야 하는데 아무것도 안 보여요", 'function App() {\n  const items = ["a", "b"];\n  return (\n    <ul>\n¦      {items.map((i) => { <li key={i}>{i}</li>; })}\n    </ul>\n  );\n}', "{items.map((i) => <li key={i}>{i}</li>)}", "{ }로 감싼 화살표 함수는 return이 없으면 아무것도 돌려주지 않습니다."),
  ],
  // 2단계 상태와 이벤트
  [
    x("누르면 2개가 되어야 하는데 숫자가 사라져요", 'function App() {\n  const [items, setItems] = useState(["a"]);\n  function add() {\n¦    setItems(items.push("b"));\n  }\n  return <button onClick={add}>{items.length}개</button>;\n}', 'setItems([...items, "b"]);', "push는 새 길이(숫자)를 돌려줍니다. 펼침 연산자로 새 배열을 만드세요."),
    x("누를 때만 올라야 하는데 렌더가 너무 많다는 에러가 나요", "function App() {\n  const [n, setN] = useState(0);\n  const add = () => setN(n + 1);\n¦  return <button onClick={add()}>{n}</button>;\n}", "return <button onClick={add}>{n}</button>;", "add()는 그리는 동안 바로 실행됩니다. 함수 자체를 넘기세요."),
    x("입력한 글자가 보여야 하는데 치면 에러가 나요", 'function App() {\n  const [name, setName] = useState("");\n  return (\n    <div>\n¦      <input value={name} onChange={(e) => setName(e)} />\n      <p>{name}</p>\n    </div>\n  );\n}', "<input value={name} onChange={(e) => setName(e.target.value)} />", "e는 이벤트 객체입니다. 입력한 글자는 e.target.value에 있어요."),
    x("하나만 완료해야 하는데 모든 할 일이 완료돼요", "const finish = (id) =>\n  setTodos(\n    todos.map((t) =>\n¦      ({ ...t, done: true })\n    )\n  );", "      t.id === id ? { ...t, done: true } : t", "map은 모든 항목을 돕니다. 바꿀 항목만 새로 만들고 나머지는 그대로 돌려주세요."),
  ],
  // 3단계 이펙트와 참조
  [
    x("id가 2로 바뀌어도 화면은 글 1에 머물러요", 'function Post({ id }) {\n  const [text, setText] = useState("");\n  useEffect(() => {\n    setText("글 " + id);\n¦  }, []);\n  return <p>{text}</p>;\n}', "}, [id]);", "빈 배열이면 처음 한 번만 실행됩니다. 이펙트에서 쓰는 id를 의존성에 넣으세요."),
    x("1초마다 올라야 하는데 0에서 멈춰 있어요", "function Timer() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setN((c) => c + 1), 1000);\n¦    return clearInterval(id);\n  }, []);\n  return <p>{n}</p>;\n}", "return () => clearInterval(id);", "정리할 일은 함수로 돌려줘야 합니다. 그대로 부르면 타이머가 바로 꺼져요."),
    x("버튼을 누르면 입력칸으로 가야 하는데 에러가 나요", "function App() {\n  const box = useRef(null);\n¦  const focus = () => box.focus();\n  return (\n    <div>\n      <input ref={box} /><button onClick={focus}>입력</button>\n    </div>\n  );\n}", "const focus = () => box.current.focus();", "ref가 가리키는 요소는 .current에 들어 있습니다."),
    x("검색어를 바꿔도 결과가 그대로예요", "function Results({ items, query }) {\n  const found = useMemo(\n    () => items.filter((i) => i.includes(query)),\n¦    [items]\n  );\n  return <p>{found.length}개</p>;\n}", "    [items, query]", "계산에 쓰는 값이 배열에 없으면 그 값이 바뀌어도 예전 결과를 씁니다."),
  ],
  // 4단계 구조와 재사용
  [
    x("카드 안의 글이 보여야 하는데 children이 없다는 에러가 나요", '¦function Card({ title }) {\n  return <div>{title}: {children}</div>;\n}\nfunction App() {\n  return <Card title="공지">내용</Card>;\n}', "function Card({ title, children }) {", "태그 사이의 내용도 props로 들어옵니다. children을 함께 꺼내야 해요."),
    x("dark가 보여야 하는데 Provider의 값이 전달되지 않아요", 'const Theme = createContext("light");\nconst Child = () => <p>{useContext(Theme)}</p>;\nfunction App() {\n  return (\n¦    <Theme.Provider theme="dark">\n      <Child />\n    </Theme.Provider>\n  );\n}', '<Theme.Provider value="dark">', "Provider는 value라는 이름의 props로만 값을 전달합니다."),
    x("add를 보내도 숫자가 오르지 않아요", 'function reducer(state, action) {\n  switch (action.type) {\n    case "add":\n¦      state + 1;\n    default:\n      return state;\n  }\n}', "      return state + 1;", "계산만 하고 돌려주지 않아 default까지 내려갔습니다. 리듀서는 새 상태를 return해야 해요."),
    x("앱이 보여야 하는데 화면이 비어 있어요", 'import { createRoot } from "react-dom/client";\n\nconst App = () => <h1>안녕</h1>;\nconst root = createRoot(document.getElementById("root"));\n¦root.render(App);', "root.render(<App />);", "App은 함수일 뿐입니다. <App />으로 써야 React가 그릴 요소가 돼요."),
  ],
  // 5단계 실전 패턴
  [
    x("누른 과일만 지워야 하는데 그것만 남아요", 'function App() {\n  const [items, setItems] = useState(["사과", "배", "귤"]);\n¦  const remove = (name) => setItems(items.filter((i) => i === name));\n  return items.map((i) => (\n    <button key={i} onClick={() => remove(i)}>{i}</button>\n  ));\n}', "const remove = (name) => setItems(items.filter((i) => i !== name));", "filter는 조건이 참인 것을 남깁니다. 지울 것과 다른 것만 남겨야 해요."),
    x("보내기를 누르면 완료가 보여야 하는데 페이지가 새로고침돼요", 'function App() {\n  const [sent, setSent] = useState(false);\n¦  const submit = () => setSent(true);\n  return (\n    <form onSubmit={submit}>\n      <button>{sent ? "완료" : "보내기"}</button>\n    </form>\n  );\n}', "const submit = (e) => { e.preventDefault(); setSent(true); };", "폼은 기본으로 페이지를 새로 불러옵니다. e.preventDefault()로 막으세요."),
    x("저장한 할 일을 열어 보니 [object Object]라고 적혀 있어요", "const [todos, setTodos] = useState([]);\n\nuseEffect(() => {\n¦  localStorage.setItem(\"todos\", todos);\n}, [todos]);", '  localStorage.setItem("todos", JSON.stringify(todos));', "localStorage에는 문자열만 담깁니다. 객체와 배열은 JSON 문자열로 바꿔 저장하세요."),
    x("글자를 눌러도 체크박스가 켜지지 않아요", '<div>\n  <input id="agree" type="checkbox" />\n¦  <label htmlFor="ok">동의해요</label>\n</div>', '  <label htmlFor="agree">동의해요</label>', "htmlFor는 입력칸의 id와 같아야 합니다. 스크린 리더도 이 짝으로 이름을 읽어요."),
  ],
];
