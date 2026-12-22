import { b, m, p, q, w, x, type Task } from "../q";

/** 실무 과제: 단계마다 하나. 완성 코드는 그대로 실행된다 */
export const javaTasks: (Task | undefined)[] = [
  // 1단계 변수와 출력
  {
    title: "주차 요금 계산",
    brief: m("관리소장", "10분마다 500원이에요. 10분이 다 안 차도 한 번 값을 받아요. 35분이면 2,000원이죠."),
    steps: [
      {
        item: p(
          "원 단위 요금은 어떤 타입으로 담는 게 좋을까요?",
          [
            w("int", "int fee = 2000;", "원 단위 금액은 소수점이 없어서 정수로 정확히 셀 수 있습니다."),
            w("double", "double fee = 2000.0;", "소수 계산은 아주 작은 오차가 생겨 돈 계산에 맞지 않습니다."),
            w("String", 'String fee = "2000원";', "글자라서 곱하거나 비교할 수 없습니다."),
          ],
          "돈은 정수로 다루세요. 아주 큰 금액이면 long을 씁니다.",
        ),
      },
      {
        item: q(
          "주차한 시간을 담고, 요금은 바뀌지 않는 값으로 만드세요",
          "@@0@@ minutes = 35;\n@@1@@ int UNIT_FEE = 500;",
          ["int", "final"],
          ["int", "final", "const", "String"],
          "자바에서 다시 바꿀 수 없는 변수는 final을 붙입니다.",
        ),
      },
      {
        say: m("관리소장", "35분인데 1,500원만 나와요!"),
        item: x(
          "남는 5분을 버린 줄을 찾으세요",
          "int minutes = 35;\nfinal int UNIT_FEE = 500;\n\n¦int units = minutes / 10;\nint fee = units * UNIT_FEE;\nSystem.out.println(fee);",
          "int units = (minutes + 9) / 10;",
          "정수끼리 나누면 나머지를 버립니다. 9를 더하고 나누면 1분만 넘어도 한 칸 올라가요.",
        ),
      },
      {
        item: b("단위 수와 단위 요금을 곱해 fee를 만드세요", "int¦ fee¦ =¦ units¦ *¦ UNIT_FEE¦;", ["+", "==", "String"], "35분은 4칸이라 4 × 500 = 2000원입니다."),
      },
      {
        say: m("관리소장", "하루 종일 세워도 20,000원까지만 받을게요."),
        item: p(
          "최대 요금을 어떻게 적용하는 게 좋을까요?",
          [
            w("둘 중 작은 값을 쓴다", "Math.min(fee, MAX_FEE)", "20,000원을 넘을 때만 20,000원이 됩니다."),
            w("둘 중 큰 값을 쓴다", "Math.max(fee, MAX_FEE)", "35분만 세워도 20,000원을 받게 됩니다."),
            w("늘 최대 요금을 넣는다", "fee = MAX_FEE;", "모든 차가 20,000원을 냅니다."),
          ],
          "'최대 얼마'는 min, '최소 얼마'는 max입니다. 거꾸로 쓰기 쉬워요.",
        ),
      },
      {
        item: q(
          "요금을 쉼표와 함께 출력하세요",
          'System.out.@@0@@("%d분: %@@1@@d원%n", minutes, fee);',
          ["printf", ","],
          ["printf", ",", "println", "."],
          "printf에서 %,d는 숫자에 쉼표를 넣고 %n은 줄을 바꿉니다.",
        ),
      },
    ],
    code: `public class Main {
    public static void main(String[] args) {
        int minutes = 35;
        final int UNIT_FEE = 500;
        final int MAX_FEE = 20000;

        int units = (minutes + 9) / 10;
        int fee = Math.min(units * UNIT_FEE, MAX_FEE);
        System.out.printf("%d분: %,d원%n", minutes, fee);
    }
}`,
    outro: m("관리소장", "이제 요금 때문에 다툴 일이 없겠어요. 고마워요!"),
  },
  // 2단계 조건과 반복
  {
    title: "인증 번호 확인",
    brief: m("보안 담당", "문자로 보낸 인증 번호를 세 번까지만 입력하게 해 주세요. 맞으면 바로 통과예요."),
    steps: [
      {
        item: p(
          "세 번 제한을 어떻게 만드는 게 좋을까요?",
          [
            w("횟수를 정해 반복한다", "for (int i = 1; i <= MAX; i++)", "몇 번까지인지 한 줄에 보이고, 꼭 끝납니다."),
            w("끝없이 반복한다", "while (true)", "빠져나오는 코드를 빠뜨리면 번호를 끝없이 맞혀 볼 수 있습니다."),
            w("if를 세 번 복사한다", "if (...) else if (...) else if (...)", "다섯 번으로 바꾸려면 또 복사해야 합니다."),
          ],
          "횟수가 정해진 반복에는 for가 잘 맞습니다.",
        ),
      },
      {
        item: q(
          "1부터 MAX까지 하나씩 늘리며 반복하세요",
          "final int MAX = 3;\nfor (int i = 1; i @@0@@ MAX; @@1@@) {\n    String input = scanner.next();\n}",
          ["<=", "i++"],
          ["<=", "i++", "<", "i--"],
          "1부터 시작하니 3도 들어가야 세 번입니다. <로 쓰면 두 번만 돌아요.",
        ),
      },
      {
        say: m("QA 담당", "문자로 온 번호를 똑같이 넣어도 틀렸대요!"),
        item: x(
          "글자를 잘못 비교한 줄을 찾으세요",
          'String answer = "4821";\nboolean ok = false;\nString input = scanner.next();\n¦if (input == answer) {\n    ok = true;\n}',
          "if (input.equals(answer)) {",
          "==는 같은 객체인지를 봅니다. 글자의 내용은 equals로 비교하세요.",
        ),
      },
      {
        say: m("QA 담당", "이번에는 맞는 번호를 넣어도 계속 물어봐요."),
        item: b(
          "번호가 맞으면 ok를 true로 바꾸고 반복을 끝내세요",
          "if¦ (input.equals(answer))¦ {¦\n    ok = true;¦\n    break;¦\n}",
          ["ok == true;", "continue;", "(input == answer)"],
          "break는 반복을 바로 끝내고, continue는 다음 번으로 넘어갑니다.",
        ),
      },
      {
        item: p(
          "번호가 틀렸을 때 무엇을 알려 주는 게 좋을까요?",
          [
            w("남은 기회를 알려 준다", '"남은 기회 2번"', "사용자는 조심할 수 있고, 맞히려는 사람에게는 도움이 되지 않습니다."),
            w("몇 자리가 맞았는지 알려 준다", '"앞의 두 자리는 맞아요"', "한 자리씩 맞혀 가면 금방 뚫립니다."),
            w("아무 말도 하지 않는다", "", "틀린 건지 멈춘 건지 알 수 없습니다."),
          ],
          "안내는 하되, 정답에 가까워지는 정보는 주지 마세요.",
        ),
      },
      {
        item: q(
          "남은 기회와 마지막 결과를 출력하세요",
          'System.out.println("남은 기회 " + (MAX @@0@@ i) + "번");\nSystem.out.println(ok @@1@@ "인증 완료" : "새 번호를 받아 주세요");',
          ["-", "?"],
          ["-", "?", "+", "&&"],
          "계산은 괄호로 묶어야 글자와 이어 붙기 전에 먼저 됩니다.",
        ),
      },
    ],
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String answer = "4821";
        final int MAX = 3;
        boolean ok = false;

        for (int i = 1; i <= MAX; i++) {
            String input = scanner.next();
            if (input.equals(answer)) {
                ok = true;
                break;
            }
            System.out.println("남은 기회 " + (MAX - i) + "번");
        }
        System.out.println(ok ? "인증 완료" : "새 번호를 받아 주세요");
    }
}`,
    outro: m("보안 담당", "횟수 제한도 안내 문구도 딱 좋아요. 배포해 주세요."),
  },
  // 3단계 클래스와 객체
  {
    title: "회원 포인트",
    brief: m("팀장", "회원마다 포인트를 쌓고 쓸 수 있게 해 주세요. 가진 것보다 많이 써서 마이너스가 되면 절대 안 돼요."),
    steps: [
      {
        item: p(
          "포인트 필드를 어떻게 두는 게 좋을까요?",
          [
            w("private으로 숨긴다", "private int points;", "정해 둔 메서드로만 바꿀 수 있어서 규칙이 늘 지켜집니다."),
            w("public으로 연다", "public int points;", "어디서든 account.points = -100이 됩니다."),
            w("주석으로 부탁한다", "int points; // 직접 바꾸지 마세요", "주석은 아무것도 막지 못합니다."),
          ],
          "지켜야 할 규칙이 있는 값은 숨기고, 규칙을 지키는 메서드만 여세요.",
        ),
      },
      {
        item: q(
          "포인트를 숨기고, 쌓을 때 더하세요",
          "class PointAccount {\n    @@0@@ int points;\n\n    void earn(int amount) {\n        if (amount > 0) {\n            @@1@@ += amount;\n        }\n    }\n}",
          ["private", "points"],
          ["private", "points", "public", "amount"],
          "필드는 객체마다 따로 있어서, 이 회원의 포인트만 늘어납니다.",
        ),
      },
      {
        item: b(
          "모자라면 false를 돌려주고, 충분하면 빼고 true를 돌려주세요",
          "if (amount > points)¦ {¦\n    return false;¦\n}¦\npoints -= amount;¦\nreturn true;",
          ["if (amount < points)", "points =- amount;", "break;"],
          "안 되는 경우를 먼저 돌려보내면 나머지 코드는 되는 경우만 생각하면 됩니다.",
        ),
      },
      {
        say: m("QA 담당", "민지가 포인트를 쌓았는데 준호의 포인트도 늘었어요!"),
        item: x(
          "모든 회원이 포인트를 함께 쓰게 만든 줄을 찾으세요",
          "class PointAccount {\n¦    private static int points;\n\n    void earn(int amount) {\n        if (amount > 0) points += amount;\n    }\n\n    int getPoints() { return points; }\n}",
          "private int points;",
          "static은 객체마다가 아니라 클래스에 하나만 있습니다. 회원마다 다른 값에는 쓰지 마세요.",
        ),
      },
      {
        say: m("보안 담당", "-1000포인트를 썼더니 오히려 1000포인트가 늘었어요!"),
        item: q(
          "0 이하도 막으세요",
          "if (amount @@0@@ 0 @@1@@ amount > points) {\n    return false;\n}",
          ["<=", "||"],
          ["<=", "||", ">=", "&&"],
          "빼기에 음수를 넣으면 더하기가 됩니다. 둘 중 하나라도 해당하면 막아야 하니 ||예요.",
        ),
      },
      {
        item: p(
          "포인트가 모자랄 때 어떻게 알려 주는 게 좋을까요?",
          [
            w("성공했는지 돌려준다", "boolean use(int amount)", "부르는 쪽에서 알맞은 화면을 보여 줄 수 있습니다."),
            w("메서드 안에서 출력만 한다", 'System.out.println("부족해요");', "주문 코드는 실패한 줄 모르고 결제를 계속합니다."),
            w("있는 만큼만 쓴다", "points = 0;", "5,000포인트를 쓴 줄 알았는데 300포인트만 쓰입니다."),
          ],
          "실패했다는 사실은 부른 쪽에 꼭 전해야 합니다.",
        ),
      },
    ],
    code: `class PointAccount {
    private int points;

    void earn(int amount) {
        if (amount > 0) {
            points += amount;
        }
    }

    boolean use(int amount) {
        if (amount <= 0 || amount > points) {
            return false;
        }
        points -= amount;
        return true;
    }

    int getPoints() {
        return points;
    }
}

public class Main {
    public static void main(String[] args) {
        PointAccount minji = new PointAccount();
        minji.earn(1000);
        System.out.println(minji.use(3000));
        System.out.println(minji.use(400));
        System.out.println(minji.getPoints());
    }
}`,
    outro: m("팀장", "이제 어디서 써도 마이너스가 될 수 없겠네요. 안심이에요."),
  },
  // 4단계 컬렉션
  {
    title: "인기 검색어",
    brief: m("기획자", "오늘 검색 기록에서 가장 많이 나온 검색어 세 개를 첫 화면에 보여 주고 싶어요."),
    steps: [
      {
        item: p(
          "검색어마다 나온 횟수를 어떻게 담는 게 좋을까요?",
          [
            w("Map에 담는다", "Map<String, Integer>", "검색어로 횟수를 바로 찾고 고칠 수 있습니다."),
            w("List 두 개에 담는다", "List<String> words;\nList<Integer> counts;", "검색어를 찾으려면 매번 처음부터 훑어야 하고, 둘이 어긋나기 쉽습니다."),
            w("검색어마다 변수를 만든다", "int coffee = 0;\nint cake = 0;", "사람들이 무엇을 검색할지 미리 알 수 없습니다."),
          ],
          "'무엇마다 몇 개'를 셀 때는 Map을 떠올리세요.",
        ),
      },
      {
        item: q(
          "횟수를 담을 빈 Map을 만드세요",
          "Map<String, @@0@@> counts = new @@1@@<>();",
          ["Integer", "HashMap"],
          ["Integer", "HashMap", "int", "Map", "ArrayList"],
          "< > 안에는 int 대신 Integer를 씁니다. Map은 약속일 뿐이라 HashMap으로 만들어요.",
        ),
      },
      {
        say: m("기획자", "'커피'와 '커피 '가 따로 나와요."),
        item: p(
          "앞뒤에 공백이 붙은 검색어를 어떻게 다루는 게 좋을까요?",
          [
            w("세기 전에 다듬는다", "String key = word.trim();", "처음부터 같은 검색어로 세어집니다."),
            w("화면에서만 다듬는다", "System.out.println(word.trim());", "'커피'가 두 줄로 나오고 횟수도 나뉜 그대로입니다."),
            w("공백이 있으면 버린다", 'if (word.contains(" ")) continue;', "'아이스 커피' 같은 멀쩡한 검색어까지 사라집니다."),
          ],
          "데이터는 들어올 때 한 번 정리하면 뒤가 편합니다.",
        ),
      },
      {
        item: b(
          "지금까지 센 횟수에 1을 더해 넣으세요. 처음이면 0부터 세요",
          "counts.put(¦key,¦ counts.getOrDefault(¦key, 0¦)¦ + 1¦);",
          ["counts.get(", "counts.add(", "key, null"],
          "처음 나온 검색어는 get이 null을 줘서 더할 수 없습니다. getOrDefault로 0부터 시작하세요.",
        ),
      },
      {
        item: q(
          "횟수가 많은 검색어가 앞에 오게 정렬하세요",
          "List<String> top = new ArrayList<>(counts.keySet());\ntop.sort((a, b) -> counts.get(@@0@@) - counts.get(@@1@@));",
          ["b", "a"],
          ["b", "a", "top", "0"],
          "b에서 a를 빼면 큰 것부터, a에서 b를 빼면 작은 것부터입니다.",
        ),
      },
      {
        say: m("QA 담당", "검색어가 두 개뿐인 새벽에는 IndexOutOfBoundsException으로 화면이 안 떠요!"),
        item: x(
          "세 개보다 적을 때 멈추게 만든 줄을 찾으세요",
          "List<String> top = new ArrayList<>(counts.keySet());\ntop.sort((a, b) -> counts.get(b) - counts.get(a));\n¦System.out.println(top.subList(0, 3));",
          "System.out.println(top.subList(0, Math.min(3, top.size())));",
          "subList는 없는 자리까지 자르면 에러를 냅니다. 실제 개수와 3 중 작은 값까지만 자르세요.",
        ),
      },
    ],
    code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("커피", "케이크", "커피 ", "커피", "케이크");
        Map<String, Integer> counts = new HashMap<>();

        for (String word : words) {
            String key = word.trim();
            counts.put(key, counts.getOrDefault(key, 0) + 1);
        }

        List<String> top = new ArrayList<>(counts.keySet());
        top.sort((a, b) -> counts.get(b) - counts.get(a));
        System.out.println(top.subList(0, Math.min(3, top.size())));
    }
}`,
    outro: m("기획자", "첫 화면이 훨씬 살아 있어 보여요. 내일은 주간 순위도 이야기해요!"),
  },
  // 5단계 예외와 스트림
  {
    title: "거래처 주문 불러오기",
    brief: m("운영 담당", "거래처가 보낸 주문을 읽어 합계를 구해 주세요. 가끔 깨진 줄이 있는데, 그 줄은 빼고 무엇이 빠졌는지 알려 주세요."),
    steps: [
      {
        item: p(
          "깨진 줄을 만나면 어떻게 하는 게 좋을까요?",
          [
            w("건너뛰고 기록을 남긴다", 'System.out.println("건너뜀: " + line);', "나머지 주문은 처리되고, 빠진 줄은 거래처에 다시 물어볼 수 있습니다."),
            w("0원으로 넣는다", "return new Order(name, 0);", "합계가 틀렸는데 아무도 모릅니다."),
            w("프로그램을 멈춘다", "System.exit(1);", "한 줄 때문에 나머지 주문까지 모두 못 받습니다."),
          ],
          "요청대로 빼되, 뺐다는 사실은 꼭 남기세요.",
        ),
      },
      {
        item: q(
          "가격을 숫자로 바꾸다 실패하면 기록하세요",
          '@@0@@ {\n    int price = Integer.parseInt(parts[1].trim());\n} @@1@@ (NumberFormatException e) {\n    System.out.println("건너뜀: " + line);\n}',
          ["try", "catch"],
          ["try", "catch", "except", "throw"],
          "parseInt는 숫자가 아닌 글자를 만나면 NumberFormatException을 던집니다.",
        ),
      },
      {
        say: m("운영 담당", "쉼표가 없는 줄에서 ArrayIndexOutOfBoundsException으로 멈췄어요!"),
        item: x(
          "쉼표 없는 줄의 예외를 잡지 못한 줄을 찾으세요",
          'String[] parts = line.split(",");\ntry {\n    int price = Integer.parseInt(parts[1].trim());\n    return Optional.of(new Order(parts[0], price));\n¦} catch (NumberFormatException e) {\n    System.out.println("건너뜀: " + line);\n    return Optional.empty();\n}',
          "} catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {",
          "쉼표가 없으면 parts[1]이 없습니다. |로 이으면 두 예외를 함께 잡을 수 있어요.",
        ),
      },
      {
        say: m("동료 개발자", "그냥 모든 예외를 잡으면 편하지 않아요?"),
        item: p(
          "어떤 예외를 잡는 게 좋을까요?",
          [
            w("예상한 예외만 잡는다", "catch (NumberFormatException | ArrayIndexOutOfBoundsException e)", "깨진 줄은 넘어가고, 예상 못 한 버그는 그대로 드러납니다."),
            w("모두 잡고 비워 둔다", "catch (Exception e) { }", "무슨 일이 있었는지 아무 흔적도 남지 않습니다."),
            w("Throwable까지 잡는다", "catch (Throwable t)", "메모리 부족처럼 계속하면 안 되는 문제까지 숨깁니다."),
          ],
          "어떻게 처리할지 아는 예외만 잡으세요.",
        ),
      },
      {
        item: q(
          "성공한 주문만 남겨 목록으로 만드세요",
          "List<Order> orders = lines.stream()\n    .map(Main::parse)\n    .@@0@@(Optional::stream)\n    .@@1@@();",
          ["flatMap", "toList"],
          ["flatMap", "toList", "map", "sum"],
          "빈 Optional은 빈 스트림이 되어 사라지고, 값이 있는 것만 남습니다.",
        ),
      },
      {
        item: b(
          "주문의 가격만 꺼내 모두 더하세요",
          "int total =¦ orders.stream()¦\n    .mapToInt(Order::price)¦\n    .sum();",
          [".count();", ".filter(Order::price)", "Order::name"],
          "mapToInt로 숫자 스트림을 만들면 sum()을 쓸 수 있습니다.",
        ),
      },
    ],
    code: `import java.util.*;

public class Main {
    record Order(String name, int price) {}

    static Optional<Order> parse(String line) {
        String[] parts = line.split(",");
        try {
            int price = Integer.parseInt(parts[1].trim());
            return Optional.of(new Order(parts[0], price));
        } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
            System.out.println("건너뜀: " + line);
            return Optional.empty();
        }
    }

    public static void main(String[] args) {
        List<String> lines = List.of("머그컵, 9000", "텀블러, 만원", "접시", "컵받침, 3000");
        List<Order> orders = lines.stream()
            .map(Main::parse)
            .flatMap(Optional::stream)
            .toList();
        int total = orders.stream()
            .mapToInt(Order::price)
            .sum();
        System.out.println("합계: " + total);
    }
}`,
    outro: m("운영 담당", "빠진 줄만 거래처에 다시 받으면 되겠네요. 정말 편해졌어요!"),
  },
];
