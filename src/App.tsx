import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/layout/Layout";
import ScrollManager from "./components/layout/ScrollManager";
import HomePage from "./pages/HomePage";
import CaseStudyPage from "./pages/CaseStudyPage";
import UniversityPage from "./pages/UniversityPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Router basename="/my-website">
          <ScrollManager />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="/university" element={<UniversityPage />} />
              <Route path="/papers" element={<Navigate to="/university#papers" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Router>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
