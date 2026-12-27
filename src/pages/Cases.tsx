import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingContact } from '../components/FloatingContact';
import { CaseGallery } from '../components/CaseGallery';
import { EVIDENCE_ARCHIVES } from '../data/cases';
import { siteAsset } from '../sitePath';

export const Cases = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50 font-sans text-gray-900 antialiased selection:bg-[#c82e29] selection:text-white transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* 顶部 6 大数据档案入口 */}
        <section className="relative overflow-hidden py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-[#c82e29] dark:text-zinc-400"
            >
              <ArrowLeft size={16} /> 返回首页
            </Link>

            <div className="mb-10">
              <p className="mb-2 font-serif text-xs font-bold uppercase tracking-wider text-[#c82e29] sm:text-sm">
                全维度实证档案 Archives
              </p>
              <h1 className="font-serif text-3xl font-black text-gray-900 dark:text-zinc-50 sm:text-5xl">
                成功<span className="text-[#c82e29]">案例</span>全库
              </h1>
              <p className="mt-3 max-w-2xl text-base text-gray-600 dark:text-zinc-400">
                涵盖 6 大真实数据实证档案（商家主页 / 直播数据大屏 / 客资询单 / 后台核销 / 直播人气 / 爆款作品）及全部 26 家合作商家主页直览。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {EVIDENCE_ARCHIVES.map((item) => (
                <Link
                  key={item.id}
                  to={`/cases/${item.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c82e29]/40 hover:shadow-xl dark:border-white/10 dark:bg-zinc-900 dark:hover:shadow-black/50"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-zinc-800">
                    <img
                      src={siteAsset(item.coverThumb)}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent p-3">
                      <span className="rounded-full bg-white/90 px-3 py-0.5 text-xs font-bold text-[#c82e29] dark:bg-zinc-950/90">
                        {item.tag}
                      </span>
                      <span className="rounded-full bg-[#c82e29] px-3 py-0.5 text-xs font-bold text-white">
                        {item.metricBadge}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="font-serif text-xl font-black text-gray-900 transition-colors group-hover:text-[#c82e29] dark:text-zinc-100">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs font-semibold dark:border-white/10">
                      <span className="text-gray-400 dark:text-zinc-500">
                        共 {item.items.length} 张高清实证
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#c82e29] dark:text-red-400">
                        进入档案 <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 下方完整 26 家真实商家主页展厅 */}
        <CaseGallery showAllByDefault hideArchiveLink />
      </main>

      <Footer />
      <FloatingContact />
    </div>
  );
};
