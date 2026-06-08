import Video from './Video';

const HomeHeroText = () => {
  return (
    <div className="absolute top-5 left-1/2 -translate-x-1/2 text-6xl leading-none uppercase font-[font1]">
      <div>L'étincelle</div>

      <div className="flex items-center gap-3">
        <span>qui</span>
        <div className="w-25 h-13 overflow-hidden rounded-full">
          <Video />
        </div>
        <span>génère</span>
      </div>

      <div>la créativité</div>
    </div>
  );
};

export default HomeHeroText;