import Home from './components/Home';
import Footer from './layouts/Footer';
import Navbar from './layouts/Navbar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AllPapers from './pages/Papers';
import Notes from './pages/Notes';

function App() {

  return (
    <Router>
      <div
        className="min-h-screen bg-gradient-to-br bg-black text-white"
      >
          <Navbar />

        {/* Content */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subject-notes" element={<Notes />} />
            <Route path="/all-papers" element={<AllPapers />} />
          </Routes>

        <Footer />
      </div>
    </Router>
  )
}

export default App
