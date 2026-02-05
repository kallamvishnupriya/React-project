import React, { useState, useEffect } from 'react';
import { Menu } from "./components/Menu.jsx";
import { MENU } from './data/menu';
import './index.css';
import heroImage from "./assets/HeroImage.jpg";

// =========================
// Inline About Us Components
// =========================
const OurStory = () => (
  <div className="about-card">
    <img src="https://images.adsttc.com/media/images/5e4c/1025/6ee6/7e0b/9d00/0877/large_jpg/feature_-_Main_hall_1.jpg?1582043123" alt="Our Story" />
    <div className="about-text">
      <h3>Our Story</h3>
      <p>
        From a humble kitchen to your table, DelishBite was born out of a love for authentic flavors and fresh ingredients. Our journey began with a simple mission: to create meals that bring people together. Every dish is crafted with care, combining local produce with global inspirations, ensuring every bite tells a story of passion, tradition, and quality.
      </p>
    </div>
  </div>
);

const Chef = () => (
  <div className="about-card reverse">
    <img src="https://static.vecteezy.com/system/resources/previews/026/914/992/large_2x/chef-cooking-in-a-busy-restaurant-kitchen-back-view-generative-ai-photo.jpg" alt="Our Chef" />
    <div className="about-text">
      <h3>Our Chef</h3>
      <p>
        Meet Chef Arjun, the heart and soul behind every dish at DelishBite. With over a decade of culinary experience, Chef Arjun blends innovation with tradition, turning every recipe into a memorable experience. From experimenting with spices to perfecting the perfect crust, his dedication to flavor and freshness is what makes our menu truly exceptional
      </p>
    </div>
  </div>
);

const Ambience = () => (
  <div className="about-card">
    <img src="https://www.gotable.com/blog/wp-content/uploads/create-the-ambience.jpg" alt="Ambience" />
    <div className="about-text">
      <h3>Ambience</h3>
      <p>
        Step into DelishBite and feel the warmth that surrounds you. Our carefully designed space combines cozy corners with modern elegance, perfect for family dinners, casual meet-ups, or a quiet moment with a loved one. With soft lighting, natural textures, and a welcoming vibe, we create an atmosphere where every meal feels like a celebration
      </p>
    </div>
  </div>
);

// =========================
// Main App
// =========================
function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart') || '[]'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    let updated;
    if (existing) {
      updated = cart.map(c => c.id === item.id ? {...c, qty: c.qty+1} : c);
    } else {
      updated = [...cart, {...item, qty:1}];
    }
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    setCartOpen(true);
  };

  const changeQty = (id, delta) => {
    const updated = cart.map(c => c.id===id ? {...c, qty: c.qty + delta} : c)
                        .filter(c => c.qty > 0);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cart.filter(c => c.id!==id);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const proceedToPay = () => {
    let total = cart.reduce((sum, i) => sum + i.price*i.qty, 0);
    let items = cart.map(i => `${i.name} x${i.qty}`).join('\n');
    alert(`Order Summary:\n${items}\nTotal: ₹${total}\n\nYour order is received!`);
    setCart([]);
    localStorage.removeItem('cart');
    setCartOpen(false);
  };

  const handleGuestLogin = () => {
    localStorage.setItem('user', JSON.stringify({type:'guest'}));
    setLoginOpen(false);
    alert('Logged in as Guest');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    if(email==='user@example.com' && password==='1234'){
      localStorage.setItem('user', JSON.stringify({type:'registered', email}));
      setLoginOpen(false);
      alert('Login Successful');
    } else {
      alert('Invalid credentials');
    }
  };

  const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80",
  "https://img.freepik.com/premium-photo/restaurant-dishes-photo_551707-4412.jpg",
  "https://tse1.mm.bing.net/th/id/OIP.7TvG7flgpAtHDsnXZUS14QHaE8?pid=Api&P=0&h=220",
  "https://margauxsrestaurant.com/wp-content/uploads/MARG-Blog-Photo-3-14-22.jpg",
  "https://www.sajway.com/blog/wp-content/uploads/2022/09/Best-Chinese-Restaurant-in-Abu-Dhabi-sajway.jpg",
  "https://tse4.mm.bing.net/th/id/OIP.224LmQL8nOCwJsCqFffESQHaEr?pid=Api&P=0&h=220",
  "https://tse2.mm.bing.net/th/id/OIP.YamMPBCHGp81ovPp5kXDdgHaEL?pid=Api&P=0&h=220",
  "https://img.freepik.com/premium-photo/chicken-dish-restaurant-table_862994-90186.jpg",
  "https://imgmedia.lbb.in/media/2019/08/5d662c8ea84656a7661be92a_1566977166741.jpg",
  "https://cdn8.dissolve.com/p/D1062_1_906/D1062_1_906_1200.jpg",
  "https://www.willflyforfood.net/wp-content/uploads/2022/11/pakistani-food-biryani.jpg",
  "https://images.pexels.com/photos/958546/pexels-photo-958546.jpeg?cs=srgb&dl=pexels-chanwalrus-958546.jpg&fm=jpg",
  "https://blog.bigbasket.com/wp-content/uploads/2023/04/South-Indian-main_584509564.jpeg"
];

// Reviews array
const REVIEWS = [
  { name: "Rohit Sharma", comment: "Absolutely loved the food and ambience! Highly recommended.", rating: 5 },
  { name: "Surya Kumar Yadhav", comment: "The dessert menu is divine! The staff is super friendly too.", rating: 4 },
  { name: "Bumrah", comment: "Fresh ingredients and authentic flavors. Will visit again.", rating: 5 },
  { name: "Hardik Pandya", comment: "A perfect place for family dinners. Loved the cozy vibe.", rating: 4 },
  { name: "Harmanpreet kaur", comment: "The dessert menu is divine! The staff is super friendly too.", rating: 4 },
  { name: "Smrithi Mandhana", comment: "Fresh ingredients and authentic flavors. Will visit again.", rating: 5 },
];

  return (
    <div>
      {/* Header */}
      <header className="nav-inner container">
        <div className="brand">
          <div className="logo">DB</div>
          <div>
            <div style={{ fontWeight:800 }}>DelishBite</div>
            <div className="muted" style={{ fontSize:12 }}>Fresh • Local • Tasty</div>
          </div>
        </div>

        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#reserve">Reserve</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="actions">
          <button 
            className="btn login-btn"
            onClick={() => {
              const user = JSON.parse(localStorage.getItem('user'));
              if (user) {
                localStorage.removeItem('user');
                alert('Logged out');
              } else {
                setLoginOpen(true);
              }
            }}
          >
            {localStorage.getItem('user') ? 'Logout' : 'Login'}
          </button>

          <div className="cart-icon" onClick={()=>setCartOpen(true)}>
            🛒 <span className="cart-count">{cart.reduce((s,i)=>s+i.qty,0)}</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="container">
        <section className="hero">
          <div className="hero-text">
            <h1>GOOD FOOD. GOOD MOOD.</h1>
            <p>Welcome to DelishBite, where every meal is a celebration of flavor and freshness. From locally sourced ingredients to chef-inspired recipes, we bring you a dining experience that’s both delicious and memorable. Whether you’re craving a hearty main, a light starter, or a decadent dessert, we’ve got something to delight every palate. Sit back, relax, and enjoy the taste of happiness!</p>
          </div>
          <div className="hero-image">
            <img src={heroImage} alt="Delicious food" />
          </div>
        </section>
      </main>

      {/* Menu */}
      <Menu addToCart={addToCart} />

      {/* About Us Section */}
      <section className="about-section" id="about">
        <h2>About Us</h2>
        <OurStory />
        <Chef />
        <Ambience />
      </section>

      {/* Cart Drawer */}
      {cartOpen && (
        <aside className="cart-drawer open">
          <div className="cart-header">
            <h2>Your Cart</h2>
            <button className="close-cart" onClick={()=>setCartOpen(false)}>✖</button>
          </div>
          <div className="cart-items">
            {cart.length === 0 ? (
              <p className="cart-empty">Cart is empty</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <strong>{item.name}</strong>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                  <div className="qty-controls">
                    <button onClick={()=>changeQty(item.id,1)}>+</button>
                    <span>{item.qty}</span>
                    <button onClick={()=>changeQty(item.id,-1)}>-</button>
                  </div>
                  <button className="remove-btn" onClick={()=>removeItem(item.id)}>Remove</button>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && <button onClick={proceedToPay} className="proceed-btn">Proceed to Pay</button>}
        </aside>
      )}

      {/* Login Modal */}
      {loginOpen && (
        <div className="modal-back login-modal" onClick={(e)=>{if(e.target.className.includes('modal-back')) setLoginOpen(false)}}>
          <div className="modal">
            <h3>Login</h3>
            <form onSubmit={handleLogin}>
              <input type="email" name="email" placeholder="Email" required />
              <input type="password" name="password" placeholder="Password" required />
              <button className="login-btn" type="submit">Login</button>
            </form>
            <button className="guest-btn" onClick={handleGuestLogin}>Login as Guest</button>
            <button className="guest-btn" onClick={()=>setLoginOpen(false)}>Close</button>
          </div>
        </div>
      )}


 {/* Gallery Section */}
    <section className="gallery-section" id="gallery">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        {GALLERY_IMAGES.map((img, idx) => (
          <div key={idx} className="gallery-item">
            <img src={img} alt={`Gallery ${idx+1}`} />
          </div>
        ))}
      </div>
    </section>

     {/* Reserve Table Form */}
    <section className="reserve-section" id="reserve">
      <h2>Reserve a Table</h2>
      <form className="reserve-form" onSubmit={(e)=>{e.preventDefault(); alert("Reservation submitted!")}}>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="tel" placeholder="Phone Number" required />
        <input type="date" placeholder="Date" required />
        <input type="time" placeholder="Time" required />
        <input type="number" placeholder="Number of Guests" min="1" max="20" required />
        <textarea placeholder="Special Requests"></textarea>
        <button type="submit">Reserve Now</button>
      </form>
    </section>
     {/* Reviews Section */}
    <section className="reviews-section" id="reviews">
      <h2>Customer Reviews</h2>
      <div className="reviews-grid">
        {REVIEWS.map((r,i)=>(
          <div key={i} className="review-card">
            <h4>{r.name}</h4>
            <p>{r.comment}</p>
            <div className="rating">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</div>
          </div>
        ))}
      </div>
    </section>

     {/* Footer */}
    <footer className="footer">
      <div className="footer-content">
        <h3>DelishBite</h3>
        <p>Fresh • Local • Tasty</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#reserve">Reserve</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
        <p>© 2026 DelishBite. All rights reserved.</p>
      </div>
    </footer>
    </div>
  )
}

export { App };