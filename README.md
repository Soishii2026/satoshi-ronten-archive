# 論点アーカイブ（satoshi-ronten-archive）

情報・分析・論点整理を、**コラムになる前に**置いておく作業書庫。
GitHub Pages で `https://soishii2026.github.io/satoshi-ronten-archive/` に出るが、
全ページ `<meta name="robots" content="noindex,nofollow">` を入れており検索には載らない
（URLを知る人しか辿り着けない、「内側からの保守論」と同じ未告知運用）。告知・宣伝はしない。

## 構成

```
/
├── index.html            トップ（4大分類カード＋作成主体の凡例＋新着一覧）
├── entries.json          ★正本の台帳。ここが一覧の源
├── TEMPLATE.html         自作エントリの雛形
├── TEMPLATE-material.html 外部ファイルを包む雛形（payloadを見せる用）
├── assets/
│   ├── style.css         共有スタイル（内側からの保守論の配色を継承）
│   └── app.js            entries.json を読んで一覧を描くレンダラ
├── files/                外部資料の実体（PDF/md/docx/png…）
├── kokunai-seiji/        国内政治
├── gaiko/                主要外交
├── anzen-hosho/          安全保障
└── hoshu-shiso/          保守思想
```

## ラベル体系

一覧の各エントリは、複数系統のラベルで整理する。

| ラベル | フィールド | 値の例 | 役割 |
|---|---|---|---|
| 大分類 | `category` | kokunai-seiji / gaiko / anzen-hosho / hoshu-shiso | どの棚か（色分けバッジ） |
| 作成主体 | `origin` | 自作 / 外部 / GPT / Grok / 寄稿 | **誰が作ったか**。外部作成の資料が一目で分かる |
| 状態 | `status` | 資料 / 分析 / 論点整理 | 成熟度・種別 |
| タグ | `tags` | 自由語 | 横串の検索キー |

## 自作エントリを1本足す

1. `TEMPLATE.html` を該当分類フォルダへ複製し、`日付-スラッグ.html` にリネーム
   （例：`kokunai-seiji/20260723-takaichi-yosan.html`）。
2. 中の `{{ }}` を埋める。`--catc:` は分類色
   （国内政治=`var(--c-kokunai)` / 主要外交=`var(--c-gaiko)` /
   安全保障=`var(--c-anzen)` / 保守思想=`var(--c-hoshu)`）。
3. `entries.json` の `entries` 配列の**先頭**に1レコード追記（下記スキーマ）。
4. コミット＆プッシュ → トップと分類ページに自動で載る。

## 外部作成の資料を入れる（2パターン）

**パターンA：ファイルそのものを保管したい**（GPTの出力PDF、他者の分析docx、統計xlsx等）
1. 実ファイルを `files/` に置く（例 `files/20260723-gpt-yosan-memo.pdf`）。
2. `TEMPLATE-material.html` を複製してラッパーページを作る。**出所（プロヴナンス）**と
   **取扱い（一次資料/参考/未検証）**を必ず明記。PDFはページ内プレビュー付き。
3. `entries.json` に `origin`（外部/GPT/Grok/寄稿）と `attachments` 付きで追記。

**パターンB：自分の分析に外部資料を添える**
- `TEMPLATE.html`（自作）の「添付資料」節を残し、`files/` のファイルへリンク。
- 本文は自作なので `origin` は「自作」、添付だけ外部という形も可。

### entries.json スキーマ

```json
{
  "id": "20260723-gpt-yosan-memo",
  "title": "予算編成メモ（GPT-5.6 下書き）",
  "category": "kokunai-seiji",
  "date": "2026-07-23",
  "origin": "GPT",
  "status": "資料",
  "tags": ["予算", "財政"],
  "summary": "一覧に出る1〜2行の要約。",
  "path": "kokunai-seiji/20260723-gpt-yosan-memo.html",
  "attachments": [
    { "name": "予算編成メモ.pdf", "path": "files/20260723-gpt-yosan-memo.pdf", "note": "GPT-5.6生成・未検証" }
  ]
}
```

`origin` は `自作/外部/GPT/Grok/寄稿`、`status` は `資料/分析/論点整理`。
`path`・`attachments[].path` はリポジトリ root からの相対パス。

## 掟（母艦ワークスペース CLAUDE.md と同期）

- **創作禁止**：数字・固有名詞・引用には `[出典：…]`（`<span class="src">`）を必ず併記。
  根拠が無いものは「資料に記載なし／要追加取材」と明記する。
- 外部資料は**出所と取扱いを必ず明記**し、外部の主張と自分の判断を分けて書く。未検証は未検証と書く。
- ここは**下ごしらえ**の棚。角度が固まったものがコラムへ卒業していく。完成稿の正本は「内側からの保守論」。
- 本リポジトリは public（noindex・未告知）。個人情報や未公開の機微資料は置かない。
