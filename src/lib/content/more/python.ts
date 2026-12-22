import { b, o, q, x, type LessonItem } from "../q";

/** 유닛마다 두 번째 레슨: [단계][유닛][문제]. 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩 */
export const pythonMore: LessonItem[][][] = [
  // 1단계 변수와 출력
  [
    // 출력과 입력
    [
      q("숫자 두 개를 띄어서 한 줄에 출력하세요 (3 5)", "print(3@@0@@ 5)", [","], [",", "+", ";", "&"], "쉼표로 나눠 넣으면 사이에 빈칸을 하나 두고 출력합니다."),
      q("줄을 바꾸지 않고 이어서 출력하세요", 'print("안녕", @@0@@="")\nprint("하세요")', ["end"], ["end", "sep", "stop", "line"], "end는 출력 끝에 붙일 글자입니다. 기본값이 줄바꿈이라 빈 문자열로 바꾸면 이어집니다."),
      q("두 줄로 나눠 출력하세요", 'print("첫 줄@@0@@둘째 줄")', ["\\n"], ["\\n", "/n", "\\t", "<br>"], "\\n은 줄을 바꾸는 특별한 글자입니다."),
      q("따옴표를 글자로 출력하세요", 'print("키가 5@@0@@" 크다")', ["\\"], ["\\", "/", "'", "&"], "따옴표 앞에 \\를 붙이면 문자열을 끝내는 표시가 아니라 글자로 봅니다."),
      q("여러 줄 문자열을 시작하세요", 'text = @@0@@첫 줄\n둘째 줄"""', ['"""'], ['"""', '"', "'''", "`"], '큰따옴표 세 개로 감싸면 줄바꿈까지 그대로 담깁니다.'),
      o("end를 바꾸면 어떻게 출력될까요?", 'print("a", end="-")\nprint("b", end="-")\nprint("c")', "a-b-c", ["a\nb\nc", "a-b-c-", "a-\nb-\nc"], "앞의 두 줄은 줄바꿈 대신 -로 끝납니다. 마지막은 그대로 줄을 바꿉니다."),
      x("인사가 나와야 하는데 nmae를 모른다는 에러가 나요", 'name = "민지"\ngreeting = "안녕하세요"\n¦print(nmae + "님", greeting)', 'print(name + "님", greeting)', "nmae라는 변수는 없습니다. NameError가 나면 먼저 이름을 잘못 쓰지 않았는지 보세요."),
      b("이름을 입력받아 인사를 출력하세요", 'name¦ =¦ input("이름: ")¦\nprint(¦f"안녕, {name}"¦)', ["scan(", '"안녕, {name}"', "=="], "input()으로 받은 글을 변수에 담아 f-string에 끼워 넣습니다."),
    ],
    // 숫자 계산
    [
      q("7을 2로 나눈 값(3.5)을 구하세요", "print(7 @@0@@ 2)", ["/"], ["/", "//", "%", "÷"], "/는 소수점까지 구합니다."),
      q("total에 5를 더해 다시 담으세요", "total = 10\ntotal @@0@@ 5", ["+="], ["+=", "=+", "++", "=="], "total += 5는 total = total + 5와 같습니다."),
      q("3.14159를 소수 둘째 자리까지 반올림하세요", "print(@@0@@(3.14159, 2))", ["round"], ["round", "int", "floor", "fix"], "round(값, 자릿수)로 반올림합니다."),
      q("-7의 절댓값을 구하세요", "print(@@0@@(-7))", ["abs"], ["abs", "pos", "round", "max"], "abs는 부호를 뗀 크기를 돌려줍니다."),
      q("더하기를 곱하기보다 먼저 계산하세요 (결과 20)", "print(@@0@@2 + 3@@1@@ * 4)", ["(", ")"], ["(", ")", "[", "]"], "괄호 안을 먼저 계산합니다. 괄호가 없으면 3 * 4가 먼저라 14가 됩니다."),
      o("계산 순서대로면 결과는 무엇일까요?", "print(2 + 3 * 2)\nprint((2 + 3) * 2)\nprint(2 ** 3 + 1)", "8\n10\n9", ["10\n10\n9", "8\n10\n16", "8\n10\n7"], "거듭제곱, 곱하기, 더하기 순서로 계산합니다."),
      x("사과 3개 값이 3000이어야 하는데 100010001000이 나와요", 'price = "1000"\ncount = 3\n¦print(price * count)', "print(int(price) * count)", "문자열에 곱하기를 하면 글자가 반복됩니다. int로 바꾼 뒤 계산하세요."),
      b("초 seconds를 분과 남은 초로 나눠 담으세요 (divmod 없이, 한 줄)", "minutes, rest¦ =¦ seconds // 60¦,¦ seconds % 60", ["seconds / 60", "==", ";"], "//는 몫, %는 나머지입니다. 쉼표로 두 값을 한 번에 담을 수 있어요."),
    ],
    // 값과 자료형
    [
      q("거짓 값을 넣으세요", "is_open = @@0@@", ["False"], ["False", "false", "No", "Null"], "파이썬의 참과 거짓은 True, False로 첫 글자가 대문자입니다."),
      q("x가 정수인지 확인하세요", "print(@@0@@(x, int))", ["isinstance"], ["isinstance", "type", "typeof", "is"], "isinstance(값, 타입)은 그 타입이면 True입니다."),
      q("소수 3.9를 정수로 바꾸세요 (3)", "print(@@0@@(3.9))", ["int"], ["int", "round", "str", "float"], "int는 소수점 아래를 버립니다. 반올림하지 않아요."),
      q("두 변수의 값을 서로 바꾸세요", "a, b = @@0@@, @@1@@", ["b", "a"], ["b", "a", "c", "None"], "오른쪽을 먼저 묶은 뒤 왼쪽에 나눠 담으므로 임시 변수가 필요 없습니다."),
      q("큰 수를 읽기 쉽게 끊어 쓰세요 (만)", "price = 10@@0@@000", ["_"], ["_", ",", ".", "'"], "숫자 사이의 _는 무시됩니다. 쉼표를 쓰면 숫자가 아니라 튜플이 됩니다."),
      o("각 값의 타입은 무엇일까요?", 'print(type(3).__name__)\nprint(type(3.0).__name__)\nprint(type("3").__name__)', "int\nfloat\nstr", ["int\nint\nstr", "int\nfloat\nint", "number\nnumber\nstring"], "점이 있으면 float, 따옴표로 감싸면 str입니다."),
      x("입력이 비었다고 알려야 하는데 아무 말도 안 나와요", 'answer = ""\n¦if answer is None:\n    print("입력이 비었어요")', "if not answer:", '빈 문자열은 None이 아닙니다. not으로 보면 ""와 None을 모두 걸러 냅니다.'),
      b("숫자 n을 문자열로 바꿔 '개'를 붙이세요", 'label¦ =¦ str(n)¦ +¦ "개"', ["n", "int(n)", "&"], "문자열과 숫자는 바로 더할 수 없어 str로 바꿉니다."),
    ],
    // 문자열 다루기
    [
      q("문자열의 글자 수를 구하세요", 'print(@@0@@("python"))', ["len"], ["len", "size", "count", "length"], "len은 문자열, 리스트, 딕셔너리의 길이를 모두 셉니다."),
      q("'사과'를 '배'로 바꾸세요", 'text = "사과 주스"\nprint(text.@@0@@("사과", "배"))', ["replace"], ["replace", "change", "swap", "sub"], "replace는 바꾼 새 문자열을 돌려줍니다. 원래 문자열은 그대로예요."),
      q("파일 이름이 .png로 끝나는지 확인하세요", 'print(name.@@0@@(".png"))', ["endswith"], ["endswith", "startswith", "ends", "has"], "endswith는 끝부분이 같으면 True입니다."),
      q("문자열에서 'a'가 몇 번 나오는지 세세요", 'print("banana".@@0@@("a"))', ["count"], ["count", "find", "len", "sum"], "count는 겹치지 않게 나온 횟수를 셉니다."),
      q("뒤에서 세 글자를 잘라내세요 (hon)", 'word = "python"\nprint(word[@@0@@:])', ["-3"], ["-3", "3", "2", "0"], "[-3:]은 뒤에서 세 번째부터 끝까지입니다."),
      o("replace를 부른 뒤 원래 문자열은 어떻게 될까요?", 'word = "cat"\nword.replace("c", "b")\nprint(word)', "cat", ["bat", "b", "None"], "문자열은 바뀌지 않습니다. 결과를 쓰려면 word = word.replace(...)처럼 다시 담으세요."),
      x("아이디를 소문자로 저장해야 하는데 대문자가 그대로예요", 'user_id = "MINJI"\n¦user_id.lower()\nprint(user_id)', "user_id = user_id.lower()", "lower는 새 문자열을 돌려줄 뿐입니다. 다시 담아야 바뀝니다."),
      b("이메일에서 @ 앞부분만 꺼내세요", 'user¦ =¦ email¦.split("@")¦[0]', ["[1]", ".join(\"@\")", ".cut(\"@\")"], '"@"를 기준으로 나눈 리스트의 첫 번째가 아이디입니다.'),
    ],
  ],
  // 2단계 조건과 반복
  [
    // 조건으로 나누기
    [
      q("비가 오면 우산을 출력하세요", 'if raining@@0@@\n    print("우산")', [":"], [":", "{", "then", ";"], "if 줄은 콜론으로 끝내고, 다음 줄은 들여 씁니다."),
      q("위의 조건이 모두 아닐 때를 처리하세요", 'if n > 0:\n    print("양수")\n@@0@@:\n    print("0 이하")', ["else"], ["else", "elif", "default", "otherwise"], "else에는 조건을 쓰지 않습니다."),
      q("아직 쓸 내용이 없는 블록을 비워 두세요", "if ready:\n    @@0@@", ["pass"], ["pass", "skip", "none", "continue"], "파이썬은 빈 블록을 쓸 수 없어 아무 일도 안 하는 pass를 넣습니다."),
      q("한 case에서 토요일과 일요일을 함께 받으세요", 'match day:\n    case "토" @@0@@ "일":\n        print("주말")', ["|"], ["|", "or", ",", "&"], "case에서는 | 로 여러 값을 묶습니다."),
      q("점수가 0보다 작으면 0으로 바꾸세요", "score = 0 @@0@@ score < 0 @@1@@ score", ["if", "else"], ["if", "else", "then", "?"], "참일 때 값 if 조건 else 거짓일 때 값 순서로 씁니다."),
      o("if를 따로 두 번 쓰면 무엇이 나올까요?", 'n = 15\nif n > 5:\n    print("A")\nif n > 10:\n    print("B")', "A\nB", ["A", "B", "아무것도 안 나온다"], "elif가 아니라 if를 두 번 썼으므로 둘 다 확인합니다."),
      x("할인은 회원만 받아야 하는데 누구나 받아요", 'price = 1000\nmember = False\nif member:\n    print("회원입니다")\n¦price = price - 100\nprint(price)', "    price = price - 100", "들여쓰기가 없으면 if 밖의 코드입니다. 조건 안에서 할 일은 들여 쓰세요."),
      b("나이가 8보다 작으면 '무료', 아니면 '유료'를 fee에 담으세요 (한 줄)", 'fee¦ =¦ "무료"¦ if¦ age < 8¦ else¦ "유료"', ["?", "then", "age > 8"], "조건에 따라 값을 고를 때는 한 줄로 쓸 수 있습니다."),
    ],
    // 비교와 논리
    [
      q("두 값이 같은지 비교하세요", "if a @@0@@ b:\n    print(\"같아요\")", ["=="], ["==", "=", "===", "is"], "= 는 값을 담고, == 는 비교합니다."),
      q("점수가 0부터 100 사이인지 한 번에 확인하세요", "if 0 @@0@@ score <= 100:\n    print(\"정상\")", ["<="], ["<=", ">=", "=<", "in"], "파이썬에서는 비교를 이어 쓸 수 있습니다."),
      q("로그인하지 않았을 때 안내하세요", 'if @@0@@ logged_in:\n    print("로그인하세요")', ["not"], ["not", "!", "no", "none"], "not은 참과 거짓을 뒤집습니다."),
      q("금지어 목록에 없을 때만 저장하세요", "if word @@0@@ @@1@@ banned:\n    save(word)", ["not", "in"], ["not", "in", "no", "is"], "not in은 안에 들어 있지 않으면 True입니다."),
      q("이름이 비었으면 '익명'을 쓰세요", 'name = user_input @@0@@ "익명"', ["or"], ["or", "and", "??", "||"], "or는 앞 값이 비었거나 거짓이면 뒤 값을 돌려줍니다."),
      o("==와 is는 어떻게 다를까요?", "a = [1, 2]\nb = [1, 2]\nprint(a == b)\nprint(a is b)", "True\nFalse", ["True\nTrue", "False\nFalse", "False\nTrue"], "==는 내용이 같은지, is는 같은 물건인지를 봅니다. 따로 만든 두 리스트예요."),
      x("토요일이나 일요일에만 쉬어야 하는데 매일 쉬어요", 'day = "월"\n¦if day == "토" or "일":\n    print("쉬는 날")\nelse:\n    print("일하는 날")', 'if day == "토" or day == "일":', '"일"만 쓰면 비어 있지 않은 문자열이라 늘 참입니다. 양쪽 모두 비교를 적으세요.'),
      b("role이 admin이나 editor면 참이 되는 can_edit를 만드세요 (in 사용)", 'can_edit¦ =¦ role¦ in¦ ["admin", "editor"]', ["==", "or", '"admin, editor"'], "여러 값 중 하나인지는 in으로 짧게 쓸 수 있습니다."),
    ],
    // for 반복
    [
      q("문자열의 글자를 하나씩 출력하세요", 'for ch @@0@@ "cat":\n    print(ch)', ["in"], ["in", "of", "=", "from"], "문자열도 for로 돌면 한 글자씩 나옵니다."),
      q("1부터 5까지 더하세요", "total = 0\nfor n in range(1, 6):\n    total @@0@@ n", ["+="], ["+=", "=", "=+", "++"], "반복할 때마다 n을 total에 쌓습니다."),
      q("값은 쓰지 않고 세 번만 반복하세요", 'for @@0@@ in range(3):\n    print("안녕")', ["_"], ["_", "*", "3", "None"], "쓰지 않을 변수에는 관례로 _라는 이름을 붙입니다."),
      q("구구단처럼 안쪽 반복을 한 번 더 도세요", "for a in range(2, 4):\n    @@0@@ b in range(1, 10):\n        print(a * b)", ["for"], ["for", "while", "each", "loop"], "안쪽 반복이 다 끝나야 바깥 a가 다음 값으로 넘어갑니다."),
      q("리스트를 뒤에서부터 도세요", "for name in @@0@@(names):\n    print(name)", ["reversed"], ["reversed", "sorted", "back", "range"], "reversed는 원본을 바꾸지 않고 거꾸로 꺼내 줍니다."),
      o("반복이 겹치면 몇 줄이 나올까요?", "for a in [1, 2]:\n    for b in [3, 4]:\n        print(a, b)", "1 3\n1 4\n2 3\n2 4", ["1 3\n2 4", "1 3\n2 3\n1 4\n2 4", "1 2\n3 4"], "바깥이 1일 때 안쪽을 다 돌고, 그다음 2로 넘어갑니다."),
      x("합계 6이 나와야 하는데 3이 나와요", "total = 0\nfor n in [1, 2, 3]:\n¦    total = n\nprint(total)", "    total += n", "= 는 매번 새 값으로 덮어씁니다. 쌓으려면 += 를 쓰세요."),
      b("prices의 값을 하나씩 꺼내 total에 더하세요", "for¦ price¦ in¦ prices¦:¦\n    total += price", ["of", "total = price", "range("], "값을 하나씩 꺼내 += 로 쌓습니다."),
    ],
    // while과 흐름 제어
    [
      q("답이 맞을 때까지 다시 물으세요", '@@0@@ answer != "7":\n    answer = input("3 + 4 = ")', ["while"], ["while", "if", "for", "until"], "while은 조건이 참인 동안 계속 반복합니다."),
      q("빈 줄은 건너뛰고 출력하세요", 'for line in lines:\n    if line == "":\n        @@0@@\n    print(line)', ["continue"], ["continue", "break", "pass", "return"], "continue는 아래를 건너뛰고 다음 반복으로 갑니다."),
      q("찾던 이름이 나오면 반복을 끝내세요", 'for name in names:\n    if name == "민지":\n        print("찾음")\n        @@0@@', ["break"], ["break", "continue", "stop", "exit"], "break는 반복 전체를 바로 끝냅니다."),
      q("끝없이 도는 반복을 만드세요", "while @@0@@:\n    if input() == \"끝\":\n        break", ["True"], ["True", "False", "None", "0"], "while True는 안에서 break를 만날 때까지 돕니다."),
      q("2씩 곱하며 100을 넘을 때까지 키우세요", "n = 1\nwhile n @@0@@ 100:\n    n @@1@@ 2", ["<=", "*="], ["<=", "*=", ">", "=="], "n이 100 이하인 동안 두 배로 키우면 128에서 멈춥니다."),
      o("while이 끝난 뒤 n은 얼마일까요?", "n = 0\nwhile n < 5:\n    n += 2\nprint(n)", "6", ["5", "4", "0\n2\n4"], "n이 4일 때는 아직 5보다 작아 한 번 더 돌고 6이 됩니다."),
      x("3은 건너뛰고 1, 2, 4, 5가 나와야 하는데 2에서 멈춰요", "for n in range(1, 6):\n    if n == 3:\n¦        break\n    print(n)", "        continue", "break는 반복을 아예 끝냅니다. 한 번만 건너뛰려면 continue를 쓰세요."),
      b("입력이 '끝'이면 반복을 멈추세요", 'if¦ word¦ ==¦ "끝"¦:¦\n    break', ["=", "continue", "while"], "비교는 ==로 하고, break로 반복을 끝냅니다."),
    ],
  ],
  // 3단계 함수와 자료구조
  [
    // 함수 만들기
    [
      q("함수를 정의하는 줄을 완성하세요", "@@0@@ area(w, h):\n    return w * h", ["def"], ["def", "function", "fn", "func"], "파이썬 함수는 def로 시작합니다."),
      q("매개변수 이름을 적어 값을 넘기세요", 'def order(menu, count):\n    print(menu, count)\n\norder(@@0@@=2, menu="라떼")', ["count"], ["count", "2", "order", "cup"], "이름을 적어 넘기면 순서를 바꿔도 됩니다."),
      q("이름 없는 짧은 함수로 두 배를 만드세요", "double = @@0@@ x: x * 2", ["lambda"], ["lambda", "def", "=>", "fn"], "lambda 매개변수: 식 은 식의 결과를 돌려주는 작은 함수입니다."),
      q("함수가 하는 일을 설명하는 글을 다세요", 'def area(w, h):\n    @@0@@가로와 세로로 넓이를 구한다"""\n    return w * h', ['"""'], ['"""', "#", "//", "/*"], '함수 첫 줄의 """ 글은 help()로 볼 수 있는 설명이 됩니다.'),
      q("값이 없으면 바로 함수를 끝내세요", "def show(user):\n    if user is None:\n        @@0@@\n    print(user.name)", ["return"], ["return", "break", "stop", "pass"], "return만 쓰면 None을 돌려주며 바로 끝납니다."),
      o("함수 안에서 바꾼 변수는 밖에도 보일까요?", "n = 1\n\ndef change():\n    n = 5\n\nchange()\nprint(n)", "1", ["5", "None", "15"], "함수 안의 n은 따로 만든 지역 변수입니다. 바깥 n은 그대로예요."),
      x("두 배인 10이 나와야 하는데 number가 없다는 에러가 나요", "def double(number):\n    return number * 2\n\n¦print(double(number))", "print(double(5))", "number는 함수 안에서만 쓰는 이름입니다. 부를 때는 실제 값을 넘기세요."),
      b("정가와 할인율(기본 10)을 받아 할인된 값을 돌려주세요", "def sale(¦price, rate=10¦)¦:¦\n    return¦ price * (100 - rate) / 100", ["rate=10, price", "print", "=>"], "기본값이 있는 매개변수는 뒤에 씁니다."),
    ],
    // 리스트 다루기
    [
      q("맨 앞에 '긴급'을 끼워 넣으세요", 'todos.@@0@@(0, "긴급")', ["insert"], ["insert", "append", "push", "add"], "insert(위치, 값)은 그 자리에 넣고 나머지를 뒤로 밉니다."),
      q("두 리스트를 합쳐 a 뒤에 붙이세요", "a = [1, 2]\na.@@0@@([3, 4])", ["extend"], ["extend", "append", "concat", "join"], "append는 리스트를 통째로 하나 넣고, extend는 값을 하나씩 붙입니다."),
      q("가장 높은 점수를 구하세요", "print(@@0@@(scores))", ["max"], ["max", "top", "high", "sum"], "max는 가장 큰 값, min은 가장 작은 값입니다."),
      q("처음 두 개만 잘라내세요", "first = items[@@0@@2]", [":"], [":", ",", "-", "0"], "[:2]는 처음부터 2번 앞까지입니다."),
      q("첫 값과 나머지를 나눠 담으세요", "first, @@0@@rest = [1, 2, 3]", ["*"], ["*", "&", "...", "**"], "*를 붙인 변수는 남은 값을 리스트로 모두 받습니다."),
      o("append와 extend는 어떻게 다를까요?", "a = [1]\na.append([2, 3])\nprint(len(a))\na.extend([4, 5])\nprint(len(a))", "2\n4", ["3\n5", "2\n3", "3\n4"], "append는 리스트를 하나로 넣어 2개, extend는 두 값을 붙여 4개가 됩니다."),
      x("복사본만 바꿔야 하는데 원본까지 바뀌어요", "origin = [1, 2, 3]\n¦copied = origin\ncopied.append(4)\nprint(origin)", "copied = origin.copy()", "= 는 같은 리스트에 이름만 하나 더 붙입니다. copy()로 새 리스트를 만드세요."),
      b("점수를 높은 순서로 정렬한 새 리스트를 만드세요", "ranked¦ =¦ sorted(¦scores¦, reverse=True¦)", ["scores.sort(", ", desc=True", "=="], "sorted는 새 리스트를 돌려주고, reverse=True면 큰 값부터입니다."),
    ],
    // 딕셔너리와 집합
    [
      q("준호의 나이를 25로 저장하세요", 'ages[@@0@@] = 25', ['"준호"'], ['"준호"', "준호", "0", '{"준호"}'], "없는 키면 새로 넣고, 있는 키면 값을 바꿉니다."),
      q("값들만 꺼내 합을 구하세요", "print(sum(prices.@@0@@()))", ["values"], ["values", "keys", "items", "all"], "values()는 값만, keys()는 키만, items()는 둘 다 줍니다."),
      q("두 집합에 모두 있는 값만 고르세요", "both = {1, 2, 3} @@0@@ {2, 3, 4}", ["&"], ["&", "|", "-", "+"], "&는 교집합, |는 합집합, -는 차집합입니다."),
      q("집합에 값을 하나 넣으세요", 'tags = {"파이썬"}\ntags.@@0@@("입문")', ["add"], ["add", "append", "push", "insert"], "집합은 순서가 없어서 끝에 붙이는 append가 없습니다."),
      q("새 설정으로 덮어써 합치세요", 'config = {"색": "흰색", "크기": 10}\nconfig.@@0@@({"크기": 12})', ["update"], ["update", "merge", "append", "extend"], "update는 같은 키의 값을 바꾸고 없는 키는 넣습니다."),
      o("딕셔너리를 for로 돌면 무엇이 나올까요?", 'menu = {"라떼": 4500, "차": 4000}\nfor m in menu:\n    print(m)', "라떼\n차", ["4500\n4000", "('라떼', 4500)\n('차', 4000)", "0\n1"], "딕셔너리를 그냥 돌면 키가 나옵니다. 값까지 필요하면 items()를 쓰세요."),
      x("빈 집합을 만들어야 하는데 add가 없다는 에러가 나요", '¦seen = {}\nseen.add("민지")\nprint(len(seen))', "seen = set()", "{}는 빈 딕셔너리입니다. 빈 집합은 set()으로 만듭니다."),
      b("글자 ch가 나온 횟수를 counts에 1 더하세요 (없으면 0부터)", "counts[ch]¦ =¦ counts¦.get(¦ch, 0¦)¦ + 1", ["ch", "counts[0]", ".set("], "get(키, 0)은 처음 나온 글자도 0부터 세게 해 줍니다."),
    ],
    // 한 번에 바꾸기
    [
      q("이름마다 '님'을 붙인 리스트를 만드세요", 'result = [n + "님" @@0@@ n in names]', ["for"], ["for", "if", "map", "each"], "[식 for 값 in 리스트] 순서로 씁니다."),
      q("이름을 키로, 글자 수를 값으로 담으세요", "sizes = {n@@0@@ len(n) for n in names}", [":"], [":", ",", "=", "=>"], "{키: 값 for ...}는 딕셔너리를 한 줄로 만듭니다."),
      q("모든 글자를 숫자로 바꾸세요", 'nums = list(@@0@@(int, ["1", "2"]))', ["map"], ["map", "filter", "zip", "for"], "map(함수, 리스트)는 값마다 함수를 적용합니다."),
      q("쉼표를 기준으로 나누세요", 'parts = "a,b,c".@@0@@(@@1@@)', ["split", '","'], ["split", '","', "join", '" "'], "split에 기준 글자를 넘기면 그 글자에서 나눕니다."),
      q("여러 줄 글을 줄마다 나누세요", "lines = text.@@0@@()", ["splitlines"], ["splitlines", "lines", "readline", "rows"], "splitlines는 줄바꿈을 기준으로 나누고, 줄바꿈 글자는 뺍니다."),
      o("나눴다가 다시 이으면 무엇이 나올까요?", 'date = "2026-12-25"\nprint("/".join(date.split("-")))', "2026/12/25", ["2026-12-25", "['2026', '12', '25']", "20261225"], "-에서 나눈 세 조각을 / 로 이어 붙입니다."),
      x("숫자들을 쉼표로 이어야 하는데 문자열이 아니라는 에러가 나요", 'nums = [1, 2, 3]\n¦line = ",".join(nums)\nprint(line)', 'line = ",".join(str(n) for n in nums)', "join은 문자열만 이을 수 있습니다. 숫자는 먼저 str로 바꾸세요."),
      b("빈 문자열을 뺀 단어만 골라 새 리스트를 만드세요", "words¦ =¦ [¦w¦ for w in raw¦ if w¦]", ["else w", "for raw in w", "{"], "빈 문자열은 거짓이라 if w만으로 걸러집니다."),
    ],
  ],
  // 4단계 클래스와 예외
  [
    // 클래스와 객체
    [
      q("클래스를 정의하는 줄을 완성하세요", "@@0@@ Cart:\n    pass", ["class"], ["class", "def", "object", "new"], "클래스 이름은 관례로 첫 글자를 대문자로 씁니다."),
      q("Cart 객체를 만드세요", "cart = @@0@@", ["Cart()"], ["Cart()", "new Cart()", "Cart", "Cart{}"], "파이썬에는 new가 없습니다. 함수처럼 부르면 객체가 생깁니다."),
      q("메서드의 첫 매개변수를 넣으세요", "class Cart:\n    def clear(@@0@@):\n        self.items = []", ["self"], ["self", "this", "cart", "cls"], "메서드는 부른 객체를 첫 매개변수 self로 받습니다."),
      q("len(cart)가 담긴 개수를 돌려주게 하세요", "class Cart:\n    def @@0@@(self):\n        return len(self.items)", ["__len__"], ["__len__", "len", "__size__", "length"], "len()은 객체의 __len__을 부릅니다."),
      q("두 점의 값이 같으면 같다고 보게 하세요", "class Point:\n    def @@0@@(self, other):\n        return self.x == other.x", ["__eq__"], ["__eq__", "__same__", "__is__", "equals"], "== 로 비교하면 __eq__가 불립니다. 없으면 같은 물건인지만 봅니다."),
      o("클래스 변수와 객체 변수는 어떻게 다를까요?", 'class Dog:\n    kind = "개"\n    def __init__(self, name):\n        self.name = name\n\na = Dog("초코")\nb = Dog("콩")\nprint(a.kind, b.kind, b.name)', "개 개 콩", ["개 개 초코", "개 None 콩", "초코 콩 콩"], "kind는 모두 함께 쓰고, name은 객체마다 따로 가집니다."),
      x("1이 나와야 하는데 self 자리에 값이 없다는 에러가 나요", "class Counter:\n    def __init__(self):\n        self.n = 0\n    def up(self):\n        self.n += 1\n\nc = Counter()\n¦Counter.up()\nprint(c.n)", "c.up()", "메서드는 클래스가 아니라 객체로 불러야 self가 채워집니다."),
      b("금액을 받아 잔액에 더하는 메서드를 만드세요", "def deposit(¦self, amount¦)¦:¦\n    self.balance¦ += amount", ["amount, self", "balance", "=+ amount"], "객체의 값은 self.을 붙여야 바뀝니다."),
    ],
    // 상속과 메서드
    [
      q("부모의 describe를 부른 뒤 말을 덧붙이세요", 'def describe(self):\n    return @@0@@.describe() + " (할인)"', ["super()"], ["super()", "super", "parent", "self"], "super()로 부모의 메서드를 부를 수 있습니다."),
      q("dog가 Animal의 한 종류인지 확인하세요", "print(@@0@@(dog, Animal))", ["isinstance"], ["isinstance", "issubclass", "typeof", "is"], "isinstance는 물려받은 부모 클래스에도 True입니다."),
      q("꼭 구현해야 하는 메서드로 표시하세요", "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @@@0@@\n    def area(self): ...", ["abstractmethod"], ["abstractmethod", "override", "property", "required"], "구현하지 않은 자식 클래스는 객체를 만들 때 에러가 납니다."),
      q("area를 값처럼 읽게 하세요 (box.area)", "class Box:\n    @@@0@@\n    def area(self):\n        return self.w * self.h", ["property"], ["property", "getter", "staticmethod", "value"], "property를 붙이면 괄호 없이 읽습니다."),
      q("두 부모를 함께 물려받으세요", "class Duck(Bird@@0@@ Swimmer):\n    pass", [","], [",", "+", "&", "|"], "부모를 쉼표로 여러 개 적을 수 있고, 왼쪽을 먼저 찾습니다."),
      o("부모의 메서드 안에서 부른 name은 어느 것일까요?", 'class Shop:\n    name = "가게"\n    def hello(self):\n        return self.name + "입니다"\n\nclass Cafe(Shop):\n    name = "카페"\n\nprint(Cafe().hello())', "카페입니다", ["가게입니다", "Shop입니다", "None입니다"], "self는 Cafe 객체라서 Cafe의 name을 먼저 찾습니다."),
      x("넓이 12가 나와야 하는데 <bound method ...>가 나와요", "class Box:\n    w = 3\n    h = 4\n    def area(self):\n        return self.w * self.h\n\n¦print(Box().area)", "print(Box().area())", "괄호가 없으면 메서드를 부르지 않고 메서드 자체를 가리킵니다."),
      b("Shape를 물려받아 area를 다시 정의한 Square를 만드세요", "class Square¦(Shape)¦:¦\n    def area(self)¦:¦\n        return self.side ** 2", [" extends Shape", "def area()", "return side ** 2"], "괄호 안에 부모를 적고, 같은 이름의 메서드를 쓰면 다시 정의됩니다."),
    ],
    // 예외 다루기
    [
      q("오류가 날 수 있는 코드를 감싸세요", '@@0@@:\n    print(10 / n)\nexcept ZeroDivisionError:\n    print("0으로 못 나눠요")', ["try"], ["try", "catch", "if", "do"], "try 안에서 난 오류를 except가 받습니다."),
      q("없는 키를 꺼낼 때의 오류를 잡으세요", 'try:\n    print(ages["없음"])\nexcept @@0@@:\n    print("모르는 이름")', ["KeyError"], ["KeyError", "IndexError", "NameError", "DictError"], "딕셔너리에 없는 키를 []로 꺼내면 KeyError가 납니다."),
      q("두 가지 오류를 한 번에 받으세요", "try:\n    load()\nexcept @@0@@ValueError, TypeError@@1@@:\n    print(\"실패\")", ["(", ")"], ["(", ")", "[", "]"], "여러 오류는 괄호로 묶어 적습니다."),
      q("잡은 오류를 그대로 다시 던지세요", 'try:\n    save()\nexcept OSError:\n    print("저장 실패")\n    @@0@@', ["raise"], ["raise", "throw", "return", "again"], "except 안에서 raise만 쓰면 방금 잡은 오류를 다시 던집니다."),
      q("조건이 틀리면 바로 멈추게 확인하세요", '@@0@@ total >= 0, "합계가 음수예요"', ["assert"], ["assert", "check", "raise", "if"], "assert는 개발 중 실수를 찾는 용도입니다. 사용자 입력 검사에는 raise를 쓰세요."),
      o("오류가 난 뒤의 줄도 실행될까요?", 'def read(text):\n    try:\n        return int(text)\n    except ValueError:\n        return -1\n\nprint(read("7") + read("칠"))', "6", ["7", "-1", "7-1"], '"7"은 7, "칠"은 숫자가 아니라 -1이 되어 더하면 6입니다.'),
      x("없는 번호면 '없음'이 나와야 하는데 에러로 멈춰요", 'names = ["민지"]\ntry:\n    print(names[3])\n¦except KeyError:\n    print("없음")', "except IndexError:", "리스트의 범위를 벗어나면 IndexError입니다. 실제로 나는 오류의 이름을 적어야 잡힙니다."),
      b("수량이 0 이하면 ValueError를 일으키세요", 'if¦ count <= 0¦:¦\n    raise¦ ValueError(¦"1개 이상이어야 해요"¦)', ["throw", "return", "count >= 0"], "raise 오류종류(설명)으로 직접 오류를 냅니다."),
    ],
    // 파일과 마무리
    [
      q("파일을 읽기 전용으로 여세요", 'with open("memo.txt", @@0@@) as f:\n    print(f.read())', ['"r"'], ['"r"', '"w"', '"a"', '"x"'], '"r"은 읽기입니다. 적지 않아도 기본값이에요.'),
      q("한글이 깨지지 않게 여세요", 'with open("memo.txt", @@0@@="utf-8") as f:\n    text = f.read()', ["encoding"], ["encoding", "charset", "lang", "format"], "윈도우에서는 기본 인코딩이 다를 수 있어 utf-8을 적어 두는 것이 안전합니다."),
      q("모든 줄을 리스트로 읽으세요", "lines = f.@@0@@()", ["readlines"], ["readlines", "read", "readline", "lines"], "read는 전체를 한 문자열로, readlines는 줄마다 나눈 리스트로 읽습니다."),
      q("파일이 있는지 먼저 확인하세요", 'from pathlib import Path\n\nif Path("memo.txt").@@0@@():\n    print("있어요")', ["exists"], ["exists", "has", "find", "isfile"], "exists()는 파일이나 폴더가 있으면 True입니다."),
      q("줄 끝의 줄바꿈을 떼고 출력하세요", "for line in f:\n    print(line.@@0@@())", ["rstrip"], ["rstrip", "lstrip", "split", "cut"], "파일의 줄에는 줄바꿈이 붙어 있어 그냥 출력하면 빈 줄이 하나씩 생깁니다."),
      o("write는 줄을 바꿔 줄까요?", 'with open("t.txt", "w") as f:\n    f.write("a")\n    f.write("b")\n\nwith open("t.txt") as f:\n    print(f.read())', "ab", ["a\nb", "b", "a b"], "write는 print와 달리 줄바꿈을 붙이지 않습니다. 필요하면 \\n을 직접 쓰세요."),
      x("저장한 글이 나와야 하는데 닫힌 파일이라는 에러가 나요", 'with open("memo.txt", "w") as f:\n    f.write("안녕")\n\nwith open("memo.txt") as f:\n    size = 2\n¦print(f.read())', "    print(f.read())", "with 블록이 끝나면 파일이 닫힙니다. 읽는 일은 블록 안에서 하세요."),
      b("log.txt 끝에 text를 덧붙이세요", 'with¦ open(¦"log.txt", "a"¦)¦ as f¦:¦\n    f.write(text)', ['"log.txt", "w"', "for", "f.read(text)"], '"a"로 열면 원래 내용 뒤에 이어 씁니다.'),
    ],
  ],
  // 5단계 실전 관용구
  [
    // 똑똑한 반복
    [
      q("번호를 1부터 매기세요", "for i, name in enumerate(names, @@0@@=1):\n    print(i, name)", ["start"], ["start", "from", "begin", "first"], "enumerate는 0부터 세지만 start로 시작 번호를 정할 수 있습니다."),
      q("값을 하나씩 내보내는 제너레이터를 만드세요", "def count_up(n):\n    for i in range(n):\n        @@0@@ i", ["yield"], ["yield", "return", "print", "next"], "yield는 값을 내보내고 그 자리에서 쉬었다가 이어서 실행합니다."),
      q("가장 비싼 상품을 찾으세요", 'best = max(items, @@0@@=lambda x: x["price"])', ["key"], ["key", "by", "sort", "value"], "key에 넘긴 함수의 결과로 크기를 비교합니다."),
      q("두 리스트를 이어 한 번에 도세요", "from itertools import @@0@@\n\nfor x in chain(a, b):\n    print(x)", ["chain"], ["chain", "zip", "link", "concat"], "chain은 새 리스트를 만들지 않고 차례로 꺼내 줍니다."),
      q("검사와 동시에 변수에 담으세요", "if (n @@0@@ len(items)) > 10:\n    print(n, \"개는 너무 많아요\")", [":="], [":=", "=", "==", "=:"], ":=는 식 안에서 값을 담고, 그 값을 바로 비교에 씁니다."),
      o("any와 all은 무엇을 돌려줄까요?", "scores = [80, 55, 90]\nprint(any(s < 60 for s in scores))\nprint(all(s < 60 for s in scores))", "True\nFalse", ["True\nTrue", "[55]\n[]", "1\n0"], "any는 하나라도, all은 모두 맞아야 True입니다."),
      x("이름과 점수가 짝지어 나와야 하는데 값이 너무 많다는 에러가 나요", 'names = ["민지", "준호", "서연"]\nscores = [90, 80, 70]\n¦for name, score in names, scores:\n    print(name, score)', "for name, score in zip(names, scores):", "쉼표로 적으면 리스트 두 개를 차례로 돕니다. 짝지으려면 zip으로 묶으세요."),
      b("price가 낮은 순서로 정렬한 새 리스트를 만드세요", 'cheap¦ =¦ sorted(¦items¦, key=¦lambda x: x["price"]¦)', [", by=", 'x["price"]', "items.sort("], "key에 비교할 값을 꺼내는 함수를 넘깁니다."),
    ],
    // 데이터 정리
    [
      q("가장 많이 나온 단어 3개를 꺼내세요", "from collections import Counter\n\ntop = Counter(words).@@0@@(3)", ["most_common"], ["most_common", "top", "max", "head"], "(단어, 횟수) 묶음을 많은 순서로 돌려줍니다."),
      q("파이썬 값을 JSON 문자열로 바꾸세요", 'import json\n\ntext = json.@@0@@({"age": 20})', ["dumps"], ["dumps", "loads", "dump", "stringify"], "끝에 s가 붙은 dumps, loads는 문자열을 다룹니다."),
      q("JSON 파일을 바로 읽으세요", 'with open("data.json") as f:\n    data = json.@@0@@(f)', ["load"], ["load", "loads", "read", "dump"], "파일에서 읽을 때는 s가 없는 load를 씁니다."),
      q("천 단위마다 쉼표를 넣어 출력하세요", 'print(f"{1234567:@@0@@}원")', [","], [",", ".", "_3", "0"], "f-string의 : 뒤에 ,를 쓰면 1,234,567처럼 보입니다."),
      q("CSV를 열 이름으로 읽으세요", "import csv\n\nfor row in csv.@@0@@(f):\n    print(row[\"이름\"])", ["DictReader"], ["DictReader", "reader", "load", "Table"], "DictReader는 첫 줄을 열 이름으로 써서 줄마다 딕셔너리로 줍니다."),
      o("defaultdict로 묶으면 무엇이 나올까요?", 'from collections import defaultdict\n\ngroups = defaultdict(list)\nfor n in [1, 2, 3]:\n    groups["홀" if n % 2 else "짝"].append(n)\nprint(dict(groups))', "{'홀': [1, 3], '짝': [2]}", ["{'홀': 2, '짝': 1}", "{'짝': [2], '홀': [1, 3]}", "{1: '홀', 2: '짝', 3: '홀'}"], "처음 보는 키는 빈 리스트로 시작하고, 넣은 순서대로 보입니다."),
      x("단어 수를 세야 하는데 KeyError가 나요", 'counts = {}\nfor w in ["a", "b", "a"]:\n¦    counts[w] += 1\nprint(counts)', "    counts[w] = counts.get(w, 0) + 1", "처음 나온 단어는 아직 키가 없습니다. get으로 0부터 시작하세요."),
      b("data를 한글 그대로 JSON 문자열로 바꾸세요", "text¦ =¦ json¦.dumps(¦data¦, ensure_ascii=False¦)", [".loads(", ", ensure_ascii=True", ".stringify("], "ensure_ascii=False가 없으면 한글이 \\uXXXX로 바뀝니다."),
    ],
    // 타입 힌트와 비동기
    [
      q("이름은 문자열이라고 표시하세요", "def hello(name@@0@@ str):\n    print(name)", [":"], [":", "=", "->", "as"], "매개변수 뒤에 콜론과 타입을 적습니다."),
      q("문자열 키와 숫자 값을 가진 딕셔너리라고 적으세요", "prices: dict[@@0@@, @@1@@] = {}", ["str", "int"], ["str", "int", "list", "key"], "dict[키 타입, 값 타입] 순서로 적습니다."),
      q("1초를 막지 않고 기다리세요", "import asyncio\n\nasync def tick():\n    await asyncio.@@0@@(1)", ["sleep"], ["sleep", "wait", "delay", "timeout"], "time.sleep은 모두를 멈추지만 asyncio.sleep은 다른 일을 할 수 있게 비켜 줍니다."),
      q("여러 작업이 모두 끝날 때까지 함께 기다리세요", "results = await asyncio.@@0@@(load(1), load(2))", ["gather"], ["gather", "all", "wait", "join"], "gather는 동시에 시작해 결과를 순서대로 모아 줍니다."),
      q("정해진 값만 받는 타입을 적으세요", 'from typing import @@0@@\n\ndef move(to: Literal["left", "right"]):\n    ...', ["Literal"], ["Literal", "Enum", "Union", "Any"], "검사 도구가 다른 글자를 넘기면 알려 줍니다. 실행할 때 막아 주지는 않아요."),
      o("타입 힌트와 다른 값을 넣으면 어떻게 될까요?", 'def double(n: int) -> int:\n    return n * 2\n\nprint(double("ab"))', "abab", ["TypeError", "4", "None"], "타입 힌트는 실행 중에 막지 않습니다. mypy 같은 도구로 미리 검사하세요."),
      x("데이터를 받아야 하는데 await를 쓸 수 없다는 문법 에러가 나요", "import asyncio\n\nasync def load():\n    return 7\n\n¦def main():\n    print(await load())\n\nasyncio.run(main())", "async def main():", "await는 async def로 만든 함수 안에서만 쓸 수 있습니다."),
      b("문자열 리스트를 받아 정수를 돌려주는 함수의 첫 줄을 만드세요", "def total(¦words: list[str]¦)¦ ->¦ int¦:", ["words: str[]", "=>", "str"], "list[str]은 문자열이 담긴 리스트입니다."),
    ],
    // 모듈과 프로젝트
    [
      q("math 모듈의 이름을 m으로 줄여 가져오세요", "import math @@0@@ m\n\nprint(m.pi)", ["as"], ["as", "to", "=", "from"], "as로 짧은 별명을 붙입니다."),
      q("1부터 6 사이의 정수를 무작위로 뽑으세요", "import random\n\nprint(random.@@0@@(1, 6))", ["randint"], ["randint", "random", "choice", "range"], "randint는 양 끝 숫자를 모두 포함합니다."),
      q("설치한 패키지 목록을 파일로 남기세요", "pip @@0@@ > requirements.txt", ["freeze"], ["freeze", "list", "save", "export"], "다른 컴퓨터에서 pip install -r requirements.txt로 똑같이 설치합니다."),
      q("환경 변수에서 키를 읽으세요", 'import os\n\nkey = os.@@0@@.get("API_KEY")', ["environ"], ["environ", "env", "getenv", "path"], "비밀 키는 코드에 쓰지 말고 환경 변수로 읽으세요."),
      q("폴더 안의 txt 파일을 모두 찾으세요", 'from pathlib import Path\n\nfor p in Path("docs").@@0@@("*.txt"):\n    print(p)', ["glob"], ["glob", "find", "list", "search"], "glob은 *처럼 모양에 맞는 파일을 찾아 줍니다."),
      o("날짜를 빼면 무엇이 나올까요?", "from datetime import date\n\ngap = date(2026, 12, 25) - date(2026, 12, 20)\nprint(gap.days)", "5", ["6", "2026-12-05", "0-0-5"], "날짜끼리 빼면 기간이 나오고, days로 일수를 읽습니다."),
      x("폴더와 파일을 이은 경로가 필요한데 더할 수 없다는 에러가 나요", 'from pathlib import Path\n\nbase = Path("data")\n¦file = base + "a.txt"\nprint(file.name)', 'file = base / "a.txt"', "Path는 / 로 잇습니다. 윈도우와 맥의 구분 기호 차이도 알아서 맞춰 줘요."),
      b("collections에서 Counter만 가져오세요", "from¦ collections¦ import¦ Counter", ["require", "as", "{ Counter }"], "from 모듈 import 이름이면 앞에 모듈 이름을 안 붙이고 쓸 수 있습니다."),
    ],
  ],
];
