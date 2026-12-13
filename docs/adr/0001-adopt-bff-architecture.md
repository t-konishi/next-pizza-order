# ADR-0001: Next.jsをBFFとして利用する

## Status

Accepted

## Context

Next.js、Spring Boot、Oracle Databaseを使用する。ブラウザから業務APIを直接呼び出す方式と、Next.jsサーバーを経由する方式が考えられる。Phase 6-5-7で後者の正常応答・障害時の表示・復旧を確認した。業務APIには顧客氏名を含むものがあり、将来の認証連携や信頼境界も考慮する必要がある。

## Decision

Next.jsをBFFとして利用し、画面の参照データはServer Componentからサーバー専用API Clientを直接呼び出す。Next.js自身のRoute HandlerへのHTTP往復は行わない。ブラウザからの登録・更新要求もNext.jsのサーバー側入口を経由させる。Route Handlerを第一候補とするが、Server Functionsとの比較と最終決定はPhase 8で行う。

Spring Bootの接続先はサーバー側環境変数 `SPRING_API_BASE_URL` で管理し、`NEXT_PUBLIC_` を付けない。

## Consequences

### 利点

- UI固有の集約・変換と業務処理を分離できる。
- ブラウザとSpring Boot間のCORS設定を原則不要にできる。
- 内部API接続先やサーバー専用情報をクライアントバンドルに含めずに構成できる。

### 制約・トレードオフ

- Node.jsサーバーの運用と障害監視が必要になる。
- 登録・更新経路では中継処理による遅延と障害点が増える。
- BFFだけでは業務APIへの直接到達を防げない。ネットワーク制限、認証・認可、CSRF対策、TLS等を本番化前に設計する必要がある。
- 顧客氏名等を扱うため、認証・認可未実装の現状ではローカル検証専用とする。
