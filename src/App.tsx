import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Tutorial from "./pages/Tutorial";
import Shop from "./pages/Shop";
import Hatchery from "./pages/Hatchery";
import Album from "./pages/Album";
import Zoo from "./pages/Zoo";
import Lab from "./pages/Lab";
import SpaceCenter from "./pages/SpaceCenter";
import { useApp } from "./context/AppContext";
import Trivia from "./pages/Trivia";
import Space from "./pages/Space";
import Rebirth from "./pages/Rebirth";
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Settings from "./pages/Settings";
import SettingsIcon from "@mui/icons-material/Settings";
import { Analytics } from "@vercel/analytics/react";
declare module "@mui/material/styles" {
  interface Palette {
    tertiary: Palette["primary"];
  }
  interface PaletteOptions {
    tertiary?: PaletteOptions["primary"];
  }
  interface TypeBackground {
    secondary?: string;
  }
}

export default function App() {
  const { tutorialWatched, isSpace, darkMode } = useApp();
  const themeMUI = useTheme();
  const isMobile = useMediaQuery(themeMUI.breakpoints.only("xs"));

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: isSpace
          ? darkMode
            ? "#67e8f9"
            : "#087e9b"
          : darkMode
            ? "#7dd3fc"
            : "#2563a7",
        contrastText: isSpace && !darkMode ? "#ffffff" : "#07111f",
      },
      secondary: {
        main: isSpace
          ? darkMode
            ? "#a78bfa"
            : "#7c3aed"
          : darkMode
            ? "#93c5fd"
            : "#2f7ec1",
        contrastText: "#ffffff",
      },
      background: {
        default: isSpace
          ? darkMode
            ? "#060914"
            : "#edf4fb"
          : darkMode
            ? "#10151a"
            : "#f3f7f5",

        paper: isSpace
          ? darkMode
            ? "#0c1224"
            : "#dfeaf6"
          : darkMode
            ? "#171f26"
            : "#ffffff",

        secondary: isSpace
          ? darkMode
            ? "#11182d"
            : "#d3e1f3"
          : darkMode
            ? "#1d2932"
            : "#e8eef3",
      },
      text: {
        primary: isSpace
          ? darkMode
            ? "#eefaff"
            : "#102b44"
          : darkMode
            ? "#edf7f2"
            : "#1c2b23",
        secondary: isSpace
          ? darkMode
            ? "#9fb7c9"
            : "#52718a"
          : darkMode
            ? "#a7b8af"
            : "#5d7166",
      },
    },
    typography: {
      fontFamily:
        '"Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',

      h1: {
        fontSize: "3rem",
        "@media (max-width:1200px)": { fontSize: "2rem" },
        "@media (max-width:600px)": { fontSize: "1.5rem" },
      },
      h2: {
        fontSize: "2.5rem",
        "@media (max-width:1200px)": { fontSize: "1.75rem" },
        "@media (max-width:600px)": { fontSize: "1.3rem" },
      },
      h3: {
        fontSize: "2rem",
        "@media (max-width:1200px)": { fontSize: "1.5rem" },
        "@media (max-width:600px)": { fontSize: "1.1rem" },
      },

      h4: {
        fontWeight: "bold",
        fontSize: "1.75rem",
        "@media (max-width:1200px)": { fontSize: "1.2rem" },
        "@media (max-width:600px)": { fontSize: "1rem" },
      },
      h5: {
        fontWeight: "bold",
        fontSize: "1.4rem",
        "@media (max-width:1200px)": { fontSize: "1rem" },
        "@media (max-width:600px)": { fontSize: "0.85rem" },
      },
      h6: {
        fontWeight: "bold",
        fontSize: "1.2rem",
        "@media (max-width:1200px)": { fontSize: "0.9rem" },
        "@media (max-width:600px)": { fontSize: "0.75rem" },
      },

      body1: {
        fontWeight: "bold",
        fontSize: "1.15rem",
        "@media (max-width:1200px)": { fontSize: "0.85rem" },
        "@media (max-width:600px)": { fontSize: "0.7rem" },
      },

      body2: {
        fontSize: "1rem",
        "@media (max-width:1200px)": { fontSize: "0.75rem" },
        "@media (max-width:600px)": { fontSize: "0.6rem" },
      },

      caption: {
        fontSize: "0.8rem",
        "@media (max-width:1200px)": { fontSize: "0.65rem" },
        "@media (max-width:600px)": { fontSize: "0.55rem" },
      },

      button: {
        fontWeight: "bold",
        fontSize: "0.875rem",
        "@media (max-width:1200px)": { fontSize: "0.75rem" },
        "@media (max-width:600px)": {
          fontSize: "0.6rem",
        },
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            transition: "all 0.2s ease-in-out",
            textTransform: "none",
            borderRadius: "10px",
            minHeight: "38px",
            "&:hover": {
              transform: "scale(1.05)",
            },
            "&:active": {
              transform: "scale(0.97)",
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "18px",
            boxShadow: "0 16px 38px rgba(15, 23, 42, 0.12)",
            overflow: "hidden",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={tutorialWatched ? <Home /> : <Tutorial />} />

        <Route path="/shop" element={<Shop />} />

        <Route path="/hatchery" element={<Hatchery />} />

        <Route path="/album" element={<Album />} />

        <Route path="/zoo" element={<Zoo />} />

        <Route path="/lab" element={<Lab />} />

        <Route path="/space-center" element={<SpaceCenter />} />

        <Route path="/trivia" element={<Trivia />} />

        <Route path="/space" element={<Space />} />

        <Route path="/rebirth" element={<Rebirth />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="*" element={<div>Pagina non trovata!</div>} />
      </Routes>
      <Link
        className="settings-button"
        to={"/settings"}
        style={{
          position: "fixed",
          right: !isMobile ? "40px" : "5px",
          bottom: !isMobile ? "40px" : "5px",
          textDecoration: "none",
        }}
      >
        <SettingsIcon
          sx={{ fontSize: { xs: "25px", md: "40px" }, color: "secondary.main" }}
        />
      </Link>
      <Analytics />
    </ThemeProvider>
  );
}
