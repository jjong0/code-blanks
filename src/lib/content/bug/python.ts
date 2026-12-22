import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const pythonBugs: Bug[][] = [
  // 1단계 변수와 출력
  [
    x("이름이 나와야 하는데 {name}이 그대로 나와요", 'name = "민지"\nage = 20\n¦print("이름: {name}")\nprint(f"나이: {age}")', 'print(f"이름: {name}")', "따옴표 앞에 f가 있어야 { } 안의 값이 들어갑니다."),
    x("평균 80.0이 나와야 하는데 110.0이 나와요", "math = 60\neng = 100\n¦avg = math + eng / 2\nprint(avg)", "avg = (math + eng) / 2", "나눗셈이 덧셈보다 먼저 계산됩니다. 먼저 더하려면 괄호로 묶어야 해요."),
    x("'합계: 3000'이 나와야 하는데 에러가 나요", 'price = 1000\ncount = 3\n¦print("합계: " + price * count)', 'print("합계:", price * count)', "문자열과 숫자는 +로 이을 수 없습니다. 쉼표로 나눠 넘기거나 f-string을 쓰세요."),
    x("첫 글자 p가 나와야 하는데 y가 나와요", 'word = "python"\n¦first = word[1]\nprint(first)', "first = word[0]", "인덱스는 0부터 셉니다. 첫 글자는 word[0]이에요."),
  ],
  // 2단계 조건과 반복
  [
    x("90점이면 A여야 하는데 B가 나와요", 'score = 90\n¦if score > 90:\n    grade = "A"\nelse:\n    grade = "B"\nprint(grade)', "if score >= 90:", "> 는 90을 포함하지 않습니다. 90부터라면 >= 를 써요."),
    x("짝수만 나와야 하는데 홀수가 나와요", "for n in [1, 2, 3, 4]:\n¦    if n % 2 == 1:\n        print(n)", "if n % 2 == 0:", "2로 나눈 나머지가 0이어야 짝수입니다."),
    x("1부터 5까지 더해 15가 나와야 하는데 10이 나와요", "total = 0\n¦for i in range(1, 5):\n    total += i\nprint(total)", "for i in range(1, 6):", "range(1, 5)는 5를 빼고 4까지만 돕니다."),
    x("3, 2, 1을 출력하고 끝나야 하는데 멈추지 않아요", "n = 3\nwhile n > 0:\n    print(n)\n¦    n += 1", "n -= 1", "n이 계속 커지면 n > 0 이 항상 참입니다. 1씩 줄여야 끝나요."),
  ],
  // 3단계 함수와 자료구조
  [
    x("8이 나와야 하는데 None이 나와요", "def add(a, b):\n¦    a + b\n\nprint(add(3, 5))", "return a + b", "return이 없으면 함수는 None을 돌려줍니다."),
    x("정렬된 목록이 나와야 하는데 None이 나와요", "nums = [3, 1, 2]\n¦nums = nums.sort()\nprint(nums)", "nums = sorted(nums)", "sort()는 원래 리스트를 바꾸고 None을 돌려줍니다. 새 리스트를 받으려면 sorted()를 써요."),
    x("없는 이름이면 0이 나와야 하는데 KeyError가 나요", 'ages = {"민지": 20}\nname = "준호"\n¦age = ages[name]\nprint(age)', "age = ages.get(name, 0)", "[ ]는 키가 없으면 에러를 냅니다. get(키, 기본값)은 기본값을 돌려줘요."),
    x("짝수만 두 배로 [4, 8]이 나와야 하는데 [2, 6]이 나와요", "nums = [1, 2, 3, 4]\n¦result = [n * 2 for n in nums if n % 2 == 1]\nprint(result)", "result = [n * 2 for n in nums if n % 2 == 0]", "2로 나눈 나머지가 1이면 홀수입니다. if 뒤에는 남길 조건을 씁니다."),
  ],
  // 4단계 클래스와 예외
  [
    x("초코가 나와야 하는데 name이 없다는 에러가 나요", 'class Dog:\n    def __init__(self, name):\n¦        name = name\n\ndog = Dog("초코")\nprint(dog.name)', "self.name = name", "self.에 넣어야 객체에 저장됩니다. name = name은 지역 변수만 바꿔요."),
    x("다리 수 4가 나와야 하는데 legs가 없다는 에러가 나요", "class Animal:\n    def __init__(self):\n        self.legs = 4\nclass Cat(Animal):\n    def __init__(self):\n¦        super()\nprint(Cat().legs)", "super().__init__()", "super()만 쓰면 부모를 가리킬 뿐입니다. __init__()까지 불러야 legs가 생겨요."),
    x("숫자가 아니면 0이 나와야 하는데 프로그램이 멈춰요", 'def to_int(text):\n    try:\n        return int(text)\n¦    except KeyError:\n        return 0\n\nprint(to_int("abc"))', "except ValueError:", 'int("abc")는 ValueError를 냅니다. 종류가 다른 except는 잡지 못해요.'),
    x("두 줄이 남아야 하는데 '둘째 줄'만 남아요", 'with open("memo.txt", "w") as f:\n    f.write("첫 줄\\n")\n\n¦with open("memo.txt", "w") as f:\n    f.write("둘째 줄\\n")\n\nprint(open("memo.txt").read())', 'with open("memo.txt", "a") as f:', '"w"로 열면 파일이 비워집니다. 뒤에 덧붙이려면 "a"로 여세요.'),
  ],
  // 5단계 실전 관용구
  [
    x("높은 점수부터 나와야 하는데 낮은 점수부터 나와요", "scores = [70, 95, 80]\n¦ranked = sorted(scores)\nprint(ranked)", "ranked = sorted(scores, reverse=True)", "sorted는 작은 값부터 정렬합니다. reverse=True로 순서를 뒤집어요."),
    x("나이 20이 나와야 하는데 글자를 숫자로 꺼내라는 에러가 나요", 'import json\n\ntext = \'{"age": 20}\'\n¦data = json.dumps(text)\nprint(data["age"])', "data = json.loads(text)", "loads는 JSON 문자열을 파이썬 값으로, dumps는 그 반대로 바꿉니다."),
    x("100이 나와야 하는데 <coroutine object ...>가 나와요", "import asyncio\n\nasync def price():\n    return 100\n\nasync def main():\n¦    print(price())\n\nasyncio.run(main())", "    print(await price())", "비동기 함수는 부르기만 해서는 실행되지 않습니다. await로 결과를 기다리세요."),
    x("오늘 날짜가 나와야 하는데 today가 없다는 에러가 나요", "import datetime\n\n¦today = datetime.today()\nprint(today)", "today = datetime.date.today()", "import datetime으로 가져온 것은 모듈입니다. 날짜는 그 안의 date에 있습니다."),
  ],
];
