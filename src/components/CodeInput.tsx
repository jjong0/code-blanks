"use client";

import { useRef, type KeyboardEvent } from "react";
import { highlight } from "./CodeEditor";

type Props = { file: string; value: string; onChange: (code: string) => void; onRun: () => void };

/**
 * 코드를 처음부터 쓰는 편집기. 색을 입힌 글자 위에 투명한 입력칸을 겹쳐 놓는다.
 * 두 층의 글꼴·여백·줄바꿈이 같아야 커서가 어긋나지 않는다 (globals.css의 .write)
 */
export function CodeInput({ file, value, onChange, onRun }: Props) {
  const python = file.endsWith(".py");
  const tab = python ? "    " : "  ";
  const escaped = useRef(false); // Esc를 누른 바로 다음 Tab은 들여쓰기 대신 다음 칸으로 간다

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.nativeEvent.isComposing) return;
    const el = e.currentTarget;
    const { selectionStart: a, selectionEnd: b } = el;
    // execCommand로 넣어야 되돌리기(Ctrl+Z)가 된다
    const insert = (text: string) => {
      e.preventDefault();
      document.execCommand("insertText", false, text);
    };
    const line = value.slice(value.lastIndexOf("\n", a - 1) + 1, a);

    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onRun();
    } else if (e.key === "Tab" && !escaped.current) {
      if (!e.shiftKey) insert(tab);
      else {
        e.preventDefault();
        const start = a - line.length;
        const n = value.slice(start).match(python ? /^ {1,4}/ : /^ {1,2}/)?.[0].length ?? 0;
        if (n) {
          el.setSelectionRange(start, start + n);
          document.execCommand("delete");
          el.setSelectionRange(Math.max(start, a - n), Math.max(start, b - n));
        }
      }
    } else if (e.key === "Enter") {
      const indent = line.match(/^ */)![0];
      const opens = (python ? /[{([:]$/ : /[{([]$/).test(line.trimEnd());
      insert(`\n${indent}${opens ? tab : ""}`);
      // { 와 } 사이에서 줄을 바꾸면 닫는 괄호를 다음 줄로 내린다
      if (opens && /^[})\]]/.test(value.slice(b))) {
        const at = el.selectionStart;
        document.execCommand("insertText", false, `\n${indent}`);
        el.setSelectionRange(at, at);
      }
    } else if (e.key === "}" && a === b && /^ {2,}$/.test(line) && !python) {
      el.setSelectionRange(a - 2, a);
      insert("}");
    }
    escaped.current = e.key === "Escape";
  }

  return (
    <div className="editor">
      <div className="editor-bar">
        <em>{file}</em>
      </div>
      <div className="code write">
        <pre aria-hidden="true">
          {value.split("\n").map((text, i) => (
            <span key={i}>{text ? highlight(text, `${i}`) : " "}</span>
          ))}
        </pre>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="코드 편집기. Tab은 들여쓰기이고, Esc를 누른 뒤 Tab을 누르면 다음으로 넘어가요"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
        />
      </div>
    </div>
  );
}
