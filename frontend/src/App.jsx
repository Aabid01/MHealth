import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Main site pages
import Home from "./pages/Home";
import BrandDetail from "./pages/BrandDetail";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// Extra pages
import ProductList from "./pages/ProductList";
import RegistrationForm from "./pages/RegistrationForm";

function App() {
  return (
    <Router>
      {/* Header for main navigation */}
      <Header />

      {/* Main content container */}
      <main style={{ minHeight: "80vh", padding: "20px", background: "#f9f9f9" }}>
        <Routes>
          {/* Main site pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* Additional routes */}
          <Route path="/products" element={<ProductList />} />
          <Route path="/register" element={<RegistrationForm />} />

          {/* New brand detail dynamic route */}
          <Route path="/brand/:brandName" element={<BrandDetail />} />
        </Routes>
      </main>

      {/* Footer for all pages */}
      <Footer />
    </Router>
  );
}

export default App;
