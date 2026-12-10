import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./home/Home"
import Products from "./pages/Products";
import Footer from "./components/Footer";
import "./styles/App.css"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/ok" element={<Footer />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
