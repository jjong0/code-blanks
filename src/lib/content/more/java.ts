import { b, o, q, x, type LessonItem } from "../q";

/** 유닛마다 두 번째 레슨: [단계][유닛][문제]. 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩 */
export const javaMore: LessonItem[][][] = [
  // 1단계 변수와 출력
  [
    // 프로그램과 출력
    [
      q("클래스를 만드는 줄을 완성하세요", "public @@0@@ Main {\n}", ["class"], ["class", "main", "void", "file"], "자바 코드는 클래스 안에 씁니다. public 클래스 이름은 파일 이름과 같아야 합니다."),
      q("문장 끝을 마무리하세요", 'System.out.println("안녕")@@0@@', [";"], [";", ":", ".", ","], "자바는 문장마다 세미콜론으로 끝냅니다."),
      q("한 줄 주석을 쓰세요", "@@0@@ 나중에 고칠 것", ["//"], ["//", "#", "--", "**"], "한 줄은 //, 여러 줄은 /* */로 씁니다."),
      q("두 줄로 나눠 출력하세요", 'System.out.println("첫 줄@@0@@둘째 줄");', ["\\n"], ["\\n", "/n", "\\t", "<br>"], "\\n은 줄을 바꾸는 특별한 글자입니다."),
      q("오류 메시지를 오류용 출력으로 보내세요", 'System.@@0@@.println("저장 실패");', ["err"], ["err", "out", "in", "log"], "System.err는 일반 출력과 따로 다룰 수 있습니다."),
      o("printf는 어떻게 출력할까요?", 'System.out.printf("%s: %d점%n", "민지", 90);\nSystem.out.printf("%.1f", 3.14159);', "민지: 90점\n3.1", ["민지: 90점\n3.14159", "%s: %d점\n3.1", "민지: 90점3.1"], "%s는 글자, %d는 정수, %.1f는 소수 첫째 자리, %n은 줄바꿈입니다."),
      x("90이 나와야 하는데 score라는 글자가 나와요", 'int score = 90;\n// 점수를 출력한다\n¦System.out.println("score");', "System.out.println(score);", "따옴표로 감싸면 변수가 아니라 글자입니다."),
      b("변수 name의 값을 한 줄로 출력하세요", "System¦.out¦.println(¦name¦)¦;", ['"name"', ".print(", ".log("], "변수는 따옴표 없이 넘깁니다."),
    ],
    // 변수와 타입
    [
      q("아주 큰 정수를 담는 타입으로 선언하세요", "@@0@@ people = 8000000000L;", ["long"], ["long", "int", "double", "big"], "int는 약 21억까지입니다. 더 크면 long을 쓰고 끝에 L을 붙입니다."),
      q("변수에 새 값을 넣으세요", "int age = 20;\nage @@0@@ 21;", ["="], ["=", "==", ":", ":="], "이미 만든 변수에는 타입을 다시 적지 않습니다."),
      q("타입을 알아서 정하게 선언하세요", 'var city @@0@@ "서울";', ["="], ["=", ":", "=>", "=="], "var를 쓰면 넣은 값으로 타입이 정해집니다. 메서드 안에서만 쓸 수 있어요."),
      q("소수를 float에 넣을 때 붙이는 글자를 적으세요", "float rate = 1.5@@0@@;", [["f", "F"]], ["f", "d", "L", "%"], "소수는 기본이 double이라 float에는 f를 붙입니다."),
      q("같은 타입 변수 두 개를 한 줄에 만드세요", "int x = 1@@0@@ y = 2;", [","], [",", ";", "&", "+"], "쉼표로 이어 쓰면 둘 다 int가 됩니다."),
      o("char에 1을 더하면 무엇이 나올까요?", "char c = 'a';\nc++;\nSystem.out.println(c);", "b", ["a1", "98", "a"], "char는 글자 번호를 담고 있어 1을 더하면 다음 글자가 됩니다."),
      x("가격을 21로 바꾸는데 이미 있는 변수라고 컴파일이 안 돼요", "int price = 20;\n¦int price = 21;\nSystem.out.println(price);", "price = 21;", "타입을 적으면 새 변수를 만든다는 뜻입니다. 값만 바꿀 때는 이름만 적으세요."),
      b("참/거짓 변수 isOpen에 참을 넣으세요", "boolean¦ isOpen¦ =¦ true¦;", ["bool", '"true"', "=="], "true는 따옴표 없이 소문자로 씁니다."),
    ],
    // 숫자 계산과 변환
    [
      q("score에 5를 더해 다시 담으세요", "int score = 10;\nscore @@0@@ 5;", ["+="], ["+=", "=+", "++", "=="], "score += 5는 score = score + 5와 같습니다."),
      q("더 큰 수를 고르세요", "int top = Math.@@0@@(3, 9);", ["max"], ["max", "top", "big", "sum"], "Math.max는 둘 중 큰 수를 돌려줍니다."),
      q("2의 10제곱을 구하세요", "double r = Math.@@0@@(2, 10);", ["pow"], ["pow", "power", "sqrt", "exp"], "자바에는 거듭제곱 기호가 없어 Math.pow를 쓰고, 결과는 double입니다."),
      q("정수끼리 나눠 소수(3.5)가 나오게 하세요", "double avg = (@@0@@) 7 / 2;", ["double"], ["double", "int", "float()", "long"], "한쪽을 double로 바꾸면 소수로 나눕니다."),
      q("숫자 42를 문자열로 바꾸세요", "String s = String.@@0@@(42);", ["valueOf"], ["valueOf", "parse", "toString", "from"], "String.valueOf는 어떤 값이든 문자열로 바꿉니다."),
      o("++를 앞과 뒤에 쓰면 어떻게 다를까요?", "int n = 5;\nSystem.out.println(n++);\nSystem.out.println(++n);", "5\n7", ["6\n7", "5\n6", "6\n6"], "n++는 쓰고 나서 올리고, ++n은 올린 뒤 씁니다."),
      x("평균 20이 나와야 하는데 25가 나와요", "int a = 10;\nint b = 30;\n¦int avg = a + b / 2;\nSystem.out.println(avg);", "int avg = (a + b) / 2;", "나누기를 먼저 계산합니다. 더한 뒤 나누려면 괄호로 묶으세요."),
      b("소수 price를 정수로 잘라 won에 담으세요", "int¦ won¦ =¦ (int)¦ price¦;", ["int()", "Integer", "(double)"], "형 변환은 값 앞 괄호에 타입을 적습니다. 소수점 아래는 버려요."),
    ],
    // 문자열 다루기
    [
      q("앞뒤 공백을 없애세요", 'String name = " 민지 ".@@0@@();', ["trim"], ["trim", "strip()", "cut", "clean"], "trim은 앞뒤 공백만 없앱니다. 가운데 공백은 그대로예요."),
      q("'사과'를 '배'로 바꾸세요", 'String s = "사과 주스".@@0@@("사과", "배");', ["replace"], ["replace", "change", "swap", "set"], "문자열은 바뀌지 않으므로 결과를 새 변수에 담습니다."),
      q("이메일에 @가 들어 있는지 확인하세요", 'boolean ok = email.@@0@@("@");', ["contains"], ["contains", "includes", "has", "in"], "글자가 들어 있으면 true입니다."),
      q("첫 글자를 꺼내세요", "char first = word.@@0@@(0);", ["charAt"], ["charAt", "get", "at", "first"], "자바 문자열은 [0]으로 꺼낼 수 없습니다."),
      q("쉼표를 기준으로 나누세요", 'String[] parts = "a,b,c".@@0@@(",");', ["split"], ["split", "join", "cut", "divide"], "나눈 조각들이 배열로 나옵니다."),
      o("substring은 어디까지 자를까요?", 'String s = "banana";\nSystem.out.println(s.substring(1, 3));\nSystem.out.println(s.indexOf("n"));', "an\n2", ["ana\n2", "ba\n3", "an\n3"], "끝 번호 3은 들어가지 않습니다. 번호는 0부터 세요."),
      x("대문자로 나와야 하는데 그대로 나와요", 'String id = "minji";\n¦id.toUpperCase();\nSystem.out.println(id);', "id = id.toUpperCase();", "문자열 메서드는 새 문자열을 돌려줄 뿐입니다. 다시 담으세요."),
      b("세 단어를 -로 이어 붙이세요 (a-b-c)", 'String s¦ =¦ String¦.join(¦"-"¦, "a", "b", "c"¦)¦;', [".split(", ".concat(", '"a-b-c"'], "String.join(기준, 값들)은 사이마다 기준 글자를 넣습니다."),
    ],
  ],
  // 2단계 조건과 반복
  [
    // 조건으로 나누기
    [
      q("비가 오면 우산을 출력하세요", '@@0@@ (raining) {\n    System.out.println("우산");\n}', ["if"], ["if", "when", "while", "case"], "괄호 안이 true일 때만 실행합니다."),
      q("어느 case에도 맞지 않을 때를 처리하세요", 'switch (menu) {\n    case "차": price = 4000; break;\n    @@0@@: price = 0;\n}', ["default"], ["default", "else", "other", "case"], "default는 맞는 case가 없을 때 실행됩니다."),
      q("case가 끝나면 switch를 빠져나가세요", 'switch (n) {\n    case 1:\n        System.out.println("하나");\n        @@0@@;\n    case 2:\n        System.out.println("둘");\n}', ["break"], ["break", "exit", "continue", "stop"], "break가 없으면 아래 case까지 이어서 실행됩니다."),
      q("점수가 0보다 작으면 0을, 아니면 그대로 쓰세요", "int safe = score < 0 @@0@@ 0 @@1@@ score;", ["?", ":"], ["?", ":", "if", "else"], "조건 ? 참일 때 : 거짓일 때 순서입니다."),
      q("토요일과 일요일을 한 줄에 묶으세요", 'switch (day) {\n    case "토"@@0@@ "일" -> System.out.println("주말");\n    default -> System.out.println("평일");\n}', [","], [",", "|", "||", "&"], "화살표 switch는 값을 쉼표로 묶고 break도 필요 없습니다."),
      o("if를 따로 두 번 쓰면 무엇이 나올까요?", 'int n = 15;\nif (n > 5) System.out.println("A");\nif (n > 10) System.out.println("B");', "A\nB", ["A", "B", "아무것도 안 나온다"], "else가 없으므로 두 조건을 모두 확인합니다."),
      x("회원만 할인받아야 하는데 누구나 할인돼요", 'int price = 1000;\nboolean member = false;\n¦if (member);\n{\n    price = 900;\n}\nSystem.out.println(price);', "if (member)", "if 뒤에 세미콜론을 쓰면 거기서 끝나고, 블록은 늘 실행됩니다."),
      b("나이가 8보다 작으면 '무료', 아니면 '유료'를 fee에 넣으세요", 'String fee¦ =¦ age < 8¦ ?¦ "무료"¦ :¦ "유료"¦;', ["if", "else", "age > 8"], "조건에 따라 값을 고르는 한 줄 표현입니다."),
    ],
    // 비교와 논리
    [
      q("두 숫자가 같은지 비교하세요", 'if (a @@0@@ b) System.out.println("같아요");', ["=="], ["==", "=", "===", "equals"], "숫자는 ==로, 문자열은 equals로 비교합니다."),
      q("점수가 0부터 100 사이인지 확인하세요", "if (score >= 0 @@0@@ score @@1@@ 100) save(score);", ["&&", "<="], ["&&", "<=", "||", ">="], "자바에서는 0 <= score <= 100처럼 이어 쓸 수 없습니다."),
      q("로그인하지 않았을 때 안내하세요", 'if (@@0@@loggedIn) System.out.println("로그인하세요");', ["!"], ["!", "not ", "~", "!!"], "!는 참과 거짓을 뒤집습니다."),
      q("대소문자를 무시하고 비교하세요", 'if (answer.@@0@@("yes")) start();', ["equalsIgnoreCase"], ["equalsIgnoreCase", "equals", "compare", "same"], "YES, Yes도 같다고 봅니다."),
      q("null이어도 에러가 안 나게 비교하세요", 'if (@@0@@.equals(role)) openAdmin();', ['"admin"'], ['"admin"', "role", "null", "admin"], "role이 null이어도 괜찮도록 확실히 있는 글자를 앞에 둡니다."),
      o("앞이 거짓이면 뒤도 확인할까요?", "String s = null;\nboolean ok = s != null && s.length() > 0;\nSystem.out.println(ok);", "false", ["true", "NullPointerException", "null"], "&&는 앞이 거짓이면 뒤를 확인하지 않아 null에서도 안전합니다."),
      x("0에서 100 사이만 정상이어야 하는데 500도 정상이에요", 'int score = 500;\n¦if (score >= 0 || score <= 100) {\n    System.out.println("정상");\n} else {\n    System.out.println("오류");\n}', "if (score >= 0 && score <= 100) {", "||는 하나만 맞아도 참입니다. 둘 다 맞아야 하면 &&를 쓰세요."),
      b("로그인했고 막히지 않은 사용자면 참이 되는 ok를 만드세요", "boolean ok¦ =¦ loggedIn¦ &&¦ !¦blocked¦;", ["||", "not", "and"], "&&는 둘 다 참, !는 반대입니다."),
    ],
    // for 반복
    [
      q("0부터 10까지 2씩 건너뛰세요", "for (int i = 0; i <= 10; i @@0@@ 2) {\n    System.out.println(i);\n}", ["+="], ["+=", "++", "=+", "*="], "한 번 돌 때마다 i를 2씩 늘립니다."),
      q("배열의 값을 하나씩 꺼내세요", "for (int n @@0@@ nums) {\n    System.out.println(n);\n}", [":"], [":", "in", "of", "="], "번호가 필요 없을 때는 이 모양이 간단합니다."),
      q("문자열의 글자를 차례로 출력하세요", "for (int i = 0; i < s.@@0@@; i++) {\n    System.out.println(s.charAt(i));\n}", ["length()"], ["length()", "length", "size()", "count"], "문자열은 length(), 배열은 괄호 없는 length입니다."),
      q("구구단처럼 안쪽 반복을 한 번 더 도세요", "for (int a = 2; a <= 3; a++) {\n    @@0@@ (int b = 1; b <= 9; b++) {\n        System.out.println(a * b);\n    }\n}", ["for"], ["for", "while", "each", "loop"], "안쪽이 다 끝나야 바깥 a가 다음 값으로 넘어갑니다."),
      q("끝없이 도는 for를 만드세요", "for (@@0@@) {\n    if (done()) break;\n}", [";;"], [";;", "true", ";", "0"], "세 칸을 모두 비우면 break를 만날 때까지 돕니다."),
      o("반복이 겹치면 별은 몇 개일까요?", 'for (int i = 1; i <= 3; i++) {\n    for (int j = 0; j < i; j++) System.out.print("*");\n    System.out.println();\n}', "*\n**\n***", ["***\n***\n***", "***\n**\n*", "*\n*\n*"], "안쪽 반복은 i번 돌아 줄마다 별이 하나씩 늘어납니다."),
      x("합계 6이 나와야 하는데 3이 나와요", "int total = 0;\nfor (int n : new int[] {1, 2, 3}) {\n¦    total = n;\n}\nSystem.out.println(total);", "    total += n;", "= 는 매번 덮어씁니다. 쌓으려면 += 를 쓰세요."),
      b("prices의 값을 하나씩 꺼내 total에 더하세요", "for (¦int price¦ :¦ prices¦) {¦\n    total += price;¦\n}", ["in", "total = price;", "while ("], "향상된 for문은 번호 없이 값을 바로 꺼냅니다."),
    ],
    // while과 흐름 제어
    [
      q("끝없이 도는 반복을 만드세요", "while (@@0@@) {\n    if (next() == 0) break;\n}", ["true"], ["true", "false", "1", "null"], "자바의 조건에는 숫자 1이 아니라 true를 써야 합니다."),
      q("빈 줄은 건너뛰세요", 'for (String line : lines) {\n    if (line.isEmpty()) @@0@@;\n    System.out.println(line);\n}', ["continue"], ["continue", "break", "return", "pass"], "continue는 아래를 건너뛰고 다음 반복으로 갑니다."),
      q("100을 넘을 때까지 두 배로 키우세요", "int n = 1;\nwhile (n @@0@@ 100) {\n    n @@1@@ 2;\n}", ["<=", "*="], ["<=", "*=", ">", "=="], "n이 100 이하인 동안 두 배로 키우면 128에서 멈춥니다."),
      q("안쪽에서 바깥 반복까지 한 번에 끝내세요", "outer:\nfor (int[] row : grid) {\n    for (int cell : row) {\n        if (cell == 7) break @@0@@;\n    }\n}", ["outer"], ["outer", "row", "all", "grid"], "break만 쓰면 안쪽 반복만 끝납니다."),
      q("값이 없으면 메서드를 바로 끝내세요", "void show(String name) {\n    if (name == null) @@0@@;\n    System.out.println(name);\n}", ["return"], ["return", "break", "exit", "null"], "void 메서드에서는 return만 써서 끝냅니다."),
      o("do-while은 몇 번 실행될까요?", "int n = 10;\ndo {\n    System.out.println(n);\n    n++;\n} while (n < 5);", "10", ["아무것도 안 나온다", "10\n11", "5"], "먼저 한 번 실행한 뒤 조건을 봅니다."),
      x("3은 건너뛰고 1, 2, 4가 나와야 하는데 2에서 멈춰요", "for (int n = 1; n <= 4; n++) {\n    if (n == 3) {\n¦        break;\n    }\n    System.out.println(n);\n}", "        continue;", "break는 반복을 아예 끝냅니다. 한 번만 건너뛰려면 continue를 쓰세요."),
      b("n이 음수면 반복을 멈추세요", "if (¦n¦ <¦ 0¦) {¦\n    break;¦\n}", [">", "continue;", "while ("], "멈출 조건을 확인하고 break로 끝냅니다."),
    ],
  ],
  // 3단계 클래스
  [
    // 클래스와 객체
    [
      q("객체 자신의 필드를 가리키세요", "class User {\n    String name;\n    User(String name) { @@0@@.name = name; }\n}", ["this"], ["this", "self", "super", "User"], "매개변수와 이름이 같으면 this.로 필드를 구별합니다."),
      q("dog의 이름을 바꾸세요", 'Dog dog = new Dog();\ndog@@0@@name = "초코";', ["."], [".", "->", "::", "#"], "점으로 객체의 필드와 메서드에 접근합니다."),
      q("값을 돌려주지 않는 메서드를 만드세요", 'class Dog {\n    @@0@@ bark() { System.out.println("멍"); }\n}', ["void"], ["void", "null", "none", "int"], "돌려줄 값이 없으면 반환 타입에 void를 적습니다."),
      q("객체 없이 부르는 메서드로 만드세요", "class Calc {\n    @@0@@ int twice(int n) { return n * 2; }\n}\n// Calc.twice(3)", ["static"], ["static", "final", "public", "global"], "static 메서드는 클래스 이름으로 바로 부릅니다."),
      q("record의 name 값을 읽으세요", 'record User(String name) {}\nSystem.out.println(new User("민지").@@0@@);', ["name()"], ["name()", "getName()", "name[]", "get(name)"], "record는 필드 이름과 같은 메서드를 자동으로 만들어 줍니다."),
      o("두 변수가 같은 객체를 가리키면 어떻게 될까요?", 'class Dog { String name = "초코"; }\nDog a = new Dog();\nDog b = a;\nb.name = "콩";\nSystem.out.println(a.name);', "콩", ["초코", "null", "초코콩"], "객체를 옮기면 복사되지 않고 같은 객체를 함께 가리킵니다."),
      x("넓이 12가 나와야 하는데 0이 나와요", "class Box {\n    int w, h;\n    Box(int w, int h) {\n¦        w = w;\n        this.h = h;\n    }\n}\nBox box = new Box(3, 4);\nSystem.out.println(box.w * box.h);", "        this.w = w;", "this.가 없으면 매개변수에 자기 자신을 넣을 뿐, 필드는 0 그대로입니다."),
      b("이름을 받아 User 객체를 만드세요", 'User¦ user¦ =¦ new¦ User(¦"민지"¦)¦;', ["create", "==", "User.new("], "new 클래스이름(값) 으로 생성자를 부릅니다."),
    ],
    // 값 숨기고 지키기
    [
      q("어디서나 부를 수 있는 메서드로 만드세요", "@@0@@ int getAge() { return age; }", ["public"], ["public", "private", "protected", "open"], "밖에서 쓸 메서드만 public으로 엽니다."),
      q("한 번 정하면 못 바꾸는 필드를 만드세요", "class User {\n    private @@0@@ int id;\n    User(int id) { this.id = id; }\n}", ["final"], ["final", "const", "static", "fixed"], "final 필드는 생성자에서 한 번만 넣을 수 있습니다."),
      q("0보다 작은 나이는 막으세요", "void setAge(int age) {\n    if (age @@0@@ 0) return;\n    this.age = age;\n}", ["<"], ["<", ">", "==", "!="], "setter 안에서 잘못된 값을 걸러 냅니다."),
      q("참/거짓 값을 읽는 getter의 이름을 지으세요", "private boolean open;\npublic boolean @@0@@() { return open; }", ["isOpen"], ["isOpen", "getopen", "open?", "setOpen"], "참/거짓 값은 관례로 is로 시작합니다."),
      q("밖에서 바꾸지 못하는 목록으로 돌려주세요", "public List<String> getTags() {\n    return List.@@0@@(tags);\n}", ["copyOf"], ["copyOf", "of", "clone", "from"], "원래 리스트를 그대로 주면 밖에서 마음대로 바꿀 수 있습니다."),
      o("static 상수와 일반 필드는 어떻게 다를까요?", 'class Shop {\n    static final String BRAND = "빈칸";\n    private int visitors = 0;\n    int visit() { return ++visitors; }\n}\nShop a = new Shop();\na.visit();\nSystem.out.println(Shop.BRAND + a.visit() + new Shop().visit());', "빈칸21", ["빈칸23", "빈칸12", "빈칸11"], "BRAND는 모두 함께 쓰고, visitors는 객체마다 따로 셉니다."),
      x("음수는 막아야 하는데 -5가 저장돼요", "class Stock {\n    private int count = 0;\n    void set(int n) {\n¦        if (n > 0) System.out.println(\"확인\");\n        count = n;\n    }\n    int get() { return count; }\n}\nStock s = new Stock(); s.set(-5); System.out.println(s.get());", "        if (n < 0) return;", "잘못된 값이면 저장하기 전에 메서드를 끝내야 합니다."),
      b("비공개 정수 필드 count를 0으로 만드세요", "private¦ int¦ count¦ =¦ 0¦;", ["public", "Integer()", "=="], "private 필드는 이 클래스 안에서만 바꿀 수 있습니다."),
    ],
    // 상속과 다형성
    [
      q("부모의 메서드를 부른 뒤 말을 덧붙이세요", 'String label() {\n    return @@0@@.label() + " (할인)";\n}', ["super"], ["super", "this", "parent", "base"], "super로 부모의 메서드를 부릅니다."),
      q("도형이 Circle인지 확인하세요", "if (shape @@0@@ Circle) count++;", ["instanceof"], ["instanceof", "typeof", "is", "=="], "실제로 만들어진 객체의 종류를 확인합니다."),
      q("여러 종류의 동물을 한 리스트에 담으세요", "List<@@0@@> pets = new ArrayList<>();\npets.add(new Dog());\npets.add(new Cat());", ["Animal"], ["Animal", "Dog", "Cat", "Pet[]"], "부모 타입의 리스트에는 자식 객체를 모두 담을 수 있습니다."),
      q("자식이 다시 정의하지 못하게 막으세요", "class Base {\n    @@0@@ void check() {}\n}", ["final"], ["final", "static", "private", "sealed"], "final 메서드는 물려받기만 할 수 있습니다."),
      q("정해진 자식만 물려받을 수 있게 하세요", "@@0@@ interface Shape permits Circle, Square {}", ["sealed"], ["sealed", "final", "closed", "private"], "permits에 적은 클래스만 구현할 수 있습니다."),
      o("부모 타입 변수로 부르면 누구의 메서드일까요?", 'class Animal { String sound() { return "..."; } }\nclass Dog extends Animal { String sound() { return "멍"; } }\nAnimal[] list = { new Animal(), new Dog() };\nfor (Animal a : list) System.out.println(a.sound());', "...\n멍", ["...\n...", "멍\n멍", "멍\n..."], "변수의 타입이 아니라 실제 객체의 메서드가 불립니다."),
      x("부모 생성자에 이름을 넘겨야 하는데 컴파일이 안 돼요", 'class Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n}\nclass Dog extends Animal {\n¦    Dog(String name) { this.name = name; }\n}\nSystem.out.println(new Dog("초코").name);', "    Dog(String name) { super(name); }", "부모에 기본 생성자가 없으면 super(...)로 직접 불러야 합니다."),
      b("Item을 물려받는 빈 클래스 SaleItem을 만드세요", "class¦ SaleItem¦ extends¦ Item¦ {¦\n}", ["implements", "super", "interface"], "클래스는 extends로 하나만 물려받을 수 있습니다."),
    ],
    // 인터페이스와 enum
    [
      q("두 인터페이스를 함께 구현하세요", "class Duck implements Flyable@@0@@ Swimmable {\n}", [","], [",", "&", "+", "|"], "클래스 상속은 하나뿐이지만 인터페이스는 여러 개 구현할 수 있습니다."),
      q("열거형의 값을 꺼내 쓰세요", "enum Level { LOW, HIGH }\nLevel now = Level@@0@@HIGH;", ["."], [".", "::", "->", "#"], "열거형 이름 뒤에 점을 찍어 고릅니다."),
      q("열거형의 모든 값을 도세요", "for (Level l : Level.@@0@@()) {\n    System.out.println(l);\n}", ["values"], ["values", "all", "list", "keys"], "values()는 적은 순서대로 배열을 줍니다."),
      q("몸통 없는 메서드를 가진 추상 클래스를 완성하세요", "abstract class Shape {\n    @@0@@ double area();\n}", ["abstract"], ["abstract", "default", "void", "final"], "abstract 메서드는 자식이 꼭 구현해야 합니다."),
      q("글자로 열거형 값을 찾으세요", 'Level l = Level.@@0@@("HIGH");', ["valueOf"], ["valueOf", "find", "get", "parse"], "없는 이름을 넘기면 예외가 납니다."),
      o("열거형에 값을 붙이면 어떻게 꺼낼까요?", 'enum Size {\n    S(90), M(100);\n    final int cm;\n    Size(int cm) { this.cm = cm; }\n}\nSystem.out.println(Size.M + " " + Size.M.cm);', "M 100", ["100 100", "Size.M 100", "M M"], "열거형을 그대로 출력하면 이름이 나오고, 붙인 값은 필드로 꺼냅니다."),
      x("인터페이스를 구현하는데 컴파일이 안 돼요", 'interface Greeter { String hi(); }\n\nclass Minji implements Greeter {\n¦    String hi() { return "안녕"; }\n}\n\nSystem.out.println(new Minji().hi());', '    public String hi() { return "안녕"; }', "인터페이스의 메서드는 public이라 구현할 때도 public을 붙여야 합니다."),
      b("정수를 돌려주는 메서드 size()를 약속하는 인터페이스를 만드세요", "interface¦ Sized¦ {¦\n    int size()¦;¦\n}", ["class", "return 0", "implements"], "인터페이스의 메서드는 몸통 없이 세미콜론으로 끝냅니다."),
    ],
  ],
  // 4단계 컬렉션
  [
    // 배열과 리스트 만들기
    [
      q("배열의 길이를 구하세요", "int[] nums = {1, 2, 3};\nSystem.out.println(nums.@@0@@);", ["length"], ["length", "length()", "size()", "count"], "배열은 괄호 없는 length, 리스트는 size()입니다."),
      q("배열의 첫 값을 바꾸세요", "nums[@@0@@] = 10;", ["0"], ["0", "1", "first", "-1"], "번호는 0부터 셉니다."),
      q("가로 3칸, 세로 2칸인 2차원 배열을 만드세요", "int[][] grid = new int[@@0@@][@@1@@];", ["2", "3"], ["2", "3", "6", "5"], "앞이 줄 수, 뒤가 칸 수입니다."),
      q("배열을 보기 좋게 출력하세요", "System.out.println(Arrays.@@0@@(nums));", ["toString"], ["toString", "print", "asList", "join"], "배열을 그대로 출력하면 [I@1b6d...처럼 알아볼 수 없는 글자가 나옵니다."),
      q("고정된 목록으로 바꿀 수 있는 리스트를 만드세요", "List<String> list = new ArrayList<>(List.@@0@@(\"a\", \"b\"));", ["of"], ["of", "new", "from", "add"], "List.of는 바꿀 수 없으므로 새 ArrayList에 옮겨 담습니다."),
      o("새로 만든 배열에는 무엇이 들어 있을까요?", "int[] nums = new int[2];\nString[] names = new String[2];\nSystem.out.println(nums[0]);\nSystem.out.println(names[0]);", "0\nnull", ["null\nnull", "0\n0", "1\nnull"], "숫자는 0, 객체는 null로 채워집니다."),
      x("마지막 값 3이 나와야 하는데 범위를 벗어났다는 예외가 나요", "int[] nums = {1, 2, 3};\nint size = nums.length;\n¦System.out.println(nums[size]);", "System.out.println(nums[size - 1]);", "길이가 3이면 마지막 번호는 2입니다."),
      b("1, 2, 3이 든 정수 배열 nums를 만드세요", "int[]¦ nums¦ =¦ {1, 2, 3}¦;", ["[1, 2, 3]", "int", "(1, 2, 3)"], "배열의 값은 중괄호로 적습니다."),
    ],
    // 리스트 다루기
    [
      q("리스트에 든 개수를 구하세요", "int n = names.@@0@@();", ["size"], ["size", "length", "count", "len"], "리스트, 맵, 집합은 모두 size()를 씁니다."),
      q("첫 번째 이름을 '서연'으로 바꾸세요", 'names.@@0@@(0, "서연");', ["set"], ["set", "add", "put", "replace"], "add(0, 값)은 끼워 넣고, set(0, 값)은 바꿉니다."),
      q("리스트가 비었는지 확인하세요", 'if (names.@@0@@()) System.out.println("없음");', ["isEmpty"], ["isEmpty", "empty", "isNull", "size"], "size() == 0보다 뜻이 잘 보입니다."),
      q("조건에 맞는 값을 모두 지우세요", "nums.@@0@@(n -> n < 0);", ["removeIf"], ["removeIf", "remove", "filter", "deleteAll"], "반복하면서 remove를 부르면 예외가 날 수 있어 removeIf가 안전합니다."),
      q("큰 수부터 정렬하세요", "nums.sort(Comparator.@@0@@());", ["reverseOrder"], ["reverseOrder", "naturalOrder", "desc", "max"], "naturalOrder는 작은 수부터입니다."),
      o("remove에 숫자를 넘기면 무엇이 지워질까요?", "List<Integer> nums = new ArrayList<>(List.of(5, 6, 7));\nnums.remove(1);\nSystem.out.println(nums);", "[5, 7]", ["[5, 6, 7]", "[6, 7]", "[5, 6]"], "int를 넘기면 값이 아니라 1번 자리를 지웁니다."),
      x("복사본만 바꿔야 하는데 원본도 바뀌어요", "List<Integer> origin = new ArrayList<>(List.of(1, 2));\n¦List<Integer> copied = origin;\ncopied.add(3);\nSystem.out.println(origin.size());", "List<Integer> copied = new ArrayList<>(origin);", "= 는 같은 리스트를 함께 가리킬 뿐입니다. 새 리스트에 옮겨 담으세요."),
      b("names에 '준호'가 없으면 추가하세요", 'if (¦!¦names.contains("준호")¦)¦ names.add("준호")¦;', ["names.has(\"준호\")", "not", "names.push(\"준호\")"], "contains로 먼저 확인해 중복을 막습니다."),
    ],
    // Map으로 짝짓기
    [
      q("키만 모아 도세요", "for (String name : ages.@@0@@()) {\n    System.out.println(name);\n}", ["keySet"], ["keySet", "keys", "values", "entries"], "값만 필요하면 values()를 씁니다."),
      q("'민수'를 맵에서 지우세요", 'ages.@@0@@("민수");', ["remove"], ["remove", "delete", "pop", "clear"], "clear는 맵 전체를 비웁니다."),
      q("키가 없을 때만 넣으세요", 'ages.@@0@@("민지", 20);', ["putIfAbsent"], ["putIfAbsent", "put", "addIfNone", "set"], "put은 이미 있는 값도 덮어씁니다."),
      q("나온 횟수를 1씩 더하세요", "counts.@@0@@(word, 1, Integer::sum);", ["merge"], ["merge", "put", "count", "add"], "없으면 1을 넣고, 있으면 원래 값에 1을 더합니다."),
      q("키 순서대로 정렬되는 맵을 만드세요", "Map<String, Integer> m = new @@0@@<>();", ["TreeMap"], ["TreeMap", "HashMap", "SortMap", "ListMap"], "HashMap은 순서를 지키지 않습니다."),
      o("없는 키를 꺼내면 무엇이 나올까요?", 'Map<String, Integer> ages = new HashMap<>();\nages.put("민지", 20);\nSystem.out.println(ages.get("준호"));\nSystem.out.println(ages.getOrDefault("준호", 0));', "null\n0", ["0\n0", "null\nnull", "20\n0"], "get은 없으면 null, getOrDefault는 정한 기본값을 줍니다."),
      x("역할마다 이름을 모아야 하는데 NullPointerException이 나요", 'Map<String, List<String>> groups = new HashMap<>();\nString role = "admin";\n¦groups.get(role).add("민지");\nSystem.out.println(groups.get(role).size());', 'groups.computeIfAbsent(role, k -> new ArrayList<>()).add("민지");', "처음 보는 키에는 아직 리스트가 없습니다. 없으면 만들어 주는 computeIfAbsent를 쓰세요."),
      b("맵 ages에 '민지'가 있으면 나이를 출력하세요", 'if (¦ages.containsKey("민지")¦)¦ System.out.println(¦ages.get("민지")¦);', ['ages.contains("민지")', 'ages["민지"]', "while"], "맵에서 키를 확인할 때는 containsKey입니다."),
    ],
    // 집합, 스택, 제네릭
    [
      q("집합에 값이 있는지 확인하세요", "if (seen.@@0@@(id)) return;", ["contains"], ["contains", "has", "includes", "get"], "집합은 값이 많아도 확인이 빠릅니다."),
      q("줄을 서듯 먼저 넣은 값부터 꺼내세요", "Queue<String> line = new LinkedList<>();\nline.add(\"민지\");\nString first = line.@@0@@();", ["poll"], ["poll", "pop", "last", "peek"], "큐는 먼저 들어온 것이 먼저 나옵니다. peek은 보기만 해요."),
      q("두 집합에 모두 있는 값만 남기세요", "a.@@0@@(b);", ["retainAll"], ["retainAll", "addAll", "removeAll", "both"], "addAll은 합치고, removeAll은 뺍니다."),
      q("비교할 수 있는 타입만 받게 제한하세요", "<T @@0@@ Comparable<T>> T max(T a, T b) {\n    return a.compareTo(b) > 0 ? a : b;\n}", ["extends"], ["extends", "implements", "is", "super"], "인터페이스라도 제네릭 제한에는 extends를 씁니다."),
      q("넣은 순서를 지키는 집합을 만드세요", "Set<String> tags = new @@0@@<>();", ["LinkedHashSet"], ["LinkedHashSet", "HashSet", "TreeSet", "ListSet"], "HashSet은 순서가 섞이고, TreeSet은 정렬합니다."),
      o("집합의 add는 무엇을 돌려줄까요?", "Set<Integer> s = new HashSet<>();\nSystem.out.println(s.add(1));\nSystem.out.println(s.add(1));", "true\nfalse", ["true\ntrue", "1\n1", "1\n2"], "이미 있는 값이면 넣지 않고 false를 돌려줍니다."),
      x("상자에서 꺼낸 글자를 담는데 컴파일이 안 돼요", 'class Box<T> {\n    T value;\n    Box(T value) { this.value = value; }\n}\n\n¦Box<Object> box = new Box<>("안녕");\nString s = box.value;\nSystem.out.println(s);', 'Box<String> box = new Box<>("안녕");', "Object로 담으면 꺼낼 때도 Object입니다. 담을 타입을 정확히 적으세요."),
      b("정수를 담는 스택을 만드세요 (Deque 사용)", "Deque<Integer>¦ stack¦ =¦ new¦ ArrayDeque<>()¦;", ["Deque<int>", "ArrayList<>()", "Stack()"], "제네릭에는 int 대신 Integer를 씁니다."),
    ],
  ],
  // 5단계 예외와 스트림
  [
    // 예외 잡기
    [
      q("오류가 날 수 있는 코드를 감싸세요", '@@0@@ {\n    load();\n} catch (Exception e) {\n    System.out.println("실패");\n}', ["try"], ["try", "do", "if", "catch"], "try 안에서 예외가 나면 catch로 넘어갑니다."),
      q("예외의 설명을 출력하세요", "catch (Exception e) {\n    System.out.println(e.@@0@@());\n}", ["getMessage"], ["getMessage", "message", "text", "toText"], "예외를 만들 때 넣은 글이 나옵니다."),
      q("0으로 나눌 때의 예외를 잡으세요", 'try {\n    System.out.println(10 / n);\n} catch (@@0@@ e) {\n    System.out.println("0으로 못 나눠요");\n}', ["ArithmeticException"], ["ArithmeticException", "ZeroException", "NumberException", "MathError"], "정수를 0으로 나누면 ArithmeticException이 납니다."),
      q("원래 예외를 담아 새로 던지세요", 'catch (IOException e) {\n    throw new RuntimeException("저장 실패", @@0@@);\n}', ["e"], ["e", "null", "IOException", "this"], "원래 예외를 함께 넘겨야 어디서 시작됐는지 알 수 있습니다."),
      q("오류가 난 위치까지 모두 출력하세요", "e.@@0@@();", ["printStackTrace"], ["printStackTrace", "getMessage", "printAll", "trace"], "어느 줄에서 났는지 차례로 보여 줍니다."),
      o("finally와 catch는 어떤 순서로 실행될까요?", 'try {\n    int[] a = new int[1];\n    a[5] = 1;\n    System.out.println("A");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println("B");\n} finally {\n    System.out.println("C");\n}', "B\nC", ["A\nB\nC", "B", "C\nB"], "예외가 난 줄 아래는 건너뛰고 catch, finally 순서로 갑니다."),
      x("값이 null이면 '없음'이 나와야 하는데 예외로 멈춰요", 'String s = null;\ntry {\n    System.out.println(s.length());\n¦} catch (NumberFormatException e) {\n    System.out.println("없음");\n}', "} catch (NullPointerException e) {", "null의 메서드를 부르면 NullPointerException입니다. 실제로 나는 예외를 적어야 잡힙니다."),
      b("예외를 잡아 오류 설명을 출력하는 부분을 완성하세요", "catch (¦Exception e¦)¦ {¦\n    System.out.println(e.getMessage());¦\n}", ["Exception", "throw e;", "e Exception"], "예외 타입과 변수 이름을 함께 적습니다."),
    ],
    // 람다와 스트림
    [
      q("리스트에서 스트림을 시작하세요", "names.@@0@@().filter(n -> n.length() > 2);", ["stream"], ["stream", "flow", "list", "map"], "stream()을 부르면 값을 차례로 거르고 바꿀 수 있습니다."),
      q("매개변수가 없는 람다를 완성하세요", 'Runnable job = () @@0@@ System.out.println("시작");', ["->"], ["->", "=>", ":", "::"], "자바의 람다는 ->를 씁니다."),
      q("처음 세 개만 남기세요", "names.stream().@@0@@(3)", ["limit"], ["limit", "first", "take", "skip"], "skip(3)은 앞의 세 개를 건너뜁니다."),
      q("중복을 없애세요", "tags.stream().@@0@@()", ["distinct"], ["distinct", "unique", "set", "once"], "같은 값은 처음 하나만 남깁니다."),
      q("나이순으로 정렬하세요", "users.stream().sorted(Comparator.@@0@@(User::age))", ["comparing"], ["comparing", "sortBy", "order", "by"], "무엇으로 비교할지 꺼내는 메서드를 넘깁니다."),
      o("원래 리스트는 바뀔까요?", 'List<String> names = List.of("a", "b");\nList<String> up = names.stream().map(String::toUpperCase).toList();\nSystem.out.println(names);\nSystem.out.println(up);', "[a, b]\n[A, B]", ["[A, B]\n[A, B]", "[a, b]\n[a, b]", "[A, B]\n[a, b]"], "스트림은 원본을 두고 새 결과를 만듭니다."),
      x("글자 수가 나와야 하는데 아무것도 안 나와요", 'List<String> words = List.of("cat", "bird");\nwords.stream()\n    .map(String::length)\n¦    .peek(System.out::println);', "    .forEach(System.out::println);", "스트림은 마무리 동작이 있어야 실행됩니다. peek은 중간 단계일 뿐이에요."),
      b("scores에서 60 이상만 출력하세요", "scores.stream()¦\n    .filter(¦s -> s >= 60¦)¦\n    .forEach(System.out::println)¦;", [".map(", "s => s >= 60", ".print()"], "거른 뒤 forEach로 하나씩 처리합니다."),
    ],
    // 스트림 결과 모으기
    [
      q("이름들을 쉼표로 이으세요", 'names.stream().collect(Collectors.@@0@@(", "));', ["joining"], ["joining", "join", "concat", "toString"], "문자열 스트림을 하나로 잇습니다."),
      q("중복 없는 집합으로 모으세요", "Set<String> set = names.stream().collect(Collectors.@@0@@());", ["toSet"], ["toSet", "toList", "distinct", "asSet"], "집합으로 모으면 중복이 사라집니다."),
      q("점수의 평균을 구하세요", "double avg = scores.stream()\n    .mapToInt(Integer::intValue)\n    .@@0@@()\n    .orElse(0);", ["average"], ["average", "avg", "mean", "sum"], "값이 하나도 없을 수 있어 Optional처럼 orElse가 필요합니다."),
      q("모두 60점 이상인지 확인하세요", "boolean pass = scores.stream().@@0@@(s -> s >= 60);", ["allMatch"], ["allMatch", "anyMatch", "noneMatch", "filter"], "anyMatch는 하나라도, noneMatch는 하나도 없을 때 참입니다."),
      q("id로 찾는 맵으로 모으세요", "Map<Integer, User> byId = users.stream()\n    .collect(Collectors.@@0@@(User::id, u -> u));", ["toMap"], ["toMap", "groupingBy", "mapping", "toSet"], "키와 값을 꺼내는 함수를 차례로 넘깁니다."),
      o("글자 수로 묶으면 무엇이 나올까요?", 'var groups = Stream.of("a", "bb", "c")\n    .collect(Collectors.groupingBy(String::length));\nSystem.out.println(groups);', "{1=[a, c], 2=[bb]}", ["{1=2, 2=1}", "[[a, c], [bb]]", "{a=1, bb=2, c=1}"], "묶는 기준이 키가 되고, 해당하는 값들이 리스트로 모입니다."),
      x("합계 60이 나와야 하는데 컴파일이 안 돼요", "List<Integer> prices = List.of(10, 20, 30);\nint total = prices.stream()\n¦    .map(p -> p)\n    .sum();\nSystem.out.println(total);", "    .mapToInt(p -> p)", "sum()은 숫자 전용 스트림에만 있습니다. mapToInt로 바꾸세요."),
      b("words에서 빈 문자열이 아닌 것의 개수를 세세요", "long n¦ =¦ words.stream()¦\n    .filter(w -> !w.isEmpty())¦\n    .count()¦;", [".size()", ".filter(w -> w.isEmpty())", ".length()"], "count()는 long을 돌려줍니다."),
    ],
    // 없는 값과 잘못된 값
    [
      q("값이 없을 수도 있는 상자에 담으세요", "Optional<User> found = Optional.@@0@@(user);", ["ofNullable"], ["ofNullable", "of", "empty", "maybe"], "Optional.of에 null을 넘기면 예외가 납니다."),
      q("빈 Optional을 돌려주세요", "return Optional.@@0@@();", ["empty"], ["empty", "none", "null", "ofNull"], "null 대신 빈 상자를 돌려주면 받는 쪽이 잊지 않고 확인합니다."),
      q("값이 있으면 이름으로 바꾸세요", "Optional<String> name = found.@@0@@(User::name);", ["map"], ["map", "get", "filter", "then"], "값이 없으면 빈 상자 그대로 지나갑니다."),
      q("없으면 예외를 던지세요", "User user = found.@@0@@(() -> new NotFoundException());", ["orElseThrow"], ["orElseThrow", "orElse", "getOrFail", "throwIf"], "꼭 있어야 하는 값일 때 씁니다."),
      q("null이면 바로 알려 주게 하세요", 'this.name = Objects.@@0@@(name, "이름이 필요해요");', ["requireNonNull"], ["requireNonNull", "isNull", "notNull", "check"], "잘못된 값을 일찍 막아 원인을 찾기 쉽습니다."),
      o("map과 orElse를 이으면 무엇이 나올까요?", 'Optional<String> a = Optional.of("cat");\nOptional<String> b = Optional.empty();\nSystem.out.println(a.map(String::length).orElse(0));\nSystem.out.println(b.map(String::length).orElse(0));', "3\n0", ["cat\n0", "3\nnull", "Optional[3]\n0"], "값이 있을 때만 길이로 바꾸고, 없으면 기본값 0입니다."),
      x("없는 사용자면 '손님'이 나와야 하는데 예외가 나요", 'Map<Integer, String> users = Map.of(1, "민지");\n¦String name = Optional.of(users.get(2)).orElse("손님");\nSystem.out.println(name);', 'String name = Optional.ofNullable(users.get(2)).orElse("손님");', "of는 null을 받지 못합니다. 없을 수 있는 값은 ofNullable로 감싸세요."),
      b("수량이 0 이하면 예외를 던지세요", 'if (¦count <= 0¦)¦ throw¦ new¦ IllegalArgumentException("1개 이상")¦;', ["throws", "count >= 0", "return"], "throw는 던질 때, throws는 메서드 선언에 씁니다."),
    ],
  ],
];
