import { q, type Language } from "./q";

export const java: Language = {
  name: "Java",
  ext: "java",
  file: "Main.java",
  color: "#d2412f",
  topics: "기본 문법부터 스트림까지",
  tiers: [
    {
      title: "변수와 출력",
      units: [
        ["프로그램과 출력", "main 메서드와 여러 가지 출력"],
        ["변수와 타입", "정수, 소수, 글자, 상수"],
        ["숫자 계산과 변환", "나머지, 형 변환, 반올림"],
        ["문자열 다루기", "길이, 자르기, 비교"],
      ],
      questions: [
        // 프로그램과 출력
        q("프로그램 시작점 main 메서드를 완성하세요", 'public @@0@@ void main(@@1@@[] args) {\n  System.out.println("Hello");\n}', ["static", "String"], ["static", "final", "String", "int", "void"], "main은 객체 없이 호출되므로 static이고, 인자는 String[] 입니다."),
        q("줄을 바꾸며 출력하세요", 'System.out.@@0@@("안녕");', ["println"], ["println", "log", "write", "echo"], "println은 출력 후 줄을 바꿉니다. print는 줄을 바꾸지 않아요."),
        q("줄을 바꾸지 않고 출력하세요", "System.out.@@0@@(\"이름: \");", ["print"], ["print","println","write","log"], "print는 줄을 바꾸지 않고, println은 출력 뒤에 줄을 바꿉니다."),
        q("형식에 맞춰 점수를 출력하세요", "System.out.@@0@@(\"%d점%n\", score);", ["printf"], ["printf","println","format","print"], "printf는 %d(정수), %s(문자열), %n(줄바꿈) 같은 형식 지정자를 씁니다."),
        q("여러 줄 주석을 쓰세요", "@@0@@ 이 부분은\n   실행되지 않아요 @@1@@", ["/*","*/"], ["/*","*/","#","<!--","-->"], "/* 와 */ 사이는 여러 줄 주석입니다. 한 줄은 // 입니다."),
        // 변수와 타입
        q("정수 기본형으로 나이를 선언하세요", "@@0@@ age = 20;", ["int"], ["int", "number", "integer", "num"], "정수 기본형은 int 입니다. 소수는 double."),
        q("소수점이 있는 가격을 선언하세요", "@@0@@ price = 3.5;", ["double"], ["double","float","real","decimal"], "소수는 보통 double을 씁니다. float에 넣으려면 3.5f 처럼 f를 붙여야 합니다."),
        q("한 글자를 담는 변수를 선언하세요", "@@0@@ grade = 'A';", ["char"], ["char","String","character","byte"], "작은따옴표 한 글자는 char, 큰따옴표 문자열은 String입니다."),
        q("참/거짓 변수를 선언하세요", "@@0@@ isOpen = true;", ["boolean"], ["boolean","bool","bit","logic"], "Java의 참/거짓 타입은 boolean입니다."),
        q("다시 바꿀 수 없는 상수를 만드세요", "@@0@@ int MAX = 100;", ["final"], ["final", "const", "static", "let"], "final 변수는 한 번만 값을 넣을 수 있습니다. const는 Java에서 쓰지 않는 예약어예요."),
        // 숫자 계산과 변환
        q("n이 짝수인지 구하세요", "boolean even = n @@0@@ 2 == 0;", ["%"], ["%","/","mod","&"], "% 는 나머지입니다. 2로 나눈 나머지가 0이면 짝수입니다."),
        q("3.9를 정수로 잘라 넣으세요", "int n = (@@0@@) 3.9; // 3", ["int"], ["int","Integer","double","long"], "(타입) 으로 강제 형 변환합니다. 소수점 아래는 반올림 없이 버려집니다."),
        q("2.5를 반올림해 3을 구하세요", "long r = Math.@@0@@(2.5);", ["round"], ["round", "floor", "abs", "fix"], "Math.round는 반올림, Math.floor는 내림입니다. double을 반올림하면 long이 나옵니다."),
        q("문자열 \"20\"을 int로 바꾸세요", "int age = Integer.@@0@@(\"20\");", [["parseInt","valueOf"]], ["parseInt","toInt","parse","fromString"], "Integer.parseInt는 문자열을 int로 바꿉니다. 숫자가 아니면 NumberFormatException이 납니다."),
        q("int 범위를 넘는 수를 long으로 쓰세요", "long big = 3000000000@@0@@;", [["L","l"]], ["L","N","D","F"], "숫자 뒤의 L은 long 리터럴입니다. 없으면 int로 읽혀 범위 초과 오류가 납니다."),
        // 문자열 다루기
        q("문자열 변수를 선언하세요", '@@0@@ name = "자바";', [["String", "var"]], ["String", "string", "str", "char"], "Java의 문자열 타입은 대문자로 시작하는 String 클래스입니다."),
        q("문자열의 글자 수를 구하세요", "int n = name.@@0@@();", ["length"], ["length","size","len","count"], "String은 length() 메서드, 배열은 괄호 없는 length 필드입니다."),
        q("앞에서 세 글자만 잘라내세요", "String first = word.@@0@@(0, 3);", ["substring"], ["substring","slice","substr","cut"], "substring(시작, 끝)은 끝 위치 바로 앞까지 자릅니다."),
        q("이름을 모두 대문자로 바꾸세요", "String loud = name.@@0@@();", ["toUpperCase"], ["toUpperCase","upper","toUpper","capitalize"], "toUpperCase는 새 문자열을 돌려줍니다. String은 바뀌지 않는(immutable) 객체입니다."),
        q("두 문자열의 내용이 같은지 비교하세요", "if (a.@@0@@(b)) {\n  System.out.println(\"같아요\");\n}", ["equals"], ["equals", "==", "same", "compare"], "== 는 같은 객체인지를 비교합니다. 문자열 내용은 equals로 비교하세요."),
      ],
    },
    {
      title: "조건과 반복",
      units: [
        ["조건으로 나누기", "if와 switch로 갈라지기"],
        ["비교와 논리", "&&, ||, 글자 비교"],
        ["for 반복", "횟수만큼, 요소마다 돌기"],
        ["while과 흐름 제어", "멈추고, 건너뛰고, 끝내기"],
      ],
      questions: [
        // 조건으로 나누기
        q("90점 이상은 A, 80점 이상은 B", "if (score >= 90) {\n  grade = \"A\";\n} @@0@@ @@1@@ (score >= 80) {\n  grade = \"B\";\n}", ["else","if"], ["else","if","elif","elseif"], "조건을 이어 검사할 때는 else if 를 씁니다."),
        q("60점 이상이면 합격, 아니면 불합격", 'String label = score >= 60 @@0@@ "합격" : "불합격";', ["?"], ["?", ":", "??", "if"], "삼항 연산자: 조건 ? 참일 때 : 거짓일 때"),
        q("요일에 따라 주말/평일을 출력하세요", '@@0@@ (day) {\n  case "SAT", "SUN" -> System.out.println("주말");\n  @@1@@ -> System.out.println("평일");\n}', ["switch", "default"], ["switch", "match", "default", "else", "case"], "switch의 나머지 경우는 default 입니다. 화살표(->) 형식은 break가 필요 없어요."),
        q("주말이면 '주말'을 고르세요 (새 switch)", "String type = switch (day) {\n  case \"SAT\", \"SUN\" @@0@@ \"주말\";\n  default -> \"평일\";\n};", ["->"], ["->","=>",":","=="], "Java 14부터 switch는 case 값 -> 결과 형태로 값을 돌려줄 수 있습니다. break가 필요 없습니다."),
        q("블록에서 switch의 값을 돌려주세요", "String type = switch (day) {\n  case \"SAT\", \"SUN\" -> \"주말\";\n  default -> {\n    log(day);\n    @@0@@ \"평일\";\n  }\n};", ["yield"], ["yield","return","break","give"], "switch 식의 블록 안에서 값을 돌려줄 때는 return이 아니라 yield를 씁니다."),
        // 비교와 논리
        q("n이 0이 아닐 때 실행하세요", "if (n @@0@@ 0) {\n  System.out.println(10 / n);\n}", ["!="], ["!=","<>","!==","=/="], "Java에서 같지 않다는 != 입니다. !== 는 JavaScript 문법입니다."),
        q("문자가 'a'인지 비교하세요", "char c = word.charAt(0);\nif (c @@0@@ 'a') {\n  System.out.println(\"a로 시작\");\n}", ["=="], ["==","=","equals","==="], "char 같은 기본형은 == 로 비교합니다. String 같은 객체는 equals를 씁니다."),
        q("성인이고 표가 있을 때만 입장", "if (age >= 20 @@0@@ hasTicket) {\n  enter();\n}", ["&&"], ["&&", "and", "&", "||"], "&& 는 둘 다 참일 때 참입니다. Java에는 and 키워드가 없어요."),
        q("관리자이거나 글쓴이면 허용하세요", "if (isAdmin @@0@@ isOwner) {\n  allow();\n}", ["||"], ["||","or","&&","OR"], "|| 는 둘 중 하나만 참이어도 참입니다."),
        q("비어 있지 않을 때만 처리하세요", "if (@@0@@list.isEmpty()) {\n  process(list);\n}", ["!"], ["!","not","~","-"], "! 는 boolean 값을 뒤집습니다."),
        // for 반복
        q("0부터 2까지 반복하세요", "for (int i = 0; i @@0@@ 3; i@@1@@) {\n  System.out.println(i);\n}", ["<", "++"], ["<", "<=", "++", "--", "+="], "i < 3 이면 0, 1, 2까지 돌고, i++ 로 1씩 늘립니다."),
        q("3, 2, 1 순서로 출력하세요", "for (int i = 3; i > 0; i@@0@@) {\n  System.out.println(i);\n}", ["--"], ["--","++","-1","=-"], "-- 는 1씩 줄입니다."),
        q("1부터 10까지 더하세요", "int sum = 0;\nfor (int i = 1; i @@0@@ 10; i++) {\n  sum @@1@@ i;\n}", ["<=","+="], ["<=","<","+=","=+","=="], "10까지 포함하려면 <=, 누적해서 더하기는 += 입니다."),
        q("배열 길이만큼 돌으세요", "for (int i = 0; i < arr.@@0@@; i++) {\n  System.out.println(arr[i]);\n}", ["length"], ["length","length()","size()","size"], "배열은 괄호 없는 length 필드, String은 length(), List는 size() 입니다."),
        q("이름을 한 줄에 하나씩 출력하세요", "for (String n @@0@@ names) {\n  System.out.@@1@@(n);\n}", [":", "println"], [":", "in", "of", "println", "print"], "향상된 for문은 콜론을 쓰고, println은 줄바꿈을 붙여 출력합니다."),
        // while과 흐름 제어
        q("n이 0보다 클 동안 반복하세요", "while (n @@0@@ 0) {\n  n--;\n}", [">"], [">", "<", "=>", "!="], "while (조건) 은 조건이 참인 동안 반복합니다."),
        q("한 번은 실행하고 n이 0보다 클 동안 반복", "@@0@@ {\n  n--;\n} @@1@@ (n > 0);", ["do","while"], ["do","while","repeat","until","loop"], "do-while은 조건을 나중에 검사하므로 최소 한 번 실행됩니다. 끝에 세미콜론을 붙입니다."),
        q("짝수는 건너뛰세요", "for (int n : nums) {\n  if (n % 2 == 0) @@0@@;\n  System.out.println(n);\n}", ["continue"], ["continue","break","skip","next"], "continue는 이번 반복의 나머지를 건너뜁니다."),
        q("음수를 만나면 반복을 끝내세요", "for (int n : nums) {\n  if (n < 0) @@0@@;\n  sum += n;\n}", ["break"], ["break","continue","exit","stop"], "break는 가장 가까운 반복문을 빠져나옵니다."),
        q("0으로 나누려 하면 메서드를 바로 끝내세요", "void divide(int a, int b) {\n  if (b == 0) @@0@@;\n  System.out.println(a / b);\n}", ["return"], ["return","break","exit","continue"], "void 메서드에서도 return; 으로 바로 끝낼 수 있습니다."),
      ],
    },
    {
      title: "클래스와 객체",
      units: [
        ["클래스와 객체", "필드, 생성자, record"],
        ["값 숨기고 지키기", "private, getter, setter"],
        ["상속과 다형성", "물려받고 다시 정의하기"],
        ["인터페이스와 enum", "약속을 정하고 구현하기"],
      ],
      questions: [
        // 클래스와 객체
        q("Dog 객체를 만드세요", 'Dog d = @@0@@ Dog("바둑이");', ["new"], ["new", "create", "make", "Dog"], "new 클래스이름(...) 으로 객체를 만듭니다."),
        q("생성자에서 필드에 값을 넣으세요", "public Dog(String name) {\n  @@0@@.name = name;\n}", ["this"], ["this", "self", "super", "my"], "this는 지금 만들어지는 객체 자신을 가리킵니다."),
        q("다른 생성자를 불러 (0, 0)으로 만드세요", "class Point {\n  Point() {\n    @@0@@(0, 0);\n  }\n  Point(int x, int y) { /* ... */ }\n}", ["this"], ["this","super","Point","new"], "this(...) 는 같은 클래스의 다른 생성자를 부릅니다."),
        q("모든 객체가 함께 쓰는 카운터 필드", "class User {\n  @@0@@ int count = 0;\n}", ["static"], ["static","final","shared","global"], "static 필드는 객체마다 따로 있지 않고 클래스에 하나만 있습니다."),
        q("x, y를 가진 불변 데이터 클래스를 한 줄로", "public @@0@@ Point(int x, int y) {}", ["record"], ["record","class","struct","data"], "record는 생성자, getter, equals, toString을 자동으로 만들어 줍니다."),
        // 값 숨기고 지키기
        q("클래스 밖에서 잔액을 직접 바꾸지 못하게 하세요", "@@0@@ int balance;", ["private"], ["private", "public", "static", "internal"], "private 필드는 같은 클래스 안에서만 접근할 수 있습니다."),
        q("name을 읽는 getter의 이름을 지으세요", "public String @@0@@() {\n  return name;\n}", ["getName"], ["getName","get_name","GetName","name_"], "Java의 getter는 get + 필드 이름(첫 글자 대문자) 관례를 씁니다."),
        q("값을 돌려주지 않는 setter", "public @@0@@ setAge(int age) {\n  this.age = age;\n}", ["void"], ["void","int","null","empty"], "돌려주는 값이 없는 메서드의 반환 타입은 void입니다."),
        q("자식 클래스에서는 쓸 수 있게 하세요", "class Unit {\n  @@0@@ int hp;\n}", ["protected"], ["protected","private","public","internal"], "protected는 같은 패키지와 자식 클래스에서 접근할 수 있습니다."),
        q("더 이상 상속하지 못하게 막으세요", "public @@0@@ class Money {\n  private final long amount;\n}", ["final"], ["final","static","const","closed"], "final 클래스는 상속할 수 없습니다. String도 final입니다."),
        // 상속과 다형성
        q("Dog가 Animal을 상속하게 하세요", "class Dog @@0@@ Animal {\n  void bark() {}\n}", ["extends"], ["extends", "implements", "inherits", ":"], "클래스 상속은 extends, 인터페이스 구현은 implements 입니다."),
        q("자식 생성자에서 부모 생성자를 부르세요", "class Dog extends Animal {\n  Dog(String name) {\n    @@0@@(name);\n  }\n}", ["super"], ["super","this","parent","base"], "super(...) 는 부모 생성자 호출이고, 생성자 첫 줄에 있어야 합니다."),
        q("부모의 toString을 다시 정의한다고 표시하세요", "@@0@@\npublic String toString() {\n  return name;\n}", ["@Override"], ["@Override", "@Overload", "override", "@Super"], "@Override를 붙이면 부모 메서드를 제대로 덮어쓰는지 컴파일러가 확인합니다."),
        q("부모 타입 Animal 변수에 Dog를 담으세요", "@@0@@ pet = new Dog();\npet.speak();", ["Animal"], ["Animal","Dog()","new","Pet"], "부모 타입 변수에 자식 객체를 담을 수 있고, speak는 Dog에서 다시 정의한 메서드가 실행됩니다(다형성)."),
        q("Circle이면 바로 c라는 이름으로 쓰세요", "if (shape instanceof Circle @@0@@) {\n  System.out.println(c.radius());\n}", ["c"], ["c","Circle","as c","(c)"], "Java 16부터 instanceof 뒤에 변수 이름을 쓰면 형 변환까지 한 번에 됩니다."),
        // 인터페이스와 enum
        q("날 수 있다는 약속을 정의하세요", "@@0@@ Flyable {\n  void fly();\n}", ["interface"], ["interface","class","abstract","trait"], "interface는 클래스가 구현해야 할 메서드 목록입니다."),
        q("Robot이 Runnable 인터페이스를 구현하게 하세요", "class Robot @@0@@ Runnable {\n  public void run() {}\n}", ["implements"], ["implements", "extends", "uses", ":"], "인터페이스는 implements로 구현합니다."),
        q("인터페이스에 기본 구현이 있는 메서드", "interface Flyable {\n  void fly();\n  @@0@@ void land() {\n    System.out.println(\"착륙\");\n  }\n}", ["default"], ["default","virtual","base","open"], "default 메서드는 구현 클래스가 따로 만들지 않아도 쓸 수 있습니다."),
        q("직접 객체로 만들 수 없는 기본 클래스", "@@0@@ class Shape {\n  abstract double area();\n}", ["abstract"], ["abstract","interface","virtual","base"], "abstract 클래스는 new로 만들 수 없고, 자식이 abstract 메서드를 구현해야 합니다."),
        q("LOW, HIGH 두 값만 가지는 타입", "@@0@@ Level { LOW, HIGH }", ["enum"], ["enum","Enum","class","const"], "enum은 정해진 값만 가질 수 있는 타입입니다."),
      ],
    },
    {
      title: "컬렉션과 제네릭",
      units: [
        ["배열과 리스트 만들기", "여러 값을 한곳에 담기"],
        ["리스트 다루기", "넣고, 찾고, 지우고, 정렬하기"],
        ["Map으로 짝짓기", "키로 넣고 찾고 돌기"],
        ["집합, 스택, 제네릭", "쓰임에 맞는 자료구조"],
      ],
      questions: [
        // 배열과 리스트 만들기
        q("정수 5개를 담을 배열을 만드세요", "int[] scores = @@0@@ int[5];", ["new"], ["new","create","make","array"], "배열은 new 타입[크기] 로 만들고, 기본값 0으로 채워집니다."),
        q("1, 2, 3으로 배열을 바로 채우세요", "int[] nums = @@0@@1, 2, 3@@1@@;", ["{","}"], ["{","}","[","]","("], "선언과 동시에 초기화할 때는 중괄호를 씁니다."),
        q("문자열 리스트를 만드세요", "List<String> names = new @@0@@<>();", ["ArrayList"], ["ArrayList", "List", "Array", "HashMap"], "List는 인터페이스라 직접 만들 수 없고, 구현체 ArrayList로 생성합니다."),
        q("정수를 담는 리스트", "List<@@0@@> nums = new ArrayList<>();", ["Integer"], ["Integer","int","Int","Number"], "제네릭에는 기본형(int)을 쓸 수 없어 감싸는 클래스 Integer를 씁니다."),
        q("1, 2, 3이 든 바꿀 수 없는 리스트", "List<Integer> nums = List.@@0@@(1, 2, 3);", ["of"], ["of","create","new","from"], "List.of는 수정할 수 없는 리스트를 만듭니다. add를 부르면 오류가 납니다."),
        // 리스트 다루기
        q("리스트 끝에 이름을 추가하세요", 'names.@@0@@("민수");', ["add"], ["add", "push", "append", "insert"], "List에 넣을 땐 add 입니다."),
        q("리스트의 첫 번째 이름을 꺼내세요", "String first = names.@@0@@(0);", ["get"], ["get","at","index","item"], "List는 get(인덱스)로 꺼냅니다. 배열처럼 [0] 을 쓸 수 없습니다."),
        q("민수가 리스트에 있는지 확인하세요", "if (names.@@0@@(\"민수\")) {\n  System.out.println(\"있어요\");\n}", ["contains"], ["contains","includes","has","in"], "contains는 equals로 비교해 같은 요소가 있으면 true입니다."),
        q("리스트에서 민수를 지우세요", "names.@@0@@(\"민수\");", ["remove"], ["remove","delete","pop","erase"], "remove는 값이나 인덱스로 요소를 지웁니다."),
        q("이름 리스트를 가나다순으로 정렬하세요", "Collections.@@0@@(names);", ["sort"], ["sort","order","sorted","arrange"], "Collections.sort는 리스트 자체를 정렬합니다. names.sort(null)도 같습니다."),
        // Map으로 짝짓기
        q("이름과 나이를 짝지어 저장하세요", 'Map<String, Integer> ages = new @@0@@<>();\nages.@@1@@("민수", 20);', ["HashMap", "put"], ["HashMap", "Map", "put", "add", "set"], "Map의 대표 구현체는 HashMap, 값 넣기는 put 입니다."),
        q("민수의 나이를 꺼내세요", 'int age = ages.@@0@@("민수");', ["get"], ["get", "find", "read", "at"], "Map.get(키) 로 값을 읽습니다."),
        q("민수라는 키가 있는지 확인하세요", "if (ages.@@0@@(\"민수\")) {\n  System.out.println(ages.get(\"민수\"));\n}", ["containsKey"], ["containsKey","contains","has","hasKey"], "Map은 키는 containsKey, 값은 containsValue로 확인합니다."),
        q("키가 없으면 0을 쓰세요", "int age = ages.@@0@@(\"지수\", 0);", ["getOrDefault"], ["getOrDefault","get","orElse","default"], "getOrDefault는 키가 없을 때 null 대신 기본값을 돌려줍니다."),
        q("Map의 키와 값을 함께 도세요", "for (var e : ages.@@0@@()) {\n  System.out.println(e.getKey() + \" \" + e.getValue());\n}", ["entrySet"], ["entrySet","entries","items","keySet"], "entrySet은 키와 값 쌍(Entry)의 집합입니다. keySet은 키만 돌려줍니다."),
        // 집합, 스택, 제네릭
        q("중복 없는 태그 집합을 만드세요", "Set<String> tags = new @@0@@<>();", ["HashSet"], ["HashSet","Set","ArrayList","List"], "Set은 인터페이스라 new 할 수 없습니다. 구현 클래스 HashSet을 씁니다."),
        q("스택처럼 맨 위에 1을 넣으세요", "Deque<Integer> stack = new ArrayDeque<>();\nstack.@@0@@(1);", ["push"], ["push","append","put","insert"], "ArrayDeque는 push/pop으로 스택처럼 씁니다. 오래된 Stack 클래스보다 권장됩니다."),
        q("스택의 맨 위 값을 꺼내세요", "int top = stack.@@0@@();", ["pop"], ["pop", "push", "peek", "get"], "pop은 맨 위 값을 꺼내면서 없애고, peek은 보기만 합니다."),
        q("어떤 타입이든 담는 Box 클래스", "class Box@@0@@T@@1@@ {\n  T value;\n}", ["<",">"], ["<",">","[","]","("], "클래스 이름 뒤 <T> 로 타입 매개변수를 받습니다."),
        q("어떤 타입의 리스트든 첫 요소를 돌려주는 메서드", "public static @@0@@ T first(List<T> list) {\n  return list.get(0);\n}", ["<T>"], ["<T>", "T", "<?>", "Object"], "제네릭 메서드는 반환 타입 앞에 <T> 를 선언합니다."),
      ],
    },
    {
      title: "예외와 스트림",
      units: [
        ["예외 잡기", "try, catch, finally"],
        ["람다와 스트림", "거르고, 바꾸고, 정렬하기"],
        ["스트림 결과 모으기", "합계, 개수, 묶기"],
        ["없는 값과 잘못된 값", "Optional과 직접 던지는 예외"],
      ],
      questions: [
        // 예외 잡기
        q("숫자가 아니면 안내 문구를 출력하세요", '@@0@@ {\n  int n = Integer.parseInt(text);\n} @@1@@ (NumberFormatException e) {\n  System.out.println("숫자가 아니에요");\n}', ["try", "catch"], ["try", "catch", "except", "finally", "throw"], "예외가 날 수 있는 코드는 try, 처리는 catch (예외타입 변수) 입니다."),
        q("성공하든 실패하든 마지막에 연결을 닫으세요", "try {\n  query();\n} catch (SQLException e) {\n  log(e);\n} @@0@@ {\n  conn.close();\n}", ["finally"], ["finally","always","else","end"], "finally 블록은 예외가 나든 안 나든 실행됩니다."),
        q("두 예외를 한 catch로 받으세요", "catch (IOException @@0@@ SQLException e) {\n  log(e);\n}", ["|"], ["|","||",",","&"], "여러 예외 타입을 | 로 이어 한 catch에서 처리합니다."),
        q("블록이 끝나면 reader가 자동으로 닫히게 하세요", "@@0@@ (var reader = Files.newBufferedReader(path)) {\n  System.out.println(reader.readLine());\n}", ["try"], ["try","with","using","auto"], "try-with-resources: try ( ) 안에서 연 자원은 블록이 끝나면 자동으로 닫힙니다."),
        q("이 메서드가 IOException을 던질 수 있다고 알리세요", "public void load() @@0@@ IOException {\n  Files.readString(path);\n}", ["throws"], ["throws", "throw", "catches", "raises"], "메서드 선언에는 throws, 실제로 던질 땐 throw 입니다."),
        // 람다와 스트림
        q("람다로 각 이름을 출력하세요", "names.forEach(n @@0@@ System.out.println(n));", ["->"], ["->", "=>", ":", "::"], "Java 람다는 화살표 -> 를 씁니다. => 는 JavaScript."),
        q("메서드 참조로 더 짧게 쓰세요", "names.forEach(System.out@@0@@println);", ["::"], ["::", ".", "->", "#"], "클래스나객체::메서드 는 메서드 참조입니다."),
        q("짝수만 남기세요", "List<Integer> evens = nums.stream()\n  .@@0@@(n -> n % 2 == 0)\n  .toList();", ["filter"], ["filter", "map", "where", "select"], "stream의 filter는 조건이 참인 요소만 남깁니다."),
        q("이름들을 대문자로 바꾸세요", "names.stream().@@0@@(String::toUpperCase)", ["map"], ["map","forEach","filter","apply"], "map은 각 요소를 바꾼 새 스트림을 돌려줍니다."),
        q("스트림을 정렬하세요", "names.stream().@@0@@().forEach(System.out::println);", ["sorted"], ["sorted","sort","order","toSorted"], "스트림에서는 sorted(), 리스트 자체는 sort() 입니다."),
        // 스트림 결과 모으기
        q("스트림 결과를 리스트로 모으세요", "List<String> upper = names.stream()\n  .map(String::toUpperCase)\n  .@@0@@();", ["toList"], ["toList","list","asList","collectList"], "Java 16부터 .toList() 로 간단히 모읍니다. 예전에는 collect(Collectors.toList())."),
        q("정수 리스트의 합을 구하세요", "int total = nums.stream().@@0@@(Integer::intValue).sum();", ["mapToInt"], ["mapToInt","map","toInt","sumInt"], "sum()은 IntStream에만 있어서 mapToInt로 바꿔야 합니다."),
        q("빈 문자열이 몇 개인지 세세요", "long n = list.stream().filter(String::isEmpty).@@0@@();", ["count"], ["count","size","length","total"], "스트림의 개수는 count()이고 long을 돌려줍니다."),
        q("음수가 하나라도 있는지 확인하세요", "boolean has = nums.stream().@@0@@(n -> n < 0);", ["anyMatch"], ["anyMatch","allMatch","some","contains"], "anyMatch는 하나라도, allMatch는 모두, noneMatch는 하나도 없을 때 true입니다."),
        q("사용자를 역할별로 묶으세요", "Map<String, List<User>> byRole = users.stream()\n  .collect(Collectors.@@0@@(User::role));", ["groupingBy"], ["groupingBy","groupBy","partitioningBy","toMap"], "groupingBy는 함수가 돌려준 값을 키로 리스트를 묶습니다."),
        // 없는 값과 잘못된 값
        q("사용자가 없으면 '손님'을 쓰세요", 'String name = findUser(id)\n  .map(User::getName)\n  .@@0@@("손님");', ["orElse"], ["orElse", "or", "getOrDefault", "else"], "Optional.orElse(기본값) 은 값이 없을 때 기본값을 돌려줍니다."),
        q("사용자가 있을 때만 출력하세요", "user.@@0@@(u -> System.out.println(u.name()));", ["ifPresent"], ["ifPresent","ifExists","then","orElse"], "Optional.ifPresent는 값이 있을 때만 함수를 실행합니다."),
        q("조건에 맞는 첫 요소를 꺼내세요", "Optional<String> first = names.stream()\n  .filter(n -> n.startsWith(\"김\"))\n  .@@0@@();", ["findFirst"], ["findFirst","first","get","head"], "findFirst는 결과가 없을 수도 있어 Optional로 돌려줍니다."),
        q("음수면 예외를 던지세요", "if (n < 0) {\n  @@0@@ new IllegalArgumentException(\"음수는 안 돼요\");\n}", ["throw"], ["throw","throws","raise","return"], "예외를 던질 때는 throw, 메서드가 던질 수 있다고 알릴 때는 throws입니다."),
        q("확인하지 않아도 되는 예외 클래스를 만드세요", "class NotFoundException @@0@@ RuntimeException {\n  NotFoundException(String msg) { super(msg); }\n}", ["extends"], ["extends","implements","throws",":"], "RuntimeException을 상속한 예외는 throws 선언 없이 던질 수 있습니다."),
      ],
    },
  ],
};
