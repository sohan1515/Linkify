import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
