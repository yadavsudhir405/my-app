"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";
import { ReactNode } from "react";
import {createTheme} from "@mui/material/styles";
import {CssBaseline, ThemeProvider} from "@mui/material";

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return (
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <CopilotKit runtimeUrl="/api/copilotkit" agent={"fruit_veg_agent"}>
          {children}
        </CopilotKit>
      </ThemeProvider>

  );
}
