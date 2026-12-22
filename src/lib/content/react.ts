import { q, type Language } from "./q";

export const react: Language = {
  name: "React",
  ext: "jsx",
  file: "App.jsx",
  color: "#0a7aa8",
  topics: "JSX부터 훅, 실전 패턴까지",
  tiers: [
    {
      title: "JSX와 컴포넌트",
      units: [
        ["JSX 기본", "값 넣기, 닫는 태그, 주석"],
        ["속성과 스타일", "className, style, onClick"],
        ["컴포넌트와 props", "만들고, 넘기고, 받기"],
        ["조건과 목록", "보일 때만, 여러 개 그리기"],
      ],
      questions: [
        // JSX 기본
        q("JSX 안에 name 값을 보여 주세요", "<p>안녕, @@0@@name@@1@@</p>", ["{", "}"], ["{", "}", "${", "(", ")"], "JSX 안의 JavaScript 값은 중괄호 { } 로 감쌉니다."),
        q("img 태그를 JSX에 맞게 닫으세요", "<img src={url} alt=\"로고\" @@0@@>", ["/"], ["/","</img","\\","!"], "JSX에서는 img, input, br 같은 빈 태그도 /> 로 닫아야 합니다."),
        q("여분의 태그 없이 두 요소를 함께 돌려주세요", "return (\n  @@0@@\n    <h1>제목</h1>\n    <p>본문</p>\n  @@1@@\n);", ["<>", "</>"], ["<>", "</>", "[", "]"], "<> </> (Fragment)는 DOM에 아무것도 남기지 않고 여러 요소를 묶습니다."),
        q("JSX 안에 주석을 남기세요", "<div>\n  {@@0@@ 나중에 광고 넣기 @@1@@}\n</div>", ["/*","*/"], ["/*","*/","<!--","-->","//"], "JSX 안의 주석은 { /* ... */ } 로 씁니다. HTML 주석은 동작하지 않습니다."),
        q("여러 줄 JSX를 return 하세요", "return @@0@@\n  <div>\n    <h1>제목</h1>\n  </div>\n@@1@@;", ["(",")"], ["(",")","{","}","["], "여러 줄 JSX는 괄호로 감싸야 return 뒤 줄바꿈에서 끝나지 않습니다."),
        // 속성과 스타일
        q("div에 CSS 클래스 card를 붙이세요", '<div @@0@@="card">내용</div>', ["className"], ["className", "class", "style", "css"], "JSX에서는 class 대신 className을 씁니다. class는 JavaScript 예약어이기 때문이에요."),
        q("글자를 빨간색으로 만드는 인라인 스타일", "<p style=@@0@@ color: \"red\" @@1@@>경고</p>", ["{{","}}"], ["{{","}}","{","}","\""], "바깥 { } 는 JSX 값 자리, 안쪽 { } 는 스타일 객체입니다. 그래서 {{ }} 가 됩니다."),
        q("label을 email 입력칸과 연결하세요", "<label @@0@@=\"email\">이메일</label>\n<input id=\"email\" />", ["htmlFor"], ["htmlFor","for","labelFor","htmlfor"], "for는 JavaScript 예약어라서 JSX에서는 htmlFor로 씁니다. class 대신 className과 같은 이유입니다."),
        q("버튼을 누를 수 없게 하세요", "<button @@0@@>저장</button>", ["disabled"], ["disabled","disable","readonly","off"], "값 없이 disabled만 쓰면 disabled={true} 와 같습니다."),
        q("버튼을 누르면 handleClick을 실행하세요", "<button @@0@@={handleClick}>저장</button>", ["onClick"], ["onClick", "onclick", "onPress", "click"], "React 이벤트 이름은 camelCase입니다: onClick, onChange…"),
        // 컴포넌트와 props
        q("컴포넌트 이름을 알맞게 지으세요", "function @@0@@() {\n  return <h1>안녕</h1>;\n}", ["Hello"], ["Hello","hello","hello-world","_hello"], "컴포넌트 이름은 대문자로 시작해야 합니다. 소문자면 HTML 태그로 여겨집니다."),
        q("Greeting 컴포넌트에 name을 넘겨 쓰세요", "<@@0@@ name=\"민수\" @@1@@>", ["Greeting","/"], ["Greeting","greeting","/","\\"], "자식이 없는 컴포넌트는 <Greeting /> 처럼 스스로 닫습니다."),
        q("부모가 넘긴 값을 받아 쓰세요", "function Hello(@@0@@) {\n  return <p>{props.name}</p>;\n}", ["props"], ["props", "this", "state", "args"], "컴포넌트는 부모가 넘긴 속성을 props 객체 하나로 받습니다."),
        q("props에서 src와 size를 바로 꺼내세요", "function Avatar(@@0@@ src, size @@1@@) {\n  return <img src={src} width={size} />;\n}", ["{","}"], ["{","}","[","]","("], "props는 객체이므로 { } 로 구조 분해합니다."),
        q("size를 넘기지 않으면 \"md\"를 쓰세요", "function Button({ size @@0@@ \"md\" }) {\n  return <button className={size}>확인</button>;\n}", ["="], ["=",":","??","||"], "props 구조 분해에서 = 로 기본값을 줍니다."),
        // 조건과 목록
        q("로그인했을 때만 Profile을 보여 주세요", "{isLoggedIn @@0@@ <Profile />}", ["&&"], ["&&", "||", "?", "??"], "조건 && 요소 는 조건이 참일 때만 요소를 그립니다."),
        q("닫혀 있으면 아무것도 그리지 마세요", "function Modal({ open }) {\n  if (!open) return @@0@@;\n  return <div className=\"modal\" />;\n}", ["null"], ["null","none","void","empty"], "컴포넌트가 null을 돌려주면 화면에 아무것도 그리지 않습니다."),
        q("끝낸 항목에만 done 클래스를 붙이세요", "<li className={done @@0@@ \"done\" @@1@@ \"\"}>{text}</li>", ["?",":"], ["?",":","&&","||","??"], "조건 ? 참일 때 : 거짓일 때 로 클래스를 골라 넣습니다."),
        q("과일 배열을 li 목록으로 그리세요", "<ul>\n  {fruits.@@0@@((f) => <li key={f}>{f}</li>)}\n</ul>", ["map"], ["map","forEach","filter","each"], "map은 JSX 배열을 돌려주므로 화면에 그려집니다. forEach는 아무것도 돌려주지 않습니다."),
        q("감싸는 태그 없이 key를 붙여 묶으세요", "{items.map((item) => (\n  <@@0@@ key={item.id}>\n    <dt>{item.term}</dt>\n    <dd>{item.desc}</dd>\n  </Fragment>\n))}", ["Fragment"], ["Fragment","Frag","Group","Wrapper"], "빈 태그 <> 에는 key를 붙일 수 없습니다. key가 필요하면 Fragment를 씁니다."),
      ],
    },
    {
      title: "상태와 이벤트",
      units: [
        ["상태 만들기", "useState와 업데이트 함수"],
        ["이벤트 다루기", "마우스, 키보드, 기본 동작 막기"],
        ["입력칸과 폼", "입력값을 상태와 연결하기"],
        ["상태로 화면 그리기", "목록과 객체 상태 바꾸기"],
      ],
      questions: [
        // 상태 만들기
        q("카운터 상태를 만들고, 버튼을 누르면 1 올리세요", "const [count, setCount] = @@0@@(0);\n\n<button onClick={() => @@1@@(count + 1)}>\n  {count}\n</button>", ["useState", "setCount"], ["useState", "useEffect", "setCount", "count"], "useState는 [값, 바꾸는 함수]를 돌려줍니다. 값을 바꿀 땐 setter를 부릅니다."),
        q("이전 값을 받아 1 올리는 함수형 업데이트", "setCount(prev @@0@@ prev + 1);", ["=>"], ["=>", "->", ":", "="], "setter에 함수를 넘기면 가장 최신 값(prev)을 받아 계산할 수 있습니다."),
        q("열림 상태를 반대로 바꾸세요", "setOpen((o) => @@0@@o);", ["!"], ["!","-","~","not"], "! 로 true/false를 뒤집습니다. 이전 값으로 계산하니 함수형 업데이트를 씁니다."),
        q("처음 한 번만 load()로 초기값을 계산하세요", "const [items] = useState(@@0@@ => load());", ["()"], ["()","[]","{}","<>"], "useState에 함수를 넘기면 첫 렌더에서만 실행됩니다. useState(load()) 는 매번 load를 부릅니다."),
        q("남은 할 일 개수는 상태 대신 계산하세요", "const left = todos.@@0@@((t) => !t.done).length;", ["filter"], ["filter","map","find","some"], "다른 상태에서 계산되는 값은 상태로 따로 두지 말고 그릴 때 계산합니다."),
        // 이벤트 다루기
        q("마우스를 올리면 hover를 켜세요", "<div @@0@@={() => setHover(true)}>카드</div>", ["onMouseEnter"], ["onMouseEnter","onHover","onMouseIn","onEnter"], "마우스가 들어오면 onMouseEnter, 나가면 onMouseLeave입니다."),
        q("입력칸에서 포커스가 빠지면 검사하세요", "<input @@0@@={validate} />", ["onBlur"], ["onBlur","onLeave","onUnfocus","onExit"], "포커스를 얻으면 onFocus, 잃으면 onBlur입니다."),
        q("Enter를 누르면 보내세요", "<input onKeyDown={(e) => e.@@0@@ === \"Enter\" && send()} />", ["key"], ["key","keyCode","which","value"], "e.key는 \"Enter\", \"a\" 같은 키 이름입니다. keyCode와 which는 오래된 숫자 방식입니다."),
        q("부모로 클릭이 전달되지 않게 하세요", "<button onClick={(e) => {\n  e.@@0@@();\n  like();\n}}>좋아요</button>", ["stopPropagation"], ["stopPropagation","preventDefault","stop","cancel"], "stopPropagation은 이벤트가 부모로 올라가는 것을 막습니다. preventDefault는 브라우저 기본 동작을 막습니다."),
        q("폼 제출 시 페이지가 새로고침되지 않게 하세요", "function onSubmit(e) {\n  e.@@0@@();\n  save(form);\n}", ["preventDefault"], ["preventDefault", "stopPropagation", "cancel", "prevent"], "preventDefault는 브라우저 기본 동작(폼 전송, 새로고침)을 막습니다."),
        // 입력칸과 폼
        q("입력칸에 text 상태를 보여 주세요", "<input @@0@@={text} onChange={(e) => setText(e.target.value)} />", ["value"], ["value","text","defaultValue","data"], "value와 onChange를 함께 쓰면 상태가 입력칸을 제어합니다."),
        q("입력할 때마다 text 상태를 갱신하세요", "<input\n  value={text}\n  @@0@@={e => setText(e.target.@@1@@)}\n/>", ["onChange", "value"], ["onChange", "onInput", "value", "text", "onClick"], "제어 컴포넌트는 onChange에서 e.target.value로 상태를 바꿉니다."),
        q("입력값을 숫자로 바꿔 저장하세요", "<input type=\"number\" onChange={(e) => setAge(@@0@@(e.target.value))} />", ["Number"], ["Number","int","parseNumber","toNumber"], "input의 value는 type이 number여도 항상 문자열입니다."),
        q("선택이 바뀌면 lang을 바꾸세요", "<select value={lang} @@0@@={(e) => setLang(e.target.value)}>\n  <option value=\"ko\">한국어</option>\n</select>", ["onChange"], ["onChange","onSelect","onPick","onChoose"], "select도 input처럼 onChange로 값 변경을 받습니다."),
        q("폼을 제출하면 handleSubmit을 실행하세요", "<form @@0@@={handleSubmit}>\n  <button>보내기</button>\n</form>", ["onSubmit"], ["onSubmit","onSend","onPost","submit"], "버튼의 onClick보다 form의 onSubmit이 Enter 제출까지 함께 처리합니다."),
        // 상태로 화면 그리기
        q("불러오는 중이면 Spinner, 아니면 List", "{loading @@0@@ <Spinner /> @@1@@ <List />}", ["?", ":"], ["?", ":", "&&", "||"], "둘 중 하나를 그릴 땐 삼항 연산자를 씁니다."),
        q("목록을 그릴 때 각 항목에 고유한 값을 붙이세요", "{items.map(item =>\n  <li @@0@@={item.id}>{item.name}</li>\n)}", ["key"], ["key", "id", "ref", "index"], "React는 key로 목록 항목을 구분합니다. 배열 인덱스보다 고유 id가 안전합니다."),
        q("id가 같은 할 일만 완료로 바꾸세요", "setTodos(todos.@@0@@((t) => t.id === id ? { ...t, done: true } : t));", ["map"], ["map","filter","forEach","find"], "map으로 새 배열을 만들고, 바꿀 항목만 새 객체로 교체합니다."),
        q("폼 객체에서 name만 바꾸세요", "setForm({ @@0@@form, name: e.target.value });", ["..."], ["...","*","&","+"], "상태 객체는 직접 고치지 말고 ...로 복사한 뒤 바꿀 속성만 덮어씁니다."),
        q("userId가 바뀌면 Profile 상태를 처음부터 시작하세요", "<Profile @@0@@={userId} />", ["key"], ["key","id","reset","ref"], "key가 바뀌면 React는 새 컴포넌트로 보고 상태를 초기화합니다."),
      ],
    },
    {
      title: "이펙트와 참조",
      units: [
        ["이펙트 실행하기", "언제 실행할지 정하기"],
        ["정리와 구독", "타이머와 이벤트 치우기"],
        ["ref로 붙잡기", "요소와 값을 기억하기"],
        ["빠르게 반응하기", "useMemo, 급하지 않은 업데이트"],
      ],
      questions: [
        // 이펙트 실행하기
        q("처음 화면에 나타날 때 한 번만 실행하세요", "useEffect(() => {\n  connect();\n}, @@0@@);", ["[]"], ["[]", "{}", "null", "()"], "빈 의존성 배열 [] 은 마운트될 때 한 번만 실행한다는 뜻입니다."),
        q("title이 바뀔 때마다 문서 제목을 바꾸세요", "@@0@@(() => {\n  document.title = title;\n}, [title]);", ["useEffect"], ["useEffect", "useMemo", "useState", "useRef"], "부수 효과는 useEffect에 넣고, 의존성 배열에 title을 넣으면 바뀔 때만 실행됩니다."),
        q("query나 page가 바뀌면 다시 검색하세요", "useEffect(() => {\n  search(query, page);\n}, @@0@@query, page@@1@@);", ["[","]"], ["[","]","(",")","{"], "의존성 배열에 이펙트가 쓰는 값을 모두 넣습니다."),
        q("이펙트 안에서 await를 쓰세요", "useEffect(() => {\n  @@0@@ function load() {\n    setData(await getData());\n  }\n  load();\n}, []);", ["async"], ["async","await","function*","defer"], "useEffect에 넘기는 함수 자체는 async일 수 없어서, 안에 async 함수를 만들어 부릅니다."),
        q("화면에 그리기 전에 상자 높이를 재세요", "@@0@@(() => {\n  setHeight(box.current.offsetHeight);\n}, []);", ["useLayoutEffect"], ["useLayoutEffect","useEffect","useMeasure","useLayout"], "useLayoutEffect는 그리기 전에 실행되어 깜빡임 없이 크기를 반영할 수 있습니다. 대부분은 useEffect면 충분합니다."),
        // 정리와 구독
        q("컴포넌트가 사라질 때 타이머를 정리하세요", "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  @@0@@ () => clearInterval(id);\n}, []);", ["return"], ["return", "cleanup", "finally", "yield"], "이펙트에서 돌려준 함수는 정리(cleanup) 함수로, 사라지거나 다시 실행되기 전에 불립니다."),
        q("창 크기 이벤트를 정리하세요", "useEffect(() => {\n  window.addEventListener(\"resize\", onResize);\n  return () => window.@@0@@(\"resize\", onResize);\n}, []);", ["removeEventListener"], ["removeEventListener","offEventListener","removeListener","off"], "정리 함수에서 같은 함수로 removeEventListener를 불러야 리스너가 쌓이지 않습니다."),
        q("늦게 도착한 옛 응답은 무시하세요", "useEffect(() => {\n  let ignore = false;\n  fetchUser(id).then((u) => { if (!ignore) setUser(u); });\n  return () => { ignore = @@0@@; };\n}, [id]);", ["true"], ["true","false","null","0"], "id가 바뀌면 정리 함수가 ignore를 true로 바꿔 이전 요청의 결과를 버립니다."),
        q("브라우저의 온라인 상태를 구독하세요", "const online = @@0@@(subscribe, () => navigator.onLine);", ["useSyncExternalStore"], ["useSyncExternalStore","useEffect","useExternal","useStore"], "React 바깥의 값을 구독할 때는 useSyncExternalStore가 안전합니다."),
        q("이펙트에서 최신 count를 읽되 다시 실행되지는 않게 하세요", "const onTick = @@0@@(() => log(count));\nuseEffect(() => {\n  const id = setInterval(onTick, 1000);\n  return () => clearInterval(id);\n}, []);", ["useEffectEvent"], ["useEffectEvent","useCallback","useEvent","useMemo"], "useEffectEvent로 만든 함수는 항상 최신 값을 읽지만 의존성에 넣지 않아도 됩니다."),
        // ref로 붙잡기
        q("렌더와 상관없이 값을 기억할 상자를 만드세요", "const renders = @@0@@(0);", ["useRef"], ["useRef","useState","useMemo","useCallback"], "useRef 값은 바뀌어도 다시 그리지 않습니다. 화면에 보일 값은 useState."),
        q("ref에 담긴 값을 1 올리세요", "countRef.@@0@@ += 1;", ["current"], ["current","value","ref","now"], "ref의 실제 값은 .current에 들어 있습니다."),
        q("입력창에 포커스를 주세요", "const inputRef = @@0@@(null);\n// ...\ninputRef.@@1@@.focus();", ["useRef", "current"], ["useRef", "useState", "current", "value", "ref"], "useRef가 돌려준 객체의 .current 에 실제 DOM 요소가 들어 있습니다."),
        q("새 메시지로 부드럽게 스크롤하세요", "endRef.current.@@0@@({ behavior: \"smooth\" });", ["scrollIntoView"], ["scrollIntoView","scrollTo","focus","scroll"], "scrollIntoView는 그 요소가 보이도록 화면을 움직입니다."),
        q("React 19: 부모가 넘긴 ref를 props로 받으세요", "function TextInput({ @@0@@ }) {\n  return <input ref={ref} />;\n}", ["ref"], ["ref","inputRef","current","forwardRef"], "React 19부터 함수 컴포넌트는 ref를 일반 props로 받습니다. forwardRef가 필요 없습니다."),
        // 빠르게 반응하기
        q("items가 바뀔 때만 다시 정렬하세요", "const sorted = @@0@@(() => sortItems(items), [items]);", ["useMemo"], ["useMemo", "useEffect", "useCallback", "useRef"], "useMemo는 계산 결과를 기억해 두고, 의존성이 바뀔 때만 다시 계산합니다."),
        q("form이 바뀔 때만 새 함수를 만드세요", "const onSave = @@0@@(() => save(form), [form]);", ["useCallback"], ["useCallback", "useMemo", "useEffect", "useState"], "useCallback은 함수 자체를 기억합니다. 자식에게 넘기는 콜백에 유용해요."),
        q("입력은 바로 보이고 무거운 목록은 늦게 따라오게 하세요", "const deferred = @@0@@(query);\nreturn <Results query={deferred} />;", ["useDeferredValue"], ["useDeferredValue","useDebounce","useMemo","useTransition"], "useDeferredValue는 급하지 않은 렌더를 뒤로 미뤄 입력이 끊기지 않게 합니다."),
        q("탭 전환을 급하지 않은 업데이트로 표시하세요", "const [isPending, startTransition] = @@0@@();", ["useTransition"], ["useTransition","useDeferredValue","usePending","useAsync"], "useTransition은 대기 상태와 startTransition 함수를 돌려줍니다."),
        q("급하지 않은 탭 변경을 감싸세요", 'const [isPending, startTransition] = useTransition();\n\n@@0@@(() => {\n  setTab("posts");\n});', ["startTransition"], ["startTransition", "isPending", "useEffect", "setTimeout"], "감싼 업데이트를 그리는 동안에도 클릭과 입력은 바로 반응합니다."),
      ],
    },
    {
      title: "구조와 재사용",
      units: [
        ["컴포넌트 조립하기", "children과 props 넘기기"],
        ["컨텍스트", "멀리 있는 컴포넌트와 나누기"],
        ["커스텀 훅과 리듀서", "상태 로직을 따로 빼기"],
        ["앱 띄우고 지키기", "시작점, 에러 화면, memo"],
      ],
      questions: [
        // 컴포넌트 조립하기
        q("태그 사이에 넣은 내용을 그대로 보여 주세요", 'function Card({ @@0@@ }) {\n  return <div className="card">{children}</div>;\n}', ["children"], ["children", "props", "content", "slot"], "<Card>여기</Card> 처럼 태그 사이 내용은 children prop으로 들어옵니다."),
        q("나머지 props를 button에 그대로 넘기세요", "function Button({ variant, ...rest }) {\n  return <button className={variant} {@@0@@rest} />;\n}", ["..."], ["...","*","&","@"], "JSX에서 {...객체} 로 속성을 한꺼번에 펼쳐 넣습니다."),
        q("옆 메뉴 자리에 넣을 요소를 props로 받으세요", "function Layout({ @@0@@, children }) {\n  return (\n    <div>\n      <aside>{sidebar}</aside>\n      <main>{@@1@@}</main>\n    </div>\n  );\n}", ["sidebar", "children"], ["sidebar", "children", "aside", "props"], "JSX도 값이라 <Layout sidebar={<Menu />}>처럼 props로 넘길 수 있습니다."),
        q("넘겨받은 icon 컴포넌트를 그리세요", "function Card({ icon: @@0@@ }) {\n  return <Icon />;\n}", ["Icon"], ["Icon","icon","ICON","<Icon>"], "JSX로 그리려면 대문자 이름이어야 해서, 구조 분해할 때 Icon으로 이름을 바꿉니다."),
        q("모달을 body 바로 아래에 그리세요", "return @@0@@(<Modal />, document.body);", ["createPortal"], ["createPortal","render","portal","mount"], "createPortal은 컴포넌트 트리는 유지하면서 DOM의 다른 곳에 그립니다."),
        // 컨텍스트
        q("테마를 전역으로 나눠 쓸 컨텍스트를 만드세요", 'const ThemeContext = @@0@@("light");', ["createContext"], ["createContext", "useContext", "Context", "createStore"], "createContext로 만들고, Provider로 값을 내려 줍니다."),
        q("Provider가 없을 때 \"light\"를 쓰게 하세요", "const ThemeContext = createContext(@@0@@);", [["\"light\"","'light'"]], ["\"light\"","light","null","default"], "createContext의 인자는 위에 Provider가 없을 때 쓰이는 기본값입니다."),
        q("테마 컨텍스트에 dark 값을 내려 주세요", "<ThemeContext @@0@@=\"dark\">\n  <Page />\n</ThemeContext>", ["value"], ["value","theme","data","state"], "React 19부터는 <Context.Provider> 대신 <Context value={...}> 로 씁니다."),
        q("가까운 Provider의 테마 값을 읽으세요", "const theme = @@0@@(ThemeContext);", ["useContext"], ["useContext", "useState", "useRef", "createContext"], "useContext는 가장 가까운 Provider의 value를 읽습니다."),
        q("조건문 안에서도 컨텍스트를 읽으세요", "if (show) {\n  const theme = @@0@@(ThemeContext);\n}", ["use"], ["use","useContext","read","get"], "use는 다른 훅과 달리 조건문이나 반복문 안에서도 부를 수 있습니다."),
        // 커스텀 훅과 리듀서
        q("데이터를 받아오는 커스텀 훅 이름을 고르세요", "function @@0@@(url) {\n  const [data, setData] = useState(null);\n  // ...\n  return data;\n}", ["useFetch"], ["useFetch", "fetchHook", "getFetch", "FetchData"], "커스텀 훅 이름은 반드시 use로 시작해야 React가 훅 규칙을 검사합니다."),
        q("창 너비를 상태로 들고 있는 훅", "function useWindowWidth() {\n  const [w, setW] = @@0@@(window.innerWidth);\n  return w;\n}", ["useState"], ["useState","useRef","useMemo","state"], "커스텀 훅 안에서도 다른 훅을 자유롭게 씁니다."),
        q("켜고 끄는 커스텀 훅의 결과를 돌려주세요", "function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  @@0@@ [on, () => setOn((v) => !v)];\n}", ["return"], ["return","yield","export","emit"], "커스텀 훅은 일반 함수처럼 값을 return 합니다."),
        q("dispatch({ type: \"add\" }) 의 종류를 읽으세요", "function reducer(state, action) {\n  switch (action.@@0@@) {\n    case \"add\":\n      return [...state, action.item];\n  }\n}", ["type"], ["type","kind","name","action"], "dispatch에 넘긴 객체가 그대로 action이 됩니다."),
        q("리듀서로 상태를 관리하고 add 동작을 보내세요", 'const [state, dispatch] = @@0@@(reducer, initial);\ndispatch({ @@1@@: "add" });', ["useReducer", "type"], ["useReducer", "useState", "type", "action", "kind"], "useReducer는 [상태, dispatch]를 돌려주고, 보통 { type } 객체를 보냅니다."),
        // 앱 띄우고 지키기
        q("앱을 root 요소에 그리세요", "@@0@@(document.getElementById(\"root\")).render(<App />);", ["createRoot"], ["createRoot","render","mount","hydrate"], "React 18부터 react-dom/client의 createRoot로 시작합니다."),
        q("개발 중 실수를 더 일찍 알려 주는 감싸기", "<@@0@@>\n  <App />\n</StrictMode>", ["StrictMode"], ["StrictMode","Strict","DevMode","Debug"], "StrictMode는 개발할 때만 이펙트를 두 번 실행해 정리 누락을 찾아 줍니다."),
        q("오류가 나면 대체 화면 상태로 바꾸세요", "class ErrorBoundary extends Component {\n  static @@0@@(error) {\n    return { hasError: true };\n  }\n}", ["getDerivedStateFromError"], ["getDerivedStateFromError","componentDidCatch","onError","catchError"], "오류 경계는 아직 클래스로만 만들 수 있습니다. 상태를 바꾸는 건 getDerivedStateFromError, 기록은 componentDidCatch."),
        q("props가 같으면 다시 그리지 않게 하세요", "export default @@0@@(ExpensiveList);", ["memo"], ["memo", "useMemo", "lazy", "pure"], "React.memo는 props가 바뀌지 않으면 이전 결과를 재사용합니다."),
        q("숨겨도 상태가 남아 있게 하세요", "<Activity mode={visible ? \"visible\" : \"@@0@@\"}>\n  <Sidebar />\n</Activity>", ["hidden"], ["hidden","none","invisible","off"], "Activity의 mode가 hidden이면 화면에서 숨기고 이펙트는 멈추지만, 상태는 지우지 않고 유지합니다."),
      ],
    },
    {
      title: "실전 패턴",
      units: [
        ["목록 상태 바꾸기", "원본은 두고 추가, 삭제, 정렬"],
        ["폼 액션", "제출, 대기, 낙관적 업데이트"],
        ["불러오고 저장하기", "지연 로딩, 요청 취소, 저장"],
        ["누구나 쓰는 화면", "이름표, 체크박스, 문서 제목"],
      ],
      questions: [
        // 목록 상태 바꾸기
        q("기존 배열을 바꾸지 말고 새 할 일을 추가하세요", "setTodos([@@0@@todos, newTodo]);", ["..."], ["...", "*", "&", "+"], "상태는 직접 바꾸지(push) 말고, 펼쳐서 새 배열을 만듭니다."),
        q("id가 같은 할 일을 지우세요", "setTodos(todos.@@0@@(t => t.id !== id));", ["filter"], ["filter", "map", "splice", "remove"], "filter는 원본을 건드리지 않고 새 배열을 돌려줍니다. splice는 원본을 바꿉니다."),
        q("원본은 두고 가격순으로 정렬한 복사본을 만드세요", "const sorted = items.@@0@@((a, b) => a.price - b.price);", ["toSorted"], ["toSorted","sort","sorted","orderBy"], "sort는 원본 배열(=상태)을 바꿉니다. toSorted는 새 배열을 돌려줍니다."),
        q("순서가 바뀌어도 안전한 key를 쓰세요", "{todos.map((t) => <Todo key={t.@@0@@} todo={t} />)}", ["id"], ["id","index","i","name"], "배열 순서(index)를 key로 쓰면 정렬이나 삭제 때 상태가 엉뚱한 항목에 붙습니다."),
        q("목록이 비면 0이 화면에 찍히지 않게 하세요", "{items.length @@0@@ 0 && <List items={items} />}", [">"], [">","==","&","="], "items.length && ... 는 0일 때 0을 그대로 그립니다. 비교식으로 true/false를 만드세요."),
        // 폼 액션
        q("폼을 제출하면 formAction을 실행하세요", "<form @@0@@={formAction}>\n  <input name=\"title\" />\n</form>", ["action"], ["action","onSubmit","method","submit"], "React 19에서는 form의 action에 함수를 넘기면 FormData를 받아 실행합니다."),
        q("액션에서 title 입력값을 꺼내세요", "async function save(formData) {\n  const title = formData.@@0@@(\"title\");\n}", ["get"], ["get","read","value","find"], "FormData.get(이름) 으로 input의 name에 맞는 값을 꺼냅니다."),
        q("폼 액션의 결과와 대기 상태를 받으세요", "const [state, formAction, isPending] = @@0@@(saveAction, null);", ["useActionState"], ["useActionState","useFormState","useAction","useTransition"], "React 19의 useActionState는 [결과, 액션, 대기 중] 을 돌려줍니다. useFormState는 예전 이름입니다."),
        q("제출 버튼 안에서 전송 중인지 확인하세요", "function SubmitButton() {\n  const { @@0@@ } = useFormStatus();\n  return <button disabled={pending}>저장</button>;\n}", ["pending"], ["pending","loading","isPending","busy"], "useFormStatus는 감싸고 있는 form의 상태를 읽고, pending이 전송 중인지 알려 줍니다."),
        q("서버 응답 전에 새 할 일을 먼저 보여 주세요", "const [optimistic, addOptimistic] = @@0@@(todos, (state, t) => [...state, t]);", ["useOptimistic"], ["useOptimistic","useTransition","useReducer","usePending"], "useOptimistic은 요청이 끝나기 전에 결과를 미리 보여 주고, 끝나면 실제 값으로 바뀝니다."),
        // 불러오고 저장하기
        q("차트는 필요할 때 불러오고, 그동안 Spinner를 보여 주세요", 'const Chart = @@0@@(() => import("./Chart"));\n\n<@@1@@ fallback={<Spinner />}>\n  <Chart />\n</Suspense>', ["lazy", "Suspense"], ["lazy", "memo", "Suspense", "Loading", "Fragment"], "lazy로 코드를 나눠 불러오고, Suspense가 기다리는 동안 fallback을 보여 줍니다."),
        q("화면에 가까워지면 이미지를 불러오세요", "<img src={src} alt=\"\" loading=\"@@0@@\" />", ["lazy"], ["lazy","defer","async","later"], "loading=\"lazy\"는 이미지가 화면 근처에 올 때까지 다운로드를 미룹니다."),
        q("컴포넌트가 사라지면 요청을 취소하세요", "useEffect(() => {\n  const ctrl = new @@0@@();\n  fetch(url, { signal: ctrl.signal });\n  return () => ctrl.abort();\n}, [url]);", ["AbortController"], ["AbortController", "Controller", "AbortSignal", "Promise"], "AbortController의 signal을 넘기고, 정리할 때 abort()로 요청을 취소합니다."),
        q("타자를 멈추고 300ms 뒤에만 검색하세요", "useEffect(() => {\n  const t = setTimeout(() => search(q), 300);\n  return () => @@0@@(t);\n}, [q]);", ["clearTimeout"], ["clearTimeout","clearInterval","cancel","stop"], "글자가 바뀌면 이전 타이머를 지워서 마지막 입력만 검색합니다. 이것이 디바운스입니다."),
        q("todos가 바뀔 때마다 저장하세요", "useEffect(() => {\n  localStorage.setItem(\"todos\", JSON.stringify(todos));\n}, @@0@@);", ["[todos]"], ["[todos]","[]","todos","{todos}"], "[] 는 처음 한 번만, [todos] 는 todos가 바뀔 때마다 실행합니다."),
        // 누구나 쓰는 화면
        q("label과 input을 잇는 고유 id를 만드세요", 'const id = @@0@@();\n\n<label htmlFor={id}>이름</label>\n<input id={id} />', ["useId"], ["useId", "useRef", "useKey", "uuid"], "useId는 서버와 클라이언트에서 같은 고유 id를 만들어 줍니다."),
        q("아이콘만 있는 버튼에 읽을 이름을 붙이세요", "<button @@0@@=\"닫기\">\n  <XIcon />\n</button>", ["aria-label"], ["aria-label","title","alt","label"], "화면 낭독기는 aria-label을 버튼 이름으로 읽습니다."),
        q("체크박스를 done 상태와 연결하세요", '<input\n  type="checkbox"\n  @@0@@={done}\n  onChange={e => setDone(e.target.checked)}\n/>', ["checked"], ["checked", "value", "selected", "done"], "체크박스의 제어 값은 value가 아니라 checked 입니다."),
        q("상태 없이 기본값만 넣은 입력칸", "<input name=\"email\" @@0@@=\"hi@example.com\" />", ["defaultValue"], ["defaultValue","value","initial","placeholder"], "value만 쓰고 onChange가 없으면 입력이 막힙니다. 처음 값만 줄 때는 defaultValue."),
        q("React 19: 컴포넌트 안에서 문서 제목을 정하세요", "return (\n  <article>\n    <@@0@@>{post.title}</title>\n    <h1>{post.title}</h1>\n  </article>\n);", ["title"], ["title","Head","meta","h1"], "React 19는 컴포넌트 어디에서 쓴 <title>, <meta>도 문서 head로 옮겨 줍니다."),
      ],
    },
  ],
};
