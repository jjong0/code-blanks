import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "빈칸 코딩이 어떤 정보를 왜 받고, 얼마나 보관하며, 어떻게 지울 수 있는지 안내합니다.",
  alternates: { canonical: "/privacy" },
};

const ISSUES = "https://github.com/jjong0/code-blanks/issues";

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="wrap doc">
        <h1>개인정보처리방침</h1>
        <p className="sub">시행일: 2026년 12월 24일</p>
        <p>
          빈칸 코딩(이하 &lsquo;서비스&rsquo;)은 학습 기록을 저장하는 데 꼭 필요한 정보만 받습니다. 광고를 붙이지 않고, 받은 정보를
          팔거나 마케팅에 쓰지 않습니다.
        </p>

        <h2>1. 받는 정보</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">언제</th>
              <th scope="col">받는 정보</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>구글로 로그인</td>
              <td>구글 계정의 이름, 이메일, 프로필 사진 주소, 구글이 발급한 로그인 토큰. 구글 비밀번호는 받지 않습니다.</td>
            </tr>
            <tr>
              <td>카카오로 로그인</td>
              <td>카카오 닉네임, 카카오 회원번호, 카카오가 발급한 로그인 토큰. 이메일과 카카오 비밀번호는 받지 않습니다.</td>
            </tr>
            <tr>
              <td>문제를 풀 때</td>
              <td>XP, 끝낸 레슨과 맞힌 문제 수, 틀린 문제와 복습 날짜, 연속 학습일, 풀이 방식 설정</td>
            </tr>
            <tr>
              <td>문제를 신고할 때</td>
              <td>신고한 문제와 시각, 고른 이유, 직접 적은 내용, 그 문제에 낸 답이나 쓰던 코드. 누가 보냈는지는 저장하지 않습니다.</td>
            </tr>
            <tr>
              <td>로그인을 유지할 때</td>
              <td>세션 쿠키, 로그인한 때의 IP 주소와 브라우저 정보(User-Agent)</td>
            </tr>
          </tbody>
        </table>
        <p>
          비밀번호는 받지 않습니다. 예전에 이메일과 비밀번호로 가입한 계정은 같은 이메일의 구글 계정으로 로그인하면 이어지고, 그때 예전
          비밀번호는 지워집니다.
        </p>
        <p>
          로그인하지 않고 문제를 풀면 학습 기록은 이 브라우저(localStorage)에만 남고 서버로 보내지 않습니다. 문제를 신고하면 그 신고만 서버로 보냅니다. 방문 분석 도구나 광고
          추적 도구는 쓰지 않습니다.
        </p>

        <h2>2. 쓰는 곳</h2>
        <ul>
          <li>로그인과 계정 확인</li>
          <li>학습 기록을 저장하고 다른 기기에서도 이어 풀 수 있게 하기</li>
          <li>신고받은 문제를 확인하고 고치기</li>
          <li>남의 계정으로 로그인하려는 시도 같은 부정 이용 막기 (IP 주소, 브라우저 정보)</li>
        </ul>

        <h2>3. 보관 기간과 삭제</h2>
        <p>
          정보는 계정을 지울 때까지 보관합니다. <Link href="/account">계정 페이지</Link>에서 &lsquo;계정 삭제&rsquo;를 누르면 계정, 로그인
          기록, 연결된 구글·카카오 정보, 학습 기록이 바로 모두 지워지고 되돌릴 수 없습니다. 로그인 세션은 계정을 지우지 않아도 일정 기간이
          지나면 만료됩니다.
        </p>
        <p>문제 신고는 누가 보냈는지 알 수 없어 계정과 함께 지워지지 않고, 확인을 마치면 지웁니다.</p>

        <h2>4. 정보 처리를 맡기는 곳</h2>
        <p>서비스를 운영하려고 아래 업체에 정보 처리를 맡깁니다. 정보는 한국 밖(싱가포르, 미국)에서 처리될 수 있습니다.</p>
        <table>
          <thead>
            <tr>
              <th scope="col">업체</th>
              <th scope="col">하는 일</th>
              <th scope="col">처리 위치</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vercel Inc.</td>
              <td>웹사이트 호스팅과 서버 실행</td>
              <td>싱가포르 (본사는 미국)</td>
            </tr>
            <tr>
              <td>Neon</td>
              <td>계정, 학습 기록, 문제 신고 데이터베이스</td>
              <td>싱가포르</td>
            </tr>
            <tr>
              <td>Google LLC</td>
              <td>구글 로그인 (구글로 로그인을 고른 경우만)</td>
              <td>미국 등</td>
            </tr>
            <tr>
              <td>(주)카카오</td>
              <td>카카오 로그인 (카카오로 로그인을 고른 경우만)</td>
              <td>대한민국</td>
            </tr>
          </tbody>
        </table>
        <p>이 밖의 제3자에게는 정보를 주지 않습니다. 법에 따라 요청받은 경우만 예외입니다.</p>

        <h2>5. 구글 사용자 데이터</h2>
        <p>
          구글 로그인으로 받은 정보(이름, 이메일, 프로필 사진)는 로그인과 계정 표시에만 씁니다. 다른 사람에게 넘기거나 광고, AI
          학습에 쓰지 않습니다. 서비스는 Google API 서비스 사용자 데이터 정책과 그 제한적 사용(Limited Use) 요구 사항을 따릅니다.
          구글 계정 설정의 &lsquo;서드 파티 연결&rsquo;에서 언제든 연결을 끊을 수 있습니다. 카카오는 카카오톡의
          &lsquo;설정 → 카카오계정 → 연결된 서비스 관리&rsquo;에서 끊을 수 있고, 끊거나 카카오계정을 탈퇴하면 카카오가 알려 주는 즉시
          이 서비스의 계정과 학습 기록도 지웁니다.
        </p>

        <h2>6. 쿠키</h2>
        <p>
          로그인 상태를 유지하는 세션 쿠키만 씁니다. 브라우저에서 쿠키를 막을 수 있지만, 그러면 로그인과 기록 저장을 쓸 수 없습니다.
        </p>

        <h2>7. 이용자의 권리와 문의</h2>
        <p>
          자신의 정보를 보거나 고치거나 지우도록 요청할 수 있습니다. 계정 삭제는 <Link href="/account">계정 페이지</Link>에서 바로 할 수
          있고, 그 밖의 문의는{" "}
          <a href={ISSUES} rel="noopener">
            GitHub 이슈
          </a>
          로 남겨 주세요. 이슈는 누구나 볼 수 있으니 개인정보는 적지 마세요.
        </p>

        <h2>8. 방침이 바뀔 때</h2>
        <p>이 방침을 바꾸면 이 페이지에 올리고 위의 시행일을 고칩니다.</p>
      </main>
      <SiteFooter />
    </>
  );
}
