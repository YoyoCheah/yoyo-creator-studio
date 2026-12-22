import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import "./style.css";
type Post = {
  id: string;
  title: string;
  platform: string;
  hours: number;
  views: number;
  note: string;
  likesRate: number | null;
  savesRate: number | null;
  sharesRate: number | null;
};
type Ideas = { observation: string; limitations: string; ideas: string[] };
const metrics = {
  savesRate: "收藏率",
  sharesRate: "分享率",
  likesRate: "点赞率",
};
type Key = keyof typeof metrics;
async function api<T>(
  route: string,
  data?: unknown,
  method = data ? "POST" : "GET",
): Promise<T> {
  const res = await fetch("/api/" + route, {
    method,
    headers: { "Content-Type": "application/json", "X-Studio": "1" },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (!res.ok)
    throw Error(
      typeof result.detail === "string"
        ? result.detail
        : "请检查输入的数值与标题",
    );
  return result;
}
function App() {
  const [posts, set] = useState<Post[]>([]),
    [platform, platformSet] = useState("小红书"),
    [hours, setHours] = useState(72),
    [key, setKey] = useState<Key>("savesRate"),
    [error, fail] = useState(""),
    [busy, wait] = useState(false),
    [ideas, suggest] = useState<Ideas>(),
    [adding, add] = useState(false);
  const group = posts.filter(
    (p) => p.platform === platform && p.hours === hours,
  );
  const values = group
    .map((x) => x[key])
    .filter((v): v is number => v !== null)
    .sort((a, b) => a - b);
  const median = values.length
    ? (
        (values[Math.floor(values.length / 2)] +
          values[Math.floor((values.length - 1) / 2)]) /
        2
      ).toFixed(2) + "%"
    : "—";
  async function run(fn: () => Promise<void>) {
    wait(true);
    fail("");
    try {
      await fn();
    } catch (e) {
      fail(String(e));
    } finally {
      wait(false);
    }
  }
  async function reload() {
    set(await api<Post[]>("posts"));
    suggest(undefined);
  }
  useEffect(() => {
    void run(reload);
  }, []);
  return (
    <main>
      <nav>
        <strong>
          <i>y</i> Yoyo Creator Studio
        </strong>
        <a href="/studio/index.html">灵感 · 脚本 · 拍摄日历 ↗</a>
      </nav>
      <header>
        <div>
          <small>CREATOR ANALYTICS　 /　作品复盘</small>
          <h1>这次，什么值得再拍？</h1>
          <p>从同一平台、发布后相同时长的作品里，挑一个想验证的变化。</p>
        </div>
        <button disabled={busy} onClick={() => add(!adding)}>
          {adding ? "收起表单" : "＋ 记录作品"}
        </button>
      </header>
      <div className="tools">
        <select
          aria-label="平台"
          disabled={busy}
          value={platform}
          onChange={(e) => {
            platformSet(e.target.value);
            suggest(undefined);
          }}
        >
          {["小红书", "Instagram Reels", "抖音"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        {[24, 72, 168].map((h) => (
          <button
            disabled={busy}
            key={h}
            className={h === hours ? "on" : ""}
            onClick={() => {
              setHours(h);
              suggest(undefined);
            }}
          >
            {h === 168 ? "7 天" : h + " 小时"}
          </button>
        ))}
      </div>
      {error && <p role="alert">{error}</p>}
      {adding && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget));
            void run(async () => {
              await api("posts", {
                ...data,
                id: crypto.randomUUID(),
                platform,
                hours,
                ...Object.fromEntries(
                  ["views", "likes", "saves", "shares"].map((k) => [
                    k,
                    data[k] === "" ? null : Number(data[k]),
                  ]),
                ),
              });
              await reload();
              add(false);
            });
          }}
        >
          <label className="long">
            作品标题 / 开头
            <input
              required
              maxLength={180}
              name="title"
              placeholder="例如：下雨天一个人去喝咖啡"
            />
          </label>
          {["views", "likes", "saves", "shares"].map((x, i) => (
            <label key={x}>
              {["播放量", "点赞", "收藏", "分享"][i]}
              <input
                type="number"
                min={i ? 0 : 1}
                max={1e12}
                required={!i}
                name={x}
                placeholder={i ? "可留空" : "必填"}
              />
            </label>
          ))}
          <label className="long">
            下条想测试什么？
            <input name="note" maxLength={800} />
          </label>
          <button disabled={busy}>保存记录</button>
        </form>
      )}
      <section>
        {[
          ["作品数", group.length],
          [
            "播放量合计",
            group.reduce((n, p) => n + p.views, 0).toLocaleString(),
          ],
          [metrics[key] + "中位数", median],
        ].map(([l, v]) => (
          <article key={l}>
            <small>{l}</small>
            <h2>{v}</h2>
          </article>
        ))}
      </section>
      <article>
        <div className="line">
          <h3>作品表现</h3>
          <select
            aria-label="比较指标"
            value={key}
            onChange={(e) => setKey(e.target.value as Key)}
          >
            {Object.entries(metrics).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        {values.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={group.filter((p) => p[key] !== null)}>
              <CartesianGrid vertical={false} stroke="#edeaf3" />
              <XAxis
                dataKey="title"
                tickFormatter={(t) => String(t).slice(0, 8)}
              />
              <YAxis unit="%" />
              <Tooltip />
              <Bar
                name={metrics[key]}
                unit="%"
                dataKey={key}
                fill="#8762da"
                radius={[6, 6, 0, 0]}
                maxBarSize={74}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="empty">
            {group.length
              ? "没有该指标的记录，试试其他指标。"
              : "这一组还没有作品。点击「记录作品」，填入平台后台数据。"}
          </div>
        )}
        <small>比率按播放量计算。未填写的指标不参与图表和中位数计算。</small>
      </article>
      <article className="ai">
        <div className="line">
          <h3>下一条拍什么？</h3>
          <button
            disabled={busy || group.length < 2}
            onClick={() => {
              if (
                confirm(
                  "发送本组最近最多 30 条记录的标题、备注和表现数据给 OpenAI 生成建议？可能产生 API 费用。",
                )
              )
                void run(async () =>
                  suggest(
                    await api<Ideas>("ideas", {
                      ids: group.slice(0, 30).map((p) => p.id),
                    }),
                  ),
                );
            }}
          >
            {busy ? "处理中…" : "AI 分析与选题"}
          </button>
        </div>
        {ideas ? (
          <>
            <p>{ideas.observation}</p>
            <ol>
              {ideas.ideas.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ol>
            <small>{ideas.limitations}</small>
          </>
        ) : (
          <p>至少两条同组作品即可比较。AI 会建议三个开头、拍法和验证指标。</p>
        )}
      </article>
      {group.map((p) => (
        <article key={p.id}>
          <div className="line">
            <b>{p.title}</b>
            <button
              className="remove"
              disabled={busy}
              onClick={() => {
                if (confirm("删除这条复盘记录？"))
                  void run(async () => {
                    await api("posts/" + p.id, undefined, "DELETE");
                    await reload();
                  });
              }}
            >
              删除
            </button>
          </div>
          <p>
            {p.views.toLocaleString()} 播放　
            {(Object.keys(metrics) as Key[])
              .map((k) => metrics[k] + " " + (p[k] === null ? "—" : p[k] + "%"))
              .join("　")}
          </p>
          {p.note}
        </article>
      ))}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
