import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다) */
export const pythonOutputs: Output[][] = [
  // 1단계 변수와 출력
  [
    o("f-string은 무엇을 출력할까요?", 'name = "민지"\nage = 20\nprint(f"{name}는 {age + 1}살")', "민지는 21살", ["{name}는 {age + 1}살", "민지는 201살", "민지는 20살"], "f-string의 { } 안은 파이썬 식으로 계산된 값이 들어갑니다."),
    o("나눗셈 결과는 무엇일까요?", "print(7 / 2)\nprint(7 // 2)", "3.5\n3", ["3\n3", "3.5\n3.5", "3\n3.5"], "/ 는 항상 소수(float)를 돌려주고, // 는 몫만 돌려줍니다."),
    o("문자열과 숫자를 곱하면 무엇이 출력될까요?", 'print("ab" * 3)', "ababab", ["ab3", "ab ab ab", "TypeError"], "문자열 * 정수는 문자열을 그 횟수만큼 이어 붙입니다."),
    o("슬라이싱 결과는 무엇일까요?", 'word = "python"\nprint(word[1:4])', "yth", ["pyt", "ytho", "pyth"], "[1:4]는 1번부터 4번 앞(3번)까지입니다. 인덱스는 0부터 셉니다."),
  ],
  // 2단계 조건과 반복
  [
    o("elif 중 어디로 갈까요?", 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")', "B", ["A", "B\nC", "C"], "위에서부터 처음 참이 되는 한 곳만 실행됩니다. 85는 두 번째 조건에 맞아요."),
    o("and와 or의 결과는 무엇일까요?", 'age = 17\nticket = True\nprint(age >= 18 and ticket)\nprint(age >= 18 or ticket)', "False\nTrue", ["True\nTrue", "False\nFalse", "True\nFalse"], "and는 둘 다 참이어야 참이고, or는 하나만 참이어도 참입니다."),
    o("range 반복은 무엇을 출력할까요?", "for i in range(1, 4):\n    print(i)", "1\n2\n3", ["1\n2\n3\n4", "0\n1\n2\n3", "1\n2"], "range(1, 4)는 1부터 4 앞까지, 즉 1, 2, 3입니다."),
    o("break를 만나면 어떻게 될까요?", "for n in [3, 5, 8, 9]:\n    if n % 2 == 0:\n        break\n    print(n)", "3\n5", ["3\n5\n9", "8", "3\n5\n8"], "break는 반복을 바로 끝냅니다. 8에서 멈추므로 9는 돌지 않아요."),
  ],
  // 3단계 함수와 자료구조
  [
    o("기본값이 있는 함수는 무엇을 돌려줄까요?", 'def greet(name, end="!"):\n    return "안녕 " + name + end\n\nprint(greet("민지"))\nprint(greet("준호", "?"))', "안녕 민지!\n안녕 준호?", ["안녕 민지!\n안녕 준호!", "안녕 민지\n안녕 준호?", "안녕 민지!?"], "인자를 주지 않으면 기본값 \"!\"을, 주면 그 값을 씁니다."),
    o("리스트를 다른 이름에 넣고 바꾸면 어떻게 될까요?", "a = [1, 2]\nb = a\nb.append(3)\nprint(a)", "[1, 2, 3]", ["[1, 2]", "[3]", "[1, 2, [3]]"], "b = a 는 복사가 아니라 같은 리스트를 가리킵니다. 복사하려면 a.copy()를 써요."),
    o("딕셔너리 get은 무엇을 돌려줄까요?", 'ages = {"민지": 20}\nprint(ages.get("민지"))\nprint(ages.get("준호", 0))', "20\n0", ["20\nNone", "20\nKeyError", "민지\n0"], "get(키, 기본값)은 키가 없으면 기본값을 돌려줍니다. 기본값을 안 주면 None이에요."),
    o("리스트 컴프리헨션 결과는 무엇일까요?", "nums = [1, 2, 3, 4]\nprint([n * n for n in nums if n % 2 == 0])", "[4, 16]", ["[1, 4, 9, 16]", "[2, 4]", "[1, 9]"], "짝수 2, 4만 골라 제곱하므로 [4, 16]입니다."),
  ],
  // 4단계 클래스와 예외
  [
    o("메서드가 돌려주는 값은 무엇일까요?", 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return self.name + ": 멍"\n\nprint(Dog("초코").speak())', "초코: 멍", ["Dog: 멍", "name: 멍", "멍"], "생성자에서 저장한 self.name을 메서드에서 꺼내 씁니다."),
    o("상속한 메서드를 다시 정의하면 무엇이 나올까요?", 'class Animal:\n    def sound(self):\n        return "..."\n\nclass Cat(Animal):\n    def sound(self):\n        return "야옹"\n\nprint(Cat().sound())', "야옹", ["...", "...\n야옹", "None"], "자식 클래스에서 같은 이름으로 정의하면 부모 메서드 대신 그것이 쓰입니다."),
    o("예외가 나면 어떤 줄이 출력될까요?", 'try:\n    n = int("abc")\n    print("변환 성공")\nexcept ValueError:\n    print("숫자가 아니에요")', "숫자가 아니에요", ["변환 성공", "변환 성공\n숫자가 아니에요", "ValueError"], "int(\"abc\")에서 예외가 나면 try의 나머지는 건너뛰고 except로 갑니다."),
    o("finally는 언제 실행될까요?", 'try:\n    print("A")\nexcept Exception:\n    print("B")\nfinally:\n    print("C")', "A\nC", ["A", "A\nB\nC", "C"], "예외가 없으면 except는 건너뛰고, finally는 언제나 실행됩니다."),
  ],
  // 5단계 실전 관용구
  [
    o("정렬 결과는 무엇일까요?", 'words = ["kiwi", "fig", "apple"]\nprint(sorted(words, key=len))', "['fig', 'kiwi', 'apple']", ["['apple', 'fig', 'kiwi']", "['apple', 'kiwi', 'fig']", "['kiwi', 'fig', 'apple']"], "key=len이면 길이(3, 4, 5) 순으로 정렬합니다."),
    o("zip은 무엇을 만들까요?", 'names = ["a", "b", "c"]\nscores = [90, 80]\nprint(list(zip(names, scores)))', "[('a', 90), ('b', 80)]", ["[('a', 90), ('b', 80), ('c', None)]", "[['a', 90], ['b', 80]]", "{'a': 90, 'b': 80}"], "zip은 짧은 쪽 길이에 맞춰 짝을 짓고, 짝은 튜플로 만듭니다."),
    o("두 비동기 함수를 함께 기다리면 무엇이 나올까요?", 'import asyncio\n\nasync def price(n):\n    return n * 100\n\nasync def main():\n    a, b = await asyncio.gather(price(1), price(2))\n    print(a + b)\n\nasyncio.run(main())', "300", ["100\n200", "[100, 200]", "3"], "gather는 모두 끝날 때까지 기다린 뒤 결과를 넣은 순서대로 돌려줍니다."),
    o("경로에서 무엇을 꺼낼까요?", 'from pathlib import Path\n\np = Path("photos/cat.png")\nprint(p.name)\nprint(p.suffix)', "cat.png\n.png", ["cat\npng", "photos/cat.png\n.png", "cat.png\npng"], "name은 폴더를 뺀 파일 이름, suffix는 점을 포함한 확장자입니다."),
  ],
];
