import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './Header/Header';
import Footer from './footer/Footer';
import Home from './Home/Home';
import SaveWild from './saveWildlife/SaveWild';
import Program from './Program/Program';
import Vlog from './vlog/Vlog';
import Contact from './contact/Contact';
import JoinTeam from './JoinTeam/JoinTeam';
import Wildlife from './wildlife/Wildlife'; // If you create a separate Wildlife page

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      {/* Main content section */}
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wildlife" element={<Wildlife />} />
          <Route path="/savewild" element={<SaveWild />} />
          <Route path="/program" element={<Program />} />
          <Route path="/vlog" element={<Vlog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/join" element={<JoinTeam />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
