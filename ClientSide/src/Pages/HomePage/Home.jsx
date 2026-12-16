import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    const featuresSection = document.querySelector('.features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full h-fit bg-white text-center p-2 md:p-3 pb-14">
      <div className="w-full h-fit mt-16 sm:mt-20 flex flex-col items-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-8xl text-black">
          Transform Your <br /> Life with{' '}
          <span className="text-[#5B8C7A]">Smart Habits</span>
        </h1>
        <p className="mt-5 text-black/80 max-w-110 sm:max-w-9/12 md:max-w-2/3 lg:max-w-200 text-sm md:text-md xl:text-xl">
          The most intuitive habit tracking app that helps you build lasting routines, achieve your goals, and unlock your full potential through the power of consistent daily actions.
        </p>
      </div>

      <div className="w-full h-fit mt-7 flex justify-around max-w-100 mx-auto">
        <div className="flex flex-col text-sm">
          <span className="text-lg xl:text-xl font-semibold text-[#5B8C7A]">50K+</span>
          <span className="xl:text-lg text-black/70">Happy Users</span>
        </div>
        <div className="flex flex-col text-sm">
          <span className="text-lg xl:text-xl font-semibold text-[#5B8C7A]">4.8</span>
          <span className="xl:text-lg text-black/70">App Rating</span>
        </div>
        <div className="flex flex-col text-sm">
          <span className="text-lg xl:text-xl font-semibold text-[#5B8C7A]">1M+</span>
          <span className="xl:text-lg text-black/70">Habit Tracked</span>
        </div>
      </div>

      <div className="w-full flex gap-4 items-center justify-center">
        <button
          type="button"
          className="mt-7 px-6 py-2.5 bg-[#5B8C7A] text-white rounded-xl sm:text-sm md:text-lg xl:text-xl hover:bg-[#4e7b6a] transition-colors cursor-pointer"
          onClick={() => navigate('/auth/login')}
        >
          Start Your Journey
        </button>
        <button
          type="button"
          className="mt-7 px-6 py-2.5 bg-[#5B8C7A] text-white rounded-xl sm:text-sm md:text-lg xl:text-xl hover:bg-[#4e7b6a] transition-colors cursor-pointer"
          onClick={scrollToFeatures}
        >
          Why Choose Us?
        </button>
      </div>
    </div>
  );
}

export default Home;
