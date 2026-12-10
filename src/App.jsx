import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./home/Home"
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import "./styles/App.css"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/ok" element={<Navbar />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
