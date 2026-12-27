import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingContact } from '../components/FloatingContact';
import { EVIDENCE_ARCHIVES } from '../data/cases';
import { siteAsset } from '../sitePath';

export const CaseDetail = () => {
  const { id } = useParams();
  const archive = EVIDENCE_ARCHIVES.find((a) => a.id === id);
  const [previewIndex, setPreviewIndex] = useState<number>(-1);

  useEffect(() => {
    window.scrollTo(0, 0);
    setPreviewIndex(-1);
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!archive || previewIndex < 0) return;
      if (e.key === 'Escape') {
        setPreviewIndex(-1);
      } else if (e.key === 'ArrowLeft') {
        setPreviewIndex((prev) => (prev > 0 ? prev - 1 : archive.items.length - 1));
      } else if (e.key === 'ArrowRight') {
        setPreviewIndex((prev) => (prev < archive.items.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [archive, previewIndex]);

  useEffect(() => {
    document.body.style.overflow = previewIndex >= 0 ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [previewIndex]);

  if (!archive) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-gray-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Navbar />
        <main className="flex-grow px-4 pb-20 pt-32 text-center">
          <h1 className="mb-4 font-serif text-2xl font-bold">案例档案未找到</h1>
          <Link to="/cases" className="text-[#c82e29] hover:underline">
            返回成功案例全库
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const currentPreview = previewIndex >= 0 ? archive.items[previewIndex] : null;
  const gridCols =
    archive.aspect === 'landscape'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5';
  const aspectClass = archive.aspect === 'landscape' ? 'aspect-[16/9]' : 'aspect-[9/15]';

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50 font-sans text-gray-900 antialiased selection:bg-[#c82e29] selection:text-white transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />

      <main className="flex-grow pb-16 pt-28">
        <div className="mx-auto mb-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-zinc-400">
            <Link
              to="/cases"
              className="inline-flex items-center gap-1 font-medium hover:text-[#c82e29]"
            >
              <ArrowLeft size={16} /> 返回全部档案
            </Link>
            <span className="text-gray-300 dark:text-zinc-700">|</span>
            <Link to="/" className="hover:text-[#c82e29]">
              首页
            </Link>
            <span>/</span>
            <span className="font-semibold text-gray-900 dark:text-zinc-100">{archive.title}</span>
          </div>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#c82e29] px-3 py-1 text-xs font-bold text-white">
                {archive.tag} · {archive.metricBadge}
              </span>
              <h1 className="mt-3 font-serif text-3xl font-black text-gray-900 dark:text-zinc-50 sm:text-4xl">
                {archive.title}
              </h1>
              <p className="mt-2 max-w-2xl text-base text-gray-600 dark:text-zinc-400">
                {archive.summary}
              </p>
            </div>
            <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">
              共 {archive.items.length} 张高清实证 · 点击查看大图
            </p>
          </div>
        </div>

        {/* 高清 WebP 缩略图墙 */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className={`grid ${gridCols} gap-3.5 sm:gap-4`}>
            {archive.items.map((item, idx) => (
              <button
                key={item.thumb}
                type="button"
                onClick={() => setPreviewIndex(idx)}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c82e29]/40 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900"
              >
                <div className={`${aspectClass} w-full overflow-hidden bg-slate-100 dark:bg-zinc-800`}>
                  <img
                    src={siteAsset(item.thumb)}
                    alt={item.label}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <span className="truncate text-xs font-semibold text-gray-800 dark:text-zinc-200">
                    {item.label}
                  </span>
                  {item.douyinUrl && (
                    <ExternalLink size={12} className="shrink-0 text-[#c82e29]" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingContact />

      {/* 修复后的高质量居中灯箱（不再全宽糊脸拉伸，且显式提供抖音直达按钮） */}
      {currentPreview && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={() => setPreviewIndex(-1)}
          role="dialog"
          aria-modal="true"
        >
          {/* 顶部工具栏 */}
          <div
            className="mb-3 flex w-full max-w-4xl items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="truncate text-sm font-semibold">
              {currentPreview.label}
              <span className="ml-2 text-xs text-zinc-400 tabular-nums">
                ({previewIndex + 1} / {archive.items.length})
              </span>
            </div>
            <div className="flex items-center gap-2">
              {currentPreview.douyinUrl && (
                <a
                  href={currentPreview.douyinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#c82e29] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#a6221e]"
                >
                  打开抖音主页 <ExternalLink size={13} />
                </a>
              )}
              <button
                type="button"
                onClick={() => setPreviewIndex(-1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="关闭预览"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* 居中高清大图（适配长图滚动与横屏完整显示） */}
          <div
            className="relative flex max-h-[82vh] w-full max-w-4xl items-start justify-center overflow-y-auto rounded-2xl bg-zinc-950/70 p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={siteAsset(currentPreview.full)}
              alt={currentPreview.label}
              className={
                archive.aspect === 'landscape'
                  ? 'max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl'
                  : 'h-auto w-auto max-w-full rounded-xl shadow-2xl sm:max-w-[440px]'
              }
            />
          </div>

          {/* 左右切换 */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIndex((prev) => (prev > 0 ? prev - 1 : archive.items.length - 1));
            }}
            className="fixed left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/25 sm:block"
            aria-label="上一张"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIndex((prev) => (prev < archive.items.length - 1 ? prev + 1 : 0));
            }}
            className="fixed right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/25 sm:block"
            aria-label="下一张"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
};
