import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다). 답은 화면에 보이는 글자 */
export const reactOutputs: Output[][] = [
  // 1단계 JSX와 컴포넌트
  [
    o("JSX 안의 식은 어떻게 보일까요?", "function App() {\n  const n = 2;\n  return <p>{n + 3}개</p>;\n}", "5개", ["n + 3개", "23개", "{n + 3}개"], "JSX의 { } 안은 JavaScript 식으로 계산된 값이 보입니다."),
    o("버튼에 보이는 글자는 무엇일까요?", 'function App() {\n  const count = 3;\n  return (\n    <button className="join" disabled={count > 2}>\n      {count > 2 ? "마감" : "신청"}\n    </button>\n  );\n}', "마감", ["신청", "join", "true"], "속성에도 { }로 식을 넣을 수 있습니다. className과 disabled는 화면에 글자로 나오지 않아요."),
    o("화면에 보이는 글자는 무엇일까요? (props)", 'function Greet({ name }) {\n  return <p>안녕, {name}</p>;\n}\n\nfunction App() {\n  return <Greet name="민지" />;\n}', "안녕, 민지", ["안녕, {name}", "안녕, name", "안녕, "], "props로 넘긴 name 값이 { } 자리에 들어갑니다."),
    o("목록을 그리면 무엇이 보일까요?", 'function App() {\n  const items = ["a", "b", "c"];\n  return (\n    <ul>\n      {items.map(i => <li key={i}>{i.toUpperCase()}</li>)}\n    </ul>\n  );\n}', "A\nB\nC", ["a\nb\nc", "ABC", "A"], "map이 배열마다 li를 만들고, 각 글자를 대문자로 바꿔 보여 줍니다."),
  ],
  // 2단계 상태와 이벤트
  [
    o("버튼을 한 번 누르면 보이는 숫자는 무엇일까요? (같은 값으로 두 번)", "function App() {\n  const [count, setCount] = useState(0);\n  const add = () => {\n    setCount(count + 1);\n    setCount(count + 1);\n  };\n  return <button onClick={add}>{count}</button>;\n}", "1", ["2", "0", "11"], "두 번 모두 이번 렌더의 count(0)를 보고 1로 바꾸라고 해서 결과는 1입니다."),
    o("버튼을 한 번 누르면 보이는 숫자는 무엇일까요? (업데이트 함수)", "function App() {\n  const [count, setCount] = useState(0);\n  const add = () => {\n    setCount(c => c + 1);\n    setCount(c => c + 1);\n  };\n  return <button onClick={add}>{count}</button>;\n}", "2", ["1", "0", "11"], "c => c + 1 은 바로 앞에서 바뀐 값을 받아서, 두 번 더해 2가 됩니다."),
    o("글자 수 안내는 무엇이 보일까요?", 'function App() {\n  const [text, setText] = useState("안녕하세요");\n  return (\n    <label>\n      <input value={text} onChange={(e) => setText(e.target.value)} />\n      {text.length}/10\n    </label>\n  );\n}', "5/10", ["0/10", "text.length/10", "10/10"], "입력값이 상태에 있으니 글자 수는 상태에서 바로 계산합니다. 입력칸의 글자를 빼면 5/10이 보여요."),
    o("남은 할 일은 몇 개로 보일까요?", "function App() {\n  const [todos] = useState([\n    { id: 1, done: true },\n    { id: 2, done: false },\n    { id: 3, done: false },\n  ]);\n  const left = todos.filter((t) => !t.done).length;\n  return <p>{left}개 남음</p>;\n}", "2개 남음", ["1개 남음", "3개 남음", "false개 남음"], "done이 false인 것만 남기면 두 개입니다."),
  ],
  // 3단계 이펙트와 참조
  [
    o("처음 그릴 때 콘솔 출력 순서는 어떻게 될까요?", 'function App() {\n  console.log("render");\n  useEffect(() => {\n    console.log("effect");\n  }, []);\n  return <p>안녕</p>;\n}', "render\neffect", ["effect\nrender", "render", "effect"], "컴포넌트 함수가 먼저 실행되어 화면을 그리고, 이펙트는 그다음에 실행됩니다 (StrictMode가 아닐 때)."),
    o("id가 1에서 2로 바뀌면 콘솔은 어떻게 될까요?", 'function User({ id }) {\n  useEffect(() => {\n    console.log("start", id);\n    return () => console.log("stop", id);\n  }, [id]);\n  return null;\n}', "start 1\nstop 1\nstart 2", ["start 1\nstart 2", "start 1\nstart 2\nstop 1", "stop 1\nstart 2"], "의존성이 바뀌면 이전 이펙트의 정리 함수가 먼저 돌고, 새 이펙트가 실행됩니다."),
    o("ref 값을 바꾸면 화면은 어떻게 될까요? (버튼 3번)", "function App() {\n  const clicks = useRef(0);\n  return (\n    <button onClick={() => clicks.current++}>\n      {clicks.current}\n    </button>\n  );\n}", "0", ["3", "1", "undefined"], "ref.current를 바꿔도 다시 그리지 않으므로 화면에는 처음 값 0이 남아 있습니다."),
    o("useMemo로 정렬하면 무엇이 보일까요?", "const nums = [3, 1, 2];\n\nfunction App() {\n  const sorted = useMemo(() => [...nums].sort(), []);\n  return <p>{nums[0]}, {sorted[0]}</p>;\n}", "3, 1", ["1, 1", "3, 3", "1, 3"], "복사한 뒤 정렬했으니 원본의 첫 값은 3 그대로이고, 정렬한 배열의 첫 값은 1입니다."),
  ],
  // 4단계 구조와 재사용
  [
    o("props를 펼쳐 넘기면 어떤 값이 쓰일까요?", "function Show({ a, b }) {\n  return <p>{a}-{b}</p>;\n}\n\nfunction App() {\n  const props = { a: 1, b: 2 };\n  return <Show {...props} b={3} />;\n}", "1-3", ["1-2", "3-3", "1-23"], "뒤에 쓴 b={3}이 펼친 props의 b를 덮어씁니다."),
    o("Provider 안팎의 값은 무엇일까요?", 'const Theme = createContext("light");\n\nfunction Child() {\n  return <p>{useContext(Theme)}</p>;\n}\n\nfunction App() {\n  return (\n    <>\n      <Child />\n      <Theme.Provider value="dark">\n        <Child />\n      </Theme.Provider>\n    </>\n  );\n}', "light\ndark", ["dark\ndark", "light\nlight", "dark\nlight"], "Provider 밖에서는 createContext의 기본값, 안에서는 Provider의 value를 읽습니다."),
    o("리듀서에 동작 세 개를 보내면 무엇이 보일까요?", 'function reducer(state, action) {\n  return action.type === "add" ? state + 1 : state;\n}\n\nfunction App() {\n  const actions = [{ type: "add" }, { type: "?" }, { type: "add" }];\n  return <p>{actions.reduce(reducer, 0)}</p>;\n}', "2", ["3", "0", "1"], "add일 때만 1을 더하고, 모르는 동작이면 상태를 그대로 돌려줍니다."),
    o("memo로 감싼 컴포넌트는 무엇을 보여 줄까요?", "const Price = memo(function Price({ won }) {\n  return <b>{won}원 </b>;\n});\n\nfunction App() {\n  return <p><Price won={1000} /><Price won={2000} /></p>;\n}", "1000원 2000원", ["1000원 1000원", "1000원", "아무것도 안 보인다"], "memo는 같은 자리의 컴포넌트가 같은 props로 다시 그려질 때만 건너뜁니다. 보이는 내용은 바뀌지 않아요."),
  ],
  // 5단계 실전 패턴
  [
    o("배열을 직접 바꾸고 set하면 화면은 어떻게 될까요? (버튼 1번)", "function App() {\n  const [items, setItems] = useState([1, 2, 3]);\n  const add = () => {\n    items.push(4);\n    setItems(items);\n  };\n  return <button onClick={add}>{items.length}개</button>;\n}", "3개", ["4개", "1개", "0개"], "같은 배열을 다시 넣으면 React는 바뀐 게 없다고 보고 다시 그리지 않습니다. [...items, 4]처럼 새 배열을 넘겨야 해요."),
    o("폼에서 꺼낸 값은 무엇이 보일까요?", 'function App() {\n  const data = new FormData();\n  data.append("title", "장보기");\n  return <p>{data.get("title")}, {String(data.get("memo"))}</p>;\n}', "장보기, null", ["장보기, undefined", "title, memo", "장보기, "], "get은 입력칸의 name으로 값을 꺼내고, 그런 이름이 없으면 null을 돌려줍니다."),
    o("loading이 false면 무엇이 보일까요?", 'function App() {\n  const loading = false;\n  return loading ? <p>로딩 중</p> : <p>목록</p>;\n}', "목록", ["로딩 중", "false", "로딩 중\n목록"], "삼항 연산자는 조건이 거짓이면 : 뒤의 값을 그립니다."),
    o("아이콘 버튼은 화면에 무엇이 보일까요?", 'function App() {\n  return <button aria-label="닫기">X</button>;\n}', "X", ["닫기", "닫기 X", "아무것도 안 보인다"], "aria-label은 화면에 보이지 않고 스크린 리더가 '닫기'라고 읽어 줍니다."),
  ],
];
