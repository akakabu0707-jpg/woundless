# WOUNDLESS の元データ

**遊ぶ人へ：ここには敵・道具・仕掛けの中身がすべて書いてあります。** 遊ぶ時は https://akakabu0707-jpg.github.io/woundless/ へ。

## 組み立て方

```bash
npm ci
pip install numpy
python3 pack.py        # 形のデータを一つにまとめる
bash build.sh          # 一枚のページ → dist/index.html
python3 web.py         # 遊ぶページ一式 → web/（main ブランチに置いてある物と同じ）
```

`python3 split.py` は、大きなデータを分けて載せる形（`pub/`）を作ります。

## 何がどこにあるか

| ファイル | 中身 |
|---|---|
| `engine.js` | 決まり事と数字（戦い・道・報酬） |
| `ui.js` `page.html` | 画面と操作、記録 |
| `scene.js` `sets.js` `stages.js` `lift.js` | 人形・家具・場所・階の移動 |
| `gfx.js` `auto.js` | 描き方と、画質の自動調整 |
| `fly.js` | 武器の飛び方 |
| `snd.js` `snd/` | 音の鳴らし方と、音の作り方（`python3 snd/mix.py`、scipy と ffmpeg が要る） |
| `assets/*.lod.bin` | できあがった形のデータ |
| `bgm.js` `music/` | どの場面でどの曲を鳴らすかと、できあがった曲 |
| `logo.js` `logo.py` | 題字。`logo.py` を動かす時だけ、npm の `@fontsource/playfair-display-sc` 6.0.0 の `playfair-display-sc-latin-400-normal.woff2` を `assets/logo.woff2` として置く |
| `icons.mjs` `icon.mjs` | 一覧の絵と、ホーム画面のアイコン |
| `stat.js` | 遊んだ記録を数えて残す |
| `bot.js` `*.mjs` | 自動で遊んで確かめる道具（Playwright と Chrome が要る） |

形を焼く Blender 用のプログラムは、ここには入っていません（`lod.sh` はそれがある時に使う物です）。

## 権利

- 使っている部品と素材は [LICENSES.md](LICENSES.md) にあります。
- このリポジトリ自体には、ライセンスを付けていません。
