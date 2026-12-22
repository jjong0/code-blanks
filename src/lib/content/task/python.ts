import { b, m, p, q, w, x, type Task } from "../q";

/** 실무 과제: 단계마다 하나. 완성 코드는 그대로 실행된다 */
export const pythonTasks: (Task | undefined)[] = [
  // 1단계 변수와 출력
  {
    title: "카페 영수증 출력",
    brief: m("점장", "주문하면 영수증이 나오게 해 주세요. 메뉴 이름, 잔 수, 합계가 보이면 돼요. 가격은 가끔 바뀌어요."),
    steps: [
      {
        item: p(
          "가격이 가끔 바뀐다면 합계를 어떻게 계산하는 게 좋을까요?",
          [
            w("가격을 변수에 담고 곱한다", "price = 4500\ntotal = price * count", "가격이 바뀌면 한 줄만 고치면 됩니다."),
            w("계산한 값을 직접 쓴다", "total = 9000", "잔 수나 가격이 바뀔 때마다 다시 계산해서 고쳐야 합니다."),
            w("가격을 글자로 담는다", 'price = "4500원"', "글자라서 곱셈을 하면 '4500원4500원'처럼 이어 붙습니다."),
          ],
          "바뀔 수 있는 값은 이름을 붙여 한 곳에 두세요.",
        ),
      },
      {
        item: q(
          "메뉴 이름과 가격을 문장에 넣어 확인하세요",
          'item = "아메리카노"\nprice = 4500\nprint(@@0@@"{item} {@@1@@}원")',
          ["f", "price"],
          ["f", "price", "$", "4500원", "count"],
          "따옴표 앞에 f를 붙이면 { } 안의 변수가 값으로 바뀝니다.",
        ),
      },
      {
        say: m("QA 담당", "2잔을 주문했더니 합계에 2가 끝없이 찍혀요!"),
        item: x(
          "2가 끝없이 찍히게 만든 줄을 찾으세요",
          'item = "아메리카노"\nprice = 4500\n¦count = input("몇 잔? ")\n\ntotal = price * count\nprint(f"합계: {total}원")',
          'count = int(input("몇 잔? "))',
          'input()은 늘 문자열을 돌려줍니다. "2"에 4500을 곱하면 2가 4500번 이어져요.',
        ),
      },
      {
        item: b("합계를 계산해 total에 넣으세요", "total¦ =¦ price¦ *¦ count", ["+", "==", "str("], "가격과 잔 수를 곱해 합계를 구합니다.", ["total = count * price"]),
      },
      {
        say: m("점장", "9000원보다 9,000원이 읽기 편하겠어요."),
        item: q(
          "합계에 세 자리마다 쉼표를 넣으세요",
          'total = 9000\nprint(f"합계: {total@@0@@}원")',
          [":,"],
          [":,", ",", ":.2f", ":원"],
          "f-string에서 값 뒤에 :, 를 붙이면 쉼표가 들어갑니다. total 자체는 숫자 그대로예요.",
        ),
      },
      {
        say: m("동료 개발자", "다음 달부터는 제가 이 코드를 이어받아요."),
        item: p(
          "이어받을 사람을 위해 변수 이름을 어떻게 짓는 게 좋을까요?",
          [
            w("뜻이 보이게 짓는다", "price, count, total", "코드만 읽어도 무엇을 계산하는지 알 수 있습니다."),
            w("짧게 한 글자로 짓는다", "p, c, t", "몇 줄만 지나도 무엇이 무엇인지 헷갈립니다."),
            w("번호를 붙인다", "num1, num2, num3", "숫자라는 것만 알 뿐, 가격인지 잔 수인지 알 수 없습니다."),
          ],
          "코드는 쓰는 시간보다 읽는 시간이 훨씬 깁니다.",
        ),
      },
    ],
    code: `item = "아메리카노"
price = 4500
count = int(input("몇 잔? "))

total = price * count
print(f"{item} {count}잔")
print(f"합계: {total:,}원")`,
    outro: m("점장", "딱 필요한 영수증이에요. 메뉴가 늘어나도 쉽게 바꿀 수 있겠어요."),
  },
  // 2단계 조건과 반복
  {
    title: "배송비 계산",
    brief: m("팀장", "주문마다 배송비를 계산해 주세요. 기본은 3,000원이고, 5만 원 이상이면 무료예요. 주문은 하루에 수백 건씩 들어와요."),
    steps: [
      {
        item: p(
          "수백 건의 주문을 어떻게 처리하는 게 좋을까요?",
          [
            w("주문 목록을 for로 돈다", "for price, city in orders:", "주문이 몇 건이든 코드는 그대로입니다."),
            w("주문마다 코드를 복사한다", "price1 = 52000\nprice2 = 18000", "규칙이 바뀌면 복사한 곳을 모두 고쳐야 하고, 하나쯤 빠뜨리기 쉽습니다."),
            w("번호를 직접 세며 돈다", "i = 0\nwhile i < len(orders):", "동작은 하지만 i를 늘리는 걸 잊으면 끝나지 않습니다. 목록을 돌 때는 for가 안전해요."),
          ],
          "같은 일을 여러 번 할 때는 목록과 반복문을 씁니다.",
        ),
      },
      {
        item: q(
          "주문의 금액과 도시를 하나씩 꺼내 출력해 보세요",
          'orders = [(52000, "서울"), (18000, "제주")]\nfor price, city @@0@@ orders:\n    @@1@@(price, city)',
          ["in", "print"],
          ["in", "print", "of", "echo"],
          "(금액, 도시)로 묶인 값은 변수 두 개로 나눠 받을 수 있습니다.",
        ),
      },
      {
        item: b(
          "5만 원 이상이면 배송비 0원, 아니면 3000원으로 정하세요",
          "if¦ price >= 50000¦:¦\n    fee = 0¦\nelse:¦\n    fee = 3000",
          ["price >= 5000", "elif:", "fee == 0"],
          "조건에 맞으면 if 쪽, 아니면 else 쪽만 실행됩니다.",
        ),
      },
      {
        say: m("QA 담당", "어제 코드를 고친 뒤로 딱 5만 원인 주문에 배송비가 붙어요!"),
        item: x(
          "딱 5만 원일 때 틀리게 만든 줄을 찾으세요",
          "for price, city in orders:\n¦    if price > 50000:\n        fee = 0\n    else:\n        fee = 3000",
          "if price >= 50000:",
          "'이상'은 그 값도 포함합니다. 경계에 있는 값은 꼭 따로 시험해 보세요.",
        ),
      },
      {
        say: m("팀장", "아, 제주는 3,000원을 더 받아요. 무료 배송 주문이어도요."),
        item: p(
          "제주 추가 요금을 어떻게 넣는 게 좋을까요?",
          [
            w("배송비를 정한 뒤 따로 더한다", 'if city == "제주":\n    fee += 3000', "무료든 아니든 제주면 3,000원이 더해집니다. 규칙 두 개가 코드에서도 두 개로 보여요."),
            w("elif로 이어 붙인다", 'elif city == "제주":\n    fee = 6000', "5만 원 이상이면 앞의 if에서 끝나서, 무료 배송 제주 주문에는 추가 요금이 빠집니다."),
            w("5만 원 미만일 때만 더한다", 'if price < 50000 and city == "제주":', "무료 배송 주문도 받아야 한다는 조건을 놓쳤습니다."),
          ],
          "서로 상관없는 규칙은 따로 떨어진 if로 쓰세요.",
        ),
      },
      {
        item: q(
          "제주면 배송비에 3000원을 더하세요",
          'if city @@0@@ "제주":\n    fee @@1@@ 3000',
          ["==", "+="],
          ["==", "+=", "=", "=+"],
          "비교는 ==, 지금 값에 더하기는 += 입니다. fee = 3000으로 쓰면 원래 배송비가 사라져요.",
        ),
      },
    ],
    code: `orders = [(52000, "서울"), (18000, "제주"), (50000, "부산")]

for price, city in orders:
    if price >= 50000:
        fee = 0
    else:
        fee = 3000
    if city == "제주":
        fee += 3000
    print(f"{city}: {fee}원")`,
    outro: m("팀장", "경계 값까지 확인해 줘서 고마워요. 내일 주문부터 바로 쓸게요."),
  },
  // 3단계 함수와 자료구조
  {
    title: "재고 부족 알림",
    brief: m("물류 담당", "재고가 5개보다 적은 상품을 매일 아침 알려 주세요. 상품마다 남은 개수가 따로 있어요."),
    steps: [
      {
        item: p(
          "상품 이름과 남은 개수를 어떻게 담는 게 좋을까요?",
          [
            w("딕셔너리에 짝지어 담는다", 'stock = {"머그컵": 3, "텀블러": 12}', "이름으로 바로 찾을 수 있고, 이름과 개수가 어긋날 일이 없습니다."),
            w("리스트 두 개로 나눈다", 'names = ["머그컵", "텀블러"]\ncounts = [3, 12]', "한쪽만 지우거나 정렬하면 이름과 개수가 어긋납니다."),
            w("한 문자열에 모두 쓴다", 'stock = "머그컵:3,텀블러:12"', "쓸 때마다 잘라서 숫자로 바꿔야 합니다."),
          ],
          "이름으로 값을 찾는 데이터에는 딕셔너리가 잘 맞습니다.",
        ),
      },
      {
        item: q(
          "기준 limit을 따로 주지 않으면 5를 쓰고, 결과를 돌려주게 하세요",
          "def find_low(stock, @@0@@):\n    low = []\n    @@1@@ low",
          [["limit=5", "limit = 5"], "return"],
          ["limit=5", "return", "limit==5", "print", "5=limit"],
          "기본값을 두면 평소에는 간단히 부르고, 필요할 때만 기준을 바꿀 수 있습니다.",
        ),
      },
      {
        item: b(
          "limit보다 적게 남은 상품 이름만 골라 돌려주세요",
          "return¦ [name¦ for name, count¦ in¦ stock.items()¦ if count < limit¦]",
          ["stock.values()", " if count > limit", "while"],
          "items()로 이름과 개수를 함께 꺼내고, if로 남길 것만 고릅니다.",
        ),
      },
      {
        say: m("QA 담당", "다 팔려서 0개인 접시가 알림에서 빠졌어요!"),
        item: x(
          "0개인 상품을 빠뜨린 줄을 찾으세요",
          'def find_low(stock, limit=5):\n¦    return [name for name, count in stock.items() if count and count < limit]\n\nstock = {"머그컵": 3, "텀블러": 12, "접시": 0}\nprint(find_low(stock))',
          "return [name for name, count in stock.items() if count < limit]",
          "0은 조건에서 거짓으로 취급됩니다. 'if count'는 0개인 상품을 걸러 버려요.",
        ),
      },
      {
        say: m("물류 담당", "부족한 게 없는 날에는 빈 알림이 오네요. 안내 문구를 넣어 주세요."),
        item: q(
          "이름을 쉼표로 잇고, 비어 있으면 안내 문구를 쓰세요",
          'low = find_low(stock)\nprint(", ".@@0@@(low) @@1@@ "모두 충분해요")',
          ["join", "or"],
          ["join", "or", "and", "split"],
          "빈 문자열은 거짓이라서 or 뒤의 문구가 쓰입니다.",
        ),
      },
      {
        say: m("팀장", "같은 목록을 이메일로도 보낼 거예요."),
        item: p(
          "find_low는 결과를 어떻게 내보내는 게 좋을까요?",
          [
            w("목록을 return한다", "return low", "받는 쪽에서 화면에 찍든 이메일로 보내든 자유롭게 쓸 수 있습니다."),
            w("함수 안에서 print한다", "print(low)", "화면에만 나오고 값은 None이라서 이메일에 쓸 수 없습니다."),
            w("전역 변수에 넣는다", "global result\nresult = low", "다른 곳에서 언제 바뀌는지 알기 어려워 버그를 찾기 힘들어집니다."),
          ],
          "계산하는 함수와 보여 주는 코드를 나누면 다시 쓰기 쉽습니다.",
        ),
      },
    ],
    code: `def find_low(stock, limit=5):
    return [name for name, count in stock.items() if count < limit]

stock = {"머그컵": 3, "텀블러": 12, "접시": 0}
low = find_low(stock)
print(", ".join(low) or "모두 충분해요")`,
    outro: m("물류 담당", "오늘 아침 알림을 보고 접시를 바로 주문했어요. 고마워요!"),
  },
  // 4단계 클래스와 예외
  {
    title: "할인 쿠폰",
    brief: m("마케팅 담당", "할인율과 남은 장수가 있는 쿠폰을 만들어 주세요. 쓰면 한 장씩 줄고, 다 쓰면 더 못 쓰게요. 행사마다 쿠폰이 여러 종류예요."),
    steps: [
      {
        item: p(
          "여러 종류의 쿠폰을 어떻게 표현하는 게 좋을까요?",
          [
            w("쿠폰 클래스를 만든다", "Coupon(rate=10, left=100)", "할인율과 남은 장수, 쓰는 방법이 한곳에 모이고 쿠폰마다 따로 관리됩니다."),
            w("쿠폰마다 전역 변수를 둔다", "spring_rate = 10\nspring_left = 100", "쿠폰이 늘 때마다 변수와 코드가 함께 늘어납니다."),
            w("할인율마다 함수를 만든다", "def use_10_percent(price):", "남은 장수를 둘 곳이 없고, 새 할인율마다 함수가 필요합니다."),
          ],
          "값과 그 값을 바꾸는 동작이 늘 함께 다니면 클래스로 묶으세요.",
        ),
      },
      {
        item: q(
          "쿠폰을 만들 때 할인율과 남은 장수를 저장하세요",
          "class Coupon:\n    def __init__(@@0@@, rate, left):\n        self.rate = rate\n        @@1@@ = left",
          ["self", "self.left"],
          ["self", "self.left", "this", "left", "Coupon"],
          "self.에 넣은 값은 그 쿠폰 객체에 남습니다.",
        ),
      },
      {
        say: m("팀장", "다 쓴 쿠폰을 쓰려고 하면 어떻게 알려 줄까요?"),
        item: p(
          "쿠폰을 쓸 수 없을 때 어떻게 하는 게 좋을까요?",
          [
            w("예외를 일으킨다", 'raise CouponError("남은 쿠폰이 없어요")', "실패를 모르고 지나칠 수 없고, 이유도 함께 전달됩니다."),
            w("-1을 돌려준다", "return -1", "확인을 잊으면 가격이 -1원인 주문이 만들어집니다."),
            w("조용히 원래 가격을 돌려준다", "return price", "손님은 할인된 줄 알고 결제합니다. 왜 할인이 안 됐는지도 알 수 없어요."),
          ],
          "정상 결과로 착각할 수 있는 값 대신, 실패라는 것이 분명히 드러나게 하세요.",
        ),
      },
      {
        item: b(
          "남은 장수가 없으면 CouponError를 일으키세요",
          'if¦ self.left <= 0¦:¦\n    raise¦ CouponError(¦"남은 쿠폰이 없어요"¦)',
          ["throw", "self.left >= 0", "except"],
          "파이썬에서 예외를 일으키는 키워드는 raise입니다.",
        ),
      },
      {
        say: m("QA 담당", "한 장짜리 쿠폰이 몇 번이고 계속 써져요!"),
        item: x(
          "장수가 줄지 않게 만든 줄을 찾으세요",
          'def use(self, price):\n    if self.left <= 0:\n        raise CouponError("남은 쿠폰이 없어요")\n¦    left = self.left - 1\n    return price * (100 - self.rate) // 100',
          "self.left -= 1",
          "left는 함수가 끝나면 사라지는 지역 변수입니다. 객체의 값을 바꾸려면 self.left에 써야 해요.",
        ),
      },
      {
        item: q(
          "쿠폰을 쓰다 실패하면 이유를 출력하고 계속하세요",
          "for price in [20000, 30000]:\n    @@0@@:\n        print(coupon.use(price))\n    @@1@@ CouponError as e:\n        print(e)",
          ["try", "except"],
          ["try", "except", "catch", "if"],
          "예상한 예외만 골라 잡으면, 다른 실수는 숨지 않고 드러납니다.",
        ),
      },
    ],
    code: `class CouponError(Exception):
    pass

class Coupon:
    def __init__(self, rate, left):
        self.rate = rate
        self.left = left

    def use(self, price):
        if self.left <= 0:
            raise CouponError("남은 쿠폰이 없어요")
        self.left -= 1
        return price * (100 - self.rate) // 100

coupon = Coupon(rate=10, left=1)
for price in [20000, 30000]:
    try:
        print(coupon.use(price))
    except CouponError as e:
        print(e)`,
    outro: m("마케팅 담당", "여름 행사 쿠폰은 숫자만 바꿔서 바로 만들었어요!"),
  },
  // 5단계 실전 관용구
  {
    title: "서버 오류 로그 분석",
    brief: m("팀장", "어젯밤 서버 오류가 많았대요. 로그에서 500번대 오류가 가장 많은 주소를 찾아 주세요. 로그 파일이 몇 GB예요."),
    steps: [
      {
        item: p(
          "몇 GB짜리 로그 파일을 어떻게 읽는 게 좋을까요?",
          [
            w("한 줄씩 읽는다", "for line in file:", "한 번에 한 줄만 메모리에 두므로 파일이 아무리 커도 괜찮습니다."),
            w("한꺼번에 읽어 나눈다", 'file.read().split("\\n")', "파일 전체와 나눈 결과가 모두 메모리에 올라가 프로그램이 죽을 수 있습니다."),
            w("줄 목록으로 읽는다", "file.readlines()", "모든 줄이 한꺼번에 메모리에 올라갑니다."),
          ],
          "큰 파일은 필요한 만큼만 읽으면서 처리하세요.",
        ),
      },
      {
        item: q(
          "주소마다 횟수를 세는 Counter를 준비하세요",
          'from @@0@@ import Counter\n\ncounts = Counter()\ncounts["/pay"] @@1@@ 1',
          ["collections", "+="],
          ["collections", "+=", "itertools", "++"],
          "Counter는 처음 보는 키를 0으로 시작해서, 있는지 확인하지 않고 바로 더할 수 있습니다.",
        ),
      },
      {
        item: b("많이 나온 순서로 n개를 돌려주세요", "return¦ counts¦.most_common(¦n¦)", [".sort(", ".max(", "print("], "most_common(n)은 (주소, 횟수)를 많은 순서로 n개 돌려줍니다."),
      },
      {
        say: m("QA 담당", "로그 중간에 빈 줄이 있으면 IndexError로 멈춰요!"),
        item: x(
          "빈 줄에서 멈추게 만든 줄을 찾으세요",
          'def top_errors(lines, n=2):\n    counts = Counter()\n    for line in lines:\n        parts = line.split()\n¦        if parts[1].startswith("5"):\n            counts[parts[0]] += 1\n    return counts.most_common(n)',
          'if len(parts) == 2 and parts[1].startswith("5"):',
          "빈 줄을 나누면 빈 리스트라서 parts[1]이 없습니다. 실제 데이터에는 늘 깨진 줄이 섞여 있어요.",
        ),
      },
      {
        item: q(
          "주소와 횟수를 한 줄씩 출력하세요",
          'for path, count @@0@@ top_errors(log):\n    print(@@1@@"{path}: {count}번")',
          ["in", "f"],
          ["in", "f", "of", "$"],
          "(주소, 횟수) 짝을 변수 두 개로 나눠 받습니다.",
        ),
      },
      {
        say: m("동료 개발자", "이 함수에 테스트를 붙이고 싶어요."),
        item: p(
          "테스트하기 쉬우려면 top_errors가 무엇을 받는 게 좋을까요?",
          [
            w("줄을 받는다", "def top_errors(lines):", "파일이든 리스트든 줄을 하나씩 주기만 하면 됩니다. 테스트에는 짧은 리스트를 넘기면 돼요."),
            w("함수 안에서 정해진 파일을 연다", 'open("/var/log/app.log")', "테스트할 때마다 그 위치에 파일을 만들어야 합니다."),
            w("전역 변수의 로그를 읽는다", "for line in LOG:", "테스트끼리 같은 변수를 함께 써서 서로 영향을 줍니다."),
          ],
          "읽는 일과 계산하는 일을 나누면 계산만 따로 시험할 수 있습니다.",
        ),
      },
    ],
    code: `from collections import Counter

def top_errors(lines, n=2):
    counts = Counter()
    for line in lines:
        parts = line.split()
        if len(parts) == 2 and parts[1].startswith("5"):
            counts[parts[0]] += 1
    return counts.most_common(n)

log = ["/pay 500", "/home 200", "/pay 502", "", "/cart 500"]
for path, count in top_errors(log):
    print(f"{path}: {count}번")`,
    outro: m("팀장", "결제 쪽이 문제였네요. 덕분에 원인을 금방 찾았어요."),
  },
];
