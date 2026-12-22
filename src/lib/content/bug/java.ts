import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const javaBugs: Bug[][] = [
  // 1단계 변수와 출력
  [
    x("두 줄로 나와야 하는데 '사과바나나'로 붙어 나와요", 'String a = "사과";\nString b = "바나나";\n¦System.out.print(a);\nSystem.out.println(b);', "System.out.println(a);", "print는 줄을 바꾸지 않고, println은 출력한 뒤 줄을 바꿉니다."),
    x("3.5달러짜리 두 개 값을 구하는데 컴파일이 안 돼요", "¦int price = 3.5;\nint count = 2;\nSystem.out.println(price * count);", "double price = 3.5;", "int에는 소수를 담을 수 없습니다. 소수는 double에 담아요."),
    x("3.5가 나와야 하는데 3.0이 나와요", "int a = 7;\nint b = 2;\n¦double half = a / b;\nSystem.out.println(half);", "double half = (double) a / b;", "정수끼리 나누면 소수점 아래가 먼저 버려집니다. 나누기 전에 double로 바꾸세요."),
    x("첫 글자 j가 나와야 하는데 a가 나와요", 'String word = "java";\n¦char first = word.charAt(1);\nSystem.out.println(first);', "char first = word.charAt(0);", "위치는 0부터 셉니다. 첫 글자는 charAt(0)이에요."),
  ],
  // 2단계 조건과 반복
  [
    x("월이 나와야 하는데 화가 나와요", 'int day = 1;\nString name = "";\nswitch (day) {\n¦    case 1: name = "월";\n    case 2: name = "화"; break;\n}\nSystem.out.println(name);', 'case 1: name = "월"; break;', "break가 없으면 다음 case까지 이어서 실행됩니다."),
    x("글자가 같은데 정지가 나와요", 'String cmd = new String("go");\n¦if (cmd == "go") {\n    System.out.println("출발");\n} else {\n    System.out.println("정지");\n}', 'if (cmd.equals("go")) {', "== 는 같은 객체인지 봅니다. 문자열 내용은 equals로 비교하세요."),
    x("안녕이 세 번 나와야 하는데 한 번만 나와요", '¦for (int i = 0; i < 3; i++);\n{\n    System.out.println("안녕");\n}', "for (int i = 0; i < 3; i++)", "for 뒤의 세미콜론에서 반복이 끝납니다. 빈 문장만 세 번 돈 거예요."),
    x("3, 2, 1이 나오고 끝나야 하는데 멈추지 않아요", "int n = 3;\nwhile (n > 0) {\n    System.out.println(n);\n¦    n++;\n}", "    n--;", "n이 계속 커지면 n > 0이 늘 참입니다. 끝나는 쪽으로 값을 바꾸세요."),
  ],
  // 3단계 클래스와 객체
  [
    x("초코가 나와야 하는데 null이 나와요", 'class Dog {\n    String name;\n    Dog(String name) {\n¦        name = name;\n    }\n}\nSystem.out.println(new Dog("초코").name);', "this.name = name;", "이름이 같으면 매개변수가 우선입니다. 필드는 this.name으로 가리켜요."),
    x("잔액을 출력해야 하는데 private이라 컴파일이 안 돼요", "class Account {\n    private int balance = 100;\n    int getBalance() { return balance; }\n}\n\nAccount a = new Account();\n¦System.out.println(a.balance);", "System.out.println(a.getBalance());", "private 필드는 클래스 밖에서 읽을 수 없습니다. 열어 둔 메서드로 읽으세요."),
    x("야옹이 나와야 하는데 ...이 나와요", 'class Animal {\n    String sound() { return "..."; }\n}\nclass Cat extends Animal {\n¦    String sounds() { return "야옹"; }\n}\nAnimal a = new Cat();\nSystem.out.println(a.sound());', 'String sound() { return "야옹"; }', "이름이 다르면 재정의가 아니라 새 메서드가 됩니다. @Override를 붙이면 이런 실수를 잡아 줘요."),
    x("Square가 Shape를 구현해야 하는데 컴파일이 안 돼요", "interface Shape {\n    double area();\n}\n¦class Square extends Shape {\n    public double area() { return 4; }\n}\nSystem.out.println(new Square().area());", "class Square implements Shape {", "클래스가 인터페이스를 구현할 때는 extends가 아니라 implements를 씁니다."),
  ],
  // 4단계 컬렉션과 제네릭
  [
    x("숫자 목록을 만드는데 컴파일이 안 돼요", "¦List<int> nums = new ArrayList<>();\nnums.add(3);\nSystem.out.println(nums.get(0));", "List<Integer> nums = new ArrayList<>();", "제네릭에는 기본 타입을 쓸 수 없습니다. int 대신 Integer를 써요."),
    x("이름을 추가하면 2가 나와야 하는데 실행 중 에러가 나요", '¦List<String> names = List.of("a");\nnames.add("b");\nSystem.out.println(names.size());', 'List<String> names = new ArrayList<>(List.of("a"));', "List.of로 만든 목록은 바꿀 수 없습니다. 바꾸려면 ArrayList로 만드세요."),
    x("처음 나온 단어는 1이 되어야 하는데 NullPointerException이 나요", 'Map<String, Integer> count = new HashMap<>();\nString word = "a";\n¦count.put(word, count.get(word) + 1);\nSystem.out.println(count.get(word));', "count.put(word, count.getOrDefault(word, 0) + 1);", "없는 키를 get하면 null입니다. getOrDefault로 0부터 시작하세요."),
    x("마지막에 넣은 b가 나와야 하는데 a가 나와요", 'Deque<String> stack = new ArrayDeque<>();\nstack.push("a");\nstack.push("b");\n¦System.out.println(stack.pollLast());', "System.out.println(stack.pop());", "push는 맨 앞에 넣으므로 스택처럼 꺼낼 때는 pop을 씁니다. pollLast는 가장 먼저 넣은 것을 꺼내요."),
  ],
  // 5단계 예외와 스트림
  [
    x("숫자가 아니면 0이 나와야 하는데 예외로 멈춰요", 'int n;\ntry {\n    n = Integer.parseInt("abc");\n¦} catch (NullPointerException e) {\n    n = 0;\n}\nSystem.out.println(n);', "} catch (NumberFormatException e) {", "parseInt는 NumberFormatException을 던집니다. 종류가 맞아야 잡을 수 있어요."),
    x("짝수만 남아야 하는데 홀수가 남아요", "List<Integer> even = List.of(1, 2, 3, 4).stream()\n¦    .filter(n -> n % 2 == 1)\n    .toList();\nSystem.out.println(even);", ".filter(n -> n % 2 == 0)", "filter에는 남길 조건을 씁니다. 짝수는 나머지가 0이에요."),
    x("a, b를 한 문자열로 이어야 하는데 컴파일이 안 돼요", 'List<String> names = List.of("a", "b");\n¦String text = names.stream().collect(Collectors.toList());\nSystem.out.println(text);', 'String text = names.stream().collect(Collectors.joining(", "));', "toList는 목록을 만듭니다. 문자열로 이으려면 joining을 써요."),
    x("이름이 없으면 손님이 나와야 하는데 예외가 나요", "Optional<String> name = Optional.empty();\n¦String shown = name.get();\nSystem.out.println(shown);", 'String shown = name.orElse("손님");', "빈 Optional에 get을 부르면 예외가 납니다. orElse로 기본값을 주세요."),
  ],
];
