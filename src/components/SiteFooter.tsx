import Link from "next/link";

/** 페이지 맨 아래: 개인정보처리방침 링크 (레슨 화면에는 두지 않는다) */
export function SiteFooter() {
  return (
    <footer className="wrap site-foot">
      <span>빈칸 코딩</span>
      <Link href="/privacy">개인정보처리방침</Link>
      <a href="https://github.com/jjong0/code-blanks" rel="noopener">
        GitHub
      </a>
    </footer>
  );
}
