import { useState } from "react";
import {
  Box, //レイアウト用の箱
  Button, 
  Container, //画面全体の横幅を制限する
  Paper, //白いカード風の背景
  TextField, //入力欄
  Typography, //見出しや文字
} from "@mui/material";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log({
      email,
      password,
    });
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            width: "100%",
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h4"
            align="center"
            gutterBottom
          >
            ログイン
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="メールアドレス"
              type="email"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              fullWidth
              label="パスワード"
              type="password"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
            >
              ログイン
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}