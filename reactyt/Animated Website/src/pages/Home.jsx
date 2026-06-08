import Video from '../components/home/Video';
import HomeHeroText from '../components/home/HomeHeroText';
import HomeBottomText from '../components/home/HomeBottomText';

const Home = () => {
  return (
    <div className="relative h-screen w-screen">
      <Video />

      <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;