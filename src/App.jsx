import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./home/Home"
import Products from "./pages/Products";
import "./styles/App.css"
import Layout from "./layout/Layout";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
