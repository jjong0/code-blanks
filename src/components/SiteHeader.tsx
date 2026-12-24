import Link from "next/link";
import { AccountMenu } from "./Account";
import { XpBadge } from "./ProgressBits";
import { StreakBadge } from "./Streak";

export function SiteHeader() {
  return (
    <header className="wrap nav">
      <Link href="/" className="logo">
        <span>빈칸</span>코딩
      </Link>
      <div className="nav-right">
        <StreakBadge />
        <XpBadge />
        <AccountMenu />
      </div>
    </header>
  );
}
