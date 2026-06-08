import React from 'react';
import { Link } from 'react-router-dom';

const HomeBottomText = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full  flex items-center justify-center gap-4 py-4">
      <Link
        to="/projects"
        className=" hover:border-[#D3FD50] hover:text-[#D3FD50] border-2 text-5xl border-white rounded uppercase px-4 py-2"
      >
        Projects
      </Link>

      <Link
        to="/agence"
        className=" hover:border-[#D3FD50] hover:text-[#D3FD50] border-2 text-5xl border-white rounded uppercase px-4 py-2"
      >
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;