import React from 'react';
import { Award, TrendingUp } from 'lucide-react';
import { siteAsset } from '../sitePath';

export const About = () => {
  return (
    <section
      id="about"
      className="border-t border-gray-200/70 bg-white py-16 transition-colors duration-300 dark:border-white/10 dark:bg-zinc-900 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* 左侧：用真实服务商家与后台成果图拼贴替换外网假图 */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-gray-100 shadow-md dark:border-white/10 dark:bg-zinc-800">
                <img
                  src={siteAsset('/optimized/merchants/thumbs/case13.webp')}
                  alt="金玫瑰大酒店官方号合作实景"
                  className="aspect-[9/12] w-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200/80 bg-gray-100 shadow-md dark:border-white/10 dark:bg-zinc-800">
                <img
                  src={siteAsset('/optimized/merchants/thumbs/case22.webp')}
                  alt="华硕电脑三门峡六峰路店合作实景"
                  className="aspect-[9/12] w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-gray-200 bg-white/95 px-6 py-4 text-center shadow-xl backdrop-blur dark:border-white/15 dark:bg-zinc-950/95">
                <p className="font-serif text-3xl font-black text-[#c82e29] sm:text-4xl">2019</p>
                <p className="mt-1 text-xs font-bold tracking-wider text-gray-500 dark:text-zinc-400">
                  成立于三门峡 · 深耕 7 年
                </p>
              </div>
            </div>
          </div>

          {/* 右侧：品牌资历介绍 */}
          <div className="order-1 lg:order-2">
            <p className="mb-2 font-serif text-xs font-bold uppercase tracking-wider text-[#c82e29] sm:text-sm">
              关于我们 About Us
            </p>
            <h2 className="mb-5 font-serif text-3xl font-black leading-tight text-gray-900 dark:text-zinc-50 sm:text-4xl">
              豫西地区新媒体行业的
              <br className="hidden sm:block" />
              实战标杆企业
            </h2>

            <p className="mb-4 text-base leading-relaxed text-gray-600 dark:text-zinc-400 sm:text-lg">
              河南喆也文化传媒有限公司成立于 2019 年，是立足三门峡、辐射全国的新媒体综合服务机构。
            </p>
            <p className="mb-8 text-base leading-relaxed text-gray-600 dark:text-zinc-400 sm:text-lg">
              我们是抖音官方认证的 MCN 机构与直播公会，并获得 Bilibili、微信视频号、快手等多家主流平台官方机构认证。长期扎根本地实体与垂类赛道，用可核验的播放、成交、核销与客资数据说话。
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-gray-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-zinc-950">
                <div className="shrink-0 rounded-xl bg-red-50 p-2.5 text-[#c82e29] dark:bg-red-950/40 dark:text-red-400">
                  <Award size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-zinc-100">四大平台官方认证</h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">
                    抖音 MCN / 直播公会 · 视频号 · B站 · 快手
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-2xl border border-gray-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-zinc-950">
                <div className="shrink-0 rounded-xl bg-gray-200/70 p-2.5 text-gray-900 dark:bg-zinc-800 dark:text-zinc-100">
                  <TrendingUp size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-zinc-100">实战成果可核验</h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">
                    26+ 合作商家主页实拍与真实后台数据
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
