import { q, type Language } from "./q";

export const react: Language = {
  name: "React",
  ext: "jsx",
  file: "App.jsx",
  color: "#0b8fc4",
  topics: "JSX부터 훅, 실전 패턴까지",
  tiers: [
    {
      title: "JSX와 컴포넌트",
      questions: [
        q("div에 CSS 클래스 card를 붙이세요", '<div @@0@@="card">내용</div>', ["className"], ["className", "class", "style", "css"], "JSX에서는 class 대신 className을 씁니다. class는 JavaScript 예약어이기 때문이에요."),
        q("JSX 안에 name 값을 보여 주세요", "<p>안녕, @@0@@name@@1@@</p>", ["{", "}"], ["{", "}", "${", "(", ")"], "JSX 안의 JavaScript 값은 중괄호 { } 로 감쌉니다."),
        q("부모가 넘긴 값을 받아 쓰세요", "function Hello(@@0@@) {\n  return <p>{props.name}</p>;\n}", ["props"], ["props", "this", "state", "args"], "컴포넌트는 부모가 넘긴 속성을 props 객체 하나로 받습니다."),
        q("여분의 태그 없이 두 요소를 함께 돌려주세요", "return (\n  @@0@@\n    <h1>제목</h1>\n    <p>본문</p>\n  @@1@@\n);", ["<>", "</>"], ["<>", "</>", "[", "]"], "<> </> (Fragment)는 DOM에 아무것도 남기지 않고 여러 요소를 묶습니다."),
        q("버튼을 누르면 handleClick을 실행하세요", "<button @@0@@={handleClick}>저장</button>", ["onClick"], ["onClick", "onclick", "onPress", "click"], "React 이벤트 이름은 camelCase입니다: onClick, onChange…"),
        q("로그인했을 때만 Profile을 보여 주세요", "{isLoggedIn @@0@@ <Profile />}", ["&&"], ["&&", "||", "?", "??"], "조건 && 요소 는 조건이 참일 때만 요소를 그립니다."),
      ],
    },
    {
      title: "상태와 이벤트",
      questions: [
        q("카운터 상태를 만들고, 버튼을 누르면 1 올리세요", "const [count, setCount] = @@0@@(0);\n\n<button onClick={() => @@1@@(count + 1)}>\n  {count}\n</button>", ["useState", "setCount"], ["useState", "useEffect", "setCount", "count"], "useState는 [값, 바꾸는 함수]를 돌려줍니다. 값을 바꿀 땐 setter를 부릅니다."),
        q("입력할 때마다 text 상태를 갱신하세요", "<input\n  value={text}\n  @@0@@={e => setText(e.target.@@1@@)}\n/>", ["onChange", "value"], ["onChange", "onInput", "value", "text", "onClick"], "제어 컴포넌트는 onChange에서 e.target.value로 상태를 바꿉니다."),
        q("목록을 그릴 때 각 항목에 고유한 값을 붙이세요", "{items.map(item =>\n  <li @@0@@={item.id}>{item.name}</li>\n)}", ["key"], ["key", "id", "ref", "index"], "React는 key로 목록 항목을 구분합니다. 배열 인덱스보다 고유 id가 안전합니다."),
        q("이전 값을 받아 1 올리는 함수형 업데이트", "setCount(prev @@0@@ prev + 1);", ["=>"], ["=>", "->", ":", "="], "setter에 함수를 넘기면 가장 최신 값(prev)을 받아 계산할 수 있습니다."),
        q("폼 제출 시 페이지가 새로고침되지 않게 하세요", "function onSubmit(e) {\n  e.@@0@@();\n  save(form);\n}", ["preventDefault"], ["preventDefault", "stopPropagation", "cancel", "prevent"], "preventDefault는 브라우저 기본 동작(폼 전송, 새로고침)을 막습니다."),
        q("불러오는 중이면 Spinner, 아니면 List", "{loading @@0@@ <Spinner /> @@1@@ <List />}", ["?", ":"], ["?", ":", "&&", "||"], "둘 중 하나를 그릴 땐 삼항 연산자를 씁니다."),
      ],
    },
    {
      title: "이펙트와 참조",
      questions: [
        q("title이 바뀔 때마다 문서 제목을 바꾸세요", "@@0@@(() => {\n  document.title = title;\n}, [title]);", ["useEffect"], ["useEffect", "useMemo", "useState", "useRef"], "부수 효과는 useEffect에 넣고, 의존성 배열에 title을 넣으면 바뀔 때만 실행됩니다."),
        q("처음 화면에 나타날 때 한 번만 실행하세요", "useEffect(() => {\n  connect();\n}, @@0@@);", ["[]"], ["[]", "{}", "null", "()"], "빈 의존성 배열 [] 은 마운트될 때 한 번만 실행한다는 뜻입니다."),
        q("컴포넌트가 사라질 때 타이머를 정리하세요", "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  @@0@@ () => clearInterval(id);\n}, []);", ["return"], ["return", "cleanup", "finally", "yield"], "이펙트에서 돌려준 함수는 정리(cleanup) 함수로, 사라지거나 다시 실행되기 전에 불립니다."),
        q("입력창에 포커스를 주세요", "const inputRef = @@0@@(null);\n// ...\ninputRef.@@1@@.focus();", ["useRef", "current"], ["useRef", "useState", "current", "value", "ref"], "useRef가 돌려준 객체의 .current 에 실제 DOM 요소가 들어 있습니다."),
        q("items가 바뀔 때만 다시 정렬하세요", "const sorted = @@0@@(() => sortItems(items), [items]);", ["useMemo"], ["useMemo", "useEffect", "useCallback", "useRef"], "useMemo는 계산 결과를 기억해 두고, 의존성이 바뀔 때만 다시 계산합니다."),
        q("form이 바뀔 때만 새 함수를 만드세요", "const onSave = @@0@@(() => save(form), [form]);", ["useCallback"], ["useCallback", "useMemo", "useEffect", "useState"], "useCallback은 함수 자체를 기억합니다. 자식에게 넘기는 콜백에 유용해요."),
      ],
    },
    {
      title: "구조와 재사용",
      questions: [
        q("태그 사이에 넣은 내용을 그대로 보여 주세요", 'function Card({ @@0@@ }) {\n  return <div className="card">{children}</div>;\n}', ["children"], ["children", "props", "content", "slot"], "<Card>여기</Card> 처럼 태그 사이 내용은 children prop으로 들어옵니다."),
        q("테마를 전역으로 나눠 쓸 컨텍스트를 만드세요", 'const ThemeContext = @@0@@("light");', ["createContext"], ["createContext", "useContext", "Context", "createStore"], "createContext로 만들고, Provider로 값을 내려 줍니다."),
        q("가까운 Provider의 테마 값을 읽으세요", "const theme = @@0@@(ThemeContext);", ["useContext"], ["useContext", "useState", "useRef", "createContext"], "useContext는 가장 가까운 Provider의 value를 읽습니다."),
        q("데이터를 받아오는 커스텀 훅 이름을 고르세요", "function @@0@@(url) {\n  const [data, setData] = useState(null);\n  // ...\n  return data;\n}", ["useFetch"], ["useFetch", "fetchHook", "getFetch", "FetchData"], "커스텀 훅 이름은 반드시 use로 시작해야 React가 훅 규칙을 검사합니다."),
        q("리듀서로 상태를 관리하고 add 동작을 보내세요", 'const [state, dispatch] = @@0@@(reducer, initial);\ndispatch({ @@1@@: "add" });', ["useReducer", "type"], ["useReducer", "useState", "type", "action", "kind"], "useReducer는 [상태, dispatch]를 돌려주고, 보통 { type } 객체를 보냅니다."),
        q("props가 같으면 다시 그리지 않게 하세요", "export default @@0@@(ExpensiveList);", ["memo"], ["memo", "useMemo", "lazy", "pure"], "React.memo는 props가 바뀌지 않으면 이전 결과를 재사용합니다."),
      ],
    },
    {
      title: "실전 패턴",
      questions: [
        q("차트는 필요할 때 불러오고, 그동안 Spinner를 보여 주세요", 'const Chart = @@0@@(() => import("./Chart"));\n\n<@@1@@ fallback={<Spinner />}>\n  <Chart />\n</Suspense>', ["lazy", "Suspense"], ["lazy", "memo", "Suspense", "Loading", "Fragment"], "lazy로 코드를 나눠 불러오고, Suspense가 기다리는 동안 fallback을 보여 줍니다."),
        q("체크박스를 done 상태와 연결하세요", '<input\n  type="checkbox"\n  @@0@@={done}\n  onChange={e => setDone(e.target.checked)}\n/>', ["checked"], ["checked", "value", "selected", "done"], "체크박스의 제어 값은 value가 아니라 checked 입니다."),
        q("컴포넌트가 사라지면 요청을 취소하세요", "useEffect(() => {\n  const ctrl = new @@0@@();\n  fetch(url, { signal: ctrl.signal });\n  return () => ctrl.abort();\n}, [url]);", ["AbortController"], ["AbortController", "Controller", "AbortSignal", "Promise"], "AbortController의 signal을 넘기고, 정리할 때 abort()로 요청을 취소합니다."),
        q("기존 배열을 바꾸지 말고 새 할 일을 추가하세요", "setTodos([@@0@@todos, newTodo]);", ["..."], ["...", "*", "&", "+"], "상태는 직접 바꾸지(push) 말고, 펼쳐서 새 배열을 만듭니다."),
        q("id가 같은 할 일을 지우세요", "setTodos(todos.@@0@@(t => t.id !== id));", ["filter"], ["filter", "map", "splice", "remove"], "filter는 원본을 건드리지 않고 새 배열을 돌려줍니다. splice는 원본을 바꿉니다."),
        q("label과 input을 잇는 고유 id를 만드세요", 'const id = @@0@@();\n\n<label htmlFor={id}>이름</label>\n<input id={id} />', ["useId"], ["useId", "useRef", "useKey", "uuid"], "useId는 서버와 클라이언트에서 같은 고유 id를 만들어 줍니다."),
      ],
    },
  ],
};
