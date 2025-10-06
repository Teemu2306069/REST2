import "./App.css";
import Hakulomake from "./components/Hakulomake";
import Sanat_lomake from "./components/Sanat_lomake";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        {/* Navigation */}
        <nav>
          <Link to="/">Etsi sanakirjasta</Link> |{" "}
          <Link to="/sanat">Lisää sanakirjaan</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Hakulomake />} />
          <Route path="/sanat" element={<Sanat_lomake />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
