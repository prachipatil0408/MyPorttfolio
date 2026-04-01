import './App.scss';
import { Routes, Route , useLocation } from 'react-router-dom';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

import Home from "./containers/home";
import About from "./containers/about";
import Resume from "./containers/resume";
import Skills from "./containers/skills";
import Portfolio from "./containers/portfolio";
import Contacts from "./containers/contact";
import Navbar from './components/navBar';
import particles from './utils.js/particles';

function App() {

  const location = useLocation();
  console.log(location);

  const handleInit = async (engine) => {
    await loadSlim(engine);
  };

  const renderParticleJsInHomePage = location.pathname === "/";
  return (
    <div className="App">
      {/*  particles js*/}

      {
        renderParticleJsInHomePage && (
        <Particles id="tsparticles" options={particles} init={handleInit} />
      )}
      
      {/* navbar */}
      <Navbar />

      {/* main page content*/}
      <div className="App__main-page-content">
        <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/resume' element={<Resume />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/contact' element={<Contacts />} />
      </Routes>
      </div>
      
    </div>
  );
}

export default App;
