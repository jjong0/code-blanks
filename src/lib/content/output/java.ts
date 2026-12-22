import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다) */
export const javaOutputs: Output[][] = [
  // 1단계 변수와 출력
  [
    o("print와 println은 어떻게 다를까요?", 'System.out.print("A");\nSystem.out.print("B");\nSystem.out.println("C");', "ABC", ["A\nB\nC", "AB\nC", "A B C"], "print는 줄을 바꾸지 않고, println은 출력한 뒤 줄을 바꿉니다."),
    o("변수를 옮겨 담고 바꾸면 무엇이 나올까요?", "int a = 20;\nint b = a;\na = a + 1;\nSystem.out.println(b);", "20", ["21", "a", "0"], "int를 옮기면 값이 복사됩니다. 나중에 a를 바꿔도 b는 그대로예요."),
    o("정수 나눗셈은 무엇을 출력할까요?", "int a = 7;\nint b = 2;\nSystem.out.println(a / b);\nSystem.out.println(a % b);", "3\n1", ["3.5\n1", "3\n3.5", "4\n1"], "정수끼리 나누면 소수점 아래를 버립니다. % 는 나머지예요."),
    o("문자열과 숫자를 더하면 무엇이 나올까요?", 'System.out.println("합: " + 1 + 2);\nSystem.out.println(1 + 2 + "개");', "합: 12\n3개", ["합: 3\n3개", "합: 12\n12개", "합: 3\n12개"], "왼쪽부터 계산합니다. 문자열이 먼저 나오면 뒤의 숫자는 이어 붙고, 숫자가 먼저면 먼저 더해요."),
  ],
  // 2단계 조건과 반복
  [
    o("switch에서 break가 없으면 어떻게 될까요?", 'int n = 1;\nswitch (n) {\n    case 1:\n        System.out.print("A");\n    case 2:\n        System.out.print("B");\n        break;\n    default:\n        System.out.print("C");\n}', "AB", ["A", "ABC", "B"], "break가 없으면 다음 case까지 이어서 실행됩니다 (fall-through)."),
    o("문자열을 == 와 equals로 비교하면 어떻게 될까요?", 'String a = new String("hi");\nString b = new String("hi");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));', "false\ntrue", ["true\ntrue", "true\nfalse", "false\nfalse"], "== 는 같은 객체인지, equals는 내용이 같은지 봅니다."),
    o("for 반복은 무엇을 출력할까요?", "for (int i = 3; i > 0; i--) {\n    System.out.print(i);\n}", "321", ["3210", "123", "32"], "i는 3에서 시작해 1씩 줄고, 0이 되면 조건이 거짓이라 멈춥니다."),
    o("continue는 무엇을 건너뛸까요?", "for (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    System.out.print(i);\n}", "135", ["12345", "24", "1"], "continue는 이번 반복의 나머지를 건너뛰고 다음 반복으로 갑니다."),
  ],
  // 3단계 클래스와 객체
  [
    o("생성자와 메서드는 무엇을 출력할까요?", 'class Dog {\n    String name;\n    Dog(String name) { this.name = name; }\n    String speak() { return name + ": 멍"; }\n}\nSystem.out.println(new Dog("초코").speak());', "초코: 멍", ["name: 멍", "Dog: 멍", "null: 멍"], "생성자에서 저장한 name을 메서드에서 씁니다."),
    o("잘못된 금액을 넣으면 잔액은 얼마일까요?", "class Account {\n    private int balance;\n    void deposit(int n) { if (n > 0) balance += n; }\n    int getBalance() { return balance; }\n}\nAccount a = new Account();\na.deposit(100);\na.deposit(-50);\nSystem.out.println(a.getBalance());", "100", ["50", "150", "-50"], "메서드 안에서 음수를 걸러 냅니다. 필드를 숨기면 이런 규칙이 늘 지켜집니다."),
    o("재정의한 메서드는 어느 것이 불릴까요?", 'class Animal { String sound() { return "..."; } }\nclass Cat extends Animal {\n    @Override String sound() { return "야옹"; }\n}\nAnimal a = new Cat();\nSystem.out.println(a.sound());', "야옹", ["...", "...야옹", "컴파일 오류"], "변수 타입이 Animal이어도 실제 객체가 Cat이면 Cat의 메서드가 불립니다."),
    o("인터페이스의 기본 메서드는 무엇을 돌려줄까요?", 'interface Greeter {\n    String name();\n    default String hi() { return "안녕, " + name(); }\n}\nclass Minji implements Greeter {\n    public String name() { return "민지"; }\n}\nSystem.out.println(new Minji().hi());', "안녕, 민지", ["안녕, null", "민지", "안녕, "], "default 메서드는 구현한 클래스가 그대로 물려받고, 안에서 부른 name()은 Minji의 것이 실행됩니다."),
  ],
  // 4단계 컬렉션과 제네릭
  [
    o("향상된 for문으로 합을 구하면 얼마일까요?", "int[] nums = {4, 5, 6};\nint sum = 0;\nfor (int n : nums) sum += n;\nSystem.out.println(sum);", "15", ["456", "6", "3"], "4 + 5 + 6 = 15 입니다."),
    o("리스트를 출력하면 어떻게 보일까요?", 'List<String> names = new ArrayList<>();\nnames.add("a");\nnames.add("b");\nnames.add(0, "z");\nSystem.out.println(names);', "[z, a, b]", ["[a, b, z]", "[z, b]", "[\"z\", \"a\", \"b\"]"], "add(0, 값)은 맨 앞에 끼워 넣습니다. 리스트는 [a, b] 꼴로 출력돼요."),
    o("맵에 같은 키를 두 번 넣으면 어떻게 될까요?", 'Map<String, Integer> m = new HashMap<>();\nm.put("민지", 90);\nm.put("민지", 95);\nSystem.out.println(m.size() + " " + m.get("민지"));', "1 95", ["2 95", "1 90", "2 90"], "같은 키로 put하면 값이 바뀌고 크기는 그대로입니다."),
    o("Set에 중복을 넣으면 크기가 얼마일까요?", "Set<Integer> s = new HashSet<>(List.of(1, 2, 2, 3, 3));\nSystem.out.println(s.size());", "3", ["5", "2", "4"], "Set은 같은 값을 한 번만 담습니다."),
  ],
  // 5단계 예외와 스트림
  [
    o("예외가 나면 어떤 줄이 출력될까요?", 'try {\n    int n = Integer.parseInt("abc");\n    System.out.println("성공");\n} catch (NumberFormatException e) {\n    System.out.println("실패");\n} finally {\n    System.out.println("끝");\n}', "실패\n끝", ["성공\n끝", "실패", "성공\n실패\n끝"], "예외가 나면 try의 나머지는 건너뛰고 catch로 갑니다. finally는 항상 실행돼요."),
    o("스트림 결과는 무엇일까요?", "List<Integer> nums = List.of(1, 2, 3, 4, 5);\nSystem.out.println(nums.stream().filter(n -> n % 2 == 1).map(n -> n * 10).toList());", "[10, 30, 50]", ["[20, 40]", "[1, 3, 5]", "[10, 20, 30, 40, 50]"], "홀수 1, 3, 5만 남긴 뒤 10을 곱합니다."),
    o("reduce로 합치면 무엇이 나올까요?", "int total = List.of(1, 2, 3).stream().reduce(0, Integer::sum);\nSystem.out.println(total);", "6", ["123", "0", "3"], "시작값 0에 1, 2, 3을 차례로 더해 6입니다."),
    o("Optional에 값이 없으면 무엇이 나올까요?", 'Optional<String> name = Optional.empty();\nSystem.out.println(name.orElse("손님"));', "손님", ["null", "Optional.empty", "NoSuchElementException"], "orElse(기본값)은 값이 없을 때 기본값을 돌려줍니다."),
  ],
];
