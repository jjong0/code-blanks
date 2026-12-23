import type { ClientRequest, RequestTest } from "../q";

const t = (name: string, args: unknown[], want: unknown, given?: string): RequestTest => ({ name, args, want, given });

const SALES = ["강남,머그컵,12000", "홍대,원두,18000", "강남,접시,9000"];

/** 클라이언트 요청: 여기 적힌 단계에서 블록으로 채우고, 다음 단계에서 직접 쓴다. check는 Python 코드이고 check 함수를 만들어야 한다 */
export const pythonRequests: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  // 3단계 함수와 자료구조
  {
    title: "매장별 매출표",
    fn: "sales_by_store",
    unit: "",
    // 순서까지 볼 때는 딕셔너리를 (매장, 합계) 리스트로 바꾼다
    check: `
def check(lines, top=None, order=False):
    try:
        result = sales_by_store(lines) if top is None else sales_by_store(lines, top)
    except ValueError as e:
        return f"ValueError: {e}"
    return list(result.items()) if order else result
`,
    sample: 'sales_by_store([\n    "강남,머그컵,12000",\n    "홍대,원두,18000",\n    "강남,접시,9000",\n])\n# {"강남": 21000, "홍대": 18000}',
    starter: "def sales_by_store(lines):\n    \n",
    stages: [
      {
        say: "매장에서 매출을 글자로 보내 줘요. 한 줄에 매장, 상품, 금액이 쉼표로 이어져 있어요. 매장 이름을 키로, 그 매장의 금액 합계를 값으로 담은 딕셔너리를 돌려주세요. 쉼표 앞뒤에 공백이 있을 때도 있으니 떼고 세어 주세요.",
        tests: [
          t("매장마다 합계 구하기", [SALES], { 강남: 21000, 홍대: 18000 }, "강남 12000, 홍대 18000, 강남 9000"),
          t("한 줄만 있어도 되기", [["부산,의자,60000"]], { 부산: 60000 }, '["부산,의자,60000"]'),
          t("쉼표 앞뒤 공백 떼기", [["강남 , 머그컵 , 12000", " 강남,접시,9000"]], { 강남: 21000 }, '["강남 , 머그컵 , 12000", " 강남,접시,9000"]'),
          t("띄어쓰기가 있는 상품 이름", [["홍대,큰 접시,15000"]], { 홍대: 15000 }, '["홍대,큰 접시,15000"]'),
          t("줄이 없으면 빈 딕셔너리", [[]], {}, "[]"),
        ],
        blocks: {
          code: "def sales_by_store(lines):\n    totals = {}\n    for line in lines:\n        store, _, amount = [part.strip() for part in @@0@@]\n        totals[@@1@@] = @@2@@ + @@3@@\n    return totals\n",
          answers: ['line.split(",")', "store", "totals.get(store, 0)", "int(amount)"],
          extra: ["line.split()", "line", "totals[store]", "amount"],
        },
        hints: [
          'line.split(",")로 나누면 세 조각이 나와요. 조각마다 strip()으로 공백을 떼세요.',
          "나눈 금액은 아직 글자예요. int()로 숫자로 바꿔야 더할 수 있어요.",
          "처음 나온 매장은 딕셔너리에 없어요. totals.get(store, 0)을 쓰면 없을 때 0부터 시작해요.",
        ],
        answer: `def sales_by_store(lines):
    totals = {}
    for line in lines:
        store, _, amount = [part.strip() for part in line.split(",")]
        totals[store] = totals.get(store, 0) + int(amount)
    return totals
`,
      },
      {
        say: "합계가 큰 매장부터 순서대로 담아 주세요. 합계가 같으면 매장 이름의 가나다순이에요. 두 번째 값 top에 숫자를 넘기면 위에서 그만큼만 담고, 안 넘기면 모두 담아요. 그리고 파일에 빈 줄과 #으로 시작하는 메모가 섞여 있어요. 그런 줄은 넘어가 주세요.",
        sample: "sales_by_store(lines, 3)  # 합계가 큰 매장 3곳",
        tests: [
          t("합계가 큰 매장부터", [["부산,컵,5000", "강남,컵,9000", "홍대,컵,7000"], null, true], [["강남", 9000], ["홍대", 7000], ["부산", 5000]], "부산 5000, 강남 9000, 홍대 7000 (매장, 합계 순서로 비교)"),
          t("합계가 같으면 가나다순", [["홍대,컵,5000", "강남,컵,5000", "부산,컵,9000"], null, true], [["부산", 9000], ["강남", 5000], ["홍대", 5000]], "홍대 5000, 강남 5000, 부산 9000 (매장, 합계 순서로 비교)"),
          t("위에서 top곳만 담기", [["부산,컵,5000", "강남,컵,9000", "홍대,컵,7000"], 2, true], [["강남", 9000], ["홍대", 7000]], "부산 5000, 강남 9000, 홍대 7000에서 top=2"),
          t("빈 줄과 메모 넘어가기", [["# 12월 매출", "강남,컵,9000", "   ", "  # 확인 필요", ""]], { 강남: 9000 }, '["# 12월 매출", "강남,컵,9000", "   ", "  # 확인 필요", ""]'),
        ],
        blocks: {
          code: 'def sales_by_store(lines, @@0@@):\n    totals = {}\n    for line in lines:\n        line = line.strip()\n        if @@1@@:\n            continue\n        store, _, amount = [part.strip() for part in line.split(",")]\n        totals[store] = totals.get(store, 0) + int(amount)\n\n    ranked = sorted(totals.items(), key=lambda item: @@2@@)\n    return dict(@@3@@)\n',
          answers: ["top=None", 'not line or line.startswith("#")', "(-item[1], item[0])", "ranked[:top]"],
          extra: ["top", 'line.startswith("#")', "-item[1]", "ranked[top]"],
        },
        hints: [
          "두 번째 값은 안 넘길 수도 있으니 top=None처럼 기본값을 주세요. 리스트[:None]은 처음부터 끝까지예요.",
          "정렬 기준으로 튜플을 쓰면 앞의 값이 같을 때 다음 값을 비교해요. 큰 것부터는 앞에 -를 붙이세요.",
          "totals.items()를 (-합계, 이름)으로 정렬하고, 자른 다음 dict()로 다시 딕셔너리로 바꾸세요.",
        ],
        answer: `def sales_by_store(lines, top=None):
    totals = {}
    for line in lines:
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        store, _, amount = [part.strip() for part in line.split(",")]
        totals[store] = totals.get(store, 0) + int(amount)

    ranked = sorted(totals.items(), key=lambda item: (-item[1], item[0]))
    return dict(ranked[:top])
`,
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: '가끔 잘못 적은 줄이 있는데, 어디가 틀렸는지 찾기 힘들어요. 칸이 3개가 아니거나 금액이 정수가 아닌 줄을 만나면 ValueError를 일으켜 주세요. 글은 "3번째 줄을 읽을 수 없어요"처럼 써 주세요. 줄 번호는 빈 줄과 메모까지 넣어서 1부터 세요.',
        sample: 'sales_by_store(["강남,컵,9000", "홍대,컵"])\n# ValueError: 2번째 줄을 읽을 수 없어요',
        tests: [
          t("금액이 숫자가 아닌 줄", [["강남,컵,구천원"]], "ValueError: 1번째 줄을 읽을 수 없어요", '["강남,컵,구천원"]'),
          t("칸이 모자란 줄", [["강남,컵,9000", "홍대,컵"]], "ValueError: 2번째 줄을 읽을 수 없어요", '["강남,컵,9000", "홍대,컵"]'),
          t("칸이 남는 줄", [["강남,컵,9000,환불"]], "ValueError: 1번째 줄을 읽을 수 없어요", '["강남,컵,9000,환불"]'),
          t("빈 줄과 메모도 세기", [["# 12월", "", "강남,컵,9000", "홍대,컵,"]], "ValueError: 4번째 줄을 읽을 수 없어요", '["# 12월", "", "강남,컵,9000", "홍대,컵,"]'),
        ],
        hints: [
          "enumerate(lines, 1)로 돌면 번호를 1부터 함께 받을 수 있어요.",
          "값의 개수가 안 맞게 나눠 담을 때도, int()가 숫자로 못 바꿀 때도 ValueError가 나요. try 하나로 둘 다 잡을 수 있어요.",
          'except ValueError 안에서 raise ValueError(f"{번호}번째 줄을 읽을 수 없어요")로 알기 쉬운 글로 바꿔 던지세요.',
        ],
        answer: `def sales_by_store(lines, top=None):
    totals = {}
    for number, line in enumerate(lines, 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        try:
            store, _, amount = [part.strip() for part in line.split(",")]
            totals[store] = totals.get(store, 0) + int(amount)
        except ValueError:
            raise ValueError(f"{number}번째 줄을 읽을 수 없어요") from None

    ranked = sorted(totals.items(), key=lambda item: (-item[1], item[0]))
    return dict(ranked[:top])
`,
      },
    ],
    outro: "매일 아침 손으로 더하던 일이 없어졌어요. 순위까지 나오니 회의 때 바로 쓰겠네요!",
    review: [
      ["없는 키에 대비하기", "totals.get(store, 0)을 쓰면 매장 목록을 미리 적어 두지 않아도 됩니다. 새 매장이 생겨도 코드를 고칠 필요가 없습니다."],
      ["튜플로 정렬 기준 여러 개 주기", "(-합계, 이름)처럼 적으면 큰 합계부터, 같으면 가나다순으로 한 번에 정렬합니다."],
      ["필요 없는 줄은 먼저 거르기", "반복문 맨 앞에서 continue로 넘기면, 뒤의 코드는 제대로 된 줄만 생각하면 됩니다."],
    ],
  },
  // 4단계 클래스와 예외
  {
    title: "회의실 예약",
    fn: "Room",
    unit: "",
    // 차례대로 불러 보고, 돌려준 값이나 일어난 오류를 모은다
    check: `
def check(steps):
    import json
    room = Room()
    results = []
    for name, *args in steps:
        try:
            if name == "len":
                results.append(len(room))
            elif name == "reload":
                text = room.to_json()
                json.loads(text)
                room = Room.from_json(text)
                results.append("한글이 그대로 보임" if args[0] in text else "한글이 안 보임: " + text)
            else:
                results.append(getattr(room, name)(*args))
        except Exception as e:
            # 잘못 쓴 이름 같은 실수는 그대로 던져서 몇 번째 줄인지 보여 준다
            if type(e).__module__ == "builtins" and not isinstance(e, ValueError):
                raise
            results.append(f"{type(e).__name__}: {e}")
    return results
`,
    sample: 'room = Room()\nroom.reserve(10, 12, "민지")\nroom.schedule()  # ["10시~12시 민지"]\nroom.reserve(11, 13, "준호")\n# BookingError: 이미 예약된 시간이에요',
    starter: "class Room:\n    \n",
    stages: [
      {
        say: '회의실 예약이 자꾸 겹쳐요. Room 클래스를 만들어 주세요. reserve(시작, 끝, 이름)는 예약을 저장하고, 이미 잡힌 시간과 겹치면 BookingError를 일으켜요. 글은 "이미 예약된 시간이에요"예요. 12시에 끝나는 예약 뒤에 12시부터 예약하는 건 괜찮아요. schedule()은 시작이 빠른 순서로 "10시~12시 민지" 같은 글의 리스트를 돌려줘요. BookingError도 직접 만들어 주세요.',
        tests: [
          t("예약하고 시간표 보기", [[["reserve", 10, 12, "민지"], ["schedule"]]], [null, ["10시~12시 민지"]], "10~12시 민지 예약 → schedule()"),
          t("빠른 시간부터 보여 주기", [[["reserve", 14, 15, "준호"], ["reserve", 9, 10, "서연"], ["schedule"]]], [null, null, ["9시~10시 서연", "14시~15시 준호"]], "14~15시 준호, 9~10시 서연 예약 → schedule()"),
          t("겹치면 오류 일으키기", [[["reserve", 10, 12, "민지"], ["reserve", 11, 13, "준호"], ["schedule"]]], [null, "BookingError: 이미 예약된 시간이에요", ["10시~12시 민지"]], "10~12시 예약 뒤 11~13시 예약 → schedule()"),
          t("안에 쏙 들어가도 겹침", [[["reserve", 9, 18, "민지"], ["reserve", 11, 12, "준호"]]], [null, "BookingError: 이미 예약된 시간이에요"], "9~18시 예약 뒤 11~12시 예약"),
          t("바로 이어지는 예약은 괜찮기", [[["reserve", 10, 12, "민지"], ["reserve", 12, 13, "준호"], ["reserve", 9, 10, "서연"], ["schedule"]]], [null, null, null, ["9시~10시 서연", "10시~12시 민지", "12시~13시 준호"]], "10~12시, 12~13시, 9~10시 예약 → schedule()"),
        ],
        blocks: {
          code: 'class BookingError(@@0@@):\n    pass\n\n\nclass Room:\n    def __init__(self):\n        @@1@@ = []\n\n    def reserve(self, start, end, name):\n        for old_start, old_end, _ in self.bookings:\n            if @@2@@:\n                @@3@@\n        self.bookings.append((start, end, name))\n\n    def schedule(self):\n        return [f"{s}시~{e}시 {name}" for s, e, name in sorted(self.bookings)]\n',
          answers: ["Exception", "self.bookings", "start < old_end and old_start < end", 'raise BookingError("이미 예약된 시간이에요")'],
          extra: ["str", "bookings", "start <= old_end and old_start <= end", 'return BookingError("이미 예약된 시간이에요")'],
        },
        hints: [
          "오류로 쓸 클래스는 Exception을 물려받아야 해요: class BookingError(Exception): pass",
          "예약 목록은 __init__에서 self.bookings에 담아야 다른 메서드에서도 쓸 수 있어요.",
          "두 시간이 겹치는 조건은 '내 시작 < 상대의 끝'이면서 '상대의 시작 < 내 끝'이에요.",
        ],
        answer: `class BookingError(Exception):
    pass


class Room:
    def __init__(self):
        self.bookings = []

    def reserve(self, start, end, name):
        for old_start, old_end, _ in self.bookings:
            if start < old_end and old_start < end:
                raise BookingError("이미 예약된 시간이에요")
        self.bookings.append((start, end, name))

    def schedule(self):
        return [f"{s}시~{e}시 {name}" for s, e, name in sorted(self.bookings)]
`,
      },
      {
        say: '끝나는 시각을 잘못 적는 분이 있어요. 끝이 시작과 같거나 빠르면 ValueError를 일으키고 "끝나는 시각을 확인해 주세요"라고 알려 주세요. 취소도 필요해요. cancel(시작)은 그 시각에 시작하는 예약을 지우고 예약한 사람의 이름을 돌려줘요. 없으면 BookingError로 "예약이 없어요"예요. 그리고 len(room)으로 예약이 몇 개인지 볼 수 있게 해 주세요.',
        sample: 'room.cancel(10)  # "민지"\nlen(room)        # 0',
        tests: [
          t("끝이 빠르면 오류", [[["reserve", 12, 10, "민지"], ["schedule"]]], ["ValueError: 끝나는 시각을 확인해 주세요", []], "12시부터 10시까지 예약 → schedule()"),
          t("시작과 끝이 같아도 오류", [[["reserve", 10, 10, "민지"]]], ["ValueError: 끝나는 시각을 확인해 주세요"], "10시부터 10시까지 예약"),
          t("취소하면 이름 돌려주기", [[["reserve", 10, 12, "민지"], ["reserve", 13, 14, "준호"], ["cancel", 13], ["schedule"]]], [null, null, "준호", ["10시~12시 민지"]], "10~12시 민지, 13~14시 준호 예약 → cancel(13) → schedule()"),
          t("없는 예약을 취소하면 오류", [[["reserve", 10, 12, "민지"], ["cancel", 11]]], [null, "BookingError: 예약이 없어요"], "10~12시 예약 → cancel(11)"),
          t("예약 개수 세기", [[["len"], ["reserve", 10, 12, "민지"], ["len"]]], [0, null, 1], "len(room) → 예약 → len(room)"),
        ],
        blocks: {
          code: 'class BookingError(Exception):\n    pass\n\n\nclass Room:\n    def __init__(self):\n        self.bookings = []\n\n    def @@0@@(self):\n        return len(self.bookings)\n\n    def reserve(self, start, end, name):\n        if @@1@@:\n            raise ValueError("끝나는 시각을 확인해 주세요")\n        for old_start, old_end, _ in self.bookings:\n            if start < old_end and old_start < end:\n                raise BookingError("이미 예약된 시간이에요")\n        self.bookings.append((start, end, name))\n\n    def cancel(self, start):\n        for booking in self.bookings:\n            if booking[0] == start:\n                self.bookings.@@2@@\n                return booking[2]\n        raise @@3@@("예약이 없어요")\n\n    def schedule(self):\n        return [f"{s}시~{e}시 {name}" for s, e, name in sorted(self.bookings)]\n',
          answers: ["__len__", "end <= start", "remove(booking)", "BookingError"],
          extra: ["len", "end < start", "pop(booking)", "ValueError"],
        },
        hints: [
          "len(room)을 부르면 파이썬이 room.__len__()을 대신 불러요.",
          "시각은 반복문보다 먼저 확인하고, 틀렸으면 raise로 바로 멈추세요.",
          "cancel에서는 찾자마자 지우고 return하세요. 반복문이 끝까지 돌았다면 없는 예약이니 그 뒤에서 오류를 일으키면 돼요.",
        ],
        answer: `class BookingError(Exception):
    pass


class Room:
    def __init__(self):
        self.bookings = []

    def __len__(self):
        return len(self.bookings)

    def reserve(self, start, end, name):
        if end <= start:
            raise ValueError("끝나는 시각을 확인해 주세요")
        for old_start, old_end, _ in self.bookings:
            if start < old_end and old_start < end:
                raise BookingError("이미 예약된 시간이에요")
        self.bookings.append((start, end, name))

    def cancel(self, start):
        for booking in self.bookings:
            if booking[0] == start:
                self.bookings.remove(booking)
                return booking[2]
        raise BookingError("예약이 없어요")

    def schedule(self):
        return [f"{s}시~{e}시 {name}" for s, e, name in sorted(self.bookings)]
`,
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: "프로그램을 껐다 켜도 예약이 남아야 해요. room.to_json()은 예약을 모두 담은 JSON 글자를, Room.from_json(글자)는 그 예약이 그대로 든 새 Room을 돌려주게 해 주세요. 사람이 열어 볼 수도 있으니 JSON 안의 한글이 그대로 보여야 해요. 다시 불러온 뒤에도 예약, 취소, 시간표가 똑같이 돼야 해요.",
        sample: "text = room.to_json()\nroom = Room.from_json(text)",
        tests: [
          t("저장했다가 불러오기", [[["reserve", 10, 12, "민지"], ["reload", "민지"], ["schedule"]]], [null, "한글이 그대로 보임", ["10시~12시 민지"]], "10~12시 민지 예약 → 저장하고 불러오기 → schedule()"),
          t("불러온 뒤 새로 예약하기", [[["reserve", 10, 12, "민지"], ["reload", "민지"], ["reserve", 8, 9, "준호"], ["schedule"]]], [null, "한글이 그대로 보임", null, ["8시~9시 준호", "10시~12시 민지"]], "민지 예약 → 저장하고 불러오기 → 8~9시 준호 예약 → schedule()"),
          t("불러온 뒤에도 겹침 막기", [[["reserve", 10, 12, "민지"], ["reload", "민지"], ["reserve", 11, 13, "준호"]]], [null, "한글이 그대로 보임", "BookingError: 이미 예약된 시간이에요"], "민지 예약 → 저장하고 불러오기 → 겹치는 시간 예약"),
          t("불러온 뒤 취소하기", [[["reserve", 10, 12, "민지"], ["reload", "민지"], ["cancel", 10], ["len"]]], [null, "한글이 그대로 보임", "민지", 0], "민지 예약 → 저장하고 불러오기 → cancel(10) → len(room)"),
        ],
        hints: [
          "json.dumps는 한글을 \\uAC15 같은 기호로 바꿔요. ensure_ascii=False를 주면 그대로 남아요.",
          "from_json은 객체 없이 클래스에서 바로 부르니 @classmethod를 붙이고, cls()로 새 객체를 만드세요.",
          "JSON에는 튜플이 없어서 불러오면 리스트가 돼요. 튜플과 리스트가 섞이면 정렬할 때 오류가 나니, tuple()로 되돌려 담으세요.",
        ],
        answer: `import json


class BookingError(Exception):
    pass


class Room:
    def __init__(self):
        self.bookings = []

    def __len__(self):
        return len(self.bookings)

    def reserve(self, start, end, name):
        if end <= start:
            raise ValueError("끝나는 시각을 확인해 주세요")
        for old_start, old_end, _ in self.bookings:
            if start < old_end and old_start < end:
                raise BookingError("이미 예약된 시간이에요")
        self.bookings.append((start, end, name))

    def cancel(self, start):
        for booking in self.bookings:
            if booking[0] == start:
                self.bookings.remove(booking)
                return booking[2]
        raise BookingError("예약이 없어요")

    def schedule(self):
        return [f"{s}시~{e}시 {name}" for s, e, name in sorted(self.bookings)]

    def to_json(self):
        return json.dumps(self.bookings, ensure_ascii=False)

    @classmethod
    def from_json(cls, text):
        room = cls()
        room.bookings = [tuple(booking) for booking in json.loads(text)]
        return room
`,
      },
    ],
    outro: "회의실 앞에서 다투는 일이 없어졌어요. 바로 전 층에 쓰기로 했습니다!",
    review: [
      ["뜻이 담긴 오류 만들기", "BookingError를 따로 만들면, 부르는 쪽에서 예약 문제와 잘못 적은 값을 나눠서 처리할 수 있습니다."],
      ["겹침은 두 번만 비교하기", "시작과 끝을 엇갈려 비교하면 앞에서 겹치든, 안에 들어가든, 감싸든 모두 잡아냅니다."],
      ["파이썬다운 이름 쓰기", "__len__을 만들면 리스트처럼 len(room)을 쓸 수 있어서, 새 메서드 이름을 외우지 않아도 됩니다."],
    ],
  },
  // 5단계 실전 관용구
  {
    title: "추천 검색어",
    fn: "suggest",
    unit: "",
    sample: 'searches = ["커피", "커튼", "커피", "컵"]\nsuggest(searches, "커")  # ["커피", "커튼"]',
    starter: "def suggest(searches, typed, limit=3):\n    \n",
    stages: [
      {
        say: "검색창에 글자를 쓰면 추천 검색어를 보여 주고 싶어요. searches는 손님들이 지금까지 검색한 말의 리스트예요. 그중 typed로 시작하는 말을 많이 검색한 순서로 돌려주세요. 횟수가 같으면 가나다순이에요. 앞뒤 공백과 대소문자만 다르면 같은 말로 보고, 소문자로 돌려주세요. limit개까지만 담고, 안 넘기면 3개예요.",
        tests: [
          t("많이 검색한 순서로", [["커튼", "커피", "커피", "컵"], "커"], ["커피", "커튼"]),
          t("횟수가 같으면 가나다순", [["커피", "커튼", "커버"], "커"], ["커버", "커튼", "커피"]),
          t("limit개까지만", [["커피", "커튼", "커버", "커피"], "커", 2], ["커피", "커버"]),
          t("공백과 대소문자는 같게 보기", [["Mug", " mug ", "Mat"], "M"], ["mug", "mat"]),
          t("시작하지 않는 말은 자리를 차지하지 않기", [["냉커피", "냉커피", "커피"], "커", 1], ["커피"]),
          t("맞는 말이 없으면 빈 리스트", [["커피"], "접"], []),
        ],
        blocks: {
          code: "from collections import Counter\n\n\ndef suggest(searches, typed, limit=3):\n    counts = @@0@@(word.strip().lower() for word in searches)\n    found = [word for word in counts if @@1@@]\n    found.sort(key=@@2@@)\n    return @@3@@\n",
          answers: ["Counter", "word.startswith(typed.lower())", "lambda word: (-counts[word], word)", "found[:limit]"],
          extra: ["set", "typed.lower() in word", "lambda word: (counts[word], word)", "found[limit]"],
        },
        hints: [
          "collections의 Counter에 말을 모두 넣으면 몇 번 나왔는지 한 번에 세어 줘요.",
          "세기 전에 strip()과 lower()로 정리하고, typed도 lower()로 바꿔서 비교하세요.",
          "(-횟수, 말)을 기준으로 정렬하면 많은 것부터, 같으면 가나다순이 돼요.",
        ],
        answer: `from collections import Counter


def suggest(searches, typed, limit=3):
    counts = Counter(word.strip().lower() for word in searches)
    found = [word for word in counts if word.startswith(typed.lower())]
    found.sort(key=lambda word: (-counts[word], word))
    return found[:limit]
`,
      },
      {
        say: '추천이 너무 적게 나올 때가 있어요. typed로 시작하는 말을 먼저 보여 주고, 자리가 남으면 가운데나 끝에 typed가 든 말로 채워 주세요. 두 묶음 모두 많이 검색한 순서예요. 그리고 네 번째 값 blocked에 금지어 목록을 넘기면, 금지어가 하나라도 들어간 말은 빼 주세요. 안 넘기면 막지 않아요. 금지어는 모두 소문자로 드릴게요.',
        sample: 'suggest(searches, "커", 3, ["공짜"])',
        tests: [
          t("시작하는 말을 먼저 보여 주기", [["냉커피", "냉커피", "냉커피", "커튼"], "커", 5], ["커튼", "냉커피"]),
          t("남은 자리도 많이 검색한 순서로", [["냉커피", "콜드커피", "콜드커피", "커피"], "커", 5], ["커피", "콜드커피", "냉커피"]),
          t("금지어가 든 말 빼기", [["커피", "공짜커피", "커피공짜"], "커", 5, ["공짜"]], ["커피"]),
          t("금지어가 여러 개여도 빼기", [["커피", "커피공짜", "커피해킹"], "커", 5, ["해킹", "공짜"]], ["커피"]),
        ],
        blocks: {
          code: "from collections import Counter\n\n\ndef suggest(searches, typed, limit=3, blocked=@@0@@):\n    typed = typed.lower()\n    counts = Counter(word.strip().lower() for word in searches)\n    found = [\n        word\n        for word in counts\n        if @@1@@ and not @@2@@\n    ]\n    found.sort(key=lambda word: (@@3@@, -counts[word], word))\n    return found[:limit]\n",
          answers: ["()", "typed in word", "any(bad in word for bad in blocked)", "not word.startswith(typed)"],
          extra: ["None", "word in typed", "all(bad in word for bad in blocked)", "word.startswith(typed)"],
        },
        hints: [
          "typed in word는 앞, 가운데, 끝 어디에 있어도 참이에요.",
          "any(bad in word for bad in blocked)는 금지어가 하나라도 들어 있으면 참이에요.",
          "False는 True보다 앞에 정렬돼요. 기준 맨 앞에 not word.startswith(typed)를 두면 시작하는 말이 먼저 와요.",
        ],
        answer: `from collections import Counter


def suggest(searches, typed, limit=3, blocked=()):
    typed = typed.lower()
    counts = Counter(word.strip().lower() for word in searches)
    found = [
        word
        for word in counts
        if typed in word and not any(bad in word for bad in blocked)
    ]
    found.sort(key=lambda word: (not word.startswith(typed), -counts[word], word))
    return found[:limit]
`,
      },
    ],
    outro: "손님들이 검색어를 끝까지 안 써도 된다고 좋아하세요. 고맙습니다!",
    review: [
      ["세는 일은 Counter에 맡기기", "딕셔너리에 직접 더하지 않아도 됩니다. Counter는 없는 키를 읽어도 0을 돌려줍니다."],
      ["참과 거짓도 정렬 기준", "False는 0, True는 1처럼 정렬됩니다. 묶음을 나눠 정렬한 뒤 잇지 않아도 한 번에 순서가 정해집니다."],
      ["기본값은 바뀌지 않는 값으로", "blocked=[]처럼 리스트를 기본값으로 두면 부를 때마다 같은 리스트를 함께 씁니다. 빈 튜플을 쓰면 안전합니다."],
    ],
  },
];

/** 직접 쓰기 전용 요청. 블록으로 먼저 풀지 않고, 그 단계에서 배운 것으로 처음부터 쓴다 */
export const pythonSolos: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  undefined,
  // 4단계 클래스와 예외
  {
    title: "파일에 남는 가계부",
    fn: "Ledger",
    unit: "",
    // 브라우저 안의 임시 파일로 해 본다. 검사마다 새 파일에서 시작한다
    check: `
def check(steps):
    import os
    path = "ledger-test.txt"
    if os.path.exists(path):
        os.remove(path)
    ledger = Ledger(path)
    results = []
    for name, *args in steps:
        try:
            if name == "reopen":
                ledger = Ledger(path)
            elif name == "balance":
                results.append(ledger.balance)
            else:
                value = getattr(ledger, name)(*args)
                if name != "add":
                    results.append(value)
        except Exception as e:
            # 잘못 쓴 이름 같은 실수는 그대로 던져서 몇 번째 줄인지 보여 준다
            if type(e).__module__ == "builtins" and not isinstance(e, ValueError):
                raise
            results.append(f"{type(e).__name__}: {e}")
    return results
`,
    sample: 'ledger = Ledger("ledger.txt")\nledger.add("용돈", 50000)\nledger.add("점심", -9000)\nledger.balance  # 41000',
    starter: "class Ledger:\n    def __init__(self, path):\n        \n",
    stages: [
      {
        say: "가계부를 만들어 주세요. Ledger(파일 이름)으로 열고, add(메모, 금액)으로 내역을 적어요. 들어온 돈은 양수, 쓴 돈은 음수예요. balance는 지금까지의 합계인데 괄호 없이 읽고 싶어요. 내역은 파일에 저장해서, 프로그램을 껐다가 같은 파일로 다시 열어도 이어져야 해요. 파일이 아직 없으면 0원부터 시작해요.",
        tests: [
          t("처음에는 0원", [[["balance"]]], [0], "새 파일로 열고 balance"),
          t("들어온 돈과 쓴 돈 더하기", [[["add", "용돈", 50000], ["add", "점심", -9000], ["balance"]]], [41000], "용돈 50000, 점심 -9000 → balance"),
          t("다시 열어도 남기", [[["add", "용돈", 50000], ["reopen"], ["balance"]]], [50000], "용돈 50000 → 다시 열기 → balance"),
          t("다시 연 뒤 이어서 적기", [[["add", "용돈", 50000], ["reopen"], ["add", "책", -15000], ["reopen"], ["balance"]]], [35000], "용돈 50000 → 다시 열기 → 책 -15000 → 다시 열기 → balance"),
          t("띄어쓰기가 있는 메모", [[["add", "엄마가 준 용돈", 30000], ["reopen"], ["balance"]]], [30000], '"엄마가 준 용돈" 30000 → 다시 열기 → balance'),
        ],
        hints: [
          'open(path, "a", encoding="utf-8")로 열면 원래 내용 끝에 이어서 써요. 줄 끝에 \\n을 꼭 붙이세요.',
          "파일이 없을 때 읽으면 FileNotFoundError가 나요. try/except로 잡아 빈 내역으로 시작하세요.",
          "메서드 위에 @property를 붙이면 ledger.balance처럼 괄호 없이 읽을 수 있어요.",
        ],
        answer: `import json


class Ledger:
    def __init__(self, path):
        self.path = path

    def _entries(self):
        try:
            with open(self.path, encoding="utf-8") as file:
                return [json.loads(line) for line in file]
        except FileNotFoundError:
            return []

    @property
    def balance(self):
        return sum(amount for _, amount in self._entries())

    def add(self, memo, amount):
        with open(self.path, "a", encoding="utf-8") as file:
            file.write(json.dumps([memo, amount], ensure_ascii=False) + "\\n")
`,
      },
      {
        say: '실수로 적은 내역을 막아 주세요. 금액이 0이면 ValueError로 "금액을 확인해 주세요"라고 알려 줘요. 쓴 돈이 남은 돈보다 많으면 NotEnoughError를 일으키고 "3000원이 모자라요"처럼 모자란 금액을 알려 주세요. 남은 돈을 딱 맞게 쓰는 건 괜찮아요. 오류가 난 내역은 파일에 남으면 안 돼요.',
        tests: [
          t("금액이 0이면 오류", [[["add", "점심", 0]]], ["ValueError: 금액을 확인해 주세요"], "점심 0"),
          t("모자란 금액 알려 주기", [[["add", "용돈", 5000], ["add", "점심", -8000]]], ["NotEnoughError: 3000원이 모자라요"], "용돈 5000 → 점심 -8000"),
          t("딱 맞게 쓰기", [[["add", "용돈", 5000], ["add", "간식", -5000], ["balance"]]], [0], "용돈 5000 → 간식 -5000 → balance"),
          t("오류가 난 내역은 남기지 않기", [[["add", "용돈", 5000], ["add", "점심", -8000], ["reopen"], ["balance"]]], ["NotEnoughError: 3000원이 모자라요", 5000], "용돈 5000 → 점심 -8000 → 다시 열기 → balance"),
        ],
        hints: [
          "class NotEnoughError(Exception): pass 한 줄이면 새 오류를 만들 수 있어요.",
          "파일에 쓰기 전에 먼저 확인하고 raise 하세요. 그러면 틀린 내역은 저장되지 않아요.",
          "balance + amount가 0보다 작으면 모자란 거예요. 모자란 금액은 그 값에 -를 붙이면 나와요.",
        ],
        answer: `import json


class NotEnoughError(Exception):
    pass


class Ledger:
    def __init__(self, path):
        self.path = path

    def _entries(self):
        try:
            with open(self.path, encoding="utf-8") as file:
                return [json.loads(line) for line in file]
        except FileNotFoundError:
            return []

    @property
    def balance(self):
        return sum(amount for _, amount in self._entries())

    def add(self, memo, amount):
        if amount == 0:
            raise ValueError("금액을 확인해 주세요")
        left = self.balance + amount
        if left < 0:
            raise NotEnoughError(f"{-left}원이 모자라요")
        with open(self.path, "a", encoding="utf-8") as file:
            file.write(json.dumps([memo, amount], ensure_ascii=False) + "\\n")
`,
      },
      {
        say: "예전에 뭘 샀는지 찾고 싶어요. search(글자)는 메모에 그 글자가 든 내역을 최근 것부터 (메모, 금액) 튜플의 리스트로 돌려줘요. 글자를 안 넘기면 모든 내역이에요. 메모에 쉼표나 줄바꿈이 들어 있어도 적은 그대로 나와야 해요.",
        sample: 'ledger.search("커피")  # [("커피, 케이크", -9000)]',
        tests: [
          t("글자가 든 내역 찾기", [[["add", "용돈", 50000], ["add", "커피", -4000], ["add", "버스", -1500], ["add", "냉커피", -4500], ["search", "커피"]]], [[["냉커피", -4500], ["커피", -4000]]], '용돈, 커피, 버스, 냉커피 → search("커피")'),
          t("안 넘기면 모두 보여 주기", [[["add", "용돈", 50000], ["add", "책", -15000], ["reopen"], ["search"]]], [[["책", -15000], ["용돈", 50000]]], "용돈, 책 → 다시 열기 → search()"),
          t("쉼표가 든 메모", [[["add", "용돈", 50000], ["add", "커피, 케이크", -9000], ["reopen"], ["search", "케이크"]]], [[["커피, 케이크", -9000]]], '"커피, 케이크" → 다시 열기 → search("케이크")'),
          t("줄바꿈이 든 메모", [[["add", "용돈\n(12월)", 50000], ["reopen"], ["search"], ["balance"]]], [[["용돈\n(12월)", 50000]], 50000], '"용돈\\n(12월)" → 다시 열기 → search(), balance'),
          t("찾은 내역이 없으면 빈 리스트", [[["add", "용돈", 50000], ["search", "커피"]]], [[]], '용돈 → search("커피")'),
        ],
        hints: [
          "쉼표로 나눠 저장했다면 메모 속 쉼표와 헷갈려요. 한 줄에 JSON 하나씩 저장하면 쉼표와 줄바꿈이 안전하게 담겨요.",
          'search(self, word="")로 기본값을 주면, 빈 글자는 모든 메모에 들어 있으니 전체가 나와요.',
          "reversed(내역)으로 최근 것부터 돌면서 (메모, 금액) 튜플을 만드세요.",
        ],
        answer: `import json


class NotEnoughError(Exception):
    pass


class Ledger:
    def __init__(self, path):
        self.path = path

    def _entries(self):
        try:
            with open(self.path, encoding="utf-8") as file:
                return [json.loads(line) for line in file]
        except FileNotFoundError:
            return []

    @property
    def balance(self):
        return sum(amount for _, amount in self._entries())

    def add(self, memo, amount):
        if amount == 0:
            raise ValueError("금액을 확인해 주세요")
        left = self.balance + amount
        if left < 0:
            raise NotEnoughError(f"{-left}원이 모자라요")
        with open(self.path, "a", encoding="utf-8") as file:
            file.write(json.dumps([memo, amount], ensure_ascii=False) + "\\n")

    def search(self, word=""):
        return [(memo, amount) for memo, amount in reversed(self._entries()) if word in memo]
`,
      },
    ],
    outro: "한 달 써 봤는데 틀린 적이 없어요. 어디에 돈을 썼는지 바로 찾을 수 있네요!",
    review: [
      ["쓰기 전에 확인하기", "잘못된 값은 파일에 쓰기 전에 막습니다. 쓴 다음에 오류를 내면 틀린 내역이 남습니다."],
      ["나누기 쉬운 모양으로 저장하기", "쉼표로 이어 쓰면 메모 속 쉼표 때문에 깨집니다. 한 줄에 JSON 하나씩 쓰면 어떤 글자든 그대로 되돌아옵니다."],
      ["계산할 수 있는 값은 저장하지 않기", "잔액을 따로 저장하지 않고 내역에서 구하면, 둘이 어긋날 일이 없습니다."],
    ],
  },
  // 5단계 실전 관용구
  {
    title: "구독 결제일 만들기",
    fn: "payment_dates",
    unit: "",
    // 이름을 적어 넘기는 값은 딕셔너리로 받아 풀어 준다. 제너레이터를 돌려줘도 되게 리스트로 바꾼다
    check: `
def check(args, options=None):
    return list(payment_dates(*args, **(options or {})))
`,
    sample: 'payment_dates("2026-01-15", 3)\n# ["2026-01-15", "2026-02-15", "2026-03-15"]',
    starter: "from datetime import date, timedelta\n\n\ndef payment_dates(start, count):\n    \n",
    stages: [
      {
        say: '구독 서비스의 결제일 목록이 필요해요. 시작 날짜와 횟수를 넘기면, 시작 날짜부터 매달 같은 날을 "2026-01-15" 같은 글자로 담아 주세요. 31일처럼 그 달에 없는 날이면 그 달의 마지막 날로 해 주세요. 그다음 달에는 다시 원래 날짜로 돌아와야 해요.',
        tests: [
          t("매달 같은 날", [["2026-01-15", 3]], ["2026-01-15", "2026-02-15", "2026-03-15"], 'payment_dates("2026-01-15", 3)'),
          t("해가 바뀌어도 이어지기", [["2026-11-05", 4]], ["2026-11-05", "2026-12-05", "2027-01-05", "2027-02-05"], 'payment_dates("2026-11-05", 4)'),
          t("없는 날이면 마지막 날, 그다음은 원래 날", [["2026-01-31", 4]], ["2026-01-31", "2026-02-28", "2026-03-31", "2026-04-30"], 'payment_dates("2026-01-31", 4)'),
          t("2월이 29일인 해", [["2028-01-30", 2]], ["2028-01-30", "2028-02-29"], 'payment_dates("2028-01-30", 2)'),
          t("한 번이면 시작 날짜만", [["2026-06-10", 1]], ["2026-06-10"], 'payment_dates("2026-06-10", 1)'),
        ],
        hints: [
          "date.fromisoformat(글자)로 날짜를 만들고, isoformat()으로 다시 글자로 바꿀 수 있어요.",
          "앞의 결제일에 한 달을 더하면 28일로 줄어든 채 이어져요. 항상 시작 날짜에서 몇 달 뒤인지로 구하세요.",
          "몇 달 뒤의 연도와 달은 divmod(달 - 1 + 더할 달, 12)로, 그 달의 마지막 날은 calendar.monthrange(년, 월)[1]로 구할 수 있어요.",
        ],
        answer: `from calendar import monthrange
from datetime import date


def add_months(day, months):
    years, month = divmod(day.month - 1 + months, 12)
    year, month = day.year + years, month + 1
    return date(year, month, min(day.day, monthrange(year, month)[1]))


def payment_dates(start, count):
    first = date.fromisoformat(start)
    return [add_months(first, n).isoformat() for n in range(count)]
`,
      },
      {
        say: "은행이 쉬는 날에는 결제가 안 돼요. 세 번째 값 holidays에 공휴일 목록을 넘기면, 결제일이 토요일, 일요일이나 공휴일일 때 그다음 평일로 미뤄 주세요. 미룬 날도 공휴일이면 또 미뤄요. 다음 달 결제일은 미룬 날이 아니라 원래 날짜로 세어요. holidays를 안 넘기면 지금처럼 미루지 않고, 빈 리스트를 넘기면 주말만 피해요.",
        sample: 'payment_dates("2026-01-31", 1, [])\n# 토요일이라 ["2026-02-02"]',
        tests: [
          t("주말이면 월요일로", [["2026-01-31", 3, []]], ["2026-02-02", "2026-03-02", "2026-03-31"], 'payment_dates("2026-01-31", 3, [])'),
          t("공휴일이면 다음 날로", [["2026-01-01", 1, ["2026-01-01"]]], ["2026-01-02"], 'payment_dates("2026-01-01", 1, ["2026-01-01"])'),
          t("연휴와 주말이 이어져도 미루기", [["2026-09-24", 1, ["2026-09-24", "2026-09-25", "2026-09-26"]]], ["2026-09-28"], "2026-09-24(목)부터 사흘 연휴"),
          t("안 넘기면 주말도 그대로", [["2026-01-31", 1]], ["2026-01-31"], 'payment_dates("2026-01-31", 1)'),
        ],
        hints: [
          "weekday()는 월요일이 0, 토요일이 5, 일요일이 6이에요.",
          "while로 쉬는 날인 동안 timedelta(days=1)을 더하면 연휴가 길어도 끝까지 미뤄져요.",
          "빈 리스트와 안 넘긴 것을 구분해야 해요. holidays=None으로 두고 is not None으로 확인하세요.",
        ],
        answer: `from calendar import monthrange
from datetime import date, timedelta


def add_months(day, months):
    years, month = divmod(day.month - 1 + months, 12)
    year, month = day.year + years, month + 1
    return date(year, month, min(day.day, monthrange(year, month)[1]))


def next_open_day(day, holidays):
    while day.weekday() >= 5 or day.isoformat() in holidays:
        day += timedelta(days=1)
    return day


def payment_dates(start, count, holidays=None):
    first = date.fromisoformat(start)
    days = [add_months(first, n) for n in range(count)]
    if holidays is not None:
        days = [next_open_day(day, holidays) for day in days]
    return [day.isoformat() for day in days]
`,
      },
      {
        say: "석 달마다, 1년마다 결제하는 상품도 생겼어요. every에 몇 달마다인지 넘기게 해 주세요. 안 넘기면 1이에요. 그리고 몇 번인지 모를 때는 count를 빼고 until에 마지막 날짜를 넘길게요. 그 날짜까지의 결제일을 모두 담고, 딱 그날도 넣어 주세요. until은 미루기 전의 원래 결제일과 비교해요. count와 until 중 하나는 꼭 넘길게요.",
        sample: 'payment_dates("2026-01-15", 2, every=3)\npayment_dates("2026-01-15", until="2026-12-31")',
        tests: [
          t("석 달마다 결제하기", [["2025-11-30", 3], { every: 3 }], ["2025-11-30", "2026-02-28", "2026-05-30"], 'payment_dates("2025-11-30", 3, every=3)'),
          t("1년마다 결제하기", [["2028-02-29", 2], { every: 12 }], ["2028-02-29", "2029-02-28"], 'payment_dates("2028-02-29", 2, every=12)'),
          t("마지막 날짜까지, 그날도 넣기", [["2026-01-15"], { until: "2026-03-15" }], ["2026-01-15", "2026-02-15", "2026-03-15"], 'payment_dates("2026-01-15", until="2026-03-15")'),
          t("마지막 날짜를 넘으면 빼기", [["2026-01-15"], { until: "2026-03-14" }], ["2026-01-15", "2026-02-15"], 'payment_dates("2026-01-15", until="2026-03-14")'),
          t("원래 결제일로 비교하기", [["2026-01-31"], { until: "2026-02-28", holidays: [] }], ["2026-02-02", "2026-03-02"], 'payment_dates("2026-01-31", until="2026-02-28", holidays=[])'),
        ],
        hints: [
          "count를 안 넘길 수도 있으니 count=None으로 기본값을 주세요. holidays의 자리는 그대로 세 번째예요.",
          "끝없이 결제일을 내보내는 제너레이터를 만들어 두면, 몇 번이든 언제까지든 같은 코드로 꺼낼 수 있어요.",
          "itertools의 islice(결제일들, count)는 몇 개만, takewhile(조건, 결제일들)은 조건이 맞는 동안만 꺼내요.",
        ],
        answer: `from calendar import monthrange
from datetime import date, timedelta
from itertools import count as numbers, islice, takewhile


def add_months(day, months):
    years, month = divmod(day.month - 1 + months, 12)
    year, month = day.year + years, month + 1
    return date(year, month, min(day.day, monthrange(year, month)[1]))


def next_open_day(day, holidays):
    while day.weekday() >= 5 or day.isoformat() in holidays:
        day += timedelta(days=1)
    return day


def payment_dates(start, count=None, holidays=None, every=1, until=None):
    first = date.fromisoformat(start)
    days = (add_months(first, n * every) for n in numbers())
    if until is not None:
        last = date.fromisoformat(until)
        days = takewhile(lambda day: day <= last, days)
    if count is not None:
        days = islice(days, count)
    if holidays is not None:
        days = (next_open_day(day, holidays) for day in days)
    return [day.isoformat() for day in days]
`,
      },
    ],
    outro: "결제 실패 문의가 사라졌어요. 1년 구독 상품도 바로 열 수 있겠네요. 고맙습니다!",
    review: [
      ["항상 시작 날짜에서 세기", "앞의 결과에 한 달씩 더하면 31일이 28일로 줄어든 채 굳어집니다. 처음 날짜에서 세면 원래 날로 돌아옵니다."],
      ["필요한 만큼만 꺼내기", "제너레이터는 꺼낼 때만 계산하므로, 끝없는 결제일을 만들어 두고 횟수나 날짜로 끊어 쓸 수 있습니다."],
      ["작은 함수로 나누기", "달 더하기와 쉬는 날 피하기를 따로 만들면, 새 요구가 와도 고칠 곳이 분명합니다."],
    ],
  },
];
