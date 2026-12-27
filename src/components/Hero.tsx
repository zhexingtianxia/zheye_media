import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteAsset } from '../sitePath';

export const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 pb-16 pt-28 transition-colors duration-300 dark:bg-zinc-950 lg:pb-24 lg:pt-32"
    >
      {/* 延续原版标志性右侧斜切装饰与柔和光晕 */}
      <div className="absolute right-0 top-0 z-0 hidden h-full w-1/2 translate-x-20 skew-x-[-10deg] bg-[#f0f9ff] transition-colors duration-300 dark:bg-zinc-900 lg:block" />
      <div className="pointer-events-none absolute right-10 top-20 z-0 h-72 w-72 rounded-full bg-slate-900/5 blur-3xl dark:bg-white/5" />
      <div className="pointer-events-none absolute bottom-10 left-10 z-0 h-64 w-64 rounded-full bg-[#c82e29]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 左侧核心宣言 */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200/80 bg-white px-4 py-1.5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
              <span className="h-2 w-2 rounded-sm bg-[#c82e29]" />
              <span className="text-xs font-semibold tracking-wide text-gray-600 dark:text-zinc-300 sm:text-sm">
                官方认证 MCN 机构 · 始于 2019
              </span>
            </div>

            <h1 className="mb-5 font-serif text-4xl font-black leading-[1.15] text-gray-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
              喆也<span className="text-[#c82e29] dark:text-[#dc3a35]">新媒体</span>
              <br />
              创造无限可能
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-600 dark:text-zinc-400 sm:text-lg lg:mx-0">
              立足三门峡，辐射全国。深耕数字内容、直播电商与本地生活全案运营，用爆款短视频、团购直播与 AI 剧情短剧，为您带来看得见的曝光、核销与客资增长。
            </p>

            <div className="flex flex-col justify-center gap-3.5 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#c82e29] px-7 py-3.5 font-serif text-base font-bold text-white shadow-lg shadow-red-900/20 transition-all hover:-translate-y-0.5 hover:bg-[#a6221e]"
              >
                联系我们
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('cases')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-3.5 font-serif text-base font-bold text-gray-900 shadow-sm transition-colors hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-red-400"
              >
                查看真实商家案例
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-gray-200/80 pt-5 text-xs text-gray-500 dark:border-white/10 dark:text-zinc-400 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#c82e29]" />
                抖音 MCN / 直播公会
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#c82e29]" />
                视频号 · B站 · 快手认证
              </span>
            </div>
          </div>

          {/* 右侧：原版微倾斜圆角展示大卡（融合真实商家主页微缩图 + 硬核数据看板，彻底替换假图） */}
          <div className="relative lg:col-span-6">
            <div className="pointer-events-none absolute -left-5 -top-5 hidden h-28 w-28 rounded-2xl bg-[#c82e29]/10 sm:block" />
            <div className="pointer-events-none absolute -bottom-5 -right-5 hidden h-32 w-32 rotate-12 rounded-2xl bg-gray-900/10 dark:bg-white/5 sm:block" />

            <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-white bg-zinc-950 shadow-2xl shadow-slate-900/15 transition-transform duration-500 dark:border-zinc-800 dark:shadow-black/50 lg:-rotate-1 lg:hover:rotate-0">
              <div className="bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-950 p-5 text-white sm:p-6">
                <div className="mb-4 flex items-center justify-between text-xs text-zinc-400">
                  <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">
                    真实服务商家主页与战绩实证
                  </span>
                  <span>均源自真实后台</span>
                </div>

                {/* 3 张真实标杆商家手机主页直观缩略展示 */}
                <div className="mb-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    { src: '/optimized/merchants/thumbs/case.webp', name: '老段·装修精选', stat: '42.3万粉' },
                    { src: '/optimized/merchants/thumbs/case3.webp', name: '金宝烤肉串串', stat: '41.44%转化' },
                    { src: '/optimized/merchants/thumbs/case24.webp', name: '火焱院十碗席', stat: 'AI短剧破圈' },
                  ].map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => scrollTo('cases')}
                      className="group relative overflow-hidden rounded-xl border border-white/15 bg-zinc-900 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <div className="aspect-[9/13] w-full overflow-hidden">
                        <img
                          src={siteAsset(item.src)}
                          alt={item.name}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          loading="eager"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-2">
                        <p className="truncate text-[11px] font-bold text-white">{item.name}</p>
                        <p className="text-[10px] font-semibold text-red-400">{item.stat}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* 核心战绩汇总条 */}
                <div className="grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4 text-center sm:text-left">
                  <div className="rounded-xl bg-white/5 px-3 py-2.5">
                    <div className="font-serif text-lg font-black tabular-nums text-white sm:text-xl">
                      42.3万
                    </div>
                    <div className="text-[11px] text-zinc-400">垂类标杆粉丝</div>
                  </div>
                  <div className="rounded-xl bg-white/5 px-3 py-2.5">
                    <div className="font-serif text-lg font-black tabular-nums text-red-400 sm:text-xl">
                      <span className="font-sans text-sm">¥</span>94,387
                    </div>
                    <div className="text-[11px] text-zinc-400">单周期后台成交</div>
                  </div>
                  <div className="rounded-xl bg-white/5 px-3 py-2.5">
                    <div className="font-serif text-lg font-black tabular-nums text-white sm:text-xl">
                      +3729%
                    </div>
                    <div className="text-[11px] text-zinc-400">核销环比峰值</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
