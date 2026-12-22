# Yoyo Creator Studio

**A short-form content research, production and performance journal for a Malaysian university student creator.**  
中文界面 · English documentation · React + TypeScript · FastAPI · PostgreSQL · Pandas · Recharts

I save a lot of videos. When I finally have an afternoon to film, a folder full of links rarely tells me what to do next. Was it the opening line, a camera angle I could recreate on my own, or a moment that felt familiar enough to send to a friend?

Yoyo Creator Studio helps me turn those observations into a shoot I can plan and a question I can answer after publishing. It brings Douyin, Xiaohongshu and Instagram Reels research into the same workspace as my Chinese-language scripts and filming calendar.

[Creator workflow](#how-i-use-it) · [Performance analysis](#what-i-measure) · [中文使用指南](#中文使用指南) · [Run locally](#run-the-full-studio)

## How I use it

| Stage | Question I ask | What I keep |
| --- | --- | --- |
| Research | What made me stop scrolling? | Original link, publication date, visible post likes and a note about the hook |
| Adapt | Would I actually say this to a friend in Malaysia? | An original line, a local setting and a shot I can capture with my phone |
| Plan | Can I film this between classes? | A saved idea dragged onto the calendar, with extra days for edits or brand review |
| Produce | What should viewers hear, see and read? | Spoken lines, framing, background, sound cues, CapCut steps and a review brief |
| Review | What should I repeat or change? | A performance snapshot and one variable to test in the next post |

### A creative decision, from reference to shoot

A popular campus clip can suggest a useful structure even when the setting feels unfamiliar. For a group presentation skit, the opening line is **“等下你先讲啊”** (“You go first, okay?”). The presenter turns around. Three teammates are crowding around one laptop to press a single key.

The idea I want to test is whether a familiar line followed by a delayed visual reveal makes people send the clip to their groupmates. I would keep the joke and runtime similar across two shoots, change the opening shot, and compare share rates after 72 hours. The original post’s likes help me decide what to study. They cannot tell me whether my adaptation worked.

## What I measure

The [analytics dashboard](frontend/src/main.tsx) accepts manually entered platform insights. Select a platform and a post age of **24 hours, 72 hours or 7 days**. Each selection shows only records from that group. Enter one snapshot per post per window.

| Goal | Calculation | Creative decision |
| --- | --- | --- |
| Immediate reaction | Likes ÷ views × 100 | Which opening or mood merits another test? |
| Reference value | Saves ÷ views × 100 | Should I make the process easier to revisit? |
| Relatability | Shares ÷ views × 100 | Is this a situation viewers might send to a friend? |

### Worked example · illustrative numbers only

Two Reels measured 72 hours after posting. These figures are fictional and do not represent account results.

| Reel | Views | Likes | Saves | Shares | Like rate | Save rate | Share rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A · Café montage | 10,000 | 800 | 80 | 50 | 8% | 0.8% | 0.5% |
| B · How I filmed the café scene alone | 5,000 | 250 | 100 | 60 | 5% | 2% | 1.2% |

A drew more likes. B earned **2.5 times the saves per view**. For a series people can revisit, I would try another solo filming breakdown and open with the finished shot. I would keep the location and length similar, then check the 72-hour save rate again.

This comparison suggests an experiment. Different audiences, paid distribution, timing and video length can all affect results. Compare similar posts, keep sponsored work separate and check several examples before changing direction. A missing count appears as **—**. A reported zero appears as **0.00%**. Enter views consistently and avoid substituting reach or impressions.

## 中文使用指南

1. **今日灵感**　从女大日常、氛围感、穿搭、美食或校园短剧中选一个方向。看原帖时，记下你在哪一秒想继续看。
2. **我的收藏夹**　原帖和原创脚本可以分别收藏。把想借鉴的手法写进随手记，例如「先听见朋友的声音，再让她入镜」。
3. **拍摄日历**　把收藏拖到开拍日期，拉动色条右端安排多天。点开排期可改日期或回到对应内容。
4. **我的脚本**　保存原稿和拍摄条件。完整版可选择 AI 逐句精修，确认后再发送这篇稿件。也可下载审核稿。原稿单独保留。
5. **作品复盘**　发布后按固定时间抄录平台后台数据。先想清楚目标是让人收藏、分享还是点赞，再写下下一条只改哪一点。

## Run the full studio

The default deployment is single-user and loopback-only. It is designed for a trusted personal computer. Do not expose either port to a network. The demo has no multi-user accounts or tenant isolation.

### Architecture

| Layer | Implementation | What it does |
| --- | --- | --- |
| Analytics dashboard | React, TypeScript, Recharts | Filters by platform and post age, charts post rates, reports a median |
| API | FastAPI, Pydantic | Validates records, isolates cohorts and handles model calls on the server |
| Data | PostgreSQL with psycopg, or PGlite locally | Persists performance snapshots and AI-refined scripts as JSONB |
| Analysis | Pandas | Computes each rate and keeps unknown counts distinct from zero |
| Production workspace | HTML, CSS and JavaScript | Keeps the draft editor, research cards, saved library, review export and drag calendar |
| Optional AI | OpenAI Responses API with structured output | Generates a shot plan or proposes three experiments based on a selected group |

### First run

Tested with Python 3.12 and Node 26 on Apple Silicon. From the repository root on macOS or Linux:

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install -r backend/requirements.txt
npm --prefix frontend ci
npm --prefix local-db ci
npm --prefix frontend run build
./run-local.sh
```

Open [Studio](http://127.0.0.1:8740/) to start with 今日灵感. The optional [analytics view](http://127.0.0.1:8740/analytics.html) is available only by direct URL. Stop with Ctrl+C. Later runs only need `./run-local.sh`. The local PGlite process stores its files under `local-db/.local-pg/` and uses loopback port 55439. Keep one instance running at a time.

**Standard PostgreSQL.** Supply a `DATABASE_URL` environment variable for an existing dedicated database before starting. The launcher skips PGlite and creates the two tables if missing. The database role needs schema creation and read/write privileges. Use a separate empty database for tests. The embedded path was exercised locally. An external PostgreSQL deployment was not tested.

**Optional AI.** Supply `OPENAI_API_KEY` in the server environment before starting. Override `OPENAI_MODEL` if needed (default `gpt-4.1-mini`). Never put a key in the frontend or Git. See [structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs). A confirmed action sends the selected draft or up to 30 recent records in the selected group, including notes, to OpenAI. API charges may apply. Use only cleared material. Without a key you can still plan shoots and analyse figures. The tests simulate model responses.

### Try it in five minutes

1. In the optional analytics view, select Instagram Reels and 72 hours. Enter the two illustrative records above. Switch between saves and likes. The median save rate should be 1.4%.
2. Switch to 24 hours. Neither entry belongs to that group. Return to 72 hours and optionally request three creative experiments. Avoid mixing paid and organic posts.
3. Open the production workspace, save a script and optionally choose AI 逐句精修. Check product claims, sound rights and time estimates yourself. The saved plan can be starred and scheduled.
4. Delete the example observations before recording real work.

### Verification

```sh
node test.js
npm --prefix frontend run build
# Set DATABASE_URL to a dedicated running test database first.
.venv/bin/python -m pytest backend -q
```

The API tests create temporary UUIDs, exercise persistence, validation, same-origin checks, mixed-window rejection, missing-key handling and simulated AI responses, and remove the test records.

### Static fallback

The original browser-only experience still works with `python3 -m http.server 8080 --bind 127.0.0.1` at [the static studio](http://127.0.0.1:8080/index.html). The static review page and full dashboard have separate stores. There is no automatic import from another browser origin or the hosted private Site.

## Scope and provenance

- The bundled reference feed is a dated editorial snapshot. Source counts may change. A 100,000-like shortlist is a discovery preference, not evidence of what caused a post to perform well. Older examples are labeled separately.
- The repository does not scrape feeds, sign into social accounts or refresh itself. The private deployment uses a separate editorial schedule. Its hosting configuration, personal profile links and campaign-specific copy are excluded here.
- Unrefined drafts, favorites, schedules and static reviews stay in browser storage. Clearing site data removes them. Full-stack reviews and AI-refined drafts persist in the database. Use 从数据库恢复 to restore missing refined drafts. There is no automatic cross-device sync.
- Creative direction and workflow requirements came from Yoyo’s experience as a Malaysian student creator. Implementation and documentation were developed with OpenAI Codex. The initial commits are a curated import of real project revisions, grouped by feature. The review page was added for this repository.
