import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import BuyProcedure from './components/BuyProcedure';
import StorageContainers from './components/StorageContainers';
import DieselGenerators from './components/DieselGenerators';
import Machinery from './components/Machinery';
import Contacts from './components/Contacts';
import PurchaseOrder from './components/PurchaseOrder';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/buy-procedure" element={<BuyProcedure />} />
            <Route path="/storage-containers" element={<StorageContainers />} />
            <Route path="/diesel-generators" element={<DieselGenerators />} />
            <Route path="/machinery" element={<Machinery />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/purchase-order" element={<PurchaseOrder />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;