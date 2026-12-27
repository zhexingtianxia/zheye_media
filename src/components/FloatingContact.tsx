import React from 'react';
import { QrCode, Phone, Copy, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../data/contact';
import { useContactUI } from './ContactModalContext';

export const FloatingContact = () => {
  const { openQrModal, copyText } = useContactUI();

  return (
    <>
      {/* 桌面端右侧常驻悬浮「联系我们」快捷条 */}
      <aside
        aria-label="快捷联系我们"
        className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/95 shadow-xl backdrop-blur dark:border-white/10 dark:bg-zinc-900/95 lg:flex"
      >
        <button
          type="button"
          onClick={openQrModal}
          className="flex w-16 flex-col items-center gap-1 border-b border-gray-100 bg-[#c82e29] px-1 py-3 text-[11px] font-bold text-white transition-colors hover:bg-[#a6221e] dark:border-white/10"
          title="微信扫码联系我们"
        >
          <QrCode size={18} />
          <span>微信</span>
        </button>

        <a
          href={`tel:${CONTACT_INFO.phoneRaw}`}
          className="flex w-16 flex-col items-center gap-1 border-b border-gray-100 px-1 py-3 text-[11px] font-semibold text-gray-700 transition-colors hover:bg-red-50 hover:text-[#c82e29] dark:border-white/10 dark:text-zinc-300 dark:hover:bg-red-950/40 dark:hover:text-red-400"
          title={`拨打电话 ${CONTACT_INFO.phoneRaw}`}
        >
          <Phone size={17} />
          <span>拨号</span>
        </a>

        <button
          type="button"
          onClick={() => copyText(CONTACT_INFO.phoneRaw, '联系电话')}
          className="flex w-16 flex-col items-center gap-1 border-b border-gray-100 px-1 py-3 text-[11px] font-semibold text-gray-700 transition-colors hover:bg-red-50 hover:text-[#c82e29] dark:border-white/10 dark:text-zinc-300 dark:hover:bg-red-950/40 dark:hover:text-red-400"
          title="一键复制手机号"
        >
          <Copy size={17} />
          <span>复制</span>
        </button>

        <a
          href={CONTACT_INFO.amapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-16 flex-col items-center gap-1 px-1 py-3 text-[11px] font-semibold text-gray-700 transition-colors hover:bg-red-50 hover:text-[#c82e29] dark:text-zinc-300 dark:hover:bg-red-950/40 dark:hover:text-red-400"
          title="高德地图一键导航"
        >
          <Navigation size={17} />
          <span>导航</span>
        </a>
      </aside>

      {/* 移动端底部常驻「联系我们」操作条 */}
      <div
        aria-label="移动端快捷联系我们"
        className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-[1.2fr_1fr_auto] gap-2 border-t border-gray-200 bg-white/95 px-3 py-2.5 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/95 lg:hidden"
      >
        <button
          type="button"
          onClick={openQrModal}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c82e29] px-3 py-2.5 text-sm font-bold text-white shadow-sm active:scale-[0.99]"
        >
          <QrCode size={16} />
          <span>微信联系我们</span>
        </button>
        <a
          href={`tel:${CONTACT_INFO.phoneRaw}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm font-bold text-gray-900 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <Phone size={15} />
          <span>一键拨号</span>
        </a>
        <a
          href={CONTACT_INFO.amapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-gray-100 px-3.5 py-2.5 text-sm font-semibold text-gray-800 dark:bg-zinc-800 dark:text-zinc-100"
          aria-label="高德地图导航"
        >
          <Navigation size={15} />
          <span>导航</span>
        </a>
      </div>
    </>
  );
};
