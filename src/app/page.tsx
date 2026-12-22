import Link from "next/link";
import { CodeEditor } from "@/components/CodeEditor";
import { Icon } from "@/components/Icon";
import { LangMeter, ModePicker, StartButton } from "@/components/ProgressBits";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { langIds, languages, tierSize } from "@/lib/lessons";

const totalQuestions = langIds.reduce(
  (n, id) => n + languages[id].tiers.reduce((m, t) => m + tierSize(t), 0),
  0,
);

const totalTasks = langIds.reduce((n, id) => n + languages[id].tiers.filter((t) => t.task).length, 0);

export default function Home() {
  const demo = languages.react;
  const dq = demo.tiers[1].questions[0]; // useState 카운터 문제

  return (
    <>
      <SiteHeader />
      <section className="wrap intro">
        <div>
          <h1>
            코드의 <mark>빈칸</mark>을 채우며 손에 익히기
          </h1>
          <p className="lead">
            짧은 코드 한 조각에서 핵심 단어가 빠져 있어요. 블록을 순서대로 골라 끼우거나, 빈칸에 직접 써서
            완성하세요.
          </p>
          <StartButton />
        </div>
        <Link href="/learn/react" className="demo" aria-label="React 단계 보기">
          <CodeEditor file={demo.file} question={dq} filled={["useState", null]} compact />
          <span className="demo-bank" aria-hidden="true">
            {dq.bank.map((t) => (
              <i key={t} className={t === "useState" ? "used" : ""}>
                {t}
              </i>
            ))}
          </span>
          <small>
            React 단계 보기 <Icon name="chev" />
          </small>
        </Link>
      </section>

      <section className="wrap langs" id="langs">
        <div className="langs-head">
          <div>
            <h2>언어 고르기</h2>
            <p className="sub">언어마다 입문부터 실전까지 5단계예요. 틀린 문제는 레슨 끝에 다시 나와요.</p>
          </div>
          <ModePicker />
        </div>
        <ul className="list">
          {langIds.map((id) => {
            const l = languages[id];
            return (
              <li key={id}>
                <Link href={`/learn/${id}`} className="row" style={{ "--c": l.color } as React.CSSProperties}>
                  <span className="sw" aria-hidden="true">
                    .{l.ext}
                  </span>
                  <span>
                    <b>{l.name}</b>
                    <small>{l.topics}</small>
                  </span>
                  <LangMeter id={id} />
                  <Icon name="chev" />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="note">
          모두 {totalQuestions.toLocaleString("ko-KR")}문제와 실무 과제 {totalTasks}개. 빈칸 채우기에 출력 맞히기, 버그 찾기, 코드 만들기가 섞여 나와요.
        </p>
      </section>
      <SiteFooter />
    </>
  );
}
