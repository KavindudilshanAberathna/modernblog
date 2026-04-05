import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // පේජ් එකේ ලිපිනය වෙනස් වූ සැණින් ඉහළටම ස්ක්‍රෝල් කරන්න
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // මේ Component එකෙන් UI එකක් පෙන්වන්නේ නැහැ
};

export default ScrollToTop;