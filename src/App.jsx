import { useState } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import CheckOut from "./pages/CheckOut";
import NavBar from "./components/NavBar";
import AuthProvider from "./context/AuthContext";
import ProductDetails from "./pages/ProductDetails";
import CardProvider from "./context/CardContext";

function App() {
  return (
    <AuthProvider>
      <CardProvider>
        <div className="app">
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/checkout" element={<CheckOut />} />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </div>
      </CardProvider>
    </AuthProvider>
  );
}

export default App;
