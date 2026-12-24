/**
 * 기록을 잃지 않게 저장하는 곳. 화면에 보이는 기록 = 확정된 기록(base) + 아직 서버가 받지 않은 일(ops).
 *
 * - 로그인했는지 알아보는 중이거나 계정 기록을 불러오는 중에 푼 것은 ops에 쌓아 두었다가 보낸다
 * - 서버로는 한 번에 하나씩 순서대로 보낸다. 실패하면 남겨 두고 잠시 뒤 다시 보낸다
 * - 계정 기록을 불러오기 전에는 아무것도 보내지 않고, 이 브라우저의 기록도 지우지 않는다
 */
import { EMPTY, type Progress } from "./record";

export type Op = { apply: (p: Progress) => Progress; send: () => Promise<Progress | null> };

type Setup = {
  load: (guest: Progress) => Promise<Progress | null>; // 계정 기록. 처음 로그인한 계정이면 guest를 옮겨 담는다
  read: () => Progress; // 이 브라우저의 기록
  write: (p: Progress | null) => void; // null이면 지운다
  sleep?: (ms: number) => Promise<void>;
};

const nap = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function createStore({ load, read, write, sleep = nap }: Setup) {
  let base: Progress | null = null;
  let ops: Op[] = [];
  let view: Progress | null = null;
  let known = false; // 로그인했는지 알아봤는지
  let account: string | null = null;
  let loaded = false; // 계정 기록을 불러왔는지
  let turn = 0; // 로그인 상태가 바뀔 때마다 는다. 예전 계정의 늦은 답을 버리는 데 쓴다
  let flushing = -1;
  const listeners = new Set<() => void>();

  const get = () => (view ??= ops.reduce((p, op) => op.apply(p), (base ??= read())));

  function changed() {
    view = null;
    listeners.forEach((l) => l());
  }

  function push(op: Op) {
    if (known && !account) base = op.apply(get());
    else ops = [...ops, op];
    view = null;
    if (!loaded) write(get());
    changed();
    void flush();
  }

  async function flush() {
    if (!loaded || flushing === turn) return;
    const mine = (flushing = turn);
    for (let wait = 2000; ops.length; ) {
      try {
        const server = await ops[0].send();
        if (mine !== turn) return;
        base = server ?? ops[0].apply(base!); // null: 서버가 받지 않은 값(없어진 문제 등). 다시 보내도 같으니 넘어간다
        ops = ops.slice(1);
        wait = 2000;
        changed();
      } catch {
        if (mine !== turn) return;
        await sleep(wait);
        if (mine !== turn) return;
        wait = Math.min(wait * 2, 60_000);
      }
    }
    flushing = -1;
  }

  /** 로그인 상태가 정해지거나 바뀌었을 때 */
  async function sync(userId: string | null) {
    if (known && userId === account) return;
    const mine = ++turn;
    known = true;
    if (account) {
      // 로그아웃하거나 다른 계정으로 바꾸면 앞 계정의 기록은 남기지 않는다
      base = EMPTY;
      ops = [];
      write(null);
    }
    account = userId;
    loaded = false;
    if (!userId) {
      base = get();
      ops = [];
      return changed();
    }
    const guest = (base ??= read());
    changed();
    for (let wait = 2000; ; wait = Math.min(wait * 2, 60_000)) {
      const server = await load(guest).catch(() => null);
      if (mine !== turn) return;
      if (server) {
        write(null); // 계정으로 옮겼으니 이 브라우저의 기록은 비운다
        base = server;
        loaded = true;
        changed();
        return flush();
      }
      await sleep(wait);
      if (mine !== turn) return;
    }
  }

  return {
    get,
    push,
    sync,
    /** 계정 기록까지 불러와서 무엇을 복습할지 정해도 되는지 */
    ready: () => known && (!account || loaded),
    /** 다른 탭에서 이 브라우저의 기록이 바뀌었을 때 */
    reread() {
      if (account) return;
      base = null;
      changed();
    },
    notify: changed,
    subscribe(l: () => void) {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
  };
}
