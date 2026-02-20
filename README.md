# kintone TypeScript Customization

このプロジェクトは、kintoneのJavaScriptカスタマイズをTypeScriptで行うためのサンプルプロジェクトです。Viteを使用してTypeScriptからJavaScriptへのビルドを行います。

## プロジェクト構成

- `src/index.ts`: アプリケーションのエントリーポイント。kintoneのカスタマイズを初期化し、必要なコンポーネントをインポートして設定します。
- `src/types/kintone.d.ts`: kintoneのAPIに関連する型定義を含むファイル。kintoneのオブジェクトやメソッドの型を定義し、TypeScriptでの型安全性を提供します。
- `src/types/index.ts`: プロジェクト内で使用される他の型やインターフェースをエクスポートするファイル。型定義を一元管理します。
- `src/components/index.ts`: kintoneのカスタマイズに使用するコンポーネントを定義し、エクスポートするファイル。各コンポーネントはkintoneのUIを拡張するための機能を持っています。
- `vite.config.ts`: Viteの設定ファイル。ビルドプロセスや開発サーバーの設定を行います。
- `package.json`: npmの設定ファイル。プロジェクトの依存関係やスクリプトをリストします。
- `tsconfig.json`: TypeScriptの設定ファイル。コンパイラオプションやコンパイル対象のファイルを指定します。
- `.env.example`: 環境変数の例を示すファイル。プロジェクトで使用する環境変数の設定方法を示します。
- `.gitignore`: Gitで無視するファイルやディレクトリを指定します。

## セットアップ手順

1. リポジトリをクローンします。
   ```
   git clone <repository-url>
   ```

2. 依存関係をインストールします。
   ```
   npm install
   ```

3. 開発サーバーを起動します。
   ```
   npm run dev
   ```

4. ビルドを行います。
   ```
   npm run build
   ```

## 使用方法

kintoneのカスタマイズを行うために、`src/index.ts`を編集し、必要なコンポーネントをインポートして設定します。型定義は`src/types`内にあり、kintoneのAPIを使用する際に型安全性を提供します。

## ライセンス

このプロジェクトはMITライセンスの下で提供されています。