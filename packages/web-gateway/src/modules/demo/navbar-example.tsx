import { useEffect, useState } from 'react';
import { Box } from './scroll-animation';

const ScrollHideNavbar = () => {
  const [prevScrollPos, setPrevScrollPos] = useState<number>(0);
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  return (
    <div>
      <div className={`fixed flex z-[9999]  w-full bg-black transition-all duration-300 ease-in-out ${visible ? 'top-0' : '-top-20'}`}>
        <a href="#home" className="block p-4 text-white hover:bg-gray-300 hover:text-black">Home</a>
        <a href="#news" className="block p-4 text-white hover:bg-gray-300 hover:text-black">News</a>
        <a href="#contact" className="block p-4 text-white hover:bg-gray-300 hover:text-black">Contact</a>
      </div>

      <div className="p-4 pt-20">
        {/* Your content here */}
        <Box />
        <Box />
        <Box />
        <Box />
      </div>
    </div>
  );
};

export default ScrollHideNavbar;
