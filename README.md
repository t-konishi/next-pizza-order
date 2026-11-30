# Next Pizza Order

Next.js、React、TypeScriptを使用して構築する、学習用のピザ注文管理システムのフロントエンドWebアプリケーションです。

バックエンドには、Spring BootとOracle AI Database 26ai Freeを使用したSpring Pizza Orderを利用します。

本プロジェクトは、フロントエンドとバックエンドをREST APIによって分離したWebアプリケーションアーキテクチャを学ぶことを目的としています。

## 1. システム概要

Next.jsによるフロントエンドから、Spring Bootが提供するREST APIを利用して、ピザの商品情報、顧客情報、注文情報を取り扱う構成を目指します。

業務ロジックおよびデータベースアクセスはSpring Boot側に実装し、Next.jsからOracle Databaseへの直接接続は行いません。

### システム構成

| コンポーネント | 使用技術 | ポート |
|---|---|---|
| フロントエンド | Next.js / React / TypeScript | 3000 |
| バックエンド | Spring Boot / Java | 8080 |
| データベース | Oracle AI Database 26ai Free | 1521 |

## 2. 使用技術

| 分類 | 使用技術・バージョン |
|---|---|
| JavaScript実行環境 | Node.js 26.13.1 |
| パッケージ管理 | npm 11.20.0 |
| Webフレームワーク | Next.js 16.4.6 |
| UIライブラリ | React 19.3.0 |
| 開発言語 | TypeScript 5.9.3 |
| CSSフレームワーク | Tailwind CSS 4.3.3 |
| 静的解析 | ESLint 9.39.5 |
| バンドラー | Turbopack |
| ルーティング | App Router |
| IDE | Visual Studio Code |
| 開発OS | Windows 11 |

## 3. 主な機能（実装予定）

- ピザ商品の一覧表示・詳細表示
- 顧客選択・注文登録
- 注文履歴・注文詳細の表示
- 注文ステータスの変更

現時点では、開発環境の構築とトップページの実装が完了しています。Spring BootとのREST API連携は今後実装します。

## 4. バックエンド

Spring Boot側のソースコードおよびOpenAPI仕様書は、以下のリポジトリで管理しています。

- [Spring Pizza Order](https://github.com/t-konishi/spring-pizza-order)
- [OpenAPI仕様書](https://github.com/t-konishi/spring-pizza-order/blob/main/docs/openapi.yaml)

## 5. 開発環境のセットアップ

### 前提条件

- Node.js
- npm
- Git

### 依存パッケージのインストール

```powershell
npm.cmd ci
```

### 開発サーバーの起動

```powershell
npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
```

Webブラウザから以下のURLにアクセスします。

http://127.0.0.1:3000

### 静的解析

```powershell
npm.cmd run lint
```

### TypeScriptの型チェック

```powershell
npx.cmd next typegen
npx.cmd tsc --noEmit
```

### 本番用ビルド

```powershell
npm.cmd run build
```

### 本番モードでの起動

```powershell
npm.cmd run start -- --hostname 127.0.0.1 --port 3000
```

## 6. 注意事項

本アプリケーションは技術学習を目的としています。

認証・認可は実装していないため、ローカル環境での検証専用とし、インターネットへの公開運用は想定していません。

## 7. ライセンス

MIT License