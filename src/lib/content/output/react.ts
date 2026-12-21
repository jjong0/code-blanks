import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다). 답은 화면에 보이는 글자 */
export const reactOutputs: Output[][] = [
  // 1단계 JSX와 컴포넌트
  [
    o("화면에 보이는 글자는 무엇일까요? (props)", 'function Greet({ name }) {\n  return <p>안녕, {name}</p>;\n}\n\nfunction App() {\n  return <Greet name="민지" />;\n}', "안녕, 민지", ["안녕, {name}", "안녕, name", "안녕, "], "props로 넘긴 name 값이 { } 자리에 들어갑니다."),
    o("JSX 안의 식은 어떻게 보일까요?", "function App() {\n  const n = 2;\n  return <p>{n + 3}개</p>;\n}", "5개", ["n + 3개", "23개", "{n + 3}개"], "JSX의 { } 안은 JavaScript 식으로 계산된 값이 보입니다."),
    o("목록을 그리면 무엇이 보일까요?", 'function App() {\n  const items = ["a", "b", "c"];\n  return (\n    <ul>\n      {items.map(i => <li key={i}>{i.toUpperCase()}</li>)}\n    </ul>\n  );\n}', "A\nB\nC", ["a\nb\nc", "ABC", "A"], "map이 배열마다 li를 만들고, 각 글자를 대문자로 바꿔 보여 줍니다."),
    o("children은 어디에 들어갈까요?", "function Box({ children }) {\n  return <div>[{children}]</div>;\n}\n\nfunction App() {\n  return <Box>상자</Box>;\n}", "[상자]", ["상자", "[]", "[children]"], "태그 사이에 넣은 \"상자\"가 children으로 들어가 [ ] 사이에 보입니다."),
  ],
  // 2단계 상태와 이벤트
  [
    o("처음 화면에 보이는 숫자는 무엇일까요?", "function App() {\n  const [n, setN] = useState(5);\n  return <p>{n * 2}</p>;\n}", "10", ["5", "0", "52"], "useState(5)의 처음 값 5에 2를 곱해 보여 줍니다."),
    o("버튼을 한 번 누르면 보이는 숫자는 무엇일까요? (같은 값으로 두 번)", "function App() {\n  const [count, setCount] = useState(0);\n  const add = () => {\n    setCount(count + 1);\n    setCount(count + 1);\n  };\n  return <button onClick={add}>{count}</button>;\n}", "1", ["2", "0", "11"], "두 번 모두 이번 렌더의 count(0)를 보고 1로 바꾸라고 해서 결과는 1입니다."),
    o("버튼을 한 번 누르면 보이는 숫자는 무엇일까요? (업데이트 함수)", "function App() {\n  const [count, setCount] = useState(0);\n  const add = () => {\n    setCount(c => c + 1);\n    setCount(c => c + 1);\n  };\n  return <button onClick={add}>{count}</button>;\n}", "2", ["1", "0", "11"], "c => c + 1 은 바로 앞에서 바뀐 값을 받아서, 두 번 더해 2가 됩니다."),
    o("0, false, 문자열을 그리면 무엇이 보일까요?", 'function App() {\n  return <p>{0}{false}{"a"}{null}</p>;\n}', "0a", ["a", "0falsea", "0falseanull"], "false와 null은 화면에 아무것도 그리지 않지만, 숫자 0은 그대로 보입니다."),
  ],
  // 3단계 이펙트와 참조
  [
    o("처음 그릴 때 콘솔 출력 순서는 어떻게 될까요?", 'function App() {\n  console.log("render");\n  useEffect(() => {\n    console.log("effect");\n  }, []);\n  return <p>안녕</p>;\n}', "render\neffect", ["effect\nrender", "render", "effect"], "컴포넌트 함수가 먼저 실행되어 화면을 그리고, 이펙트는 그다음에 실행됩니다 (StrictMode가 아닐 때)."),
    o("ref 값을 바꾸면 화면은 어떻게 될까요? (버튼 3번)", "function App() {\n  const clicks = useRef(0);\n  return (\n    <button onClick={() => clicks.current++}>\n      {clicks.current}\n    </button>\n  );\n}", "0", ["3", "1", "undefined"], "ref.current를 바꿔도 다시 그리지 않으므로 화면에는 처음 값 0이 남아 있습니다."),
    o("id가 1에서 2로 바뀌면 콘솔은 어떻게 될까요?", 'function User({ id }) {\n  useEffect(() => {\n    console.log("start", id);\n    return () => console.log("stop", id);\n  }, [id]);\n  return null;\n}', "start 1\nstop 1\nstart 2", ["start 1\nstart 2", "start 1\nstart 2\nstop 1", "stop 1\nstart 2"], "의존성이 바뀌면 이전 이펙트의 정리 함수가 먼저 돌고, 새 이펙트가 실행됩니다."),
    o("빈 목록에 && 를 쓰면 무엇이 보일까요?", "function App() {\n  const items = [];\n  return <div>{items.length && <p>있음</p>}</div>;\n}", "0", ["(아무것도 안 보임)", "있음", "false"], "items.length가 0이면 && 식의 값이 0이고, 숫자 0은 화면에 그려집니다. items.length > 0 으로 써야 해요."),
  ],
  // 4단계 구조와 재사용
  [
    o("Provider 안팎의 값은 무엇일까요?", 'const Theme = createContext("light");\n\nfunction Child() {\n  return <p>{useContext(Theme)}</p>;\n}\n\nfunction App() {\n  return (\n    <>\n      <Child />\n      <Theme.Provider value="dark">\n        <Child />\n      </Theme.Provider>\n    </>\n  );\n}', "light\ndark", ["dark\ndark", "light\nlight", "dark\nlight"], "Provider 밖에서는 createContext의 기본값, 안에서는 Provider의 value를 읽습니다."),
    o("기본값이 있는 props는 어떻게 보일까요?", 'function Btn({ label = "확인" }) {\n  return <button>{label}</button>;\n}\n\nfunction App() {\n  return (\n    <>\n      <Btn />\n      <Btn label="취소" />\n    </>\n  );\n}', "확인\n취소", ["확인\n확인", "취소\n취소", "\n취소"], "label을 넘기지 않으면 기본값 \"확인\"이 쓰입니다."),
    o("filter 뒤 map으로 그리면 무엇이 보일까요?", 'const users = [\n  { id: 1, name: "민지", on: true },\n  { id: 2, name: "준호", on: false },\n  { id: 3, name: "서연", on: true },\n];\n\nfunction App() {\n  return (\n    <ul>\n      {users.filter(u => u.on).map(u => <li key={u.id}>{u.name}</li>)}\n    </ul>\n  );\n}', "민지\n서연", ["민지\n준호\n서연", "준호", "민지"], "on이 true인 사람만 남긴 뒤 이름을 그립니다."),
    o("props를 펼쳐 넘기면 어떤 값이 쓰일까요?", "function Show({ a, b }) {\n  return <p>{a}-{b}</p>;\n}\n\nfunction App() {\n  const props = { a: 1, b: 2 };\n  return <Show {...props} b={3} />;\n}", "1-3", ["1-2", "3-3", "1-23"], "뒤에 쓴 b={3}이 펼친 props의 b를 덮어씁니다."),
  ],
  // 5단계 실전 패턴
  [
    o("loading이 false면 무엇이 보일까요?", 'function App() {\n  const loading = false;\n  return loading ? <p>로딩 중</p> : <p>목록</p>;\n}', "목록", ["로딩 중", "false", "로딩 중\n목록"], "삼항 연산자는 조건이 거짓이면 : 뒤의 값을 그립니다."),
    o("계산한 값은 어떻게 보일까요?", "function App() {\n  const prices = [3000, 4000, 5000];\n  const total = prices.reduce((sum, p) => sum + p, 0);\n  return <p>합계 {total.toLocaleString()}원</p>;\n}", "합계 12,000원", ["합계 12000원", "합계 300040005000원", "합계 0원"], "reduce로 더한 12000을 toLocaleString()이 세 자리마다 쉼표를 넣어 보여 줍니다."),
    o("배열을 직접 바꾸고 set하면 화면은 어떻게 될까요? (버튼 1번)", "function App() {\n  const [items, setItems] = useState([1, 2, 3]);\n  const add = () => {\n    items.push(4);\n    setItems(items);\n  };\n  return <button onClick={add}>{items.length}개</button>;\n}", "3개", ["4개", "1개", "0개"], "같은 배열을 다시 넣으면 React는 바뀐 게 없다고 보고 다시 그리지 않습니다. [...items, 4]처럼 새 배열을 넘겨야 해요."),
    o("번호를 붙여 목록을 그리면 무엇이 보일까요?", 'function App() {\n  const list = ["사과", "배"];\n  return (\n    <ol>\n      {list.map((fruit, i) => <li key={i}>{i + 1}. {fruit}</li>)}\n    </ol>\n  );\n}', "1. 사과\n2. 배", ["0. 사과\n1. 배", "사과\n배", "1. 배\n2. 사과"], "map의 두 번째 인자 i는 0부터 시작하므로 i + 1로 번호를 1부터 보여 줍니다."),
  ],
];
