import logo from './logo.svg';
import './App.css';
import Home from './component/Home.js'
import About from './component/About.js'
import Training from './component/Training.js';
import Rates from './component/Rates.js';
import Clients from './component/Clients.js';
import Testimonials from './component/Testimonials.js';
import Gallery from './component/Gallery.js';
import Contact from './component/Contact.js';

function App() {
  return (
    <>
    <Home title="MAVERICK"/>
    <About title="ABOUT ME"/>
    <Training title="TRAINING"/>
    <Rates title="TRAINING RATES"/>
    <Clients title="MY CLIENTS"/>
    <Testimonials title="TESTIMONIALS"/>
    <Gallery title="PHOTO GALLERY"/>
    <Contact title="CONTACT ME"/>
    </>
  );
}

export default App;
