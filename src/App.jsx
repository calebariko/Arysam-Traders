import { Routes, Route } from "react-router";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Resources from "./pages/Resources";

function App() {
  return(
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/resources" element={<Resources/>} />
      </Route>
    </Routes>
  );
}

export default App;