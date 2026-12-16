import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full p-5 items-center bg-[#1C2024] text-center gap-6 pb-12">
      <div className="mt-8">
        <h2 className="text-3xl xl:text-4xl text-white">Ready to Build Better Habits?</h2>
        <p className="mt-3 text-xl xl:text-2xl text-white/75">
          Join the community of achievers who have made consistency their superpower.
        </p>
      </div>
      <button
        type="button"
        className="mt-5 px-6 py-2.5 bg-[#5B8C7A] text-white rounded-xl sm:text-sm md:text-lg xl:text-xl hover:bg-[#4e7b6a] transition-colors cursor-pointer"
        onClick={() => navigate('/auth/login')}
      >
        Get Started For Free
      </button>
    </div>
  );
}

export default About;
