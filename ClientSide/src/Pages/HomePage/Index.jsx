import Features from './Features';
import Home from './Home.jsx';
import Impact from './Impact.jsx';
import About from './About.jsx';

function Homepage() {
  return (
    <div className="bg-white text-[#1C2024] min-h-screen">
      <Home />
      <Features />
      <Impact />
      <About />
    </div>
  );
}

export default Homepage;
