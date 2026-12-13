# Next Pizza Order アーキテクチャ設計

- 作成日: 2026-12-13
- 対象: Phase 6-5-8終了時点の設計案（Phase 7～11の目標構成）
- フロントエンドの確認基準: `102fad0`
- バックエンドのAPI契約: [OpenAPI 3.1.0 / API v1.4.0](https://github.com/t-konishi/spring-pizza-order/blob/main/docs/openapi.yaml)

## 1. 目的とスコープ

Next.js、Spring Boot、Oracle AI Database 26ai Freeによる学習用のピザ注文管理システムを対象とする。商品参照、顧客選択、注文登録、注文履歴・詳細参照、注文ステータス更新を提供することを目指す。

2026-12-13時点では、Next.jsの共通Layout、商品一覧・詳細の仮画面、数量選択が実装済みである。Spring BootのREST API呼び出しはPhase 6-5-7の実験で確認済みだが、実験ページは削除済みであり、商品画面との恒久的な連携はPhase 7以降に実装する。Spring Bootの既存Thymeleaf画面は維持するが、本書の図はNext.js経由の操作を対象とする。

実際の外部決済サービスとの連携は対象外とする。認証・認可未実装のため、システムはローカル検証専用とし、実顧客データの利用やインターネットへの公開運用は想定しない。

## 2. C4 Level 1 — System Context Diagram

利用者の役割は学習用システムの想定として、注文受付・管理担当者とする。外部連携システムは現時点では設けない。

```mermaid
flowchart TB
    operator["注文受付・管理担当者<br/>[Person]"]
    system["ピザ注文管理システム<br/>[Software System]<br/>商品・顧客・注文・支払情報を管理"]
    operator -->|"商品参照・注文登録・注文管理"| system
```

## 3. C4 Level 2 — Container Diagram

C4のContainerはアプリケーションまたはデータストアの論理単位であり、Dockerコンテナとは区別する。ブラウザで実行されるReact UIとNode.js上で動くNext.jsサーバーを、実行境界が明確になるよう別のContainerとして表す。同一のNext.jsプロジェクトから配信されるものであり、別リポジトリや別デプロイを要求するものではない。

```mermaid
flowchart TB
    operator["注文受付・管理担当者<br/>[Person]"]
    subgraph system["ピザ注文管理システム [Software System]"]
        ui["ブラウザ側Web UI<br/>[Container: React / TypeScript]<br/>入力・State管理・画面操作"]
        next["Webサーバー / BFF<br/>[Container: Next.js / Node.js]<br/>画面生成・API連携"]
        spring["業務バックエンド<br/>[Container: Spring Boot / Java]<br/>業務ルール・トランザクション"]
        db[("業務データストア<br/>[Container: Oracle AI Database 26ai Free]<br/>商品・顧客・注文・明細・支払情報")]
        ui -->|"画面要求・登録更新要求 / HTTP"| next
        next -->|"REST API / HTTP・JSON"| spring
        spring -->|"JDBC / SQL"| db
    end
    operator -->|"Webブラウザで操作"| ui
```

矢印は主な要求の方向を示す。応答は逆方向に返る。ブラウザ側UIへのHTML・RSC Payload・JavaScriptの配信もNext.jsが担う。登録更新の経路は今後の設計である。

## 4. C4 Level 3 — Component Diagram（Next.jsサーバー）

対象ContainerはNext.jsサーバーである。ブラウザ側UIとSpring Bootは対象Containerの外に配置する。Page・Layout、API Client等は論理的なコンポーネント群を表す。Route HandlerはPhase 8以降の採用候補であり、現時点で未実装である。

```mermaid
flowchart TB
    ui["ブラウザ側Web UI<br/>[Container: React]"]
    subgraph next["Next.jsサーバー [Container]"]
        page["Page / Layout<br/>[Component: Server Components]<br/>データ取得の調整・画面構築"]
        view["表示用UI<br/>[Component: React]<br/>商品カード等の表示"]
        handler["Route Handler（予定）<br/>[Component: App Router]<br/>登録更新要求の受付"]
        api["業務API Client（予定）<br/>[Component: TypeScript]<br/>商品・顧客・注文APIの呼び出し"]
        http["共通HTTP Client（予定）<br/>[Component: Fetch API]<br/>接続先・タイムアウト・HTTPエラー"]
        page -->|"Propsを渡して画面構築"| view
        page -->|"参照データ取得"| api
        handler -->|"登録・更新"| api
        api -->|"共通HTTP処理を利用"| http
    end
    spring["業務バックエンド<br/>[Container: Spring Boot]"]
    ui -->|"画面要求 / HTTP"| page
    ui -->|"登録更新要求 / HTTP（予定）"| handler
    http -->|"REST API / HTTP・JSON"| spring
```

`types/` のTypeScript型定義はコンパイル時の契約であり、独立した実行時コンポーネントではないため図では省略する。ブラウザで動くQuantitySelectorや将来のOrderFormは、Level 2のブラウザ側UIに属する。Client Componentは初期HTML生成時にサーバーでもレンダリングされ得る。

## 5. 責務分担

| 要素 | 主な責務 |
| --- | --- |
| ブラウザ側UI | 入力、State、参考金額表示、即時の入力チェック |
| Next.jsサーバー | 画面構築、API連携、画面向けデータ集約、エラー表示 |
| Spring Boot | 業務検証、注文金額確定、状態遷移制御、トランザクション管理 |
| Oracle Database | 業務データの永続化、DB制約による整合性確保 |

Next.jsからOracle Databaseへの直接接続は行わない。注文登録は現行API仕様上1商品種類・数量1～99とし、注文・明細・支払情報の登録はSpring Boot側で一つのトランザクションとして処理する。決済サービスとの実連携は行わない。

## 6. REST API契約

APIの詳細はバックエンドのOpenAPI仕様書を参照する。下表は利用予定の操作の概要であり、仕様書を複製するものではない。

| メソッド | パス | 用途 | フロントエンド実装予定 |
| --- | --- | --- | --- |
| GET | `/api/v1/pizzas` | 有効商品一覧 | Phase 7 |
| GET | `/api/v1/pizzas/{id}` | 有効商品詳細 | Phase 7 |
| GET | `/api/v1/customers` | 有効顧客一覧 | Phase 8 |
| GET | `/api/v1/customers/{id}` | 有効顧客詳細 | Phase 8以降・必要時 |
| POST | `/api/v1/orders` | 注文登録 | Phase 8 |
| GET | `/api/v1/orders` | 注文履歴 | Phase 9 |
| GET | `/api/v1/orders/{id}` | 注文詳細 | Phase 9 |
| PATCH | `/api/v1/orders/{id}/status` | ステータス変更 | Phase 10 |

商品・顧客一覧は有効データのみを返し、該当なしは空配列となる。詳細の対象なし（404）と通信障害・サーバーエラーを区別する。注文登録の400、ステータス変更の400・404・409も区別する。

TypeScriptの型はAPI契約に合わせ、Phase 11でOpenAPIによる自動生成を検討する。型注釈は実行時検証を保証しない。`int64` はJavaScriptの安全な整数範囲、円単位の数値は精度に注意する。注文日時の `orderedAt` はオフセットを含まないため、Phase 9でタイムゾーンの解釈を確認する。

## 7. ディレクトリ構成（目標）

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── pizzas/               # 商品一覧・詳細
│   ├── orders/               # 注文登録・履歴・詳細（予定）
│   └── api/orders/           # Route Handler（候補）
├── components/               # UI Components
├── lib/api/                  # サーバー専用API Client（予定）
│   ├── http.ts
│   ├── pizzas.ts
│   ├── customers.ts
│   └── orders.ts
└── types/                    # 共用API型（予定）
    ├── pizza.ts
    ├── customer.ts
    └── order.ts
```

PageはAPI ClientとUIを利用する。UIはPropsやStateを扱い、サーバー専用API Clientを直接importしない。業務API Clientは共通HTTP Clientを利用し、UIには依存しない。型定義は `import type` で参照でき、実行環境に依存しない。循環依存は避ける。

## 8. レンダリングと開発環境

トップページは静的生成を基本とし、業務データ参照は動的レンダリングと `cache: "no-store"` を基本とする。インタラクティブな処理にはClient Componentsを使う。現在の `cacheComponents: false` を前提とする。詳しくはADR-0003・0004を参照する。

| 実行要素 | ローカル開発時の接続先 |
| --- | --- |
| Next.js | `http://127.0.0.1:3000` |
| Spring Boot | `http://localhost:8080` |
| Oracle Database | `localhost:1521` / `FREEPDB1` |

`.env.local` はプロジェクトルートに配置し、`SPRING_API_BASE_URL=http://localhost:8080` を設定する。Git管理対象外とし、認証情報をソースコードやドキュメントに記載しない。OracleはDocker Desktop上で実行する。上記は論理的な接続先であり、各プロセスの実際のbindアドレスや外部からの到達性を保証するものではない。

## 9. アーキテクチャ上の意思決定

| ADR | 内容 |
| --- | --- |
| [0001](adr/0001-adopt-bff-architecture.md) | Next.jsをBFFとして利用する |
| [0002](adr/0002-separate-api-client.md) | API Clientを分離する |
| [0003](adr/0003-rendering-and-cache-policy.md) | レンダリング・キャッシュ方針 |
| [0004](adr/0004-use-server-components.md) | Server Componentsを基本とする |
| [0005](adr/0005-centralize-business-logic.md) | 業務ロジックをSpring Bootに集約する |

ADRのStatusを参照し、合意済みか提案段階かを区別する。Level 4はコード自体で確認できるため、本書では作成しない。実装・運用構成が変化した場合は関連する図とADRを見直す。

## 10. 参考資料

- [C4 Model](https://c4model.com/)
- [GitHub: ダイアグラムの作成](https://docs.github.com/ja/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
- [Next.js: Backend for Frontend](https://nextjs.org/docs/app/guides/backend-for-frontend)
- [Next.js: Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
