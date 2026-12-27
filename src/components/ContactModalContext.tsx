import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { X, Phone, Copy } from 'lucide-react';
import { CONTACT_INFO } from '../data/contact';
import { siteAsset } from '../sitePath';

interface ContactUIContextValue {
  openQrModal: () => void;
  copyText: (value: string, label: string) => void;
}

const ContactUIContext = createContext<ContactUIContextValue>({
  openQrModal: () => {},
  copyText: () => {},
});

export const useContactUI = () => useContext(ContactUIContext);

export const ContactUIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [qrOpen, setQrOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const copyText = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement('input');
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
      }
      showToast(`已复制${label}：${value}`);
    },
    [showToast]
  );

  return (
    <ContactUIContext.Provider value={{ openQrModal: () => setQrOpen(true), copyText }}>
      {children}

      {/* 高清微信二维码放大弹窗 */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setQrOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="微信扫码联系我们"
        >
          <div
            className="relative w-full max-w-sm rounded-3xl border border-gray-200 bg-white p-7 text-center shadow-2xl dark:border-white/10 dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-[#c82e29] hover:text-white dark:bg-zinc-800 dark:text-zinc-300"
              aria-label="关闭二维码弹窗"
            >
              <X size={18} />
            </button>

            <h3 className="font-serif text-2xl font-black text-gray-900 dark:text-zinc-50">
              微信扫码联系我们
            </h3>
            <p className="mt-1.5 text-sm text-gray-500 dark:text-zinc-400">
              手机长按保存或微信扫一扫，获取合作方案
            </p>

            <div className="mx-auto my-5 inline-block rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
              <img
                src={siteAsset(CONTACT_INFO.wechatQrPath)}
                alt="喆也传媒微信二维码"
                className="h-56 w-56 rounded-xl object-contain"
              />
            </div>

            <p className="font-serif text-lg font-black text-gray-900 tabular-nums dark:text-zinc-100">
              电话 / 微信：{CONTACT_INFO.phoneDisplay}
            </p>

            <div className="mt-4 flex justify-center gap-2.5">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#c82e29] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a6221e]"
              >
                <Phone size={15} />
                一键拨号
              </a>
              <button
                type="button"
                onClick={() => copyText(CONTACT_INFO.phoneRaw, '联系电话')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100"
              >
                <Copy size={15} />
                复制号码
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 全局 Toast 提示 */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xl transition-all duration-200 dark:bg-zinc-100 dark:text-zinc-950 sm:bottom-8 ${
          toastMsg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        {toastMsg}
      </div>
    </ContactUIContext.Provider>
  );
};
