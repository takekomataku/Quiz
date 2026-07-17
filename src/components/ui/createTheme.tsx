// さきほど作成した theme をインポート（同じファイルに置く場合は以下のように定義）
import { createTheme, type Theme } from "@mui/material";
import { orange, pink } from "@mui/material/colors";

export const theme: Theme = createTheme({
  palette: {
    primary: {
      main: orange[900], // ログインボタンなどのメインカラーがオレンジに！
    },
    secondary: {
      main: pink[900],
    }
  },
  spacing: 10, // 余白の計算基準が 「1 = 10px」 に！
});