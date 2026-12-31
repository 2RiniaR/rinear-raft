# RineaRの筏

[www.rinear.net](https://www.rinear.net/)で公開しているNext.jsのサイトです。記事・作品・画像はこのリポジトリで管理します。開発にもビルドにもAPIキーや.envは不要です。

## 手元で読む

Node.js 26系とnpmを使います。nvmを使う場合は初回に次を実行し、[localhost:3000](http://localhost:3000/)を開きます。

```sh
nvm install
npm ci
npm run dev
```

新しいターミナルでは`nvm use`で26系に切り替えます。

## 記事と作品を書く

[LETTERS](https://www.rinear.net/letters)は`public/letters/`、[MATERIALS](https://www.rinear.net/materials)は`public/materials/`に置きます。たとえば次の構成で記事を追加すると、URLは`/letters/004`になります。

```text
public/letters/004/
├── main.md
└── img/
    ├── thumbnail.webp
    └── example.png
```

`main.md`の先頭に次のように情報を記入し、本文をMarkdownで書きます。

```md
---
title: "記事タイトル"
description: "一覧に表示する説明"
createdAt: "2026-12-31"
publishedAt: "2026-12-31"
revisedAt: "2026-12-31"
thumbnail: "./img/thumbnail.webp"
---

本文

![画像の説明](./img/example.png)
```

- 一覧は`createdAt`の新しい順です。記事の日付には`publishedAt`、更新からの経過時間には`revisedAt`を使います。
- 作品には発売日や公開日を`releasedAt: "2026-12-31"`で指定します。未定の場合は省略できます。一覧で強調する作品には`important: true`を付けます。
- サムネイルを省略すると共通画像を使います。画像のパスは`main.md`から見た相対パスで書きます。
- ページを追加、削除したら`public/sitemap.xml`にも反映します。

## 下書きと公開

このリポジトリは公開されています。`public/`以下はMarkdownや画像も含めて配信されます。未来の日付を指定しても公開されます。

下書きは`drafts/letters/<id>/`または`drafts/materials/<id>/`に置きます。`drafts/`はGitとビルドの対象外で、手元にだけ残ります。必要なバックアップは別途保管してください。公開するときは日付などを整えてフォルダごと該当する`public/`の配下に移します。

```sh
npm run eslint
npm run stylelint
npm run build
npm start
```

`src/libs/content.ts`が記事を読み込み、一覧と`src/pages/[section]/[id].tsx`の詳細ページをビルド時に生成します。トップは`src/pages/index.tsx`で編集します。

GitHub ActionsはmainへのPRとpushで検査とビルドを実行します。Vercelが作業ブランチのPreviewとmainのProductionを作成し、本番はCloudflareを経由して配信されます。
