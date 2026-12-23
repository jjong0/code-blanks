import type { ClientRequest, RequestTest } from "../q";

const item = (name: string, price: number, count: number, soldOut = false) => ({ name, price, count, soldOut });
const t = (name: string, args: unknown[], want: unknown): RequestTest => ({ name, args, want });

const order = (category: string, amount: number, status = "paid") => ({ product: { name: `${category} 상품`, category }, amount, status });

/** 검사 하나. given은 틀렸을 때 보여 줄 상황 설명 */
const g = (name: string, given: string, args: unknown[], want: unknown): RequestTest => ({ name, given, args, want });

const DAY = 24 * 60 * 60 * 1000;

/** 5단계 블록: 묶음마다 동시에 검색하고, 받은 결과와 서버에 간 요청을 모은다 */
const searchCheck = `async (groups, failing = []) => {
  const requests = [];
  const left = new Set(failing);
  const search = createSearch(async (word) => {
    requests.push(word);
    await new Promise((r) => setTimeout(r, 5));
    if (left.delete(word)) throw new Error("서버 오류");
    return word + " 결과";
  });
  const results = [];
  for (const group of groups)
    results.push(...(await Promise.all(group.map(async (w) => {
      try { return await search(w); } catch (e) { return "오류: " + e.message; }
    }))));
  return { 결과: results, 요청: requests };
}`;

/** 클라이언트 요청: 여기 적힌 단계에서 블록으로 채우고, 다음 단계에서 직접 쓴다. 모범 코드가 검사를 통과하는지는 check:content가 실행해 본다 */
export const javascriptRequests: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  // 3단계 함수와 배열
  {
    title: "장바구니 금액 계산",
    fn: "getTotal",
    unit: "원",
    sample: 'getTotal([\n  { name: "머그컵", price: 12000, count: 2, soldOut: false },\n  { name: "원두", price: 18000, count: 1, soldOut: false },\n]);',
    starter: "function getTotal(items) {\n  \n}\n",
    stages: [
      {
        say: "장바구니의 결제 금액을 계산해 주세요. 상품마다 가격과 수량이 있어요. 상품 금액이 5만 원 이상이면 배송비가 무료이고, 아니면 3,000원이 붙어요. 장바구니가 비어 있으면 0원이 나와야 해요.",
        tests: [
          t("5만 원이 넘으면 배송비 무료", [[item("의자", 60000, 1)]], 60000),
          t("5만 원보다 적으면 배송비 추가", [[item("원두", 20000, 1)]], 23000),
          t("수량만큼 곱하기", [[item("머그컵", 12000, 2), item("원두", 18000, 1)]], 45000),
          t("딱 5만 원도 배송비 무료", [[item("쿠션", 25000, 2)]], 50000),
          t("빈 장바구니는 0원", [[]], 0),
        ],
        blocks: {
          code: "function getTotal(items) {\n  if (@@0@@) return 0;\n\n  const goods = items.@@1@@((sum, item) => @@2@@, 0);\n  const shipping = @@3@@ ? 0 : 3000;\n  return @@4@@;\n}\n",
          answers: ["items.length === 0", "reduce", "sum + item.price * item.count", "goods >= 50000", "goods + shipping"],
          extra: ["items === 0", "map", "sum + item.price", "goods > 50000", "goods"],
        },
        hints: [
          "먼저 상품 금액을 모두 더하고, 그다음에 배송비를 정하세요. 빈 장바구니는 맨 처음에 따로 처리하면 쉬워요.",
          "합계는 reduce로 구할 수 있어요. 더하는 값은 price * count이고, 시작 값은 0이에요.",
          "배송비는 조건 연산자로 정해요. 5만 원도 무료이니 > 가 아니라 >= 를 쓰세요.",
        ],
        answer:
          "function getTotal(items) {\n  if (items.length === 0) return 0;\n\n  const goods = items.reduce((sum, item) => sum + item.price * item.count, 0);\n  const shipping = goods >= 50000 ? 0 : 3000;\n  return goods + shipping;\n}\n",
      },
      {
        say: "잘 되네요! 두 가지만 더 부탁드려요. 품절 상품(soldOut이 true)은 빼고 계산해 주세요. 그리고 쿠폰 할인 금액이 두 번째 값으로 들어와요. 쿠폰을 안 쓰면 값이 없어요. 쿠폰은 상품 금액까지만 깎아 주고, 배송비 무료는 쿠폰을 쓰기 전 금액으로 정해 주세요.",
        sample: 'getTotal([{ name: "의자", price: 60000, count: 1, soldOut: false }], 5000);',
        tests: [
          t("품절 상품은 빼기", [[item("원두", 30000, 1), item("의자", 40000, 1, true)]], 33000),
          t("모두 품절이면 0원", [[item("의자", 60000, 1, true)]], 0),
          t("쿠폰만큼 할인", [[item("의자", 60000, 1)], 5000], 55000),
          t("쿠폰을 쓰기 전 금액으로 배송비 정하기", [[item("담요", 52000, 1)], 5000], 47000),
          t("쿠폰이 상품 금액보다 크면 배송비만", [[item("엽서", 10000, 1)], 15000], 3000),
        ],
        blocks: {
          code: "function getTotal(items, @@0@@) {\n  const available = items.@@1@@((item) => @@2@@);\n  if (available.length === 0) return 0;\n\n  const goods = available.reduce((sum, item) => sum + item.price * item.count, 0);\n  const shipping = @@3@@ ? 0 : 3000;\n  return @@4@@;\n}\n",
          answers: ["coupon = 0", "filter", "!item.soldOut", "goods >= 50000", "Math.max(0, goods - coupon) + shipping"],
          extra: ["coupon", "find", "item.soldOut", "goods - coupon >= 50000", "goods - coupon + shipping", "Math.max(0, goods + shipping - coupon)"],
        },
        hints: [
          "계산하기 전에 filter로 살 수 있는 상품만 남기세요. 그러면 뒤의 코드는 거의 그대로 쓸 수 있어요.",
          "쿠폰이 없으면 undefined가 들어와서 계산 결과가 NaN이 돼요. 매개변수에 기본값 0을 주세요: getTotal(items, coupon = 0)",
          "배송비를 먼저 정한 뒤 쿠폰을 빼세요. Math.max(0, goods - coupon)을 쓰면 상품 금액이 0보다 작아지지 않아요.",
        ],
        answer:
          "function getTotal(items, coupon = 0) {\n  const available = items.filter((item) => !item.soldOut);\n  if (available.length === 0) return 0;\n\n  const goods = available.reduce((sum, item) => sum + item.price * item.count, 0);\n  const shipping = goods >= 50000 ? 0 : 3000;\n  return Math.max(0, goods - coupon) + shipping;\n}\n",
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: "마지막으로 묶음 할인을 넣어 주세요. 같은 상품을 5개 이상 담으면 그 상품만 10% 할인돼요. 배송비 무료는 묶음 할인을 한 금액으로 정하고, 쿠폰은 지금처럼 맨 나중에 빼 주세요.",
        sample: 'getTotal([{ name: "엽서", price: 1000, count: 5, soldOut: false }]);',
        tests: [
          t("5개 담으면 10% 할인", [[item("엽서", 1000, 5)]], 7500),
          t("4개는 할인하지 않기", [[item("엽서", 1000, 4)]], 7000),
          t("5개 이상 담은 상품만 할인", [[item("엽서", 1000, 5), item("원두", 10000, 1)]], 17500),
          t("묶음 할인한 금액으로 배송비 정하기", [[item("컵", 10000, 5)]], 48000),
          t("묶음 할인과 쿠폰 함께 쓰기", [[item("담요", 20000, 5)], 10000], 80000),
        ],
        hints: [
          "할인은 상품마다 따로 정해져요. 전체 합계가 아니라 상품 하나의 금액을 구하는 곳을 고치세요.",
          "상품 하나의 금액을 구하는 함수를 따로 만들면 reduce 안이 짧아져요.",
          "count가 5 이상이면 price * count * 0.9, 아니면 price * count예요. 나머지 코드는 그대로 두면 돼요.",
        ],
        answer:
          "function getLinePrice({ price, count }) {\n  const full = price * count;\n  return count >= 5 ? full * 0.9 : full;\n}\n\nfunction getTotal(items, coupon = 0) {\n  const available = items.filter((item) => !item.soldOut);\n  if (available.length === 0) return 0;\n\n  const goods = available.reduce((sum, item) => sum + getLinePrice(item), 0);\n  const shipping = goods >= 50000 ? 0 : 3000;\n  return Math.max(0, goods - coupon) + shipping;\n}\n",
      },
    ],
    outro: "요청한 대로 정확하게 나와요. 바로 결제 화면에 쓸게요. 고맙습니다!",
    review: [
      ["계산 순서를 이름으로 드러내기", "goods, shipping처럼 단계마다 이름을 붙이면, 배송비 기준이 쿠폰을 쓰기 전 금액이라는 규칙이 코드에 그대로 보입니다."],
      ["앞에서 걸러 내기", "품절 상품을 맨 앞에서 빼면 뒤의 계산은 고칠 필요가 없습니다."],
      ["없는 값에 대비하기", "coupon = 0처럼 기본값을 주면, 쿠폰 없이 부르던 기존 코드도 그대로 돌아갑니다."],
    ],
  },
  // 4단계 객체와 비동기
  {
    title: "분류별 매출 보고서",
    fn: "sumByCategory",
    unit: "",
    sample: 'sumByCategory([\n  { product: { name: "원두", category: "커피" }, amount: 18000, status: "paid" },\n  { product: { name: "머그컵", category: "잔" }, amount: 12000, status: "paid" },\n]);\n// { 커피: 18000, 잔: 12000 }',
    starter: "function sumByCategory(orders) {\n  \n}\n",
    stages: [
      {
        say: "주문 목록으로 분류별 매출을 보고 싶어요. 상품 분류(category)를 이름으로, 주문 금액(amount)의 합계를 값으로 하는 객체를 만들어 주세요.",
        tests: [
          t("주문 하나", [[order("커피", 18000)]], { 커피: 18000 }),
          t("같은 분류는 합치기", [[order("커피", 18000), order("커피", 5000)]], { 커피: 23000 }),
          t("다른 분류는 따로 모으기", [[order("커피", 18000), order("잔", 12000), order("커피", 2000)]], { 커피: 20000, 잔: 12000 }),
          t("주문이 없으면 빈 객체", [[]], {}),
        ],
        blocks: {
          code: "function sumByCategory(orders) {\n  const totals = @@0@@;\n\n  for (const { product, amount } of @@1@@) {\n    const key = @@2@@;\n    totals[key] = (@@3@@) + amount;\n  }\n  return totals;\n}\n",
          answers: ["{}", "orders", "product.category", "totals[key] ?? 0"],
          extra: ["[]", "Object.keys(orders)", "product.name", "totals[key]", "totals.key ?? 0"],
        },
        hints: [
          "빈 객체를 하나 만들고, 주문을 하나씩 돌면서 분류에 맞는 칸에 금액을 더하세요.",
          "분류 이름이 변수에 들어 있으니 totals.key가 아니라 totals[key]로 꺼내야 해요.",
          "처음 나온 분류는 아직 값이 없어서 undefined예요. (totals[key] ?? 0) + amount로 더하세요.",
        ],
        answer:
          "function sumByCategory(orders) {\n  const totals = {};\n\n  for (const { product, amount } of orders) {\n    const key = product.category;\n    totals[key] = (totals[key] ?? 0) + amount;\n  }\n  return totals;\n}\n",
      },
      {
        say: '실제 주문을 넣었더니 두 가지가 문제예요. 취소된 주문(status가 "canceled")은 빼 주세요. 그리고 판매가 끝난 상품은 product가 null이거나 category가 없어요. 이런 주문은 "기타"로 모아 주세요.',
        sample: 'sumByCategory([\n  { product: null, amount: 7000, status: "paid" },\n  { product: { name: "원두", category: "커피" }, amount: 18000, status: "canceled" },\n]);\n// { 기타: 7000 }',
        tests: [
          t("취소된 주문은 빼기", [[order("커피", 9000, "canceled"), order("커피", 18000), order("잔", 5000)]], { 커피: 18000, 잔: 5000 }),
          t("product가 null이면 기타", [[{ product: null, amount: 7000, status: "paid" }, order("커피", 3000)]], { 기타: 7000, 커피: 3000 }),
          t("category가 없어도 기타", [[{ product: { name: "옛날 컵" }, amount: 4000, status: "paid" }, { product: null, amount: 1000, status: "paid" }]], { 기타: 5000 }),
          t("모두 취소됐으면 빈 객체", [[order("커피", 9000, "canceled"), { product: null, amount: 1000, status: "canceled" }]], {}),
        ],
        blocks: {
          code: "function sumByCategory(orders) {\n  const totals = {};\n\n  for (const { product, amount, status } of orders) {\n    if (@@0@@) @@1@@;\n\n    const key = @@2@@ ?? @@3@@;\n    totals[key] = (totals[key] ?? 0) + amount;\n  }\n  return totals;\n}\n",
          answers: ['status === "canceled"', "continue", "product?.category", '"기타"'],
          extra: ['status !== "canceled"', "break", "product.category", "product?.name", "null"],
        },
        hints: [
          "취소된 주문은 반복문 맨 앞에서 건너뛰세요. break는 반복을 끝내 버리니 continue를 써야 해요.",
          "product가 null일 때 product.category를 읽으면 오류가 나요. ?. 을 쓰면 오류 대신 undefined가 나와요.",
          '?? 는 왼쪽이 null이나 undefined일 때 오른쪽 값을 써요: product?.category ?? "기타"',
        ],
        answer:
          'function sumByCategory(orders) {\n  const totals = {};\n\n  for (const { product, amount, status } of orders) {\n    if (status === "canceled") continue;\n\n    const key = product?.category ?? "기타";\n    totals[key] = (totals[key] ?? 0) + amount;\n  }\n  return totals;\n}\n',
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: '분류가 너무 많아서 보기 힘들어요. 두 번째 값으로 최소 금액을 넣으면, 합계가 그보다 적은 분류를 모두 "기타"로 합쳐 주세요. 최소 금액과 같으면 그대로 두고, 값을 안 넣으면 합치지 않아요.',
        sample: 'sumByCategory(orders, 10000);\n// 합계가 10,000원보다 적은 분류는 기타로',
        tests: [
          t("작은 분류는 기타로 합치기", [[order("커피", 30000), order("차", 4000), order("잔", 5000)], 10000], { 커피: 30000, 기타: 9000 }),
          t("주문마다가 아니라 합계로 비교하기", [[order("커피", 6000), order("커피", 6000), order("차", 4000)], 10000], { 커피: 12000, 기타: 4000 }),
          t("최소 금액과 같으면 그대로", [[order("커피", 10000)], 10000], { 커피: 10000 }),
          t("원래 있던 기타에 더하기", [[{ product: null, amount: 20000, status: "paid" }, order("차", 4000)], 10000], { 기타: 24000 }),
          t("기타가 적어도 기타로 남기기", [[{ product: null, amount: 3000, status: "paid" }, order("커피", 30000)], 10000], { 기타: 3000, 커피: 30000 }),
        ],
        hints: [
          "합계를 다 구하기 전에는 작은 분류인지 알 수 없어요. 합계를 구한 다음, 그 결과를 한 번 더 돌면서 합치세요.",
          "Object.entries(totals)로 분류와 합계를 함께 돌 수 있어요. 새 객체를 만들어 옮겨 담으면 도는 중에 값이 바뀌지 않아요.",
          "합계가 최소 금액보다 적으면 기타 칸에, 아니면 원래 이름 칸에 더하세요. 최소 금액의 기본값을 0으로 두면 값을 안 넣었을 때 아무것도 합쳐지지 않아요.",
        ],
        answer:
          'function add(totals, key, amount) {\n  totals[key] = (totals[key] ?? 0) + amount;\n}\n\nfunction sumByCategory(orders, min = 0) {\n  const totals = {};\n  for (const { product, amount, status } of orders) {\n    if (status === "canceled") continue;\n    add(totals, product?.category ?? "기타", amount);\n  }\n\n  const report = {};\n  for (const [key, sum] of Object.entries(totals)) {\n    add(report, sum < min ? "기타" : key, sum);\n  }\n  return report;\n}\n',
      },
    ],
    outro: "이제 한눈에 들어오네요. 다음 회의 때 이 보고서로 발표할게요. 고맙습니다!",
    review: [
      ["없는 값을 한 줄로 처리하기", "?. 로 안전하게 읽고 ?? 로 대신할 값을 정하면, product가 null일 때와 category가 없을 때를 if 없이 함께 처리합니다."],
      ["필요 없는 것은 먼저 건너뛰기", "반복문 맨 앞에서 continue로 거르면 뒤의 코드는 셈할 주문만 생각하면 됩니다."],
      ["처음 나온 이름에 대비하기", "totals[key] ?? 0 덕분에 분류 이름을 미리 적어 두지 않아도 됩니다. 새 분류가 생겨도 코드를 고칠 필요가 없습니다."],
    ],
  },
  // 5단계 실전 패턴
  {
    title: "같은 검색은 한 번만",
    fn: "createSearch",
    unit: "",
    check: searchCheck,
    sample: '// request(검색어)는 서버에 요청하는 async 함수예요\nconst search = createSearch(request);\nawait search("커피"); // 서버에 요청\nawait search("커피"); // 저장해 둔 결과',
    starter: "function createSearch(request) {\n  \n}\n",
    stages: [
      {
        say: "검색할 때마다 서버에 요청해서 비용이 많이 나와요. 한 번 검색한 말을 또 검색하면 서버에 요청하지 말고 처음 받은 결과를 돌려주세요. 앞뒤 공백이나 대소문자만 다르면 같은 검색어예요. 서버에는 공백을 떼고 소문자로 바꾼 검색어를 보내 주세요.",
        tests: [
          g("처음 검색하면 서버에 요청하기", '"커피" 검색', [[["커피"]]], { 결과: ["커피 결과"], 요청: ["커피"] }),
          g("같은 검색어는 한 번만 요청하기", '"커피" → "커피" 검색', [[["커피"], ["커피"]]], { 결과: ["커피 결과", "커피 결과"], 요청: ["커피"] }),
          g("다른 검색어는 따로 요청하기", '"커피" → "컵" → "커피" 검색', [[["커피"], ["컵"], ["커피"]]], { 결과: ["커피 결과", "컵 결과", "커피 결과"], 요청: ["커피", "컵"] }),
          g("공백과 대소문자는 무시하기", '"Mug" → " mug " 검색', [[["Mug"], [" mug "]]], { 결과: ["mug 결과", "mug 결과"], 요청: ["mug"] }),
        ],
        blocks: {
          code: "function createSearch(request) {\n  const cache = @@0@@;\n\n  return async function search(word) {\n    const key = @@1@@;\n    if (@@2@@) return cache.get(key);\n\n    const result = @@3@@;\n    @@4@@;\n    return result;\n  };\n}\n",
          answers: ["new Map()", "word.trim().toLowerCase()", "cache.has(key)", "await request(key)", "cache.set(key, result)"],
          extra: ["new Set()", "word.trim()", "cache.has(word)", "await request(word)", "cache.add(result)"],
        },
        hints: [
          "검색어로 결과를 찾아야 하니 이름과 값을 짝지어 담는 Map이 알맞아요. Set은 값만 담아요.",
          "검색어를 먼저 정리해서 key에 담고, 찾을 때도 요청할 때도 저장할 때도 key를 쓰세요.",
          "cache.has(key)로 이미 있는지 보고, 없으면 요청한 결과를 cache.set(key, result)로 저장하세요.",
        ],
        answer: `function createSearch(request) {
  const cache = new Map();

  return async function search(word) {
    const key = word.trim().toLowerCase();
    if (cache.has(key)) return cache.get(key);

    const result = await request(key);
    cache.set(key, result);
    return result;
  };
}
`,
      },
      {
        say: "두 가지가 더 있어요. 검색 버튼을 빠르게 두 번 누르면 아직 결과가 없어서 요청이 두 번 가요. 같은 검색어를 이미 요청하는 중이면 그 요청의 결과를 함께 기다려 주세요. 그리고 요청이 실패하면 오류는 그대로 던지되, 저장하지는 말아 주세요. 다시 검색하면 새로 요청해야 해요. 다른 검색어의 결과는 그대로 두세요.",
        tests: [
          g("동시에 검색해도 한 번만 요청하기", '"커피"를 동시에 두 번 검색', [[["커피", "커피"]]], { 결과: ["커피 결과", "커피 결과"], 요청: ["커피"] }),
          g("실패하면 오류를 그대로 던지기", '"차" 검색, 서버가 실패', [[["차"]], ["차"]], { 결과: ["오류: 서버 오류"], 요청: ["차"] }),
          g("실패한 검색어는 다시 요청하기", '"차" 검색이 실패한 뒤 다시 "차" 검색', [[["차"], ["차"]], ["차"]], { 결과: ["오류: 서버 오류", "차 결과"], 요청: ["차", "차"] }),
          g("실패해도 다른 결과는 남기기", '"커피" → "차"(실패) → "커피" 검색', [[["커피"], ["차"], ["커피"]], ["차"]], { 결과: ["커피 결과", "오류: 서버 오류", "커피 결과"], 요청: ["커피", "차"] }),
        ],
        blocks: {
          code: "function createSearch(request) {\n  const cache = new Map();\n\n  return async function search(word) {\n    const key = word.trim().toLowerCase();\n    if (!cache.has(key)) cache.set(key, @@0@@);\n\n    try {\n      return @@1@@;\n    } catch (error) {\n      @@2@@;\n      @@3@@;\n    }\n  };\n}\n",
          answers: ["request(key)", "await cache.get(key)", "cache.delete(key)", "throw error"],
          extra: ["await request(key)", "cache.get(key)", "cache.clear()", "return null"],
        },
        hints: [
          "결과가 아니라 요청(Promise) 자체를 저장하면, 두 번째 검색이 같은 요청을 함께 기다릴 수 있어요.",
          "request(key)에 await를 붙이면 결과가 온 다음에야 저장돼요. 저장할 때는 await 없이 넣으세요.",
          "꺼낼 때는 try 안에서 await해야 실패를 잡을 수 있어요. 잡으면 그 검색어만 지우고 오류를 다시 던지세요.",
        ],
        answer: `function createSearch(request) {
  const cache = new Map();

  return async function search(word) {
    const key = word.trim().toLowerCase();
    if (!cache.has(key)) cache.set(key, request(key));

    try {
      return await cache.get(key);
    } catch (error) {
      cache.delete(key);
      throw error;
    }
  };
}
`,
      },
    ],
    outro: "요청 수가 절반으로 줄었어요. 검색도 훨씬 빨라졌네요. 고맙습니다!",
    review: [
      ["결과 대신 요청을 저장하기", "Promise를 저장하면 아직 끝나지 않은 요청도 함께 쓸 수 있습니다. 이미 끝난 Promise를 await하면 결과가 바로 나옵니다."],
      ["실패는 저장하지 않기", "실패한 Promise가 남아 있으면 서버가 살아나도 계속 오류만 나옵니다. 지워야 다음 검색에서 다시 요청합니다."],
      ["key를 먼저 정하기", "검색어를 맨 처음에 정리해 두면, 그 뒤에는 찾고 저장하고 지울 때 모두 같은 이름을 씁니다."],
    ],
  },
];

/** 직접 쓰기 전용 요청. 블록으로 먼저 풀지 않고, 그 단계에서 배운 것으로 처음부터 쓴다 */
export const javascriptSolos: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  undefined,
  // 4단계 객체와 비동기
  {
    title: "결제 다시 시도하기",
    fn: "retry",
    unit: "",
    // 정해 둔 순서대로 성공하거나 실패하는 send를 만들어 넣고, 결과와 부른 횟수를 모은다
    check: `async ({ answers, times, waits }) => {
      let calls = 0;
      let waiting = false;
      let early = false;
      const waited = [];
      const send = async () => {
        if (waiting) early = true;
        const a = answers[Math.min(calls++, answers.length - 1)];
        if (a.error) throw Object.assign(new Error(a.error), { status: a.status });
        return a.value;
      };
      const wait = async (ms) => {
        waited.push(ms);
        waiting = true;
        await new Promise((r) => setTimeout(r, 1));
        waiting = false;
      };
      const out = {};
      try { out.결과 = await retry(send, times, wait); } catch (e) { out.오류 = e?.message ?? String(e); }
      out.호출 = calls;
      if (waits) out.기다린시간 = early ? "기다리기 전에 다시 보냄" : waited;
      return out;
    }`,
    sample: "// send는 결제를 보내는 async 함수예요\nconst receipt = await retry(send);",
    starter: "async function retry(send) {\n  \n}\n",
    stages: [
      {
        say: "결제 서버가 가끔 실패해요. 결제를 보내는 send 함수를 넘겨 드릴게요. send를 불러서 성공하면 그 결과를 돌려주고, 오류가 나면 다시 불러 주세요. 처음 부른 것까지 합쳐 최대 3번이에요. 3번 다 실패하면 마지막에 난 오류를 그대로 던져 주세요.",
        tests: [
          g("바로 성공하면 한 번만 부르기", "send: 성공", [{ answers: [{ value: "영수증" }] }], { 결과: "영수증", 호출: 1 }),
          g("한 번 실패하면 다시 부르기", "send: 실패 → 성공", [{ answers: [{ error: "연결 끊김" }, { value: "영수증" }] }], { 결과: "영수증", 호출: 2 }),
          g("세 번째에 성공하기", "send: 실패 → 실패 → 성공", [{ answers: [{ error: "연결 끊김" }, { error: "시간 초과" }, { value: "영수증" }] }], { 결과: "영수증", 호출: 3 }),
          g("세 번 다 실패하면 마지막 오류 던지기", "send: 연결 끊김 → 시간 초과 → 서버 점검", [{ answers: [{ error: "연결 끊김" }, { error: "시간 초과" }, { error: "서버 점검" }] }], { 오류: "서버 점검", 호출: 3 }),
        ],
        hints: [
          "send()는 Promise를 돌려줘요. try 안에서 await해야 실패를 catch로 잡을 수 있어요.",
          "반복문 안에 try/catch를 넣으세요. 성공하면 바로 return하면 반복도 함께 끝나요.",
          "catch에서 오류를 변수에 담아 두고, 반복이 끝난 뒤 throw하세요. 거기까지 왔다면 3번 다 실패한 거예요.",
        ],
        answer: `async function retry(send) {
  let lastError;
  for (let count = 1; count <= 3; count++) {
    try {
      return await send();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
`,
      },
      {
        say: "카드 번호가 틀렸을 때도 세 번씩 보내고 있었어요. 오류의 status가 400~499이면 다시 해도 소용없으니 바로 그 오류를 던져 주세요. 그리고 최대 횟수를 두 번째 값으로 정하고 싶어요. 값을 안 넣으면 지금처럼 3번이에요.",
        sample: "await retry(send, 5); // 최대 5번",
        tests: [
          g("400번대 오류는 바로 던지기", "send: 카드 번호 오류(400) → 성공", [{ answers: [{ error: "카드 번호 오류", status: 400 }, { value: "영수증" }] }], { 오류: "카드 번호 오류", 호출: 1 }),
          g("499도 바로 던지기", "send: 요청 취소(499) → 성공", [{ answers: [{ error: "요청 취소", status: 499 }, { value: "영수증" }] }], { 오류: "요청 취소", 호출: 1 }),
          g("500번대 오류는 다시 부르기", "send: 서버 오류(500) → 성공", [{ answers: [{ error: "서버 오류", status: 500 }, { value: "영수증" }] }], { 결과: "영수증", 호출: 2 }),
          g("최대 횟수를 5로 정하기", "최대 5번, send: 실패 4번 → 성공", [{ times: 5, answers: [{ error: "실패" }, { error: "실패" }, { error: "실패" }, { error: "실패" }, { value: "영수증" }] }], { 결과: "영수증", 호출: 5 }),
          g("최대 횟수가 1이면 다시 부르지 않기", "최대 1번, send: 실패 → 성공", [{ times: 1, answers: [{ error: "연결 끊김" }, { value: "영수증" }] }], { 오류: "연결 끊김", 호출: 1 }),
        ],
        hints: [
          "두 번째 매개변수에 기본값 3을 주고, 반복 횟수에 그 값을 쓰세요.",
          "catch 안에서 error.status를 확인하세요. status가 없는 오류는 다시 시도해야 해요.",
          "status가 400 이상 500 미만이면 catch 안에서 바로 throw error 하세요. 반복문도 함께 끝나요.",
        ],
        answer: `async function retry(send, times = 3) {
  let lastError;
  for (let count = 1; count <= times; count++) {
    try {
      return await send();
    } catch (error) {
      if (error.status >= 400 && error.status < 500) throw error;
      lastError = error;
    }
  }
  throw lastError;
}
`,
      },
      {
        say: "바로 다시 보내니까 서버가 더 힘들어해요. 다시 보내기 전에 기다려 주세요. 세 번째 값으로 wait 함수를 넘길게요. wait(100)은 0.1초를 기다리는 async 함수예요. 처음에는 100, 그다음부터는 두 배씩 200, 400으로 늘려 주세요. 다시 보내지 않을 때는 기다리지 않아요.",
        sample: "await retry(send, 3, wait);",
        tests: [
          g("두 배씩 늘려 기다리기", "최대 4번, send: 실패 3번 → 성공", [{ times: 4, waits: true, answers: [{ error: "실패" }, { error: "실패" }, { error: "실패" }, { value: "영수증" }] }], { 결과: "영수증", 호출: 4, 기다린시간: [100, 200, 400] }),
          g("바로 성공하면 기다리지 않기", "send: 성공", [{ waits: true, answers: [{ value: "영수증" }] }], { 결과: "영수증", 호출: 1, 기다린시간: [] }),
          g("마지막 실패 뒤에는 기다리지 않기", "send: 실패 3번", [{ waits: true, answers: [{ error: "서버 점검" }] }], { 오류: "서버 점검", 호출: 3, 기다린시간: [100, 200] }),
          g("400번대 오류는 기다리지 않고 던지기", "send: 카드 번호 오류(400)", [{ waits: true, answers: [{ error: "카드 번호 오류", status: 400 }] }], { 오류: "카드 번호 오류", 호출: 1, 기다린시간: [] }),
        ],
        hints: [
          "wait도 Promise를 돌려줘요. await를 빼먹으면 기다리지 않고 바로 다음으로 넘어가요.",
          "마지막 시도였다면 기다릴 필요가 없어요. catch 안에서 지금이 마지막인지 먼저 확인하고, 그렇다면 바로 던지세요.",
          "기다릴 시간은 변수에 100을 담아 두고 기다릴 때마다 2를 곱하거나, 100 * 2 ** (count - 1)로 구할 수 있어요.",
        ],
        answer: `async function retry(send, times = 3, wait) {
  for (let count = 1; ; count++) {
    try {
      return await send();
    } catch (error) {
      const useless = error.status >= 400 && error.status < 500;
      if (useless || count >= times) throw error;
      await wait(100 * 2 ** (count - 1));
    }
  }
}
`,
      },
    ],
    outro: "결제 실패 문의가 확 줄었어요. 서버 팀에서도 고맙다고 하네요!",
    review: [
      ["return await로 실패 잡기", "try 안에서 return send()만 쓰면 실패가 함수 밖으로 빠져나가 catch가 잡지 못합니다. return await send()로 써야 합니다."],
      ["다시 해도 되는 오류만 다시 하기", "입력이 잘못된 오류는 몇 번을 보내도 결과가 같습니다. 잠깐의 문제일 때만 다시 시도합니다."],
      ["기다리는 시간을 늘리기", "실패할수록 더 오래 기다리면 힘들어하는 서버에 요청이 몰리지 않습니다. 실제 서비스에서도 많이 쓰는 방법입니다."],
    ],
  },
  // 5단계 실전 패턴
  {
    title: "최근 본 상품 저장하기",
    fn: "createRecent",
    unit: "",
    // 흉내 낸 저장소로 차례대로 해 보고, 마지막에 list()가 돌려준 값을 본다
    check: `(steps) => {
      const data = new Map();
      const storage = {
        getItem: (k) => data.get(String(k)) ?? null,
        setItem: (k, v) => void data.set(String(k), String(v)),
        removeItem: (k) => void data.delete(String(k)),
      };
      let time = 1700000000000;
      const open = () => createRecent(storage, () => time);
      let recent = open();
      for (const [what, value] of steps) {
        if (what === "add") recent.add(value);
        else if (what === "later") time += value;
        else {
          if (what === "break") for (const k of data.keys()) data.set(k, "{깨진 값");
          recent = open();
        }
      }
      return recent.list();
    }`,
    sample: 'const recent = createRecent(localStorage);\nrecent.add("머그컵");\nrecent.add("원두");\nrecent.list(); // ["원두", "머그컵"]',
    starter: "function createRecent(storage) {\n  \n}\n",
    stages: [
      {
        say: "쇼핑몰에 최근 본 상품을 보여 주고 싶어요. createRecent(storage)가 add와 list를 가진 객체를 돌려주면 돼요. add는 상품 이름을 기록하고, list는 가장 최근에 본 것부터 배열로 돌려줘요. 이미 본 상품을 또 보면 맨 앞으로 옮겨 주세요. storage는 localStorage처럼 글자만 저장하고, 새로고침해도 목록이 남아야 해요.",
        tests: [
          g("최근에 본 것부터 보여 주기", "머그컵 → 원두 → 접시를 봄", [[["add", "머그컵"], ["add", "원두"], ["add", "접시"]]], ["접시", "원두", "머그컵"]),
          g("다시 본 상품은 맨 앞으로", "머그컵 → 원두 → 머그컵을 봄", [[["add", "머그컵"], ["add", "원두"], ["add", "머그컵"]]], ["머그컵", "원두"]),
          g("새로고침해도 남기", "머그컵 → 원두를 보고 새로고침", [[["add", "머그컵"], ["add", "원두"], ["reopen"]]], ["원두", "머그컵"]),
          g("새로고침한 뒤 이어서 기록하기", "머그컵을 보고 새로고침한 뒤 원두를 봄", [[["add", "머그컵"], ["reopen"], ["add", "원두"]]], ["원두", "머그컵"]),
          g("본 상품이 없으면 빈 배열", "아무것도 안 봄", [[]], []),
        ],
        hints: [
          "storage.getItem(이름)으로 읽고 storage.setItem(이름, 글자)로 저장해요. 저장한 적이 없으면 null이 나와요.",
          "배열은 JSON.stringify로 글자로 바꿔 저장하고, 읽을 때 JSON.parse로 되돌리세요.",
          "add에서는 목록에서 같은 이름을 filter로 뺀 다음, 새 이름을 맨 앞에 붙여 저장하세요.",
        ],
        answer: `function createRecent(storage) {
  const read = () => JSON.parse(storage.getItem("recent") ?? "[]");

  return {
    list: read,
    add(name) {
      const others = read().filter((n) => n !== name);
      storage.setItem("recent", JSON.stringify([name, ...others]));
    },
  };
}
`,
      },
      {
        say: "목록이 너무 길어져요. 최근 5개까지만 남겨 주세요. 그리고 저장된 값이 깨져서 화면 전체가 멈춘 손님이 있었어요. 저장된 값을 읽을 수 없으면 오류를 내지 말고 빈 목록부터 다시 시작해 주세요.",
        tests: [
          g("최근 5개만 남기기", "상품 1부터 6까지 차례로 봄", [[1, 2, 3, 4, 5, 6].map((n) => ["add", `상품 ${n}`])], ["상품 6", "상품 5", "상품 4", "상품 3", "상품 2"]),
          g("다시 본 상품은 개수에 두 번 세지 않기", "상품 1부터 5까지 보고 상품 1을 다시 봄", [[1, 2, 3, 4, 5, 1].map((n) => ["add", `상품 ${n}`])], ["상품 1", "상품 5", "상품 4", "상품 3", "상품 2"]),
          g("저장된 값이 깨졌으면 빈 목록", "머그컵을 본 뒤 저장된 값이 깨짐", [[["add", "머그컵"], ["break"]]], []),
          g("깨진 뒤에도 다시 기록하기", "저장된 값이 깨진 뒤 원두를 봄", [[["add", "머그컵"], ["break"], ["add", "원두"]]], ["원두"]),
        ],
        hints: [
          "JSON.parse는 깨진 글자를 만나면 오류를 던져요. 읽는 부분을 함수 하나로 모아 두면 한 곳만 고치면 돼요.",
          "읽는 함수를 try/catch로 감싸고, catch에서 빈 배열을 돌려주세요.",
          "새 이름을 앞에 붙인 배열에 slice(0, 5)를 쓰면 최근 5개만 남아요.",
        ],
        answer: `function createRecent(storage) {
  function read() {
    try {
      return JSON.parse(storage.getItem("recent") ?? "[]");
    } catch {
      return [];
    }
  }

  return {
    list: read,
    add(name) {
      const others = read().filter((n) => n !== name);
      storage.setItem("recent", JSON.stringify([name, ...others].slice(0, 5)));
    },
  };
}
`,
      },
      {
        say: "오래전에 본 상품까지 나와요. 본 지 7일이 넘은 상품은 list에서 빼 주세요. 딱 7일까지는 보여 줘요. 지금 시각은 두 번째 값으로 넘기는 now 함수를 부르면 밀리초로 나와요. list는 지금처럼 이름만 돌려주세요.",
        sample: "const recent = createRecent(localStorage, Date.now);",
        tests: [
          g("7일이 넘은 상품은 빼기", "머그컵을 보고 5일 뒤 원두를 보고, 다시 3일이 지남", [[["add", "머그컵"], ["later", 5 * DAY], ["add", "원두"], ["later", 3 * DAY]]], ["원두"]),
          g("딱 7일까지는 보여 주기", "머그컵을 본 지 딱 7일", [[["add", "머그컵"], ["later", 7 * DAY]]], ["머그컵"]),
          g("7일에서 1밀리초만 넘어도 빼기", "머그컵을 본 지 7일하고 1밀리초", [[["add", "머그컵"], ["later", 7 * DAY + 1]]], []),
          g("다시 보면 날짜도 새로 세기", "머그컵을 보고 6일 뒤 다시 보고, 또 6일이 지남", [[["add", "머그컵"], ["later", 6 * DAY], ["add", "머그컵"], ["later", 6 * DAY]]], ["머그컵"]),
          g("새로고침해도 본 날짜를 기억하기", "머그컵을 보고 5일 뒤 새로고침, 다시 3일이 지남", [[["add", "머그컵"], ["later", 5 * DAY], ["reopen"], ["later", 3 * DAY]]], []),
        ],
        hints: [
          "이름만 저장하면 언제 봤는지 알 수 없어요. { name, at: now() }처럼 본 시각도 함께 저장하세요.",
          "저장하는 모양이 바뀌었으니 add의 filter도 이름끼리 비교하게 고쳐야 해요.",
          "list에서는 now() - at이 7 * 24 * 60 * 60 * 1000 이하인 것만 남기고, map으로 이름만 꺼내세요.",
        ],
        answer: `const WEEK = 7 * 24 * 60 * 60 * 1000;

function createRecent(storage, now) {
  function read() {
    try {
      return JSON.parse(storage.getItem("recent") ?? "[]");
    } catch {
      return [];
    }
  }

  return {
    list() {
      return read()
        .filter(({ at }) => now() - at <= WEEK)
        .map(({ name }) => name);
    },
    add(name) {
      const others = read().filter((seen) => seen.name !== name);
      const next = [{ name, at: now() }, ...others].slice(0, 5);
      storage.setItem("recent", JSON.stringify(next));
    },
  };
}
`,
      },
    ],
    outro: "손님들이 봤던 상품을 다시 찾기 쉬워졌대요. 바로 올릴게요. 고맙습니다!",
    review: [
      ["저장된 값은 믿지 않기", "브라우저에 저장된 값은 손님이 바꾸거나 예전 버전이 남긴 것일 수 있습니다. 읽다가 실패해도 화면이 멈추지 않게 합니다."],
      ["읽는 곳을 하나로 모으기", "list와 add가 같은 read를 쓰므로 깨진 값을 처리하는 코드가 한 곳에만 있습니다."],
      ["시각과 저장소를 밖에서 받기", "now와 storage를 넘겨받으면 7일을 기다리지 않고도 코드가 맞는지 확인할 수 있습니다."],
    ],
  },
];
