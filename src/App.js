import React, { useState, useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterBar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Help from "./components/Help";
import Welcome from "./components/Welcome";
import Footer from "./components/Footer";
import products from "./data/products";
import "./App.css";

function AppContent() {
  const { user, loading } = useAuth();
  const [category, setCategory] = useState("all");
  const [gender, setGender] = useState("all");
  const [darkMode, setDarkMode] = useState(true);
  const [view, setView] = useState("home");

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Show welcome page if not authenticated
  if (!loading && !user) {
    return <Welcome />;
  }

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner">🛍️</div>
        <p>Loading...</p>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    const matchCategory = category === "all" || p.category === category;
    const matchGender = gender === "all" || p.gender === gender;
    return matchCategory && matchGender;
  });

  return (
    <div className="App">
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        setView={setView}
        view={view}
      />
      
      {view !== "help" && (
        <FilterBar
          category={category}
          setCategory={setCategory}
          gender={gender}
          setGender={setGender}
        />
      )}

      <main className="main-content">
        {view === "home" ? (
          <div className="product-container">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : view === "cart" ? (
          <Cart />
        ) : (
          <Help />
        )}
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
