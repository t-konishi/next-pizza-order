# ADR-0004: Server Componentsを基本とする

## Status

Accepted

## Context

Phase 6-5-5でServer Componentはサーバー側で実行され、Client Componentは初期HTML生成時とブラウザ側の双方で実行され得ることを確認した。商品参照・注文履歴にはサーバー側のデータ取得が適する一方、数量選択やフォーム入力にはStateとイベント処理が必要である。

## Decision

Page、Layout、表示専用UIはServer Componentを基本とする。`useState`、イベントハンドラー、ブラウザAPI等を必要とする箇所に限定して `"use client"` を指定する。Server ComponentからClient ComponentにはReactがシリアライズ可能な必要最小限のPropsを渡す。

サーバー専用API ClientをClient Componentから直接importしない。実行環境に依存しない型定義・表示処理は必要に応じて共有する。State管理は当面React標準のHooksで行う。

## Consequences

### 利点

- ブラウザへ配信するアプリケーションコードの範囲を抑えられる。
- サーバー側データ取得とブラウザ側のインタラクションを分離できる。
- サーバー専用処理の依存境界を明示しやすい。

### 制約・トレードオフ

- モジュールのimport境界とReactツリーの親子関係を区別する必要がある。
- Client Componentも初期HTML生成時にはサーバーでレンダリングされ得るため、ブラウザ専用APIの利用箇所に注意する。
- PropsやRSC Payloadに含めた情報は利用者に届く。Server Componentだけでは情報漏洩防止や認可を保証しない。
- Server/Clientの境界に起因するシリアライズやHydrationの問題を検証する必要がある。
