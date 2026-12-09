# CoIUあんとー祭

公開済みのサイトとは別の、VS Codeで編集するためのWebプロジェクトです。

## 確認方法

このフォルダをVS Codeで開き、macOSでは `⌘⇧B`（Windows・Linuxでは `Ctrl+Shift+B`）で「サイトのプレビューを起動」を実行し、[ローカルプレビュー](http://127.0.0.1:8080/)を開きます。Python 3が必要です。編集を保存したら、ブラウザーを再読み込みすると反映されます。

## 公開先

[GitHub Pages](https://yuto33fu.github.io/coiu-anto-fes-2027/) は、[GitHubリポジトリ](https://github.com/yuto33fu/coiu-anto-fes-2027) の `main` ブランチを公開します。編集内容は、ローカルで確認してから `main` にプッシュしてください。

## 素材を差し替える

画像を `assets/custom/` に入れ、`content.js` の `images` にファイルのパスを設定します。

| 設定 | 表示箇所 | 例 |
| --- | --- | --- |
| `title` | トップの祭名。2段組で使う場合は1枚の画像にまとめます。 | `assets/custom/title.png` |
| `logo` | ヘッダーの仮マーク | `assets/custom/logo.svg` |
| `koiLarge` | 泳ぐ大きい鯉 | `assets/custom/koi-large.png` |
| `koiSmall` | 泳ぐ小さい鯉 | `assets/custom/koi-small.png` |

空欄のときは現在のデザインを表示します。タイトル画像は画像全体が弾む演出になります。鯉画像は従来の軌道で泳ぎます。

## PVと企画紹介を追加する

- **PV**　`content.js` の `instagramUrl` に公開済みのInstagramリールまたは投稿のURLを入力すると、開催概要の下に表示されます。
- **企画紹介**　`content.js` の `programs` に企画を追加すると、企画欄とメニュー項目が表示されます。追加する情報の例は次のとおりです。

```js
programs: [
  { name: "企画名", english: "BOOTH", icon: "booth", description: "企画の説明" },
],
```

`icon` には `booth`、`exhibition`、`stage` を指定できます。

## チラシ

A4縦の画像を `assets/custom/` に入れ、`content.js` の `images.flyer` に画像パスを設定します。空欄の場合はピンクのサンプルが表示されます。

## お知らせ

`content.js` の `news` に追加します。日付は `YYYY-MM-DD`、記事ごとに固有の `id` を設定します。記事タイトルを押すと、本文が別タブで開きます。
