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
      questions: [
        q("프로그램 시작점 main 메서드를 완성하세요", 'public @@0@@ void main(@@1@@[] args) {\n  System.out.println("Hello");\n}', ["static", "String"], ["static", "final", "String", "int", "void"], "main은 객체 없이 호출되므로 static이고, 인자는 String[] 입니다."),
        q("정수 기본형으로 나이를 선언하세요", "@@0@@ age = 20;", ["int"], ["int", "number", "integer", "num"], "정수 기본형은 int 입니다. 소수는 double."),
        q("문자열 변수를 선언하세요", '@@0@@ name = "자바";', [["String", "var"]], ["String", "string", "str", "char"], "Java의 문자열 타입은 대문자로 시작하는 String 클래스입니다."),
        q("줄을 바꾸며 출력하세요", 'System.out.@@0@@("안녕");', ["println"], ["println", "log", "write", "echo"], "println은 출력 후 줄을 바꿉니다. print는 줄을 바꾸지 않아요."),
        q("다시 바꿀 수 없는 상수를 만드세요", "@@0@@ int MAX = 100;", ["final"], ["final", "const", "static", "let"], "final 변수는 한 번만 값을 넣을 수 있습니다. const는 Java에서 쓰지 않는 예약어예요."),
        q("두 문자열의 내용이 같은지 비교하세요", "if (a.@@0@@(b)) {\n  System.out.println(\"같아요\");\n}", ["equals"], ["equals", "==", "same", "compare"], "== 는 같은 객체인지를 비교합니다. 문자열 내용은 equals로 비교하세요."),
      ],
    },
    {
      title: "조건과 반복",
      questions: [
        q("이름을 한 줄에 하나씩 출력하세요", "for (String n @@0@@ names) {\n  System.out.@@1@@(n);\n}", [":", "println"], [":", "in", "of", "println", "print"], "향상된 for문은 콜론을 쓰고, println은 줄바꿈을 붙여 출력합니다."),
        q("0부터 2까지 반복하세요", "for (int i = 0; i @@0@@ 3; i@@1@@) {\n  System.out.println(i);\n}", ["<", "++"], ["<", "<=", "++", "--", "+="], "i < 3 이면 0, 1, 2까지 돌고, i++ 로 1씩 늘립니다."),
        q("요일에 따라 주말/평일을 출력하세요", '@@0@@ (day) {\n  case "SAT", "SUN" -> System.out.println("주말");\n  @@1@@ -> System.out.println("평일");\n}', ["switch", "default"], ["switch", "match", "default", "else", "case"], "switch의 나머지 경우는 default 입니다. 화살표(->) 형식은 break가 필요 없어요."),
        q("n이 0보다 클 동안 반복하세요", "while (n @@0@@ 0) {\n  n--;\n}", [">"], [">", "<", "=>", "!="], "while (조건) 은 조건이 참인 동안 반복합니다."),
        q("성인이고 표가 있을 때만 입장", "if (age >= 20 @@0@@ hasTicket) {\n  enter();\n}", ["&&"], ["&&", "and", "&", "||"], "&& 는 둘 다 참일 때 참입니다. Java에는 and 키워드가 없어요."),
        q("60점 이상이면 합격, 아니면 불합격", 'String label = score >= 60 @@0@@ "합격" : "불합격";', ["?"], ["?", ":", "??", "if"], "삼항 연산자: 조건 ? 참일 때 : 거짓일 때"),
      ],
    },
    {
      title: "클래스와 객체",
      questions: [
        q("Dog가 Animal을 상속하게 하세요", "class Dog @@0@@ Animal {\n  void bark() {}\n}", ["extends"], ["extends", "implements", "inherits", ":"], "클래스 상속은 extends, 인터페이스 구현은 implements 입니다."),
        q("생성자에서 필드에 값을 넣으세요", "public Dog(String name) {\n  @@0@@.name = name;\n}", ["this"], ["this", "self", "super", "my"], "this는 지금 만들어지는 객체 자신을 가리킵니다."),
        q("Dog 객체를 만드세요", 'Dog d = @@0@@ Dog("바둑이");', ["new"], ["new", "create", "make", "Dog"], "new 클래스이름(...) 으로 객체를 만듭니다."),
        q("클래스 밖에서 잔액을 직접 바꾸지 못하게 하세요", "@@0@@ int balance;", ["private"], ["private", "public", "static", "internal"], "private 필드는 같은 클래스 안에서만 접근할 수 있습니다."),
        q("Robot이 Runnable 인터페이스를 구현하게 하세요", "class Robot @@0@@ Runnable {\n  public void run() {}\n}", ["implements"], ["implements", "extends", "uses", ":"], "인터페이스는 implements로 구현합니다."),
        q("부모의 toString을 다시 정의한다고 표시하세요", "@@0@@\npublic String toString() {\n  return name;\n}", ["@Override"], ["@Override", "@Overload", "override", "@Super"], "@Override를 붙이면 부모 메서드를 제대로 덮어쓰는지 컴파일러가 확인합니다."),
      ],
    },
    {
      title: "컬렉션과 제네릭",
      questions: [
        q("문자열 리스트를 만드세요", "List<String> names = new @@0@@<>();", ["ArrayList"], ["ArrayList", "List", "Array", "HashMap"], "List는 인터페이스라 직접 만들 수 없고, 구현체 ArrayList로 생성합니다."),
        q("리스트 끝에 이름을 추가하세요", 'names.@@0@@("민수");', ["add"], ["add", "push", "append", "insert"], "List에 넣을 땐 add 입니다."),
        q("이름과 나이를 짝지어 저장하세요", 'Map<String, Integer> ages = new @@0@@<>();\nages.@@1@@("민수", 20);', ["HashMap", "put"], ["HashMap", "Map", "put", "add", "set"], "Map의 대표 구현체는 HashMap, 값 넣기는 put 입니다."),
        q("리스트에 든 요소 수를 구하세요", "int n = names.@@0@@();", ["size"], ["size", "length", "count", "len"], "컬렉션은 size(), 배열은 length, 문자열은 length() 입니다."),
        q("민수의 나이를 꺼내세요", 'int age = ages.@@0@@("민수");', ["get"], ["get", "find", "read", "at"], "Map.get(키) 로 값을 읽습니다."),
        q("어떤 타입의 리스트든 첫 요소를 돌려주는 메서드", "public static @@0@@ T first(List<T> list) {\n  return list.get(0);\n}", ["<T>"], ["<T>", "T", "<?>", "Object"], "제네릭 메서드는 반환 타입 앞에 <T> 를 선언합니다."),
      ],
    },
    {
      title: "예외와 스트림",
      questions: [
        q("숫자가 아니면 안내 문구를 출력하세요", '@@0@@ {\n  int n = Integer.parseInt(text);\n} @@1@@ (NumberFormatException e) {\n  System.out.println("숫자가 아니에요");\n}', ["try", "catch"], ["try", "catch", "except", "finally", "throw"], "예외가 날 수 있는 코드는 try, 처리는 catch (예외타입 변수) 입니다."),
        q("이 메서드가 IOException을 던질 수 있다고 알리세요", "public void load() @@0@@ IOException {\n  Files.readString(path);\n}", ["throws"], ["throws", "throw", "catches", "raises"], "메서드 선언에는 throws, 실제로 던질 땐 throw 입니다."),
        q("짝수만 남기세요", "List<Integer> evens = nums.stream()\n  .@@0@@(n -> n % 2 == 0)\n  .toList();", ["filter"], ["filter", "map", "where", "select"], "stream의 filter는 조건이 참인 요소만 남깁니다."),
        q("람다로 각 이름을 출력하세요", "names.forEach(n @@0@@ System.out.println(n));", ["->"], ["->", "=>", ":", "::"], "Java 람다는 화살표 -> 를 씁니다. => 는 JavaScript."),
        q("메서드 참조로 더 짧게 쓰세요", "names.forEach(System.out@@0@@println);", ["::"], ["::", ".", "->", "#"], "클래스나객체::메서드 는 메서드 참조입니다."),
        q("사용자가 없으면 '손님'을 쓰세요", 'String name = findUser(id)\n  .map(User::getName)\n  .@@0@@("손님");', ["orElse"], ["orElse", "or", "getOrDefault", "else"], "Optional.orElse(기본값) 은 값이 없을 때 기본값을 돌려줍니다."),
      ],
    },
  ],
};
