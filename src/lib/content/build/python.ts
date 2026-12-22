import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const pythonBuilds: Build[][] = [
  // 1단계 변수와 출력
  [
    b("f-string으로 \"점수: 90\"을 출력하세요 (score는 90)", 'print(¦f"점수: {score}"¦)', ['"점수: {score}"', "printf(", '$"점수: {score}"'], "문자열 앞에 f를 붙여야 { } 안의 값이 들어갑니다."),
    b("입력받은 나이를 정수로 바꿔 age에 넣으세요", "age¦ =¦ int(¦input(¦)¦)", ["str(", "float(", "=="], "input()은 문자열을 돌려주므로 int()로 감쌉니다."),
    b("name에 \"민지\"를 넣고 출력하세요", 'name¦ =¦ "민지"¦\nprint(¦name¦)', ["==", "echo(", "let"], "= 는 값을 넣고, print()로 출력합니다. 파이썬은 let 없이 바로 변수를 만듭니다."),
    b("문자열 text의 앞뒤 공백을 지우고 대문자로 바꾸세요", "loud¦ =¦ text¦.strip()¦.upper()", [".trim()", ".toUpperCase()", ".capitalize()"], "메서드는 이어 부를 수 있습니다. strip()으로 공백을 지운 뒤 upper()로 바꿉니다."),
  ],
  // 2단계 조건과 반복
  [
    b("n이 짝수면 \"짝수\"를 출력하세요", 'if¦ n % 2¦ ==¦ 0¦:¦\n    print("짝수")', ["=", "then", "n / 2"], "비교는 ==, 대입은 = 입니다. % 2가 0이면 짝수예요."),
    b("성인이고 표가 있으면 참이 되는 can_enter를 만드세요", "can_enter¦ =¦ age >= 18¦ and¦ has_ticket", ["or", "==", "age > 18"], "비교한 결과는 True나 False라서 그대로 변수에 담을 수 있습니다.", ["can_enter = has_ticket and age >= 18"]),
    b("0부터 4까지 출력하세요", "for¦ i¦ in¦ range(5)¦:¦\n    print(i)", ["range(4)", "while", "of"], "range(5)는 0, 1, 2, 3, 4를 만듭니다. for 줄 끝에는 콜론이 필요합니다."),
    b("count가 0보다 클 동안 1씩 줄이세요", "while¦ count¦ >¦ 0¦:¦\n    count -= 1", ["for", "<", "count--"], "파이썬에는 -- 연산자가 없어서 count -= 1 로 씁니다."),
  ],
  // 3단계 함수와 자료구조
  [
    b("두 수를 더해 돌려주는 함수 add를 만드세요", "def¦ add(a, b)¦:¦\n    return¦ a + b", ["function", "func", "print"], "함수는 def로 만들고, 값을 돌려줄 때는 return을 씁니다."),
    b("items 리스트 끝에 \"펜\"을 추가하세요", 'items¦.append(¦"펜"¦)', [".push(", ".add(", "+="], "리스트에 하나를 더할 때는 append()를 씁니다."),
    b("딕셔너리 ages에서 \"민지\"의 나이를 꺼내세요 (없으면 0)", 'age¦ =¦ ages¦.get(¦"민지"¦, 0)', ["[", ".find(", ".getOrDefault("], "get(키, 기본값)은 키가 없을 때 기본값을 돌려줍니다."),
    b("nums의 각 값을 제곱한 리스트를 만드세요", "squares¦ =¦ [¦x * x¦ for¦ x¦ in¦ nums¦]", ["(", "map", "of"], "[식 for 변수 in 리스트] 는 리스트 컴프리헨션입니다."),
  ],
  // 4단계 클래스와 예외
  [
    b("name을 받아 저장하는 생성자를 만드세요", "def¦ __init__(¦self, name¦)¦:¦\n    self.name¦ =¦ name", ["this.name", "constructor(", "__new__("], "생성자는 __init__ 이고, 첫 인자 self에 값을 저장합니다."),
    b("Dog가 Animal을 상속하게 만드세요", "class¦ Dog¦(Animal)¦:¦\n    pass", ["extends", "def", "implements"], "상속할 부모 클래스는 클래스 이름 뒤 괄호에 씁니다."),
    b("숫자로 바꾸다 실패하면 0을 넣으세요", "try:¦\n    n = int(text)¦\nexcept¦ ValueError¦:¦\n    n = 0", ["catch", "TypeError", "finally"], "파이썬은 try / except 로 예외를 잡습니다. int() 변환 실패는 ValueError예요."),
    b("파일 memo.txt를 열어 내용을 읽으세요", 'with¦ open(¦"memo.txt"¦)¦ as¦ f¦:¦\n    text = f.read()', ["using", "=", "try"], "with 문은 블록이 끝나면 파일을 자동으로 닫아 줍니다."),
  ],
  // 5단계 실전 관용구
  [
    b("names를 번호와 함께 돌며 출력하세요", "for¦ i, name¦ in¦ enumerate(¦names¦)¦:¦\n    print(i, name)", ["range(", "zip(", "items("], "enumerate()는 (번호, 값) 쌍을 차례로 돌려줍니다."),
    b("두 리스트 keys와 values로 딕셔너리를 만드세요", "d¦ =¦ dict(¦zip(¦keys, values¦)¦)", ["enumerate(", "list(", "map("], "zip()으로 짝을 지은 뒤 dict()로 바꾸면 딕셔너리가 됩니다."),
    b("id로 찾아 이름이나 None을 돌려주는 함수를 만드세요", "def find(¦id: int¦)¦ -> ¦str | None¦:¦\n    return names.get(id)", ["int id", "=>", "str & None"], "매개변수: 타입으로 받는 값을, -> 뒤에 돌려주는 값의 타입을 적습니다."),
    b("이 파일을 직접 실행했을 때만 main()을 부르세요", 'if¦ __name__¦ ==¦ "__main__"¦:¦\n    main()', ["=", '"main"', "import"], "다른 파일에서 가져다 쓸 때는 __name__이 모듈 이름이라 main()이 실행되지 않습니다."),
  ],
];
