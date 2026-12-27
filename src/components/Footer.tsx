import React from 'react';
import { Logo } from './Logo';
import { Phone, Copy, MapPin, Navigation, ZoomIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../data/contact';
import { siteAsset } from '../sitePath';
import { useContactUI } from './ContactModalContext';

export const Footer = () => {
  const { openQrModal, copyText } = useContactUI();

  return (
    <footer
      id="contact"
      className="border-t border-gray-200 bg-slate-50 pb-24 pt-16 transition-colors duration-300 dark:border-white/10 dark:bg-zinc-950 lg:pb-12 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 font-serif text-xs font-bold uppercase tracking-wider text-[#c82e29] sm:text-sm">
              联系我们 Contact Us
            </p>
            <h2 className="font-serif text-2xl font-black text-gray-900 dark:text-zinc-50 sm:text-3xl">
              欢迎随时联系我们，洽谈合作与账号诊断
            </h2>
          </div>
          <Link
            to="/cases"
            className="text-sm font-semibold text-[#c82e29] hover:underline dark:text-red-400"
          >
            浏览全部合作案例档案 →
          </Link>
        </div>

        {/* 高质感商务联系卡片 */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-md transition-colors duration-300 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/40 sm:p-9 lg:grid-cols-12 lg:gap-10">
          {/* 左栏：品牌介绍与认证 */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <Logo showText={false} />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
              {CONTACT_INFO.companyName}成立于 {CONTACT_INFO.foundedYear} 年，立足三门峡、辐射全国。无论您需要门店团购增量、直播代运营、短视频孵化还是 AI 剧情短剧获客，欢迎直接扫码或致电联系我们。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {CONTACT_INFO.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded-lg border border-gray-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-gray-600 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* 中栏：真实微信二维码直显 + 点击放大 */}
          <div className="flex flex-col items-center border-y border-gray-200/80 py-6 text-center dark:border-white/10 lg:col-span-3 lg:border-x lg:border-y-0 lg:px-6 lg:py-2">
            <button
              type="button"
              onClick={openQrModal}
              className="group relative mb-3 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2.5 shadow-sm transition-transform hover:scale-[1.03] hover:border-[#c82e29]"
              aria-label="点击放大微信二维码"
            >
              <img
                src={siteAsset(CONTACT_INFO.wechatQrPath)}
                alt="喆也传媒联系我们微信二维码"
                className="h-44 w-44 rounded-xl object-contain"
                loading="eager"
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn size={11} /> 放大
              </span>
            </button>
            <p className="text-sm font-bold text-gray-900 dark:text-zinc-100">微信扫码 · 联系我们</p>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">点击放大高清二维码</p>
          </div>

          {/* 右栏：电话一键拨号/复制 + 公司地址高德导航/复制 */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border-b border-gray-200/80 pb-5 dark:border-white/10">
              <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                商务咨询电话（微信同号）
              </p>
              <p className="mt-1 font-serif text-2xl font-black tabular-nums text-gray-900 dark:text-zinc-50 sm:text-3xl">
                {CONTACT_INFO.phoneDisplay}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#c82e29] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#a6221e]"
                >
                  <Phone size={15} />
                  一键拨号
                </a>
                <button
                  type="button"
                  onClick={() => copyText(CONTACT_INFO.phoneRaw, '联系电话')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <Copy size={15} />
                  复制号码
                </button>
              </div>
            </div>

            <div>
              <p className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-zinc-400">
                <MapPin size={13} className="text-[#c82e29]" />
                公司地址（欢迎到公司面谈）
              </p>
              <p className="mt-1 text-base font-bold text-gray-900 dark:text-zinc-100">
                {CONTACT_INFO.address}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={CONTACT_INFO.amapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#c82e29] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#a6221e]"
                >
                  <Navigation size={15} />
                  高德地图一键导航
                </a>
                <button
                  type="button"
                  onClick={() => copyText(CONTACT_INFO.address, '公司地址')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <Copy size={15} />
                  复制地址
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-200/80 pt-6 text-xs text-gray-500 dark:border-white/10 dark:text-zinc-500 sm:flex-row">
          <p>&copy; 2026 {CONTACT_INFO.companyName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-[#c82e29]">
              首页
            </Link>
            <Link to="/cases" className="hover:text-[#c82e29]">
              成功案例
            </Link>
            <Link to="/contact" className="hover:text-[#c82e29]">
              联系我们
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
