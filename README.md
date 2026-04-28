# 身だしなみチェックゲーム（スマホ向け）

## 使い方

1. `assets/genzo.png` と `assets/pino.png` を配置
2. `index.html` / `styles.css` / `script.js` を同じ公開ディレクトリに置く
3. スマホで `index.html` を開く

## WordPressでの貼り付け

### もっとも安全な方法（推奨）

- このゲーム一式をサブディレクトリ（例: `https://example.com/game/midashinami/`）にアップロード
- ブログ記事に以下を埋め込む

```html
<iframe
  src="https://example.com/game/midashinami/"
  width="100%"
  height="900"
  style="border:0;max-width:760px;"
  loading="lazy"
></iframe>
```

### リンクで遷移させる場合

記事本文に通常リンクを設置してください。

```html
<a href="https://example.com/game/midashinami/" target="_blank" rel="noopener">身だしなみチェックを始める</a>
```

## カスタマイズ

- 相談所リンクは `index.html` の `id="ctaLink"` の `href` を変更
- セリフや設問は `script.js` で編集
