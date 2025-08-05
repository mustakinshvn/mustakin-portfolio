import {React} from 'react';
import useScrollTo from '../../hooks/useScrollTo';

const Header = ({ activeSection }) => {
  const scrollTo = useScrollTo();

  const navItems = ['About', 'Education', 'Skills', 'Projects', 'Leadership'];

  return (
    <header className="bg-gray-800 bg-opacity-80 backdrop-blur-md text-white fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold cursor-pointer" onClick={() => scrollTo('hero')}>
          Mustakin
        </div>
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.toLowerCase());
              }}
              className={`hover:text-cyan-400 transition-colors duration-300 ${
                activeSection === item.toLowerCase() ? 'text-cyan-400' : ''
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;