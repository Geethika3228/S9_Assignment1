import { useCart } from "./CartContext";


const products = {
Keychains: [
{ id: 1, name: "One piece Luffy keychain", price: "₹299", img: "k1.jpg" },
{ id: 2, name: "Spiderman and Gwen Keychain", price: "499", img: "k2.jpg" },
{ id: 3, name: "batman Keychain",price: "299", img: "k3.jpg" },
],
"Hair Accessories": [
{ id: 4, name: "pastel pink flowers hairband", price: "₹449", img: "h1.jpg" },
{ id: 5, name: " set of 2 Anger Hair Clip",  price: "₹649", img: "h2.jpg" },
{ id: 6, name: "crochet gajra",  price: "₹479", img: "h3.jpg" },
],
Toys: [
{ id: 7, name: "Teddy", price: "₹799", img: "t1.jpg" },
{ id: 8, name: "Bunny", price: "₹699", img: "t2.jpg" },
{ id: 9, name: "Cat", price: "₹749", img: "t3.jpg" },
{ id: 10, name: "Duck", price: "₹649", img: "t4.jpg" },
],
};
export default function ProductPage() {
const { addToCart } = useCart();


return (
<div className="page">
{Object.entries(products).map(([category, items]) => (
<section key={category}>
<h2>{category}</h2>
<div className="grid">
{items.map((p) => (
<div className="card" key={p.id}>
<img src={p.img} alt={p.name} />
<h3>{p.name}</h3>
<p>{p.price}</p>
<button onClick={addToCart}>Add to Cart</button>
</div>
))}
</div>
</section>
))}
</div>
);
}