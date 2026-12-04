# Aaron Intelligence

Aaron Intelligence の公式サイト。静的な HTML / CSS / JavaScript のみで構成している。

## ローカルで見る

`index.html` をブラウザで直接開くか、リポジトリ直下で次を実行する。

```bash
python3 -m http.server 8765
```

## 後から入れる情報

未確定の項目はサイト上で `[後から入力]` と表示している。値は作っていない。

- AutoClip のURLと問い合わせメール: `script.js` 先頭の `LINKS`
- 代表者名: `index.html` の `#rep-value`
- 所在地: `index.html` の `#address-value`

`style.css` または `script.js` を更新したあとに表示が変わらない場合は、`index.html` の `?v=` を上げる。

## 公開（GitHub Pages）

ドメインは **`aaronintelligence.site`**。リポジトリ直下の `CNAME` がこのドメインを指している。`_config.yml` は GitHub Pages（Jekyll）が `docs` などを公開対象から外すための設定なので、削除しない。

1. `main` ブランチを GitHub にプッシュする
2. リポジトリ設定 → Pages → Branch を `main`、フォルダを `/ (root)` にする
3. Custom domain に `aaronintelligence.site` を設定する
4. Cloudflare の DNS で、頂点ドメイン `aaronintelligence.site` に次の A レコードを向ける（Name は `@`）
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
5. 証明書の発行が終わるまで、Cloudflare の Proxy は DNS only にしておく。反映後に GitHub Pages の Enforce HTTPS を有効にする
