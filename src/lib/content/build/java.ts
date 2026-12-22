import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const javaBuilds: Build[][] = [
  // 1단계 변수와 출력
  [
    b("\"안녕\"을 한 줄로 출력하세요", 'System.out¦.println(¦"안녕"¦);', [".print(", "console.log(", "System.println("], "println은 출력한 뒤 줄을 바꿉니다."),
    b("정수 변수 age에 20을 넣으세요", "int¦ age¦ =¦ 20¦;", ["Integer.", "let", "=="], "정수는 int 타입입니다. 자바 문장은 세미콜론으로 끝나요."),
    b("문자열 \"42\"를 정수로 바꾸세요", 'int¦ n¦ =¦ Integer.parseInt(¦"42"¦);', ["int(", "Number(", "toInt("], "Integer.parseInt()는 문자열을 int로 바꿉니다."),
    b("문자열 변수 name에 \"민지\"를 넣으세요", 'String¦ name¦ =¦ "민지"¦;', ["string", "'민지'", "char"], "문자열 타입은 대문자 S로 시작하는 String이고, 큰따옴표를 씁니다."),
  ],
  // 2단계 조건과 반복
  [
    b("score가 60 이상이면 \"통과\"를 출력하세요", 'if¦ (score >= 60)¦ {¦\n    System.out.println("통과");¦\n}', ["then", "score >= 60:", "elif"], "자바의 조건은 괄호 안에 쓰고 블록은 { } 로 감쌉니다."),
    b("문자열 a와 b의 내용이 같은지 same에 넣으세요", "boolean¦ same¦ =¦ a¦.equals(¦b¦);", ["==", ".is(", "==="], "문자열 내용 비교는 equals()를 씁니다. == 는 같은 객체인지만 봐요."),
    b("0부터 4까지 출력하세요", "for¦ (int i = 0;¦ i < 5;¦ i++)¦ {¦\n    System.out.println(i);¦\n}", ["i <= 5;", "foreach", "range(5)"], "for (시작; 조건; 증가)로 반복합니다. i < 5 면 4에서 멈춰요."),
    b("n이 0보다 클 동안 1씩 줄이세요", "while¦ (n > 0)¦ {¦\n    n--;¦\n}", ["if", "(n < 0)", "n++;"], "조건이 거짓이 될 때까지 { } 안을 반복합니다."),
  ],
  // 3단계 클래스와 객체
  [
    b("name 필드와 생성자를 가진 User 클래스를 만드세요", "class¦ User¦ {¦\n    String name;¦\n    User(String name)¦ {¦ this.name = name;¦ }¦\n}", ["def __init__", "constructor", "self.name = name;"], "생성자는 클래스와 이름이 같고 반환 타입이 없습니다. this로 필드를 가리켜요."),
    b("balance를 돌려주는 getter를 만드세요", "public¦ int¦ getBalance()¦ {¦\n    return balance;¦\n}", ["void", "private", "balance = 0;"], "getter는 필드와 같은 타입을 돌려줍니다. 값을 바꾸지 않고 읽기만 해요."),
    b("Dog가 Animal을 상속하게 만드세요", "class¦ Dog¦ extends¦ Animal¦ {¦\n}", ["implements", "(Animal)", ":"], "클래스 상속은 extends, 인터페이스 구현은 implements 입니다."),
    b("Flyable을 구현하는 Duck을 만드세요", 'class Duck¦ implements¦ Flyable¦ {¦\n    public void fly()¦ { System.out.println("훨훨"); }¦\n}', ["extends", "void fly();", "interface"], "인터페이스는 implements로 구현하고, 구현한 메서드는 public이어야 합니다."),
  ],
  // 4단계 컬렉션과 제네릭
  [
    b("문자열을 담는 리스트 names를 만드세요", "List<String>¦ names¦ =¦ new¦ ArrayList<>()¦;", ["List<string>", "new List<>()", "[]"], "인터페이스 List로 받고 구현체 ArrayList로 만듭니다. <>는 타입을 추론해요."),
    b("리스트 names의 크기를 구하세요", "int¦ n¦ =¦ names¦.size()¦;", [".length", ".length()", ".count()"], "컬렉션 크기는 size(), 배열은 length, 문자열은 length() 입니다."),
    b("이름과 점수를 담는 맵을 만들고 민지 90점을 넣으세요", 'Map<String, Integer>¦ scores¦ =¦ new HashMap<>()¦;¦\nscores.put("민지", 90);', ["Map<String, int>", "scores.add(", "new Map<>()"], "제네릭에는 int 대신 Integer 같은 래퍼 타입을 씁니다. 맵에 넣을 때는 put()이에요."),
    b("중복 없이 문자열을 담는 tags를 만드세요", "Set<String>¦ tags¦ =¦ new¦ HashSet<>()¦;", ["List<String>", "ArrayList<>()", "Set<>()"], "Set은 약속만 정한 인터페이스라 HashSet으로 만듭니다."),
  ],
  // 5단계 예외와 스트림
  [
    b("숫자로 바꾸다 실패하면 0을 넣으세요", "int n;¦\ntry¦ {¦\n    n = Integer.parseInt(text);¦\n}¦ catch¦ (NumberFormatException e)¦ {¦\n    n = 0;¦\n}", ["except", "(ValueError e)", "finally"], "자바는 try / catch로 예외를 잡습니다. 숫자 변환 실패는 NumberFormatException이에요."),
    b("names의 각 이름을 대문자로 바꿔 출력하세요", "names.stream()¦\n    .map(¦String::toUpperCase¦)¦\n    .forEach(System.out::println);", [".filter(", "String.toUpperCase", "->toUpperCase"], "메서드 참조 클래스::메서드 는 람다를 짧게 쓴 것입니다."),
    b("nums에서 짝수만 골라 리스트로 만드세요", "List<Integer>¦ evens¦ =¦ nums.stream()¦\n    .filter(n -> n % 2 == 0)¦\n    .toList();", [".map(n -> n % 2 == 0)", "=> ", ".collect()"], "stream()으로 흐름을 만들고 filter로 고른 뒤 toList()로 모읍니다."),
    b("나이가 음수면 예외를 던지세요", 'if¦ (age < 0)¦ {¦\n    throw¦ new¦ IllegalArgumentException("나이");¦\n}', ["raise", "throws", "return"], "예외를 던질 때는 throw new 예외() 를 씁니다. throws는 메서드 선언에 붙여요."),
  ],
];
