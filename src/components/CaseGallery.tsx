import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, X, ChevronDown, ChevronUp, ZoomIn } from 'lucide-react';
import { INDUSTRY_TABS, IndustryKey, MERCHANT_CASES, MerchantCase } from '../data/cases';
import { siteAsset } from '../sitePath';

interface CaseGalleryProps {
  showAllByDefault?: boolean;
  hideArchiveLink?: boolean;
}

export const CaseGallery: React.FC<CaseGalleryProps> = ({
  showAllByDefault = false,
  hideArchiveLink = false,
}) => {
  const [activeIndustry, setActiveIndustry] = useState<IndustryKey>('all');
  const [expanded, setExpanded] = useState(showAllByDefault);
  const [selectedCase, setSelectedCase] = useState<MerchantCase | null>(null);
  const [activeProofIndex, setActiveProofIndex] = useState(0);

  const filtered =
    activeIndustry === 'all'
      ? MERCHANT_CASES
      : MERCHANT_CASES.filter((item) => item.industry === activeIndustry);

  const visibleCases =
    activeIndustry === 'all' && !expanded ? filtered.slice(0, 9) : filtered;

  const openCase = (item: MerchantCase) => {
    setSelectedCase(item);
    setActiveProofIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedCase ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedCase]);

  const modalProofs = selectedCase
    ? [
        { label: '抖音商家主页实拍', src: selectedCase.full },
        ...(selectedCase.extraProofs ?? []),
      ]
    : [];

  return (
    <section
      id="cases"
      className="border-t border-gray-200/70 bg-white py-16 transition-colors duration-300 dark:border-white/10 dark:bg-zinc-900 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 标题 + 行业筛选 */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 font-serif text-xs font-bold uppercase tracking-wider text-[#c82e29] sm:text-sm">
              成功案例 Case Studies
            </p>
            <h2 className="font-serif text-3xl font-black text-gray-900 dark:text-zinc-50 sm:text-4xl">
              真实合作商家主页展厅
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-zinc-400 sm:text-base">
              直接呈现 26 家真实合作商家抖音主页实拍，按行业一键筛选，点击任意商家可查看高清主页长图、数据战绩拆解及直达抖音主页。
            </p>
          </div>

          <div
            className="flex shrink-0 flex-wrap gap-1 rounded-2xl border border-gray-200/90 bg-slate-100/80 p-1.5 dark:border-white/10 dark:bg-zinc-950"
            role="tablist"
            aria-label="按行业筛选商家案例"
          >
            {INDUSTRY_TABS.map((tab) => {
              const active = activeIndustry === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndustry(tab.key)}
                  className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-all sm:text-[13px] ${
                    active
                      ? 'bg-[#c82e29] text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 商家真实主页手机竖屏画廊网格 */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => openCase(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openCase(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`查看 ${item.name} 主页实拍与案例拆解`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c82e29]/40 hover:shadow-xl dark:border-white/10 dark:bg-zinc-950 dark:hover:shadow-black/50"
            >
              {/* 真实商家主页竖屏预览框 */}
              <div className="relative bg-slate-100 p-3 pb-0 dark:bg-zinc-900">
                <div className="relative overflow-hidden rounded-t-2xl border border-b-0 border-gray-200/80 bg-zinc-900 shadow-inner dark:border-white/10">
                  <div className="aspect-[9/12.5] w-full overflow-hidden">
                      <img
                        src={siteAsset(item.thumb)}
                        alt={`${item.name} 抖音主页截图`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        loading={idx < 9 ? 'eager' : 'lazy'}
                        decoding="sync"
                      />
                  </div>

                  {/* 顶部悬浮微标签（不遮挡头像与粉丝数据） */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/65 via-black/25 to-transparent px-3 pb-5 pt-2.5">
                    <span className="rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {item.industryLabel}
                    </span>
                    <span className="rounded-full bg-[#c82e29] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                      {item.badgeStat}
                    </span>
                  </div>

                  {/* 悬停放大提示 */}
                  <div className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <ZoomIn size={12} /> 看高清主页
                  </div>
                </div>
              </div>

              {/* 底部战绩信息与拆解入口 */}
              <div className="flex flex-1 flex-col justify-between gap-3.5 p-5">
                <div>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <h3 className="truncate font-serif text-lg font-black text-gray-900 transition-colors group-hover:text-[#c82e29] dark:text-zinc-100">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-gray-400 dark:text-zinc-500">
                      {item.serviceType}
                    </span>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3.5 dark:border-white/10">
                  <div className="font-serif text-base font-black tabular-nums text-gray-900 dark:text-zinc-100">
                    {item.headlineStat}
                    <span className="ml-1.5 font-sans text-xs font-normal text-gray-500 dark:text-zinc-400">
                      {item.headlineUnit}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c82e29] dark:text-red-400">
                    查看拆解 <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 展开更多 / 跳转全部 6 大数据档案 */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          {activeIndustry === 'all' && filtered.length > 9 && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-800 shadow-sm transition-colors hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-100"
            >
              {expanded ? (
                <>
                  收起部分商家 <ChevronUp size={16} />
                </>
              ) : (
                <>
                  展开全部 {filtered.length} 家合作商家主页 <ChevronDown size={16} />
                </>
              )}
            </button>
          )}

          {!hideArchiveLink && (
            <Link
              to="/cases"
              className="inline-flex items-center gap-2 rounded-xl bg-[#c82e29] px-6 py-3 font-serif text-sm font-bold text-white shadow-md shadow-red-900/20 transition-colors hover:bg-[#a6221e]"
            >
              查看 6 大战绩数据档案（直播大屏 / 后台核销 / 爆款）
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* 商家主页高清大图 + 案例数据拆解弹窗 */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedCase(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="caseModalTitle"
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-zinc-900 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-[#c82e29] lg:bg-gray-100 lg:text-gray-700 lg:dark:bg-zinc-800 lg:dark:text-zinc-200"
              aria-label="关闭案例详情"
            >
              <X size={18} />
            </button>

            {/* 左侧：高清真实商家主页截图与相关实证图切换 */}
            <div className="flex flex-col bg-zinc-950 p-4 sm:p-6 lg:col-span-6">
              {modalProofs.length > 1 && (
                <div className="mb-3 flex flex-wrap gap-2 pr-10 lg:pr-0">
                  {modalProofs.map((proof, idx) => (
                    <button
                      key={proof.label}
                      type="button"
                      onClick={() => setActiveProofIndex(idx)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        activeProofIndex === idx
                          ? 'bg-[#c82e29] text-white'
                          : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                      }`}
                    >
                      {proof.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex max-h-[42vh] flex-1 items-start justify-center overflow-y-auto rounded-2xl bg-zinc-900/90 p-2 lg:max-h-[72vh]">
                <img
                  src={siteAsset(modalProofs[activeProofIndex]?.src || selectedCase.full)}
                  alt={selectedCase.name}
                  className="h-auto max-w-full rounded-xl object-contain shadow-lg"
                />
              </div>
              <p className="mt-2.5 text-center text-xs text-zinc-400">
                可上下滚动浏览完整高清截图
              </p>
            </div>

            {/* 右侧：数据战绩 + 痛点与打法拆解 + 转化动作 */}
            <div className="flex max-h-[46vh] flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:col-span-6 lg:max-h-[90vh]">
              <div>
                <p className="mb-1.5 font-serif text-xs font-bold uppercase tracking-wider text-[#c82e29]">
                  {selectedCase.industryLabel} · {selectedCase.serviceType}
                </p>
                <h3
                  id="caseModalTitle"
                  className="pr-8 font-serif text-2xl font-black text-gray-900 dark:text-zinc-50 sm:text-3xl"
                >
                  {selectedCase.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                  {selectedCase.summary}
                </p>

                {/* 3 项核心战绩卡 */}
                <div className="my-6 grid grid-cols-3 gap-3">
                  {selectedCase.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-gray-200/80 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-zinc-950"
                    >
                      <div
                        className={`font-serif text-lg font-black tabular-nums sm:text-xl ${
                          m.highlight
                            ? 'text-[#c82e29] dark:text-red-400'
                            : 'text-gray-900 dark:text-zinc-100'
                        }`}
                      >
                        {m.value}
                      </div>
                      <div className="mt-1 text-xs text-gray-500 dark:text-zinc-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 背景与打法 */}
                <div className="space-y-4">
                  <div className="rounded-2xl border border-gray-100 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-zinc-950/60">
                    <h4 className="mb-1 text-sm font-bold text-gray-900 dark:text-zinc-100">
                      商家痛点与背景
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                      {selectedCase.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-zinc-950/60">
                    <h4 className="mb-1 text-sm font-bold text-gray-900 dark:text-zinc-100">
                      喆也落地打法
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                      {selectedCase.strategy}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200/80 pt-5 dark:border-white/10">
                {selectedCase.douyinUrl ? (
                  <a
                    href={selectedCase.douyinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-[#c82e29] hover:text-[#c82e29] dark:border-white/15 dark:text-zinc-200"
                  >
                    打开该账号抖音主页 <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="text-xs text-gray-400 dark:text-zinc-500">
                    真实合作商家留档实拍
                  </span>
                )}

                <a
                  href="#contact"
                  onClick={() => {
                    setSelectedCase(null);
                    setTimeout(() => {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }, 80);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#c82e29] px-5 py-2.5 font-serif text-sm font-bold text-white shadow-md shadow-red-900/20 transition-colors hover:bg-[#a6221e]"
                >
                  咨询同类方案 · 联系我们
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
