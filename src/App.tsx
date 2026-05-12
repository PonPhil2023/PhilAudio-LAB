import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import About from "./pages/About";
import AcousticProducts from "./pages/AcousticProducts";
import Activities from "./pages/Activities";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Manufacturing from "./pages/Manufacturing";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Research from "./pages/Research";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="research" element={<Research />} />
        <Route path="acoustic-products" element={<AcousticProducts />} />
        <Route path="manufacturing" element={<Manufacturing />} />
        <Route path="activities" element={<Activities />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

