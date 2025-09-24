import './App.css';
import Footer from './commponets/Footer';
import Header from './commponets/header';
import Home from './pages/Home';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
    <Header/>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          
        </Routes>
      </main>
    <Footer/>
    </Router>
  );
}

export default App;
