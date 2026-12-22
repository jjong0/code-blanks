import { q, type Language } from "./q";

export const python: Language = {
  name: "Python",
  ext: "py",
  file: "main.py",
  color: "#2b7a4b",
  topics: "기본 문법부터 실전 관용구까지",
  tiers: [
    {
      title: "변수와 출력",
      units: [
        ["출력과 입력", "print와 input으로 주고받기"],
        ["숫자 계산", "몫, 나머지, 거듭제곱과 숫자 변환"],
        ["값과 자료형", "참·거짓, None, 문자열의 타입"],
        ["문자열 다루기", "자르고, 다듬고, 이어 붙이기"],
      ],
      questions: [
        // 출력과 입력
        q("화면에 인사를 출력하세요", '@@0@@("안녕")', ["print"], ["print", "console.log", "echo", "puts"], "파이썬의 출력 함수는 print 입니다."),
        q("이 줄을 주석으로 만드세요", "@@0@@ 이 줄은 실행되지 않아요", ["#"], ["#", "//", "--", "/*"], "파이썬 주석은 # 으로 시작합니다."),
        q("사용자에게 이름을 입력받으세요", "name = @@0@@(\"이름: \")", ["input"], ["input","read","scan","prompt"], "input()은 입력을 항상 문자열로 돌려줍니다."),
        q("값 사이를 - 로 이어 출력하세요", "print(\"a\", \"b\", @@0@@=\"-\")  # a-b", ["sep"], ["sep","end","join","delim"], "sep은 값 사이 구분자, end는 줄 끝에 붙는 글자입니다."),
        q("문자열 안에 name 값을 넣으세요", 'msg = @@0@@"안녕, {name}"', ["f"], ["f", "$", "r", "b"], "문자열 앞에 f를 붙이면 { } 안에 값을 넣을 수 있습니다 (f-string)."),
        // 숫자 계산
        q("7을 2로 나눈 몫(3)을 구하세요", "half = 7 @@0@@ 2  # 3", ["//"], ["//", "/", "%", "div"], "// 는 몫, / 는 소수까지(3.5), % 는 나머지입니다."),
        q("7을 3으로 나눈 나머지(1)를 구하세요", "r = 7 @@0@@ 3  # 1", ["%"], ["%","//","mod","/"], "% 는 나머지, // 는 몫, / 는 소수까지 나눈 값입니다."),
        q("2의 10제곱을 구하세요", "big = 2 @@0@@ 10", ["**"], ["**","^","pow","*"], "** 는 거듭제곱입니다. ^ 는 비트 XOR이라 다른 값이 나옵니다."),
        q("입력받은 나이를 정수로 바꾸세요", 'age = @@0@@(input("나이: "))', ["int"], ["int", "str", "num", "Integer"], "input()은 항상 문자열을 돌려주므로 int()로 바꿉니다."),
        q("\"3.5\"를 소수로 바꾸세요", "price = @@0@@(\"3.5\")", ["float"], ["float","double","int","real"], "Python의 소수 타입은 float입니다. double은 없습니다."),
        // 값과 자료형
        q("참 값을 넣으세요", "is_open = @@0@@", ["True"], ["True","true","TRUE","yes"], "Python의 참/거짓은 대문자로 시작하는 True, False입니다."),
        q("아직 값이 없다고 표시하세요", "user = @@0@@", ["None"], ["None","null","nil","none"], "Python의 '값 없음'은 대문자로 시작하는 None입니다."),
        q("값의 타입을 확인하세요", "print(@@0@@(3.14))  # <class 'float'>", ["type"], ["type","typeof","class","kind"], "type()은 값의 타입을 알려 줍니다."),
        q("숫자 42를 문자열로 바꾸세요", "text = @@0@@(42)", ["str"], ["str","string","toString","text"], "str()은 값을 문자열로 바꿉니다."),
        q("빈 문자열을 참/거짓으로 바꾸세요 (False)", 'print(@@0@@(""))', ["bool"], ["bool", "int", "type", "not"], "빈 문자열, 0, None은 거짓이고 나머지는 대부분 참입니다."),
        // 문자열 다루기
        q("문자열을 모두 대문자로 바꾸세요", "loud = \"hi\".@@0@@()", ["upper"], ["upper","toUpperCase","capitalize","caps"], "upper()는 전부, capitalize()는 첫 글자만 대문자로 바꿉니다."),
        q("입력값 앞뒤의 공백을 없애세요", "clean = text.@@0@@()", ["strip"], ["strip","trim","clean","chomp"], "strip()은 앞뒤 공백을 지웁니다. JavaScript의 trim과 같습니다."),
        q("- 를 20번 이어 붙이세요", "line = \"-\" @@0@@ 20", ["*"], ["*","+","**","x"], "문자열 * 숫자 는 그 횟수만큼 반복합니다."),
        q("단어의 마지막 글자를 꺼내세요", 'word = "python"\nprint(word[@@0@@])', ["-1"], ["-1", "0", "6", "last"], "음수는 뒤에서부터 셉니다. -1이 마지막 글자입니다."),
        q("앞에서 세 글자만 잘라내세요", "first3 = word[@@0@@3]", [":"], [":",",","..","-"], "[:3] 은 처음부터 3번 앞까지 자르는 슬라이싱입니다."),
      ],
    },
    {
      title: "조건과 반복",
      units: [
        ["조건으로 나누기", "if, elif, match로 갈라지기"],
        ["비교와 논리", "and, or, in으로 조건 묶기"],
        ["for 반복", "range와 리스트를 차례로 돌기"],
        ["while과 흐름 제어", "멈추고, 건너뛰고, 끝까지 돌기"],
      ],
      questions: [
        // 조건으로 나누기
        q("점수에 따라 등급을 매기세요", 'if score >= 90:\n    grade = "A"\n@@0@@ score >= 80:\n    grade = "B"\n@@1@@:\n    grade = "C"', ["elif", "else"], ["elif", "else", "else if", "otherwise"], "파이썬은 else if 대신 elif 를 씁니다."),
        q("60점 이상이면 합격, 아니면 불합격", "label = \"합격\" @@0@@ score >= 60 @@1@@ \"불합격\"", ["if","else"], ["if","else","?",":","then"], "Python의 조건 표현식은 참일때값 if 조건 else 거짓일때값 순서입니다."),
        q("리스트가 비어 있으면 안내하세요", "if @@0@@ items:\n    print(\"비었어요\")", ["not"], ["not","!","none","no"], "빈 리스트는 거짓입니다. not items 로 비었는지 확인합니다."),
        q("명령에 따라 실행하세요 (match)", "@@0@@ command:\n    @@1@@ \"start\":\n        run()", ["match","case"], ["match","case","switch","when","if"], "Python 3.10부터 match / case 로 값에 따라 나눌 수 있습니다."),
        q("어느 case에도 맞지 않을 때", "match command:\n    case \"start\":\n        run()\n    case @@0@@:\n        print(\"모르는 명령\")", ["_"], ["_","default","else","*"], "case _ 는 무엇이든 맞는 마지막 경우입니다."),
        // 비교와 논리
        q("a와 b가 다를 때 실행하세요", "if a @@0@@ b:\n    print(\"달라요\")", ["!="], ["!=","<>","!==","=/="], "같지 않다는 != 입니다."),
        q("성인이고 표가 있을 때만", "if age >= 20 @@0@@ has_ticket:\n    enter()", ["and"], ["and", "&&", "&", "also"], "파이썬의 논리 연산자는 영어 단어 and, or, not 입니다."),
        q("관리자이거나 글쓴이면 허용하세요", "if is_admin @@0@@ is_owner:\n    allow()", ["or"], ["or","||","and","|"], "Python은 기호 대신 and, or, not 단어를 씁니다."),
        q('fruits에 "apple"이 있는지 확인하세요', 'if "apple" @@0@@ fruits:\n    print("있어요")', ["in"], ["in", "has", "of", "contains"], "in 은 리스트, 문자열, 딕셔너리 키에 값이 있는지 확인합니다."),
        q("user가 None인지 확인하세요", "if user @@0@@ None:\n    print(\"로그인하세요\")", ["is"], ["is","===","equals","eq"], "None은 하나뿐인 값이라 == 보다 is 로 비교하는 것이 관례입니다."),
        // for 반복
        q("0, 1, 2를 출력하세요", "@@0@@ i in @@1@@(3):\n    print(i)", ["for", "range"], ["for", "while", "range", "len"], "range(3)은 0부터 2까지 숫자를 만듭니다."),
        q("1부터 10까지 돌으세요", "for i in range(1, @@0@@):\n    print(i)", ["11"], ["11","10","9","12"], "range(시작, 끝)은 끝 숫자를 포함하지 않습니다. 10까지 하려면 11."),
        q("0부터 8까지 2씩 건너뛰며 출력하세요", "for i in range(0, 10, @@0@@):\n    print(i)", ["2"], ["2", "8", "10", "-2"], "range(시작, 끝, 간격)입니다. 끝 숫자는 들어가지 않습니다."),
        q("이름을 하나씩 꺼내 출력하세요", '@@0@@ name @@1@@ ["민지", "준호"]:\n    print(name)', ["for", "in"], ["for", "in", "of", "while"], "for는 리스트의 값을 앞에서부터 하나씩 꺼냅니다."),
        q("10부터 1까지 거꾸로 세세요", "for i in range(10, 0, @@0@@):\n    print(i)", ["-1"], ["-1","1","0","-10"], "range의 세 번째 값은 간격입니다. -1이면 1씩 줄어듭니다."),
        // while과 흐름 제어
        q("n이 0보다 클 동안 1씩 줄이세요", "while n @@0@@ 0:\n    n -= 1", [">"], [">", "<", "=>", "!="], "while 조건: 은 조건이 참인 동안 반복합니다."),
        q("q를 입력할 때까지 계속 반복하세요", "@@0@@ True:\n    line = input()\n    if line == \"q\":\n        break", ["while"], ["while","for","loop","repeat"], "while True는 break를 만날 때까지 반복합니다."),
        q("음수를 만나면 반복을 멈추세요", "for n in nums:\n    if n < 0:\n        @@0@@\n    print(n)", ["break"], ["break", "continue", "stop", "pass"], "break는 반복을 끝냅니다. continue는 이번 차례만 건너뛰어요."),
        q("짝수는 건너뛰세요", "for n in nums:\n    if n % 2 == 0:\n        @@0@@\n    print(n)", ["continue"], ["continue","break","pass","skip"], "continue는 이번 반복의 나머지를 건너뜁니다."),
        q("break 없이 끝났을 때만 출력하세요", "for n in nums:\n    if n < 0:\n        break\n@@0@@:\n    print(\"음수가 없어요\")", ["else"], ["else","finally","then","done"], "for 뒤의 else는 break로 빠져나오지 않고 끝까지 돌았을 때 실행됩니다."),
      ],
    },
    {
      title: "함수와 자료구조",
      units: [
        ["함수 만들기", "값을 받고 돌려주기"],
        ["리스트 다루기", "넣고, 꺼내고, 정렬하기"],
        ["딕셔너리와 집합", "키로 찾고 중복 없애기"],
        ["한 번에 바꾸기", "컴프리헨션, 나누기와 잇기"],
      ],
      questions: [
        // 함수 만들기
        q("이름을 받아 인사말을 돌려주는 함수", '@@0@@ greet(name):\n    return f"Hi, {name}"', ["def"], ["def", "function", "fn", "lambda"], "파이썬 함수는 def 로 정의합니다."),
        q("이름이 없으면 '손님'을 쓰세요", 'def greet(name@@0@@"손님"):\n    print(name)', ["="], ["=", ":", "??", "||"], "매개변수=기본값 으로 기본 인자를 정합니다."),
        q("가장 작은 값과 큰 값을 함께 돌려주세요", "def minmax(nums):\n    return min(nums), @@0@@(nums)", ["max"], ["max","maximum","top","biggest"], "쉼표로 여러 값을 돌려주면 튜플이 됩니다. lo, hi = minmax(nums) 로 받습니다."),
        q("몇 개든 받아서 모두 더하는 함수", "def total(@@0@@nums):\n    return sum(nums)", ["*"], ["*","**","...","&"], "*nums는 남는 위치 인자를 튜플로 모읍니다."),
        q("이름 붙은 옵션을 몇 개든 받으세요", "def config(@@0@@options):\n    print(options[\"debug\"])", ["**"], ["**","*","...","&"], "**options는 이름 붙은 인자를 딕셔너리로 모읍니다."),
        // 리스트 다루기
        q("리스트 끝에 이름을 추가하세요", 'names.@@0@@("민수")', ["append"], ["append", "push", "add", "insert"], "리스트에 하나 붙일 땐 append 입니다."),
        q("리스트의 마지막 요소를 꺼내고 지우세요", "last = stack.@@0@@()", ["pop"], ["pop","remove","shift","del"], "pop()은 마지막 요소를 빼서 돌려줍니다. pop(0)은 맨 앞."),
        q("원본은 두고 정렬된 새 리스트를 만드세요", "ordered = @@0@@(nums)", ["sorted"], ["sorted","sort","order","sorting"], "sorted()는 새 리스트를 돌려주고, list.sort()는 원본을 바꿉니다."),
        q("점수의 합을 구하세요", "total = @@0@@(scores)", ["sum"], ["sum","add","total","reduce"], "sum()은 숫자 리스트의 합을 구합니다."),
        q("이름과 점수를 짝지어 돌으세요", "for name, score in @@0@@(names, scores):\n    print(name, score)", ["zip"], ["zip","pair","combine","enumerate"], "zip은 여러 리스트에서 같은 위치의 값을 묶어 줍니다."),
        // 딕셔너리와 집합
        q("민수의 나이를 담은 딕셔너리를 만드세요", "ages = @@0@@\"민수\": 20@@1@@", ["{","}"], ["{","}","[","]","("], "딕셔너리는 { 키: 값 } 으로 만듭니다."),
        q('"a"가 없으면 0을 쓰세요', 'count = counts.@@0@@("a", 0)', ["get"], ["get", "find", "value", "default"], "dict.get(키, 기본값) 은 키가 없어도 오류 없이 기본값을 돌려줍니다."),
        q("딕셔너리에 민수가 있는지 확인하세요", 'if "민수" @@0@@ ages:\n    print(ages["민수"])', ["in"], ["in", "has", "of", "is"], "in은 딕셔너리에 그 키가 있는지 알려 줍니다. 있을 때만 꺼내면 KeyError가 나지 않습니다."),
        q("딕셔너리에서 민수를 지우세요", "@@0@@ ages[\"민수\"]", ["del"], ["del","delete","remove","pop"], "del 문으로 키를 지웁니다. 지운 값이 필요하면 ages.pop(\"민수\")."),
        q("태그 목록에서 중복을 없애세요", "unique = @@0@@(tags)", ["set"], ["set","list","dict","unique"], "set은 같은 값을 한 번만 담습니다. 순서는 보장되지 않습니다."),
        // 한 번에 바꾸기
        q("문장을 단어로 나누세요", "words = text.@@0@@()", ["split"], ["split","join","cut","tokens"], "split()에 인자가 없으면 공백 여러 개도 한 번에 나눕니다."),
        q("이름들을 쉼표로 이어 붙이세요", "text = \", \".@@0@@(names)", ["join"], ["join","concat","split","merge"], "구분자.join(리스트) 순서입니다. JavaScript와 순서가 반대입니다."),
        q("문자열을 거꾸로 뒤집으세요", "rev = word[@@0@@]", ["::-1"], ["::-1",":-1","-1:","::1"], "[::-1] 은 처음부터 끝까지 -1 간격으로, 즉 거꾸로 자릅니다."),
        q("0~4의 제곱 리스트를 한 줄로 만드세요", "squares = [x * x @@0@@ x @@1@@ range(5)]", ["for", "in"], ["for", "in", "of", "each"], "리스트 컴프리헨션: [식 for 변수 in 반복가능객체]"),
        q("짝수만 골라 새 리스트를 만드세요", "evens = [x for x in nums @@0@@ x % 2 == 0]", ["if"], ["if","where","when","and"], "컴프리헨션 끝에 if 조건을 붙이면 거르기가 됩니다."),
      ],
    },
    {
      title: "클래스와 예외",
      units: [
        ["클래스와 객체", "값을 담고 메서드 부르기"],
        ["상속과 메서드", "물려받고 다시 정의하기"],
        ["예외 다루기", "오류를 잡고 일으키기"],
        ["파일과 마무리", "파일을 읽고 쓰고 닫기"],
      ],
      questions: [
        // 클래스와 객체
        q("객체를 만들 때 이름을 저장하세요", "class Dog:\n    def @@0@@(self, name):\n        self.name = name", ["__init__"], ["__init__", "constructor", "init", "__new__"], "__init__ 은 객체가 만들어질 때 불리는 초기화 메서드입니다."),
        q("메서드에서 자기 자신의 이름을 출력하세요", "def bark(@@0@@):\n    print(self.name)", ["self"], ["self", "this", "cls", "me"], "인스턴스 메서드의 첫 매개변수는 관례적으로 self 입니다."),
        q("print(객체) 했을 때 보일 글을 정하세요", "class Dog:\n    def @@0@@(self):\n        return self.name", ["__str__"], ["__str__","toString","__print__","str"], "__str__이 돌려준 문자열이 print와 str()에 쓰입니다."),
        q("밖에서 쓰지 말라는 표시를 붙이세요", "self.@@0@@balance = 0", ["_"], ["_","#","$","-"], "밑줄 하나로 시작하는 이름은 '내부용'이라는 관례입니다. 실제로 막지는 않습니다."),
        q("x, y를 가진 데이터 클래스를 짧게 만드세요", "from dataclasses import dataclass\n\n@@0@@\nclass Point:\n    x: int\n    y: int", ["@dataclass"], ["@dataclass","@record","@struct","@data"], "@dataclass는 __init__, __repr__, __eq__를 자동으로 만들어 줍니다."),
        // 상속과 메서드
        q("Puppy가 Dog를 상속하게 하세요", "class Puppy(@@0@@):\n    pass", ["Dog"], ["Dog", "extends Dog", "super", "object"], "class 자식(부모): 형태로 상속합니다."),
        q("자식 생성자에서 부모 생성자를 부르세요", "class Puppy(Dog):\n    def __init__(self, name):\n        super().@@0@@(name)", ["__init__"], ["__init__","init","constructor","super"], "super().__init__(...) 으로 부모의 초기화를 실행합니다."),
        q("괄호 없이 읽는 area 속성을 만드세요", "class Rect:\n    @@0@@\n    def area(self):\n        return self.w * self.h", ["@property"], ["@property","@getter","@attr","@field"], "@property를 붙이면 rect.area 처럼 괄호 없이 읽습니다."),
        q("self 없이 부르는 메서드", "class MathUtil:\n    @@0@@\n    def square(n):\n        return n * n", ["@staticmethod"], ["@staticmethod","@static","@classmethod","static"], "@staticmethod는 객체나 클래스를 받지 않는 일반 함수입니다."),
        q("클래스를 받아 새 객체를 만드는 메서드", "class User:\n    @classmethod\n    def from_text(@@0@@, text):\n        return cls(text.strip())", ["cls"], ["cls","self","class","this"], "@classmethod의 첫 인자는 관례상 cls라고 부르며 클래스 자체입니다."),
        // 예외 다루기
        q("숫자로 못 바꾸면 0을 쓰세요", "@@0@@:\n    n = int(text)\n@@1@@ ValueError:\n    n = 0", ["try", "except"], ["try", "except", "catch", "finally"], "파이썬은 catch 대신 except 를 씁니다."),
        q("오류 객체를 e로 받아 출력하세요", "try:\n    n = int(text)\nexcept ValueError @@0@@ e:\n    print(e)", ["as"], ["as","=",":","in"], "except 오류타입 as 이름 으로 오류 객체를 받습니다."),
        q("나이가 음수면 오류를 일으키세요", 'if age < 0:\n    @@0@@ ValueError("나이는 0 이상")', ["raise"], ["raise", "throw", "error", "except"], "예외를 일으킬 땐 raise 입니다."),
        q("직접 만든 오류 클래스", "class NotFound(@@0@@):\n    pass", ["Exception"], ["Exception","Error","BaseError","Throwable"], "직접 만드는 오류는 Exception을 상속합니다."),
        q("오류가 없었을 때만 실행하세요", "try:\n    n = int(s)\nexcept ValueError:\n    print(\"숫자 아님\")\n@@0@@:\n    print(\"성공\", n)", ["else"], ["else","finally","then","ok"], "try의 else는 except가 실행되지 않았을 때만 실행됩니다."),
        // 파일과 마무리
        q("파일을 열고 다 쓰면 자동으로 닫히게 하세요", 'with @@0@@("a.txt") @@1@@ f:\n    text = f.read()', ["open", "as"], ["open", "as", "read", "in", "file"], "with open(...) as f 는 블록이 끝나면 파일을 닫아 줍니다."),
        q("파일을 한 줄씩 읽으세요", "with open(\"a.txt\") as f:\n    for line in @@0@@:\n        print(line.strip())", ["f"], ["f","open","file","lines"], "파일 객체를 for로 돌면 한 줄씩 꺼낼 수 있습니다."),
        q("파일에 글을 쓰세요 (덮어쓰기)", "with open(\"a.txt\", \"@@0@@\") as f:\n    f.write(\"안녕\")", ["w"], ["w","r","rw","write"], "\"w\"는 쓰기(덮어쓰기), \"a\"는 이어 쓰기, \"r\"은 읽기입니다."),
        q("파일 끝에 한 줄을 덧붙이세요 (원래 내용은 그대로)", 'with open("log.txt", @@0@@) as f:\n    f.write("시작\\n")', ['"a"'], ['"a"', '"w"', '"r"', '"+"'], '"a"는 끝에 덧붙이고, "w"는 원래 내용을 지우고 새로 씁니다.'),
        q("성공하든 실패하든 마지막에 닫으세요", "try:\n    data = conn.read()\nexcept IOError:\n    print(\"실패\")\n@@0@@:\n    conn.close()", ["finally"], ["finally","else","always","end"], "finally 블록은 오류가 나든 안 나든 실행됩니다."),
      ],
    },
    {
      title: "실전 관용구",
      units: [
        ["똑똑한 반복", "번호 붙이기, 정렬 기준, any와 all"],
        ["데이터 정리", "세고, 묶고, JSON으로 바꾸기"],
        ["타입 힌트와 비동기", "타입을 적고 기다리는 함수 쓰기"],
        ["모듈과 프로젝트", "가져오기, 가상 환경, 패키지"],
      ],
      questions: [
        // 똑똑한 반복
        q("번호와 이름을 함께 돌며 출력하세요", "for i, name in @@0@@(names):\n    print(i, name)", ["enumerate"], ["enumerate", "range", "zip", "items"], "enumerate는 (번호, 값) 쌍을 돌려줍니다."),
        q("딕셔너리의 키와 값을 함께 도세요", "for key, value in scores.@@0@@():\n    print(key, value)", ["items"], ["items", "entries", "keys", "pairs"], "dict.items()는 (키, 값) 쌍을 돌려줍니다."),
        q("나이순으로 정렬하세요", 'users.sort(key=@@0@@ u: u["age"])', ["lambda"], ["lambda", "def", "fn", "=>"], "lambda 매개변수: 식 은 한 줄짜리 이름 없는 함수입니다."),
        q("음수가 하나라도 있는지 확인하세요", "has_neg = @@0@@(n < 0 for n in nums)", ["any"], ["any","all","some","exists"], "any는 하나라도 참이면, all은 모두 참이면 True입니다."),
        q("모든 점수가 60점 이상인지 확인하세요", "passed = @@0@@(s >= 60 for s in scores)", ["all"], ["all","any","every","each"], "all()은 하나라도 거짓이면 False입니다."),
        // 데이터 정리
        q("단어마다 몇 번 나왔는지 세세요", "from collections import @@0@@\n\ncounts = Counter(words)", ["Counter"], ["Counter","Count","defaultdict","dict"], "Counter는 값마다 개수를 세 주는 딕셔너리입니다. most_common()도 있습니다."),
        q("없는 키는 빈 리스트로 시작하게 하세요", "from collections import defaultdict\n\ngroups = defaultdict(@@0@@)\ngroups[\"a\"].append(1)", ["list"], ["list","[]","dict","None"], "defaultdict(list)는 없는 키를 읽으면 list()로 만든 빈 리스트를 넣어 줍니다."),
        q("JSON 문자열을 파이썬 값으로 바꾸세요", "data = json.@@0@@(text)", ["loads"], ["loads","load","parse","read"], "loads는 문자열에서, load는 파일에서 읽습니다. s는 string의 s."),
        q("한글이 깨지지 않게 JSON 문자열로 바꾸세요", "text = json.@@0@@(data, ensure_ascii=False)", ["dumps"], ["dumps","dump","stringify","write"], "dumps는 문자열로, dump는 파일로 씁니다. ensure_ascii=False면 한글이 그대로 남습니다."),
        q("가격을 소수 둘째 자리까지 출력하세요", "print(f\"{price@@0@@}\")  # 3.50", [":.2f"], [":.2f",".2f",":2",":.2"], "f-문자열에서 :.2f 는 소수점 아래 두 자리로 맞춥니다."),
        // 타입 힌트와 비동기
        q("int를 받아 int를 돌려준다고 표시하세요", "def add(a: int, b: int) @@0@@ int:\n    return a + b", ["->"], ["->", ":", "=>", "returns"], "반환 타입 힌트는 -> 타입 으로 씁니다."),
        q("문자열 리스트를 돌려준다고 표시하세요", "def names() -> @@0@@[str]:\n    return [\"민수\", \"지수\"]", ["list"], ["list","array","tuple","str"], "Python 3.9부터 list[str] 처럼 내장 타입에 바로 대괄호를 씁니다."),
        q("User 또는 None을 돌려준다고 표시하세요", "def find(id: int) -> User @@0@@ None:\n    ...", ["|"], ["|","or","?","&"], "Python 3.10부터 X | None 으로 '없을 수도 있음'을 표시합니다."),
        q("기다릴 수 있는 비동기 함수를 만드세요", "@@0@@ def fetch():\n    await asyncio.sleep(1)", ["async"], ["async","await","defer","coroutine"], "async def로 만든 함수 안에서만 await를 쓸 수 있습니다."),
        q("비동기 main()을 실행하세요", "asyncio.@@0@@(main())", ["run"], ["run","start","execute","await"], "asyncio.run은 이벤트 루프를 만들어 코루틴을 끝까지 실행합니다."),
        // 모듈과 프로젝트
        q("직접 실행했을 때만 main()을 부르세요", 'if __name__ == "@@0@@":\n    main()', ["__main__"], ["__main__", "main", "__init__", "__name__"], '직접 실행된 모듈의 __name__ 은 "__main__" 입니다.'),
        q("datetime 모듈에서 date만 가져오세요", "@@0@@ datetime @@1@@ date", ["from", "import"], ["from", "import", "as", "require"], "from 모듈 import 이름 으로 필요한 것만 가져옵니다."),
        q("경로를 다루는 클래스를 가져오세요", "from pathlib import @@0@@\n\ntext = Path(\"a.txt\").read_text()", ["Path"], ["Path","path","File","os"], "pathlib의 Path는 경로를 객체로 다룹니다. os.path보다 읽기 쉽습니다."),
        q("프로젝트용 가상 환경을 만드세요", "python -m @@0@@ .venv", ["venv"], ["venv","virtualenv","pip","env"], "python -m venv 폴더 로 프로젝트마다 따로 패키지를 설치할 환경을 만듭니다."),
        q("requests 패키지를 설치하세요", "pip @@0@@ requests", ["install"], ["install","add","get","i"], "pip install 패키지이름 으로 설치합니다."),
      ],
    },
  ],
};
