import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const reactBuilds: Build[][] = [
  // 1단계 JSX와 컴포넌트
  [
    b("\"안녕\"을 h1로 보여 주는 컴포넌트 Hello를 만드세요", "function¦ Hello()¦ {¦\n  return¦ <h1>안녕</h1>¦;¦\n}", ["render", "<H1>안녕</H1>", "print"], "컴포넌트는 대문자로 시작하는 함수이고, 화면에 그릴 JSX를 return 합니다."),
    b("카드 모양 div를 만들고 CSS 클래스 card를 붙이세요", '<div¦ className¦=¦"card"¦>¦</div>', ["class", "style", "{card}"], "JSX에서는 class 대신 className을 씁니다."),
    b("name prop을 받아 인사하는 Greet 컴포넌트를 만드세요", "function¦ Greet(¦{ name }¦)¦ {¦\n  return <p>안녕, {name}</p>;¦\n}", ["(name)", "this.props", "{{ name }}"], "props는 객체 하나로 들어오므로 { name } 으로 꺼냅니다."),
    b("items 배열을 li 목록으로 그리세요", "items¦.map(¦item =>¦\n  <li key={item.id}>{item.name}</li>¦\n)", [".forEach(", ".filter(", "<li>{item.name}</li>"], "목록은 map()으로 JSX를 만들고, 각 항목에 key를 줍니다."),
  ],
  // 2단계 상태와 이벤트
  [
    b("0에서 시작하는 상태 count를 만드세요", "const¦ [count, setCount]¦ =¦ useState(¦0¦);", ["{count, setCount}", "useEffect(", "useRef("], "useState는 [값, 바꾸는 함수] 배열을 돌려줍니다."),
    b("버튼을 누르면 count를 1 늘리세요", "<button¦\n  onClick¦={() =>¦ setCount(c => c + 1)¦\n}>+1</button>", ["onclick", "count++", "onPress"], "React 이벤트 속성은 onClick처럼 camelCase이고, 상태는 set 함수로 바꿉니다."),
    b("입력값을 text 상태와 연결하세요", "<input¦\n  value={text}¦\n  onChange¦={e => setText(e.target.value)}¦\n/>", ["onInput={text}", "value=text", "e.value"], "value와 onChange를 함께 쓰면 입력창이 상태를 따라갑니다 (제어 컴포넌트)."),
    b("todos를 key가 있는 li 목록으로 그리세요", "{todos.map((t) =>¦\n  <li¦ key={t.id}¦>¦{t.title}¦</li>¦\n)}", ["key={index}", "<ul", "{todos.title}"], "key에는 순서가 바뀌어도 그대로인 고유한 값을 씁니다."),
  ],
  // 3단계 이펙트와 참조
  [
    b("처음 그려질 때 한 번만 데이터를 불러오세요", "useEffect(¦() => {¦\n  load();¦\n}¦, []¦);", ["useState(", ", [load()]", "useMemo("], "의존성 배열이 빈 [] 이면 처음 한 번만 실행됩니다."),
    b("1초마다 tick을 부르고, 사라질 때 멈추세요", "useEffect(() => {¦\n  const t = setInterval(tick, 1000);¦\n  return¦ () => clearInterval(t);¦\n}, []);", ["clearTimeout(t)", "unmount", "return clearInterval;"], "이펙트에서 함수를 return 하면 컴포넌트가 사라질 때 정리(cleanup)로 실행됩니다."),
    b("입력창을 가리키는 ref를 만들어 연결하세요", "const¦ inputRef¦ =¦ useRef(null)¦;¦\n<input ref={inputRef} />", ["useState(null)", "id={inputRef}", "createRef"], "useRef로 만든 객체를 ref 속성에 넣으면 .current로 그 요소를 씁니다."),
    b("items가 바뀔 때만 다시 정렬하세요 (sortItems 사용)", "const sorted =¦ useMemo(¦\n  () =>¦ sortItems(items)¦,¦\n  [items]¦\n);", ["useEffect(", "[]", "[sorted]"], "useMemo는 배열의 값이 그대로면 지난 결과를 다시 씁니다."),
  ],
  // 4단계 구조와 재사용
  [
    b("감싼 내용을 그대로 보여 주는 Card 컴포넌트를 만드세요", "function¦ Card(¦{ children }¦)¦ {¦\n  return <div className=\"card\">{children}</div>;¦\n}", ["{ content }", "props.inner", "<slot />"], "컴포넌트 태그 사이에 넣은 내용은 children prop으로 들어옵니다."),
    b("컨텍스트에서 테마 값을 꺼내세요", "const¦ theme¦ =¦ useContext(¦ThemeContext¦);", ["useState(", "ThemeContext.value", "useRef("], "useContext()에 컨텍스트를 넣으면 가장 가까운 Provider의 값을 읽습니다."),
    b("켜짐 상태와 뒤집는 함수를 돌려주는 훅을 만드세요", "function useToggle()¦ {¦\n  const [on, setOn] = useState(false);¦\n  return [on, () => setOn((v) => !v)];¦\n}", ["function toggle()", "return <button />;", "useContext(false);"], "이름이 use로 시작하는 함수 안에서는 다른 훅을 쓸 수 있습니다."),
    b("root 요소에 App을 그리세요", 'createRoot(¦document.getElementById("root")¦)¦.render(¦<App />¦);', ["App", ".mount(", "useRef("], "앱이 시작되는 곳입니다. 보통 파일 하나에서 한 번만 해요."),
  ],
  // 5단계 실전 패턴
  [
    b("상태를 바꿔 목록에 새 항목을 추가하세요", "setItems(¦prev =>¦ [...prev, item]¦);", ["prev.push(item)", "items.push(item)", "[item, prev]"], "상태 배열은 직접 바꾸지 말고 새 배열을 만들어 넘겨야 다시 그려집니다."),
    b("제출하면 formAction을 실행하는 폼을 만드세요", '<form¦ action={formAction}¦>¦\n  <input name="title" />¦\n  <button>저장</button>¦\n</form>', ["onClick={formAction}", "action={formAction()}", '<input id="title" />'], "action에 함수를 넘기면 제출할 때 입력값이 담긴 FormData와 함께 실행됩니다."),
    b("loading이면 \"로딩 중\", 아니면 목록을 보여 주세요", "{¦loading¦\n  ?¦ <p>로딩 중</p>¦\n  :¦ <List />¦\n}", ["&&", "||", "else"], "삼항 연산자 조건 ? A : B 로 둘 중 하나를 그립니다."),
    b("useId로 만든 id로 이름표와 입력칸을 이으세요 (이름표 먼저)", '<label¦ htmlFor={id}¦>이메일</label>¦\n<input¦ id={id}¦ type="email" />', ["for={id}", "key={id}", "name={id}"], "htmlFor와 id가 같으면 이름표를 눌러도 입력칸이 선택됩니다."),
  ],
];
