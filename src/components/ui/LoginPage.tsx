import {
  Box,
  Button,
  Divider,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
  // 1. ThemeProvider を新しくインポートします
  ThemeProvider,
} from "@mui/material";

import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from "@mui/icons-material/Apple";
import GitHubIcon from "@mui/icons-material/GitHub";


import {theme} from "./createTheme";







const sns = [
  { text: "Google", icon: <GoogleIcon /> },
  { text: "Apple", icon: <AppleIcon /> },
  { text: "GitHub", icon: <GitHubIcon /> },
];

export default function LoginPage() {
  return (
    // 2. 画面全体を ThemeProvider で囲み、テーマを渡します
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#f5f5f5",
          display: "grid",
          placeItems: "center",
          p: 2, // 💡 [余白変化] 2 × 10px = 20px の余白になります（以前は16px）
        }}
      >
        <Paper
          elevation={3}
          sx={{
            width: "100%",
            maxWidth: 420,
            p: {
              xs: 2, // 💡 [余白変化] 20px
              sm: 4, // 💡 [余白変化] 4 × 10px = 40px
            },
            borderRadius: 3,
          }}
        >
          <Typography
            align="center"
            sx={{
              fontSize: {
                xs: "1.7rem",
                sm: "2.2rem",
              },
              fontWeight: "bold",
              mb: 4, // 💡 [余白変化] 4 × 10px = 40px の隙間になります（以前は32px）
            }}
          >
            Cloudflare にサインイン
          </Typography>

          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={1} // 💡 [余白変化] 1 × 10px = 10px（以前は8px）
            sx={{ mb: 2 }} // 💡 [余白変化] 20px
          >
            {sns.map(({ text, icon }) => (
              <Button
                key={text}
                fullWidth
                variant="outlined"
                startIcon={icon}
                sx={{
                  textTransform: "none",
                  py: {
                    xs: 1.5, // 💡 [余白変化] 1.5 × 10px = 15px の極厚ボタンに！
                    sm: 1,   // 💡 [余白変化] 1 × 10px = 10px
                  },
                }}
              >
                {text}
              </Button>
            ))}
          </Stack>

          <Button
            fullWidth
            variant="outlined"
            sx={{
              mb: 3, // 💡 [余白変化] 30px
              py: {
                xs: 1.5,
                sm: 1,
              },
            }}
          >
            SSOで続行
          </Button>

          <Divider sx={{ my: 3 }}>または</Divider> {/* 💡 [余白変化] 上下30px */}

          <Stack spacing={2}> {/* 💡 [余白変化] 20pxの隙間 */}
            <TextField label="メール" fullWidth />
            <TextField label="パスワード" type="password" fullWidth />

            {/* 3. このログインボタンの色が自動的に「オレンジ」になります！ */}
            <Button
              variant="contained"
               // 塗りつぶしボタン
              color="secondary"
              fullWidth
              sx={{
                py: {
                  xs: 1.5,
                  sm: 1.2,
                },
              }}
            >
              ログイン
            </Button>
          </Stack>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3 }} // 💡 [余白変化] 30px
          >
            アカウントをお持ちではありませんか？{" "}
            <Link href="#" underline="none">
              サインアップ
            </Link>
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 2 }} // 💡 [余白変化] 20px
          >
            <Link href="#">メール</Link>
            {" または "}
            <Link href="#">パスワード</Link>
            {" を忘れましたか？"}
          </Typography>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}