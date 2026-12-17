# igxDragIgnore ディレクティブを利用して、igxDrag 要素の一部をドラッグ操作無効にする

`igxDrag` でドラッグできる要素のうち、一部だけをドラッグできないようにするサンプルです。
`igxDrag` を指定した要素の中に `igxDragHandle` を指定した子要素があると、その子要素をつかんだときだけドラッグできます。
`igxDragIgnore` を指定した子要素は、つかんでもドラッグが始まりません。入力欄のように、クリックや文字入力が必要な要素に使います。

詳しい解説は、KB 記事「[igxDragIgnore ディレクティブを利用して、igxDrag 要素の一部をドラッグ操作無効にする](https://kb.jp.infragistics.com/?p=3597)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igxDrag` を指定した `div` の中に、ドラッグできる入力欄 (`igxDragHandle`) とドラッグできない入力欄 (`igxDragIgnore`) を置いています。下のドロップ領域には `igxDrop` を指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): `dropped` イベントのハンドラーで、イベントの引数をコンソールに出力します。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
