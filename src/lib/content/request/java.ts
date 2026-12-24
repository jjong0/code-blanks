import type { ClientRequest } from "../q";
import { compared } from "./compared";

/** 자바는 브라우저에서 실행할 수 없어서 블록을 비교해 채점한다. 고친 뒤에는 npm run check:java로 실제로 돌려 본다 */
export const javaRequests: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  compared({
    title: "주차 요금 계산",
    file: "Ticket.java",
    sample: `Ticket ticket = new Ticket(45);
ticket.fee();  // 1000`,
    stages: [
      {
        say: "주차장 요금 계산기가 필요해요. 처음 30분은 무료이고, 그 뒤로는 10분마다 500원이에요. 10분을 다 못 채워도 한 번 더 받아요. 시간이 음수로 들어온 적이 있어서 그건 막아 주세요. 한 번 만든 주차권의 시간은 밖에서 바꿀 수 없어야 해요.",
        code: `public class Ticket {
    @@0@@ int minutes;

    public Ticket(int minutes) {
        if (@@1@@) {
            throw new IllegalArgumentException("시간은 0분 이상이어야 해요");
        }
        @@2@@;
    }

    public int minutes() {
        return minutes;
    }

    public int fee() {
        if (minutes <= 30) return 0;
        int units = @@3@@;
        return units * 500;
    }
}`,
        answers: ["private final", "minutes < 0", "this.minutes = minutes", "(minutes - 30 + 9) / 10"],
        wrong: {
          public: [0, "밖에서 ticket.minutes = 0으로 바꿔 요금을 안 낼 수 있어요."],
          "minutes > 0": [1, "조건이 거꾸로라 정상 시간은 막히고 음수는 통과해요."],
          "minutes = minutes": [2, "매개변수를 자기 자신에게 넣을 뿐이라 필드가 비어 있어요. 필드에 private final을 붙이면 컴파일되지 않아요."],
          "(minutes - 30) / 10": [3, "정수 나눗셈은 나머지를 버려서, 45분이면 500원만 나와요."],
        },
        checks: [
          { name: "30분까지 무료", given: "new Ticket(30).fee()", want: "0", blanks: [1, 2] },
          { name: "남는 시간도 한 번 더 받기", given: "new Ticket(45).fee()", want: "1000", blanks: [1, 2, 3] },
          { name: "시간 기억하기", given: "new Ticket(45).minutes()", want: "45", blanks: [1, 2] },
          { name: "음수 시간 막기", given: "new Ticket(-5)", want: "IllegalArgumentException: 시간은 0분 이상이어야 해요", blanks: [1] },
          {
            name: "밖에서 시간을 못 바꾸게 하기",
            given: "minutes 필드에 붙은 말",
            run: `return java.lang.reflect.Modifier.toString(Ticket.class.getDeclaredField("minutes").getModifiers());`,
            want: "private final",
            blanks: [0],
          },
        ],
        hints: [
          "생성자 안에서 minutes라고만 쓰면 매개변수를 뜻해요. 필드는 this.를 붙여 가리켜요.",
          "정수끼리 나누면 소수점 아래를 버려요. 나누기 전에 9를 더하면 1분만 남아도 한 단위로 올라가요.",
        ],
      },
      {
        say: "요금 방식이 늘었어요. 하루 요금은 아무리 길어도 20,000원까지만 받아요. 전기차는 그렇게 정해진 요금의 반만 받고요. 다음 달에 경차 할인도 생기니까, 새 방식을 넣을 때 Ticket은 고치지 않게 해 주세요.",
        code: `interface FeeRule {
    int apply(int fee);
}

class NormalRule implements FeeRule {
    @Override
    public int apply(int fee) {
        return fee;
    }
}

class ElectricRule @@0@@ {
    @Override
    public int apply(int fee) {
        return @@1@@;
    }
}

public class Ticket {
    private static final int DAY_MAX = 20_000;

    private final int minutes;
    private final @@2@@ rule;

    public Ticket(int minutes, FeeRule rule) {
        if (minutes < 0) {
            throw new IllegalArgumentException("시간은 0분 이상이어야 해요");
        }
        this.minutes = minutes;
        this.rule = rule;
    }

    public int fee() {
        if (minutes <= 30) return 0;
        int units = (minutes - 30 + 9) / 10;
        return @@3@@;
    }
}`,
        answers: ["implements FeeRule", "fee / 2", "FeeRule", "rule.apply(Math.min(units * 500, DAY_MAX))"],
        wrong: {
          "extends FeeRule": [0, "FeeRule은 인터페이스라 클래스가 extends로 물려받을 수 없어요. 컴파일되지 않아요."],
          "fee * 0.5": [1, "0.5를 곱하면 double이 되어 int로 돌려줄 수 없어요. 컴파일되지 않아요."],
          ElectricRule: [2, "전기차 방식만 담을 수 있어서 다른 방식을 넣는 줄이 컴파일되지 않아요."],
          "Math.min(rule.apply(units * 500), DAY_MAX)": [3, "할인을 먼저 해서 전기차가 10시간 세우면 14,250원이 나와요. 하루 최대 금액부터 적용해야 해요."],
        },
        checks: [
          { name: "일반 요금은 그대로", given: "new Ticket(45, new NormalRule()).fee()", want: "1000", blanks: [2] },
          { name: "전기차는 반만 받기", given: "new Ticket(45, new ElectricRule()).fee()", want: "500", blanks: [0, 1] },
          { name: "하루 최대 금액의 반", given: "new Ticket(600, new ElectricRule()).fee()", want: "10000", blanks: [0, 1, 3] },
          { name: "Ticket을 안 고치고 새 방식 넣기", given: "new Ticket(45, fee -> fee - 300).fee()", want: "700", blanks: [2] },
        ],
        hints: [
          "Ticket이 아는 것은 '요금을 받아 요금을 돌려준다'는 약속뿐이어야 새 방식을 넣어도 고칠 것이 없어요.",
          "괄호 안쪽이 먼저 계산돼요. 최대 금액을 정한 다음 그 값을 규칙에 넘겨 보세요.",
        ],
      },
    ],
    outro: "경차 할인은 클래스 하나만 더 만들어서 끝났어요. 요금표가 바뀌어도 걱정이 없네요.",
    review: [
      ["private final로 지키기", "필드를 숨기고 한 번만 넣게 하면, 생성자에서 확인한 값이 끝까지 그대로입니다."],
      ["정수 나눗셈 올림", "(값 + 단위 - 1) / 단위로 쓰면 소수를 쓰지 않고도 올림이 됩니다."],
      ["약속에 기대기", "Ticket은 FeeRule만 알고 있어서, 새 할인은 클래스를 더하는 것으로 끝납니다."],
    ],
  }),
  compared({
    title: "도서관 예약 대기 줄",
    file: "WaitingList.java",
    sample: `WaitingList list = new WaitingList();
list.join("토지", "민지");  // 1
list.next("토지");         // "민지"`,
    stages: [
      {
        say: "인기 있는 책은 예약이 밀려요. 책마다 줄을 따로 세우고, 신청하면 몇 번째인지 알려 주세요. 책이 돌아오면 먼저 신청한 분부터 한 분씩 불러요. 같은 분이 두 번 신청해도 한 번만 세고, 기다리는 분이 없으면 \"없음\"이라고 해 주세요.",
        code: `import java.util.*;

public class WaitingList {
    private final Map<String, Deque<String>> lines = new HashMap<>();

    public int join(String book, String name) {
        Deque<String> line = lines.@@0@@;
        if (!line.contains(name)) line.@@1@@;
        return line.size();
    }

    public String next(String book) {
        Deque<String> line = lines.@@2@@;
        return line.isEmpty() ? "없음" : line.@@3@@;
    }
}`,
        answers: ["computeIfAbsent(book, k -> new ArrayDeque<>())", "addLast(name)", "getOrDefault(book, new ArrayDeque<>())", "pollFirst()"],
        wrong: {
          "get(book)": [[0, 2], "아직 줄이 없는 책이면 null이 와서, 바로 다음 줄에서 NullPointerException이 나요."],
          "addFirst(name)": [1, "늦게 온 분이 맨 앞에 서서 먼저 불려요."],
          "peekFirst()": [3, "맨 앞을 보기만 하고 빼지 않아서, 같은 분을 계속 불러요."],
        },
        checks: [
          { name: "처음 신청하면 1번", given: `new WaitingList().join("토지", "민지")`, want: "1", blanks: [0] },
          {
            name: "신청한 순서대로 부르기",
            given: "민지, 준호가 신청한 뒤 한 번 부르기",
            run: `var w = new WaitingList(); w.join("토지", "민지"); w.join("토지", "준호"); return w.next("토지");`,
            want: "민지",
            blanks: [0, 1],
          },
          {
            name: "부른 분은 줄에서 빼기",
            given: "민지, 준호가 신청한 뒤 세 번 부르기",
            run: `var w = new WaitingList(); w.join("토지", "민지"); w.join("토지", "준호"); return w.next("토지") + ", " + w.next("토지") + ", " + w.next("토지");`,
            want: "민지, 준호, 없음",
            blanks: [0, 3],
          },
          {
            name: "책마다 따로 세기",
            given: "토지에 두 명, 데미안에 한 명이 신청할 때 받는 번호",
            run: `var w = new WaitingList(); return w.join("토지", "민지") + ", " + w.join("토지", "준호") + ", " + w.join("데미안", "서연");`,
            want: "1, 2, 1",
            blanks: [0],
          },
          { name: "아무도 없는 책", given: `new WaitingList().next("데미안")`, want: "없음", blanks: [2] },
        ],
        hints: [
          "신청할 때는 줄이 없으면 만들어서 맵에 넣어 둬야 다음 신청도 같은 줄에 서요.",
          "부를 때는 새 줄을 맵에 남길 필요가 없어요. 없으면 빈 줄로 보면 돼요.",
          "Deque에서 peek은 보기만 하고, poll은 꺼내면서 빼요.",
        ],
      },
      {
        say: "신청을 취소하는 분도 있어요. 취소했으면 true, 줄에 없던 분이면 false를 돌려주세요. 그리고 한 사람이 몇 권을 기다리는지 표로 보고 싶어요. 이름은 가나다순으로 나오면 좋겠어요.",
        sample: `list.cancel("토지", "민지");  // true
list.countByName();          // {민지=2, 준호=1}`,
        code: `import java.util.*;

public class WaitingList {
    private final Map<String, Deque<String>> lines = new HashMap<>();

    public int join(String book, String name) {
        Deque<String> line = lines.computeIfAbsent(book, k -> new ArrayDeque<>());
        if (!line.contains(name)) line.addLast(name);
        return line.size();
    }

    public String next(String book) {
        Deque<String> line = lines.getOrDefault(book, new ArrayDeque<>());
        return line.isEmpty() ? "없음" : line.pollFirst();
    }

    public boolean cancel(String book, String name) {
        Deque<String> line = lines.get(book);
        return line != null && @@0@@;
    }

    public Map<String, Integer> countByName() {
        Map<String, Integer> counts = @@1@@;
        for (@@2@@) {
            for (String name : line) @@3@@;
        }
        return counts;
    }
}`,
        answers: ["line.remove(name)", "new TreeMap<>()", "Deque<String> line : lines.values()", "counts.merge(name, 1, Integer::sum)"],
        wrong: {
          "line.contains(name)": [0, "줄에 있는지 확인만 하고 빼지 않아서, 취소한 분이 그대로 불려요."],
          "new HashMap<>()": [1, "HashMap은 순서를 지키지 않아서 이름이 뒤섞여 나와요."],
          "String line : lines.keySet()": [2, "keySet은 책 이름만 줘요. 글자 하나를 사람들처럼 돌 수 없어서 컴파일되지 않아요."],
          "counts.put(name, 1)": [3, "볼 때마다 1로 덮어써서 여러 권을 기다려도 1이에요."],
        },
        checks: [
          {
            name: "취소하면 줄에서 빼기",
            given: "민지, 준호가 신청하고 민지가 취소한 뒤 한 번 부르기",
            run: `var w = new WaitingList(); w.join("토지", "민지"); w.join("토지", "준호"); return w.cancel("토지", "민지") + ", " + w.next("토지");`,
            want: "true, 준호",
            blanks: [0],
          },
          {
            name: "몇 권 기다리는지 세기",
            given: "민지는 두 권, 준호는 한 권 신청",
            run: `var w = new WaitingList(); w.join("토지", "민지"); w.join("데미안", "민지"); w.join("토지", "준호"); return w.countByName();`,
            want: "{민지=2, 준호=1}",
            blanks: [2, 3],
          },
          {
            name: "이름은 가나다순",
            given: "하늘, 가은, 준호, 민지, 서연이 차례로 신청",
            run: `var w = new WaitingList(); for (String n : List.of("하늘", "가은", "준호", "민지", "서연")) w.join("토지", n); return w.countByName().keySet();`,
            want: "[가은, 민지, 서연, 준호, 하늘]",
            blanks: [1],
          },
          {
            name: "취소한 책은 세지 않기",
            given: "민지가 두 권 신청하고 한 권 취소",
            run: `var w = new WaitingList(); w.join("토지", "민지"); w.join("데미안", "민지"); w.cancel("토지", "민지"); return w.countByName();`,
            want: "{민지=1}",
            blanks: [0, 2],
          },
        ],
        hints: [
          "remove(값)은 그 값을 빼고, 실제로 뺐는지 true나 false로 알려 줘요.",
          "merge는 키가 없으면 1을 넣고, 있으면 원래 값에 1을 더해요.",
        ],
      },
    ],
    outro: "전화로 순서를 묻던 분들이 없어졌어요. 여러 권 기다리는 분도 한눈에 보여요.",
    review: [
      ["줄에는 Deque", "뒤에 넣고 앞에서 꺼내는 일이 이름 그대로 addLast와 pollFirst에 드러납니다."],
      ["없을 때 만들기와 없는 셈 치기", "넣을 때는 computeIfAbsent로 줄을 남기고, 볼 때는 getOrDefault로 빈 줄처럼 다룹니다."],
      ["정렬된 맵", "TreeMap을 쓰면 나중에 따로 정렬하지 않아도 키 순서대로 나옵니다."],
    ],
  }),
  compared({
    title: "별점 높은 상품 뽑기",
    file: "ReviewReport.java",
    sample: `ReviewReport.best(List.of(
    new Review("커피", 5), new Review("커피", 4), new Review("차", 3)));
// [커피 4.5, 차 3.0]`,
    stages: [
      {
        say: "첫 화면에 별점 높은 상품을 보여 주려고요. 상품마다 평균을 내서 높은 순서로 세 개만 뽑아 주세요. 평균이 같으면 이름순이에요. 옛날 자료에 0점이나 9점처럼 잘못된 별점이 섞여 있으니 1점부터 5점까지만 세 주세요. 점수는 소수 한 자리면 돼요.",
        code: `import java.util.*;
import java.util.stream.*;

record Review(String product, int stars) {}

public class ReviewReport {
    public static List<String> best(List<Review> reviews) {
        Map<String, Double> averages = reviews.stream()
                .filter(r -> @@0@@)
                .collect(Collectors.groupingBy(Review::product, @@1@@));

        return averages.entrySet().stream()
                .sorted(@@2@@
                        .thenComparing(Map.Entry.comparingByKey()))
                .limit(3)
                .map(e -> @@3@@)
                .toList();
    }
}`,
        answers: [
          "r.stars() >= 1 && r.stars() <= 5",
          "Collectors.averagingInt(Review::stars)",
          "Map.Entry.<String, Double>comparingByValue().reversed()",
          `String.format("%s %.1f", e.getKey(), e.getValue())`,
        ],
        wrong: {
          "r.stars() >= 1 || r.stars() <= 5": [0, "둘 중 하나만 맞아도 통과하니 0점도 9점도 모두 들어와요."],
          "Collectors.summingInt(Review::stars)": [1, "평균이 아니라 합계예요. Integer가 나와서 Map<String, Double>에 담을 수 없어 컴파일되지 않아요."],
          "Map.Entry.<String, Double>comparingByValue()": [2, "작은 값부터 정렬해서 별점이 낮은 상품이 뽑혀요."],
          [`e.getKey() + " " + e.getValue()`]: [3, "4.333333333333333처럼 소수점 아래가 길게 나와요."],
        },
        checks: [
          {
            name: "평균 높은 순서로",
            given: "차 3점, 커피 5점과 4점",
            run: `return ReviewReport.best(List.of(new Review("차", 3), new Review("커피", 5), new Review("커피", 4)));`,
            want: "[커피 4.5, 차 3.0]",
            blanks: [1, 2],
          },
          {
            name: "소수 한 자리로",
            given: "커피 5점, 4점, 4점",
            run: `return ReviewReport.best(List.of(new Review("커피", 5), new Review("커피", 4), new Review("커피", 4)));`,
            want: "[커피 4.3]",
            blanks: [1, 3],
          },
          {
            name: "잘못된 별점 빼기",
            given: "커피 4점, 0점, 9점",
            run: `return ReviewReport.best(List.of(new Review("커피", 4), new Review("커피", 0), new Review("커피", 9)));`,
            want: "[커피 4.0]",
            blanks: [0],
          },
          {
            name: "평균이 같으면 이름순",
            given: "차 4점, 과자 4점",
            run: `return ReviewReport.best(List.of(new Review("차", 4), new Review("과자", 4)));`,
            want: "[과자 4.0, 차 4.0]",
            blanks: [1],
          },
          {
            name: "세 개까지만",
            given: "과자 1점, 빵 2점, 차 3점, 커피 4점",
            run: `return ReviewReport.best(List.of(new Review("과자", 1), new Review("빵", 2), new Review("차", 3), new Review("커피", 4)));`,
            want: "[커피 4.0, 차 3.0, 빵 2.0]",
            blanks: [1, 2],
          },
        ],
        hints: [
          "groupingBy의 두 번째 자리에는 묶은 것들을 어떻게 모을지 적어요.",
          "comparingByValue는 작은 것부터예요. 큰 것부터 보려면 뒤집어야 해요.",
        ],
      },
      {
        say: "리뷰를 파일로 받게 됐어요. 한 줄이 \"커피,5\"처럼 생겼는데, 가끔 숫자 자리에 글자가 있거나 쉼표가 빠져 있어요. 그런 줄은 건너뛰고 나머지로 계산해 주세요. 읽을 수 있는 줄이 하나도 없으면 빈 화면 대신 오류로 알려 주세요.",
        sample: `ReviewReport.best(List.of("커피,5", "차,세개", "커피,4"));
// [커피 4.5]`,
        code: `import java.util.*;
import java.util.stream.*;

record Review(String product, int stars) {}

public class ReviewReport {
    static Optional<Review> parse(String line) {
        String[] parts = line.split(",");
        try {
            return @@0@@;
        } catch (@@1@@) {
            return @@2@@;
        }
    }

    public static List<String> best(List<String> lines) {
        Map<String, Double> averages = lines.stream()
                .map(ReviewReport::parse)
                .@@3@@
                .filter(r -> r.stars() >= 1 && r.stars() <= 5)
                .collect(Collectors.groupingBy(Review::product, Collectors.averagingInt(Review::stars)));
        if (averages.isEmpty()) {
            @@4@@;
        }

        return averages.entrySet().stream()
                .sorted(Map.Entry.<String, Double>comparingByValue().reversed()
                        .thenComparing(Map.Entry.comparingByKey()))
                .limit(3)
                .map(e -> String.format("%s %.1f", e.getKey(), e.getValue()))
                .toList();
    }
}`,
        answers: [
          "Optional.of(new Review(parts[0].trim(), Integer.parseInt(parts[1].trim())))",
          "NumberFormatException | ArrayIndexOutOfBoundsException e",
          "Optional.empty()",
          "flatMap(Optional::stream)",
          `throw new IllegalStateException("읽을 수 있는 리뷰가 없어요")`,
        ],
        wrong: {
          "new Review(parts[0].trim(), Integer.parseInt(parts[1].trim()))": [0, "Optional<Review>를 돌려주기로 했는데 Review를 그대로 돌려줘서 컴파일되지 않아요."],
          "NumberFormatException e": [1, "쉼표가 없는 줄은 parts[1]에서 다른 예외가 나서 잡지 못하고 멈춰요."],
          null: [2, "Optional 자리에 null이 가서, 다음 단계에서 NullPointerException이 나요."],
          "map(Optional::get)": [3, "빈 Optional에서 꺼내려다 NoSuchElementException이 나요."],
          "return null": [4, "부른 쪽은 이유를 모른 채 null을 받아 다른 곳에서 멈춰요."],
        },
        checks: [
          { name: "줄에서 상품과 별점 읽기", given: `ReviewReport.best(List.of("커피, 5", "차,3"))`, want: "[커피 5.0, 차 3.0]", blanks: [0] },
          { name: "숫자가 아닌 줄 건너뛰기", given: `ReviewReport.best(List.of("커피,5", "차,세개"))`, want: "[커피 5.0]", blanks: [0, 2, 3] },
          { name: "쉼표 없는 줄 건너뛰기", given: `ReviewReport.best(List.of("커피,5", "차 3"))`, want: "[커피 5.0]", blanks: [0, 1, 2, 3] },
          { name: "하나도 못 읽으면 알려 주기", given: `ReviewReport.best(List.of("커피,영"))`, want: "IllegalStateException: 읽을 수 있는 리뷰가 없어요", blanks: [2, 3, 4] },
        ],
        hints: [
          "parse는 읽었으면 값이 든 Optional을, 못 읽었으면 빈 Optional을 돌려줘요.",
          "flatMap(Optional::stream)은 값이 있으면 하나, 없으면 아무것도 흘려보내지 않아요.",
        ],
      },
    ],
    outro: "파일이 조금 엉망이어도 첫 화면이 멈추지 않네요. 잘못된 파일을 올리면 바로 알 수 있는 것도 좋아요.",
    review: [
      ["없을 수도 있음을 타입으로", "Optional을 돌려주면 부르는 쪽이 못 읽은 줄을 잊고 지나칠 수 없습니다."],
      ["잡을 예외만 잡기", "예상한 두 가지만 잡아서, 다른 실수는 숨지 않고 드러납니다."],
      ["묶으면서 바로 평균", "groupingBy에 averagingInt를 함께 쓰면 합계와 개수를 따로 세지 않아도 됩니다."],
    ],
  }),
];
