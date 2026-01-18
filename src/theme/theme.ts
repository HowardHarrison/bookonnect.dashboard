import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    background: { default: "#f6f7fb" },
    primary: { main: "#e91e63" },      // accent
    secondary: { main: "#6c63ff" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
  },
});