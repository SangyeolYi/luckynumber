# Lucky Numbers - AtCoder 解答

[AtCoder Tessoku Book - C05 Lucky Numbers](https://atcoder.jp/contests/tessoku-book/tasks/tessoku_book_fc) の解答

## プログラムの概要

このプログラムは、4と7の数字のみで構成される10桁の「ラッキーナンバー」を見つける問題の解答です。

### アルゴリズム

二進数表現を利用した効率的な解法:
- 各10桁のラッキーナンバーは10ビットの二進数に対応
- 二進数の0 → 数字4
- 二進数の1 → 数字7
- 入力Nに対して、(N-1)を二進数に変換してラッキーナンバーにマッピング

### 例
- N=1 → 0000000000 (二進数) → 4444444444
- N=5 → 0000000100 (二進数) → 4444444744
- N=1024 → 1111111111 (二進数) → 7777777777

## ビルド方法

### Dockerイメージのビルド

```bash
docker build -t lucky-number-app .
```

ビルドには数秒かかります。Node.js 20とTypeScript依存関係がインストールされます。

## 実行方法

### Docker コンテナでの実行

標準入力を使用してプログラムを実行します:

```bash
echo "数値" | docker run -i lucky-number-app
```

**オプション説明:**
- `-i`: 標準入力を有効にする（必須）

### ローカル環境での実行（Dockerなし）

#### 前提条件
- Node.js がインストールされていること
- TypeScript と ts-node がインストールされていること

#### 実行コマンド

```bash
# 依存関係のインストール
npm install

# パイプを使用した実行
echo "5" | ts-node index.ts

# または、標準入力から直接入力
ts-node index.ts
# 数値を入力後、Ctrl+D (Mac/Linux) または Ctrl+Z (Windows) を押す

# または、入力ファイルからのリダイレクト
echo "5" > input.txt
ts-node index.ts < input.txt
```

## 実行例

### 例1: N=5
```bash
$ echo "5" | docker run -i lucky-number-app
4444444744
```

### 例2: N=1
```bash
$ echo "1" | docker run -i lucky-number-app
4444444444
```

### 例3: N=1024
```bash
$ echo "1024" | docker run -i lucky-number-app
7777777777
```

## 制約条件

- 時間制限: 1秒
- メモリ制限: 1024 MiB
- 入力範囲: 1 ≤ N ≤ 1024

## 技術スタック

- **言語**: TypeScript
- **ランタイム**: Node.js 20
- **実行環境**: Docker (Alpine Linux ベース)
- **依存関係**:
  - typescript: ^5.3.3
  - ts-node: ^10.9.2
  - @types/node: ^20.10.6

## ファイル構成

```
.
├── Dockerfile          # Dockerイメージビルド設定
├── package.json        # Node.js依存関係定義
├── tsconfig.json       # TypeScriptコンパイラ設定
├── index.ts            # メインプログラム
└── README.md           # このファイル
```
