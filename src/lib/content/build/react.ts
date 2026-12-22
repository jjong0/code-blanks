import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const reactBuilds: Build[][] = [
  // 1단계 JSX와 컴포넌트
  [
    b("\"안녕\"을 h1로 보여 주는 컴포넌트 Hello를 만드세요", "function¦ Hello()¦ {¦\n  return¦ <h1>안녕</h1>¦;¦\n}", ["render", "<H1>안녕</H1>", "print"], "컴포넌트는 대문자로 시작하는 함수이고, 화면에 그릴 JSX를 return 합니다."),
    b("name prop을 받아 인사하는 Greet 컴포넌트를 만드세요", "function¦ Greet(¦{ name }¦)¦ {¦\n  return <p>안녕, {name}</p>;¦\n}", ["(name)", "this.props", "{{ name }}"], "props는 객체 하나로 들어오므로 { name } 으로 꺼냅니다."),
    b("카드 모양 div를 만들고 CSS 클래스 card를 붙이세요", '<div¦ className¦=¦"card"¦>¦</div>', ["class", "style", "{card}"], "JSX에서는 class 대신 className을 씁니다."),
    b("items 배열을 li 목록으로 그리세요", "items¦.map(¦item =>¦\n  <li key={item.id}>{item.name}</li>¦\n)", [".forEach(", ".filter(", "<li>{item.name}</li>"], "목록은 map()으로 JSX를 만들고, 각 항목에 key를 줍니다."),
  ],
  // 2단계 상태와 이벤트
  [
    b("0에서 시작하는 상태 count를 만드세요", "const¦ [count, setCount]¦ =¦ useState(¦0¦);", ["{count, setCount}", "useEffect(", "useRef("], "useState는 [값, 바꾸는 함수] 배열을 돌려줍니다."),
    b("버튼을 누르면 count를 1 늘리세요", "<button¦\n  onClick¦={() =>¦ setCount(c => c + 1)¦\n}>+1</button>", ["onclick", "count++", "onPress"], "React 이벤트 속성은 onClick처럼 camelCase이고, 상태는 set 함수로 바꿉니다."),
    b("입력값을 text 상태와 연결하세요", "<input¦\n  value={text}¦\n  onChange¦={e => setText(e.target.value)}¦\n/>", ["onInput={text}", "value=text", "e.value"], "value와 onChange를 함께 쓰면 입력창이 상태를 따라갑니다 (제어 컴포넌트)."),
    b("폼을 보낼 때 페이지가 새로고침되지 않게 하세요", "function¦ handleSubmit(e)¦ {¦\n  e.preventDefault();¦\n}", ["e.stopPropagation();", "return false;", "e.cancel();"], "preventDefault()는 폼 제출 같은 브라우저 기본 동작을 막습니다."),
  ],
  // 3단계 이펙트와 참조
  [
    b("처음 그려질 때 한 번만 데이터를 불러오세요", "useEffect(¦() => {¦\n  load();¦\n}¦, []¦);", ["useState(", ", [load()]", "useMemo("], "의존성 배열이 빈 [] 이면 처음 한 번만 실행됩니다."),
    b("id가 바뀔 때마다 사용자를 다시 불러오세요", "useEffect(¦() => {¦\n  loadUser(id);¦\n}¦, [id]¦);", [", []", ", id", "useCallback("], "의존성 배열에 id를 넣으면 id가 바뀔 때마다 다시 실행됩니다."),
    b("입력창을 가리키는 ref를 만들어 연결하세요", "const¦ inputRef¦ =¦ useRef(null)¦;¦\n<input ref={inputRef} />", ["useState(null)", "id={inputRef}", "createRef"], "useRef로 만든 객체를 ref 속성에 넣으면 .current로 그 요소를 씁니다."),
    b("1초마다 tick을 부르고, 사라질 때 멈추세요", "useEffect(() => {¦\n  const t = setInterval(tick, 1000);¦\n  return¦ () => clearInterval(t);¦\n}, []);", ["clearTimeout(t)", "unmount", "return clearInterval;"], "이펙트에서 함수를 return 하면 컴포넌트가 사라질 때 정리(cleanup)로 실행됩니다."),
  ],
  // 4단계 구조와 재사용
  [
    b("감싼 내용을 그대로 보여 주는 Card 컴포넌트를 만드세요", "function¦ Card(¦{ children }¦)¦ {¦\n  return <div className=\"card\">{children}</div>;¦\n}", ["{ content }", "props.inner", "<slot />"], "컴포넌트 태그 사이에 넣은 내용은 children prop으로 들어옵니다."),
    b("테마 값을 나눠 줄 컨텍스트를 만드세요", 'const¦ ThemeContext¦ =¦ createContext(¦"light"¦);', ["useContext(", "new Context(", "createStore("], "createContext(기본값)으로 컨텍스트를 만들고 Provider로 값을 내려 줍니다."),
    b("컨텍스트에서 테마 값을 꺼내세요", "const¦ theme¦ =¦ useContext(¦ThemeContext¦);", ["useState(", "ThemeContext.value", "useRef("], "useContext()에 컨텍스트를 넣으면 가장 가까운 Provider의 값을 읽습니다."),
    b("여러 요소를 감싸는 빈 태그로 돌려주세요", "return¦ (¦\n  <>¦\n    <h1>제목</h1>¦\n    <p>본문</p>¦\n  </>¦\n);", ["<div>", "</div>", "<Fragment"], "<> </> 는 Fragment로, 화면에 요소를 더하지 않고 여러 요소를 묶습니다."),
  ],
  // 5단계 실전 패턴
  [
    b("로그인했을 때만 환영 문구를 보여 주세요", "{¦user¦ &&¦ <p>환영해요</p>¦}", ["||", "?", "if"], "조건 && JSX 는 조건이 참일 때만 그립니다."),
    b("loading이면 \"로딩 중\", 아니면 목록을 보여 주세요", "{¦loading¦\n  ?¦ <p>로딩 중</p>¦\n  :¦ <List />¦\n}", ["&&", "||", "else"], "삼항 연산자 조건 ? A : B 로 둘 중 하나를 그립니다."),
    b("items가 바뀔 때만 합계를 다시 계산하세요", "const¦ total¦ =¦ useMemo(¦() => sum(items)¦, [items]¦);", ["useEffect(", "useCallback(", ", []"], "useMemo는 의존성이 바뀔 때만 계산을 다시 하고 결과를 기억합니다."),
    b("상태를 바꿔 목록에 새 항목을 추가하세요", "setItems(¦prev =>¦ [...prev, item]¦);", ["prev.push(item)", "items.push(item)", "[item, prev]"], "상태 배열은 직접 바꾸지 말고 새 배열을 만들어 넘겨야 다시 그려집니다."),
  ],
];
