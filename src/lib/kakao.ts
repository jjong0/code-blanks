/**
 * 카카오 이메일은 비즈 앱이어야 받을 수 있어서 닉네임만 받는다.
 * Better Auth는 이메일이 꼭 있어야 하므로, 회원번호로 실제로 쓰이지 않는 주소를 만들어 둔다.
 * (.invalid 도메인은 표준상 메일이 갈 수 없는 주소다)
 */
export const KAKAO_EMAIL_DOMAIN = "kakao.code-blanks.invalid";
