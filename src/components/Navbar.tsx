import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-gray-200/80 bg-white/92 py-3 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/92 dark:shadow-black/30'
          : 'border-transparent bg-white/75 py-3.5 backdrop-blur-sm dark:bg-zinc-950/75'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex-shrink-0 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Logo />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-6 lg:flex">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-[#c82e29] dark:text-zinc-300 dark:hover:text-red-400"
            >
              首页
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cases')}
              className="text-sm font-semibold text-gray-900 transition-colors hover:text-[#c82e29] dark:text-zinc-100 dark:hover:text-red-400"
            >
              成功案例
            </button>
            <Link
              to="/cases"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-[#c82e29] dark:text-zinc-300 dark:hover:text-red-400"
            >
              全部档案
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-[#c82e29] dark:text-zinc-300 dark:hover:text-red-400"
            >
              业务领域
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-[#c82e29] dark:text-zinc-300 dark:hover:text-red-400"
            >
              关于我们
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="rounded-lg bg-[#c82e29] px-5 py-2 font-serif text-sm font-bold text-white shadow-md shadow-red-900/20 transition-all hover:-translate-y-0.5 hover:bg-[#a6221e]"
            >
              联系我们
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-gray-900 focus:outline-none dark:text-zinc-100"
              aria-label={isOpen ? '关闭导航菜单' : '打开导航菜单'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute w-full overflow-hidden border-t border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-zinc-950 lg:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-3">
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-gray-800 hover:bg-red-50 hover:text-[#c82e29] dark:text-zinc-200 dark:hover:bg-red-950/30"
              >
                首页
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('cases')}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-semibold text-gray-900 hover:bg-red-50 hover:text-[#c82e29] dark:text-zinc-100 dark:hover:bg-red-950/30"
              >
                成功案例（真实商家主页）
              </button>
              <Link
                to="/cases"
                onClick={() => setIsOpen(false)}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-gray-800 hover:bg-red-50 hover:text-[#c82e29] dark:text-zinc-200 dark:hover:bg-red-950/30"
              >
                全部战绩档案
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-gray-800 hover:bg-red-50 hover:text-[#c82e29] dark:text-zinc-200 dark:hover:bg-red-950/30"
              >
                业务领域
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-gray-800 hover:bg-red-50 hover:text-[#c82e29] dark:text-zinc-200 dark:hover:bg-red-950/30"
              >
                关于我们
              </button>
              <div className="px-2 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="block w-full rounded-xl bg-[#c82e29] px-5 py-3 text-center font-serif text-base font-bold text-white shadow-lg shadow-red-900/20 hover:bg-[#a6221e]"
                >
                  联系我们
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
