import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from './CustomCursor';
import PageTransition from './PageTransition';

export default function Layout() {
  const { pathname } = useLocation();
  // The homepage has its own dark design with its own nav and footer
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`${isHome ? '' : 'bg-white'} min-h-screen flex flex-col overflow-x-clip relative selection:bg-[#A7F3D0] selection:text-[#064E3B]`}>
      <PageTransition />
      <CustomCursor />
      {!isHome && <Navbar />}
      <main className="flex-grow">
        <Outlet />
      </main>
      {!isHome && <Footer />}
    </div>
  );
}
