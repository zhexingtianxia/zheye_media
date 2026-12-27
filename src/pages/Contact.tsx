import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Copy, Navigation, MapPin } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingContact } from '../components/FloatingContact';
import { CONTACT_INFO } from '../data/contact';
import { siteAsset } from '../sitePath';
import { useContactUI } from '../components/ContactModalContext';

export const Contact = () => {
  const { openQrModal, copyText } = useContactUI();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50 font-sans text-gray-900 antialiased selection:bg-[#c82e29] selection:text-white transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />

      <main className="relative flex flex-grow items-center justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute right-10 top-20 h-72 w-72 rounded-full bg-slate-900/5 blur-3xl dark:bg-white/5" />
        <div className="pointer-events-none absolute bottom-10 left-10 h-64 w-64 rounded-full bg-[#c82e29]/10 blur-3xl" />

        <div className="relative z-10 w-full max-w-xl rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-xl dark:border-white/10 dark:bg-zinc-900 sm:p-10">
          <div className="mb-6 flex justify-start">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-[#c82e29] dark:text-zinc-400"
            >
              <ArrowLeft size={16} /> 返回首页
            </Link>
          </div>

          <h1 className="font-serif text-3xl font-black text-gray-900 dark:text-zinc-50">
            联系我们
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
            微信扫码、电话直联或一键导航到公司面谈合作
          </p>

          <button
            type="button"
            onClick={openQrModal}
            className="mx-auto my-6 inline-block rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-transform hover:scale-[1.02] hover:border-[#c82e29]"
            aria-label="放大微信二维码"
          >
            <img
              src={siteAsset(CONTACT_INFO.wechatQrPath)}
              alt="喆也传媒微信二维码"
              className="h-56 w-56 rounded-xl object-contain"
            />
          </button>

          <div className="space-y-4 rounded-2xl border border-gray-100 bg-slate-50 p-5 text-left dark:border-white/10 dark:bg-zinc-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs text-gray-500 dark:text-zinc-400">商务电话（微信同号）</p>
                <p className="font-serif text-xl font-black tabular-nums text-gray-900 dark:text-zinc-100">
                  {CONTACT_INFO.phoneDisplay}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#c82e29] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#a6221e]"
                >
                  <Phone size={14} /> 拨号
                </a>
                <button
                  type="button"
                  onClick={() => copyText(CONTACT_INFO.phoneRaw, '联系电话')}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <Copy size={14} /> 复制
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200/80 pt-4 dark:border-white/10">
              <p className="flex items-center gap-1 text-xs text-gray-500 dark:text-zinc-400">
                <MapPin size={13} className="text-[#c82e29]" /> 公司地址
              </p>
              <p className="mt-1 text-sm font-bold text-gray-900 dark:text-zinc-100">
                {CONTACT_INFO.address}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={CONTACT_INFO.amapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#c82e29] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#a6221e]"
                >
                  <Navigation size={14} /> 高德地图导航
                </a>
                <button
                  type="button"
                  onClick={() => copyText(CONTACT_INFO.address, '公司地址')}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <Copy size={14} /> 复制地址
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingContact />
    </div>
  );
};
