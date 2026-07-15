import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export default function Login() {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Card sx={{ width: "100%", p: 2, borderRadius: 3, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h5" fontWeight="bold" mb={4} sx={{padding:4}} >
              Login Form
            </Typography>

            <Stack spacing={2}>
              <TextField label="Email" fullWidth />
              <TextField
                label="Password"
                type="password"
                fullWidth
              />

              <Button variant="contained" size="large">
                Login
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}