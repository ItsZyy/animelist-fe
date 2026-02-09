import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom"
import Home from "./components/Home"
import Animes from "./components/Animes"
import Admin from "./components/Admin"

function Anime() {
  const { id } = useParams()
  return <h1>Anime {id}</h1>
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1 className="mt-3">Anime Collection</h1>
        <hr />

        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/animes">Anime</Link> |{" "}
          <Link to="/admin">Admin</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animes" element={<Animes />} />
          <Route path="/animes/:id" element={<Anime />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}