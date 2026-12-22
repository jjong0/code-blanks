import { b, m, p, q, w, x, type Task } from "../q";

/** 실무 과제: 단계마다 하나 */
export const typescriptTasks: (Task | undefined)[] = [
  // 1단계 기본 타입
  {
    title: "배달 시간 안내",
    brief: m("팀장", "남은 분을 '1시간 20분'처럼 보여 주는 함수를 만들어 주세요. 다른 팀도 가져다 쓸 거예요."),
    steps: [
      {
        item: p(
          "다른 팀도 쓰는 함수라면 분을 어떤 타입으로 받는 게 좋을까요?",
          [
            w("number로 받는다", "minutes: number", "숫자가 아닌 값을 넘기면 실행하기 전에 에디터가 알려 줍니다."),
            w("any로 받는다", "minutes: any", "아무 값이나 통과해서, 잘못 써도 실행해 봐야 압니다."),
            w("string으로 받는다", "minutes: string", "계산할 때마다 숫자로 바꿔야 하고, '곧 도착' 같은 글자도 들어옵니다."),
          ],
          "함수의 타입은 쓰는 사람에게 주는 설명서입니다.",
        ),
      },
      {
        item: q(
          "숫자를 받아 글자를 돌려주는 함수로 만드세요",
          "function formatTime(minutes: @@0@@): @@1@@ {\n  return `${minutes}분`;\n}",
          ["number", "string"],
          ["number", "string", "void", "any"],
          "괄호 안은 받는 값의 타입, 괄호 뒤는 돌려주는 값의 타입입니다.",
        ),
      },
      {
        item: b(
          "분을 60으로 나눠 시간을 구하세요. 소수점 아래는 버려요",
          "const hours¦:¦ number¦ =¦ Math.floor(¦minutes / 60¦);",
          ["int", "Math.ceil(", "minutes % 60"],
          "Math.floor는 소수점 아래를 버립니다. TypeScript에는 int 타입이 없어요.",
        ),
      },
      {
        item: q(
          "남은 분을 구하고, 1시간이 안 되면 분만 보여 주세요",
          "const rest = minutes @@0@@ 60;\nreturn hours > 0 @@1@@ `${hours}시간 ${rest}분` : `${rest}분`;",
          ["%", "?"],
          ["%", "?", "/", "??"],
          "%는 나눈 나머지, 조건 ? A : B는 조건에 따라 하나를 고릅니다.",
        ),
      },
      {
        say: m("동료 개발자", "입력칸의 값을 넣었더니 빌드가 안 돼요. string은 number에 넣을 수 없대요!"),
        item: x(
          "타입이 맞지 않는 줄을 찾으세요",
          'function formatTime(minutes: number): string {\n  return `${minutes}분`;\n}\n\nconst input: string = "45";\n¦console.log(formatTime(input));',
          "console.log(formatTime(Number(input)));",
          "입력칸의 값은 늘 문자열입니다. 함수에 넘기기 전에 숫자로 바꾸세요.",
        ),
      },
      {
        say: m("팀장", "아직 배달원이 정해지지 않으면 남은 시간을 몰라요."),
        item: p(
          "'아직 모름'을 어떻게 나타내는 게 좋을까요?",
          [
            w("null도 받는다", "minutes: number | null", "모르는 경우를 다루지 않으면 타입 검사가 알려 줍니다."),
            w("-1을 넘긴다", "formatTime(-1)", "약속을 모르는 사람은 '-1분'을 그대로 화면에 띄웁니다."),
            w("0을 넘긴다", "formatTime(0)", "정말 0분 남은 것과 구별할 수 없습니다."),
          ],
          "'값이 없음'은 특별한 숫자 말고 타입으로 드러내세요.",
        ),
      },
    ],
    code: `function formatTime(minutes: number | null): string {
  if (minutes === null) return "시간 확인 중";
  const hours: number = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? \`\${hours}시간 \${rest}분\` : \`\${rest}분\`;
}

const input: string = "45";
console.log(formatTime(Number(input)));
console.log(formatTime(80));
console.log(formatTime(null));`,
    outro: m("팀장", "다른 팀에서도 설명 없이 바로 쓰고 있어요. 타입 덕분이네요."),
  },
  // 2단계 객체와 유니언
  {
    title: "주문 상태 표시",
    brief: m("기획자", "주문이 준비 중인지, 배송 중인지, 도착했는지 보여 주세요. 송장 번호는 배송 중일 때만 있어요."),
    steps: [
      {
        item: p(
          "주문 상태를 어떤 타입으로 두는 게 좋을까요?",
          [
            w("가능한 값만 적는다", '"ready" | "shipping" | "done"', '"shiping" 같은 오타를 바로 잡아 주고, 자동 완성도 됩니다.'),
            w("string으로 둔다", "status: string", "오타가 나도 아무도 알려 주지 않습니다."),
            w("번호로 둔다", "status: number // 0, 1, 2", "2가 무슨 뜻인지 늘 찾아봐야 하고, 99도 들어갑니다."),
          ],
          "정해진 값 중 하나라면 그 값들을 타입으로 적으세요.",
        ),
      },
      {
        item: p(
          "송장 번호는 어떻게 넣는 게 좋을까요?",
          [
            w("상태마다 모양을 나눈다", '{ status: "shipping"; trackingNo: string }', "배송 중이면 번호가 꼭 있고, 다른 상태에는 아예 없습니다."),
            w("있을 수도 있다고 한다", "trackingNo?: string", "배송 중인데 번호가 없는 주문도 통과합니다."),
            w("없으면 빈 글자를 넣는다", 'trackingNo: ""', "'송장 번호: ' 뒤가 빈 화면이 나오기 쉽습니다."),
          ],
          "있을 수 없는 상태는 타입으로도 만들 수 없게 하세요.",
        ),
      },
      {
        item: b(
          "준비, 배송, 도착 순서로 주문 타입을 만드세요",
          'type Order¦ =¦\n  | { status: "ready" }¦\n  | { status: "shipping"; trackingNo: string }¦\n  | { status: "done" };',
          ["interface Order", '& { status: "ready" }', "==="],
          "|로 이으면 이 중 하나라는 뜻입니다. status가 어느 모양인지 알려 줘요.",
        ),
      },
      {
        item: q(
          "상태에 따라 나눠 배송 중일 때 송장 번호를 보여 주세요",
          "switch (order.@@0@@) {\n  case \"shipping\":\n    return `배송 중 (송장 ${order.@@1@@})`;\n}",
          ["status", "trackingNo"],
          ["status", "trackingNo", "type", "length"],
          "case 안에서는 TypeScript가 배송 중인 주문이라는 것을 알아서 trackingNo를 쓸 수 있습니다.",
        ),
      },
      {
        say: m("동료 개발자", "빌드가 안 돼요. trackingNo가 없다는데요?"),
        item: x(
          "송장 번호가 없는 상태에서 꺼내 쓴 줄을 찾으세요",
          'function label(order: Order): string {\n  switch (order.status) {\n¦    case "ready": return `준비 중 ${order.trackingNo}`;\n    case "shipping": return `배송 중 (송장 ${order.trackingNo})`;\n    case "done": return "도착";\n  }\n}',
          'case "ready": return "준비 중";',
          "준비 중인 주문에는 trackingNo가 없습니다. 실행하기 전에 타입이 실수를 잡아 줬어요.",
        ),
      },
      {
        say: m("기획자", "취소된 주문도 보여 줘야 해요."),
        item: q(
          "취소 상태를 하나 더 이으세요",
          'type Order =\n  | { status: "done" }\n  @@0@@ { status: @@1@@ };',
          ["|", '"cancelled"'],
          ["|", '"cancelled"', "&", "string"],
          "상태를 늘리면 label에서 다루지 않은 상태가 있다고 에러가 납니다.",
        ),
      },
      {
        item: p(
          "나중에 상태가 또 늘어도 빠뜨리지 않으려면 어떻게 하는 게 좋을까요?",
          [
            w("모든 상태를 적고 default는 두지 않는다", 'case "cancelled": return "취소됨";', "string을 돌려줘야 하는데 빠진 상태가 있으면 빌드에서 바로 알려 줍니다."),
            w("default에 기본 문구를 둔다", 'default: return "준비 중";', "새 상태가 모두 '준비 중'으로 보여도 에러가 나지 않습니다."),
            w("주석으로 적어 둔다", "// 상태를 늘리면 여기도 고치기", "주석은 읽지 않으면 그만입니다."),
          ],
          "사람이 기억해야 할 일을 타입 검사에 맡기세요.",
        ),
      },
    ],
    code: `type Order =
  | { status: "ready" }
  | { status: "shipping"; trackingNo: string }
  | { status: "done" }
  | { status: "cancelled" };

function label(order: Order): string {
  switch (order.status) {
    case "ready": return "준비 중";
    case "shipping": return \`배송 중 (송장 \${order.trackingNo})\`;
    case "done": return "도착";
    case "cancelled": return "취소됨";
  }
}

console.log(label({ status: "shipping", trackingNo: "1234" }));
console.log(label({ status: "cancelled" }));`,
    outro: m("기획자", "상태가 늘어도 금방 바꿔 주시네요. 다음에는 반품도 부탁드려요!"),
  },
  // 3단계 함수와 제네릭
  {
    title: "id로 찾기 함수 합치기",
    brief: m("동료 개발자", "상품, 회원, 주문마다 id로 찾는 함수가 따로 있어요. 내용은 똑같은데 하나로 합칠 수 있을까요?"),
    steps: [
      {
        item: p(
          "여러 타입에 함께 쓰는 함수를 어떻게 만드는 게 좋을까요?",
          [
            w("제네릭으로 만든다", "function findById<T>(list: T[])", "상품 목록을 넣으면 상품이, 회원 목록을 넣으면 회원이 나옵니다."),
            w("any로 만든다", "function findById(list: any[])", "결과도 any라서 product.nmae 같은 오타를 못 잡습니다."),
            w("타입마다 복사한다", "findProduct, findUser, findOrder", "고칠 일이 생기면 세 곳을 모두 고쳐야 합니다."),
          ],
          "하는 일이 같고 타입만 다르면 제네릭을 쓰세요.",
        ),
      },
      {
        item: q(
          "T를 받는 목록과, 못 찾을 수도 있는 결과의 타입을 쓰세요",
          "function findById<T>(list: @@0@@, id: number): T | @@1@@",
          ["T[]", "undefined"],
          ["T[]", "undefined", "T", "void", "any"],
          "배열은 T[]로 씁니다. 찾는 게 없을 수도 있으니 undefined도 적어야 해요.",
        ),
      },
      {
        say: m("동료 개발자", "빌드하니 T에는 id가 없대요!"),
        item: x(
          "T에 id가 있다고 알려 주지 않은 줄을 찾으세요",
          "¦function findById<T>(list: T[], id: number): T | undefined {\n  return list.find((item) => item.id === id);\n}",
          "function findById<T extends { id: number }>(list: T[], id: number): T | undefined {",
          "그냥 T는 무엇이든 될 수 있어서 id가 있다는 보장이 없습니다. extends로 꼭 필요한 모양만 정하세요.",
        ),
      },
      {
        item: b(
          "id가 같은 항목 하나를 찾아 돌려주세요",
          "return¦ list¦.find(¦(item) =>¦ item.id === id¦);",
          [".filter(", "item.id = id", ".map("],
          "find는 처음 맞는 항목 하나를, filter는 맞는 것을 모두 배열로 돌려줍니다.",
        ),
      },
      {
        item: p(
          "못 찾았을 때를 어떻게 다루는 게 좋을까요?",
          [
            w("undefined도 나온다고 적는다", "T | undefined", "쓰는 사람이 없을 때를 다루지 않으면 타입 검사가 알려 줍니다."),
            w("늘 있다고 우긴다", "return found as T;", "검사는 통과하지만, 없을 때 실행 중에 터집니다."),
            w("빈 객체를 돌려준다", "return {} as T;", "이름도 가격도 없는 상품이 화면까지 흘러갑니다."),
          ],
          "as로 덮지 말고, 일어날 수 있는 일을 그대로 적으세요.",
        ),
      },
      {
        item: q(
          "상품이 있으면 이름을, 없으면 안내 문구를 출력하세요",
          'const product = findById(products, 3);\nconsole.log(product@@0@@name @@1@@ "없는 상품이에요");',
          ["?.", "??"],
          ["?.", "??", ".", "&&", "!."],
          "?.는 없으면 멈추고 undefined를 주고, ??는 그때 쓸 값을 정합니다.",
        ),
      },
    ],
    code: `function findById<T extends { id: number }>(list: T[], id: number): T | undefined {
  return list.find((item) => item.id === id);
}

const products = [{ id: 1, name: "머그컵" }, { id: 2, name: "텀블러" }];
const users = [{ id: 1, email: "minji@example.com" }];

const product = findById(products, 3);
console.log(product?.name ?? "없는 상품이에요");
console.log(findById(users, 1)?.email);`,
    outro: m("동료 개발자", "함수 세 개를 지웠어요. 코드 지울 때가 제일 기분 좋네요!"),
  },
  // 4단계 유틸리티 타입
  {
    title: "회원 정보 수정",
    brief: m("백엔드 담당", "회원은 이름과 이메일 중 바꾸고 싶은 것만 보내요. id는 바꿀 수 없고, 비밀번호는 응답에 나가면 안 돼요."),
    steps: [
      {
        item: p(
          "수정용 타입과 응답용 타입을 어떻게 만드는 게 좋을까요?",
          [
            w("User에서 만들어 낸다", 'Omit<User, "password">', "User가 바뀌면 함께 바뀌어 서로 어긋나지 않습니다."),
            w("비슷한 타입을 따로 쓴다", "type PublicUser = { id: number; ... }", "User가 바뀌면 하나씩 찾아 고쳐야 하고, 빠뜨리기 쉽습니다."),
            w("모두 User를 쓴다", "function send(user: User)", "비밀번호가 응답에 들어가도 타입이 알려 주지 못합니다."),
          ],
          "원본 타입 하나를 두고 나머지는 거기서 만들어 내세요.",
        ),
      },
      {
        item: b(
          "이름과 이메일만 고르고, 둘 다 안 보내도 되게 만드세요",
          'type UserPatch¦ =¦ Partial<¦Pick<¦User, "name" | "email"¦>¦>;',
          ["Required<", "Omit<", 'User, "id"'],
          "Pick으로 바꿀 수 있는 것만 고르고, Partial로 모두 선택 사항으로 만듭니다.",
        ),
      },
      {
        item: q(
          "비밀번호를 뺀 응답용 타입을 만드세요",
          "type PublicUser = @@0@@<User, @@1@@>;",
          ["Omit", '"password"'],
          ["Omit", '"password"', "Pick", "password", "Partial"],
          "Omit은 적은 것만 빼고 나머지를 남깁니다. 속성 이름은 따옴표로 감싸요.",
        ),
      },
      {
        item: q(
          "보낸 값이 있으면 그 값을, 없으면 원래 값을 쓰세요",
          "function updateUser(user: User, patch: @@0@@): User {\n  return {\n    ...user,\n    name: patch.name @@1@@ user.name,\n    email: patch.email ?? user.email,\n  };\n}",
          ["UserPatch", "??"],
          ["UserPatch", "??", "PublicUser", "&&"],
          "??는 왼쪽이 undefined나 null일 때만 오른쪽 값을 씁니다.",
        ),
      },
      {
        say: m("보안 담당", "타입에는 없는데 응답에 비밀번호가 들어 있어요!"),
        item: x(
          "비밀번호까지 내보낸 줄을 찾으세요",
          "function toPublic(user: User): PublicUser {\n¦  return user;\n}",
          "return { id: user.id, name: user.name, email: user.email };",
          "타입은 실행할 때 사라져서 값을 지워 주지 않습니다. 내보낼 값만 직접 골라 담으세요.",
        ),
      },
      {
        say: m("보안 담당", "누가 요청에 id를 몰래 넣어 보내면 어떻게 되죠?"),
        item: p(
          "updateUser에서 보낸 값을 어떻게 합치는 게 안전할까요?",
          [
            w("바꿔도 되는 값만 꺼낸다", "name: patch.name ?? user.name", "다른 값이 섞여 와도 이름과 이메일만 바뀝니다."),
            w("통째로 펼친다", "{ ...user, ...patch }", "실제로 온 id나 password가 그대로 덮어씁니다."),
            w("타입을 믿는다", "patch as UserPatch", "as는 검사하지 않고 우기는 것뿐입니다."),
          ],
          "밖에서 온 값은 타입이 있어도 그대로 믿지 마세요.",
        ),
      },
    ],
    code: `type User = { id: number; name: string; email: string; password: string };
type UserPatch = Partial<Pick<User, "name" | "email">>;
type PublicUser = Omit<User, "password">;

function updateUser(user: User, patch: UserPatch): User {
  return {
    ...user,
    name: patch.name ?? user.name,
    email: patch.email ?? user.email,
  };
}

function toPublic(user: User): PublicUser {
  return { id: user.id, name: user.name, email: user.email };
}

const user: User = { id: 1, name: "민지", email: "a@example.com", password: "(암호화된 값)" };
console.log(toPublic(updateUser(user, { name: "김민지" })));`,
    outro: m("보안 담당", "비밀번호도 id도 안전하네요. 통과입니다!"),
  },
  // 5단계 고급 타입
  {
    title: "환율 응답 검사",
    brief: m("팀장", "환율을 외부 서버에서 받아 원화 금액을 계산해요. 가끔 이상한 값이 와서 결제 금액이 엉뚱해져요."),
    steps: [
      {
        item: p(
          "외부에서 온 값을 어떻게 받는 게 좋을까요?",
          [
            w("unknown으로 받아 검사한다", "const data: unknown = JSON.parse(text);", "검사하기 전에는 쓸 수 없어서, 검사를 빠뜨릴 수 없습니다."),
            w("맞는 타입이라고 우긴다", "JSON.parse(text) as Rate", "실제 값이 달라도 그대로 통과합니다."),
            w("any로 받는다", "const data: any = JSON.parse(text);", "무엇이든 할 수 있고, 무엇이 틀려도 모릅니다."),
          ],
          "프로그램 밖에서 온 값의 타입은 실행할 때 확인해야 합니다.",
        ),
      },
      {
        item: b(
          "값이 Rate인지 알려 주는 검사 함수의 첫 줄을 만드세요",
          "function¦ isRate(value: unknown)¦:¦ value is Rate¦ {",
          ["value as Rate", "boolean", "=>"],
          "value is Rate라고 쓰면, true일 때 TypeScript가 그 뒤로 value를 Rate로 다룹니다.",
        ),
      },
      {
        item: q(
          "객체이면서 null이 아닌지 확인하세요",
          "typeof value === @@0@@ &&\nvalue !== @@1@@ &&\n\"usd\" in value",
          ['"object"', "null"],
          ['"object"', "null", "undefined", "object", '"Rate"'],
          'typeof null도 "object"라서 null은 따로 걸러야 합니다.',
        ),
      },
      {
        say: m("QA 담당", "환율이 글자 \"비공개\"로 왔는데 검사를 통과해서 금액이 NaN이 됐어요!"),
        item: x(
          "숫자인지 확인하지 않은 줄을 찾으세요",
          'function isRate(value: unknown): value is Rate {\n  return (\n    typeof value === "object" &&\n    value !== null &&\n    "usd" in value &&\n¦    Boolean(value.usd)\n  );\n}',
          'typeof value.usd === "number"',
          "글자도 비어 있지 않으면 참입니다. 있는지가 아니라 숫자인지를 확인하세요.",
        ),
      },
      {
        item: q(
          "받은 값을 검사하고, 틀리면 에러를 내세요",
          'const data: @@0@@ = JSON.parse(text);\nif (!@@1@@(data)) throw new Error("환율 형식이 달라요");',
          ["unknown", "isRate"],
          ["unknown", "isRate", "Rate", "any", "typeof"],
          "이 줄을 지나면 data는 확실히 Rate입니다.",
        ),
      },
      {
        say: m("팀장", "환율을 못 받으면 결제는 어떻게 하죠?"),
        item: p(
          "환율이 이상할 때 어떻게 하는 게 좋을까요?",
          [
            w("결제를 멈추고 알린다", 'throw new Error("환율 형식이 달라요")', "잘못된 금액이 빠져나가지 않고, 문제도 바로 드러납니다."),
            w("환율을 1로 계산한다", "const usd = data.usd ?? 1;", "10달러짜리가 10원에 팔립니다."),
            w("0원으로 둔다", "return 0;", "공짜 주문이 쌓일 때까지 아무도 모릅니다."),
          ],
          "돈 계산에서는 틀린 값으로 계속하는 것보다 멈추는 게 낫습니다.",
        ),
      },
    ],
    code: `type Rate = { usd: number };

function isRate(value: unknown): value is Rate {
  return (
    typeof value === "object" &&
    value !== null &&
    "usd" in value &&
    typeof value.usd === "number"
  );
}

function toWon(text: string, dollars: number): number {
  const data: unknown = JSON.parse(text);
  if (!isRate(data)) throw new Error("환율 형식이 달라요");
  return Math.round(dollars * data.usd);
}

console.log(toWon('{"usd": 1400.5}', 10));`,
    outro: m("팀장", "어젯밤 또 이상한 환율이 왔는데, 이번에는 잘못 결제된 게 하나도 없어요!"),
  },
];
