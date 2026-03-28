import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./Pages/Landing";
import { ThemeProvider, useTheme } from "./ThemeContext";

function AppContent() {
  const { dark } = useTheme();
  return (
    <div className="app-root" data-theme={dark ? "dark" : "light"}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
