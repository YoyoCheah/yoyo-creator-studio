# Yoyo Creator Studio

**A short-form content research, production and performance journal for a Malaysian university student creator.**  
中文界面 · English documentation · Vanilla JavaScript · Browser-local storage

I save a lot of videos. When I finally have an afternoon to film, a folder full of links rarely tells me what to do next. Was it the opening line, a camera angle I could recreate on my own, or a moment that felt familiar enough to send to a friend?

Yoyo Creator Studio helps me turn those observations into a shoot I can plan and a question I can answer after publishing. It brings Douyin, Xiaohongshu and Instagram Reels research into the same workspace as my Chinese-language scripts and filming calendar.

[Creator workflow](#how-i-use-it) · [Performance analysis](#what-i-measure) · [中文使用指南](#中文使用指南) · [Run locally](#run-locally)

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

The [review page](review.html) accepts manually entered platform insights. Select a platform and a post age of **24 hours, 72 hours or 7 days**. Each selection shows only records from that group. Enter one snapshot per post per window.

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
4. **我的脚本**　保存原稿和拍摄条件。连接支持 WebMCP 的助手后，可读写逐句方案并下载品牌审核稿。原稿单独保留。
5. **作品复盘**　发布后按固定时间抄录平台后台数据。先想清楚目标是让人收藏、分享还是点赞，再写下下一条只改哪一点。

## Run locally

Clone the repository, then run the following commands from its root. Python serves static files only. No build, platform token or database is required.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the studio](http://127.0.0.1:8080/) or [the review page](http://127.0.0.1:8080/review.html). Keep the same browser, hostname and port to see previous entries. With Node.js installed, run the calculation, grouping and script syntax checks with `node test.js`.

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Reference cards, scripts, saved items, calendar, draft tools and review export |
| [review.html](review.html) | Manual performance entry and comparison by platform and observation window |
| [metrics.js](metrics.js) | Rate calculations and group selection |
| [test.js](test.js) | Missing data, zero counts, invalid denominators, matching windows and syntax checks |

## Scope and provenance

- The bundled reference feed is a dated editorial snapshot. Source counts may change. A 100,000-like shortlist is a discovery preference, not evidence of what caused a post to perform well. Older examples are labeled separately.
- The repository does not scrape feeds, sign into social accounts or refresh itself. The private deployment uses a separate editorial schedule. Its hosting configuration, personal profile links and campaign-specific copy are excluded here.
- Drafts, favorites, schedules and reviews stay in local storage for this browser origin. Clearing site data removes them. There is no cross-device sync. A compatible external assistant is required for shot-by-shot refinement.
- Creative direction and workflow requirements came from Yoyo’s experience as a Malaysian student creator. Implementation and documentation were developed with OpenAI Codex. The initial commits are a curated import of real project revisions, grouped by feature. The review page was added for this repository.
