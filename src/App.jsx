import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { CartProvider, useCart } from "./CartContext";
import ProductPage from "./ProductPage";
import "./app.css";


function Navbar() {
const { count } = useCart();
return (
<nav className="nav">
<h2>Crochet Store 🧶</h2>
<div className="links">
<Link to="/">Products</Link>
<span className="cart">🛒 {count}</span>
</div>
</nav>
);
}



export default function App() {
return (
<CartProvider>
<Router>
<Navbar />
<Routes>
<Route path="/" element={<ProductPage />} />
</Routes>
</Router>
</CartProvider>
);
}
