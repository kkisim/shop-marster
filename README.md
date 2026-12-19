# Shop-marster — 商品受取予約システム

[한국어](README.ko.md)

Spring Boot と React を用いた商品受取予約機能を備える Web アプリケーションです。

## 使用技術
Java / Spring Boot / Spring Data JPA / Bean Validation / React 18 / TypeScript / Vite / Axios

## 主な機能
商品・会員・注文・カートに加え、受取日時とメモを指定した予約登録、一覧、詳細、変更、キャンセルを実装しています。

## 予約 API
| HTTP | パス | 機能 |
| --- | --- | --- |
| GET | /api/reservations | 自分の予約一覧（ページング） |
| POST | /api/reservations | 予約登録 |
| GET | /api/reservations/{id} | 詳細 |
| PUT | /api/reservations/{id} | 変更 |
| POST | /api/reservations/{id}/cancel | キャンセル |

## 設計上の工夫
- Principal の認証情報と予約所有者を照合
- DTO と Bean Validation による入力検証
- Service 層でトランザクションと予約状態を管理
- キャンセル済み予約の変更を制限
- REQUESTED / CONFIRMED / CANCELED の状態管理

## ソース構成
- [バックエンド](shop-master/shop-master)：Controller / Service / Repository / Entity / DTO
- [フロントエンド](front)：React / TypeScript

フロントエンドは `front` で依存関係をインストールし、`npm run dev` で起動できます。バックエンドは Maven プロジェクトで、実行前にローカルの DB 接続設定を確認してください。
