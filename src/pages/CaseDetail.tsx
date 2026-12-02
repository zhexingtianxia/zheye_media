import { siteAsset } from '../sitePath';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';

// 抖音账号运营案例的主页链接，以案例图片序号（从 1 开始）对应。
// 未配置链接的图片只提供全屏预览，不执行跳转。
const douyinProfileLinks: Record<number, string> = {
  1: "https://www.douyin.com/user/MS4wLjABAAAA7uLwTFczeEYyh8MABTvUHsLwMXC7zv1WEJyFQCIGXLk?from_tab_name=main",
  2: "https://www.douyin.com/user/MS4wLjABAAAA-oCpnuNdFVd_hU0MoHDnjMK9Jb7XvB5lB_YkgCVcnNvJQUe9FGZTVHa9JWVIWvLt?from_tab_name=main",
  3: "https://www.douyin.com/user/MS4wLjABAAAAiUO3qGlKpTWughYOXMQrNC9ewQN9eujJevhxXENWJ_SSYVYgiEZ1TNCXjnv2fERL?from_tab_name=main",
  5: "https://www.douyin.com/user/MS4wLjABAAAAFFPegjU0f7TdaDaempSvTjjlkph-qDfJKrU9FFqMYvz-2CJvx5jqlTf7dJ2aYamB?from_tab_name=main",
  7: "https://www.douyin.com/user/MS4wLjABAAAA_NcwZtLBZAFUY8u0fIxcc5-Xc1eOkQFHXg4sigZqAMfCg8aWAIBlxFA3CWYkFxrO?from_tab_name=main",
  8: "https://www.douyin.com/user/MS4wLjABAAAA-B57de3wgvzPL4KK5J3gcxkDp9GUhtpFOwHg7SmlsTY?from_tab_name=main",
  9: "https://www.douyin.com/user/MS4wLjABAAAA8tPS75jouocRzeSLatW28kCq4LactQQEkgArzJ6eCoan8pUnuUGh3U-IJ7zcHuOk?from_tab_name=main",
  11: "https://www.douyin.com/user/MS4wLjABAAAAUjnVcIkVKAGfPTTwBQ-chHLdrXEuK4WShoQi4sRkNMo?from_tab_name=main",
  13: "https://www.douyin.com/user/MS4wLjABAAAAcLi0o0GKTZUJi84q1qHPXheUXeQS60lrnAjd4bcJIx9Cn3yqxO07hh-dtogeriPz?from_tab_name=main",
  14: "https://www.douyin.com/user/MS4wLjABAAAAlvMWEDHGnUQ6NkXCNs2OimaEnN0QnwJXUXlVdclgdl4?from_tab_name=main",
  15: "https://www.douyin.com/user/MS4wLjABAAAAoy5p7Y0FfQAC9r3mCoY6t78I6tRLj4SL2syXoJbuYl0GhAkEsJuBWR5mCLlI7O9o?from_tab_name=main",
  16: "https://www.douyin.com/user/MS4wLjABAAAAA4oQkWAwSDD5GRVwZcTTdBOG4l_34Zk81-ENRqsUXo87bBzA4optV0AWN7UMQ_JS?from_tab_name=main",
  17: "https://www.douyin.com/user/MS4wLjABAAAAL2AM7yR5mrdSOfZBzf1XVMUPY5U76IfgYXGYu-97Ok9hFtn0XSzalxGI31l0qIbd?from_tab_name=main",
  18: "https://www.douyin.com/user/MS4wLjABAAAAqE1lsZWrO9v_7HSuRg7k9Xv0OuetRwIrzVLobgRGMxgSv0UXij52DdNLb4ou-9fB?from_tab_name=main",
  19: "https://www.douyin.com/user/MS4wLjABAAAAv7qIdppLUxnIgbq3apS_KBQTU2xwUUoq2Xqccijcz7ujlyae9clXEEjoWxHGSfkm?from_tab_name=main",
  20: "https://www.douyin.com/user/MS4wLjABAAAAHyf0rxEqGifQm7techMvTQiOuaaWO2Qimb_47xQH6CvNunxMJu_6VlshNVW6Mz_H?from_tab_name=main",
  22: "https://www.douyin.com/user/MS4wLjABAAAA__gEg5aIjSMMQT8QVxdb621SzJR2wSUFarL7dTKwuao?from_tab_name=main",
  23: "https://www.douyin.com/user/MS4wLjABAAAA60XP8pS8PrVgO-0oSWkSvPQdLsGHLThCzXhFVEuugDA?from_tab_name=main",
  24: "https://www.douyin.com/user/MS4wLjABAAAAySNm1Wwv2CUFguYKnK9agu0Ex_vOrGiXxxoev_WJ6Ao?from_tab_name=main",
  25: "https://www.douyin.com/user/MS4wLjABAAAAseeRrGPI9x-DMZPHwY7slKT2fy_zZDYJtTulqkCDcVRoU32iGWhjXQ8KelRuLOEq?from_tab_name=main",
  26: "https://www.douyin.com/user/MS4wLjABAAAAyMiIWaDCY9mNQKSZ_GMB6tA3Btqw0wGjaP2KBaHw9UFvIt5xxTxflNAWgyraLRQr?from_tab_name=main",
  27: "https://www.douyin.com/user/MS4wLjABAAAALl26kCVGKWdXS0eMbS7FPdcKRn3PocfodHxk3G7ilc0cict1-_eaxNKXoAIwEA46?from_tab_name=main",
  28: "https://www.douyin.com/user/MS4wLjABAAAAc5AQsuZnn7Ei2rO7vtwJaA5eur8EFf2XNtZAn41r_hUV35DD_iRKeTlzPMfySaSj?from_tab_name=main",
};

const getCaseThumbnailPath = (imagePath: string) => {
  const fileName = imagePath.split('/').pop();
  return fileName ? `/case-thumbnails/${fileName}` : imagePath;
};

// 模拟案例详情数据
// 后续您可以将 images 数组中的链接替换为您 public 文件夹中的长图，例如 "/case1-detail.jpg"
const casesData = {
  "1": { 
    title: "抖音账号运营", 
    desc: "粉丝增长与内容策略", 
    images: [
      "/case.jpg", "/case0.jpg", "/case1.jpg", "/case2.jpg", "/case3.jpg", "/case4.jpg", "/case5.jpg", 
      "/case6.jpg", "/case7.jpg", "/case8.jpg", "/case9.jpg", "/case10.jpg", 
      "/case11.jpg", "/case12.jpg", "/case13.jpg", "/case14.jpg", "/case15.jpg",
      "/case16.jpg", "/case17.jpg", "/case18.jpg", "/case19.jpg", "/case20.jpg",
      "/case21.jpg", "/case22.jpg", "/case23.jpg", "/case24.jpg", "/case25.jpg",
      "/case26.jpg"
    ] 
  },
  "2": { 
    title: "直播带货数据", 
    desc: "单场直播GMV突破", 
    images: [
      "/shuju1.jpg", "/shuju2.jpg", "/shuju3.png", "/shuju4.png", "/shuju5.png", 
      "/shuju6.png", "/shuju7.jpg", "/shuju8.png", "/shuju9.jpg", "/shuju10.png",
      "/shuju11.jpg", "/shuju12.jpg", "/shuju13.jpg", "/shuju14.jpg", "/shuju15.jpg"
    ] 
  },
  "3": { 
    title: "客资转化案例", 
    desc: "高效客户转化", 
    images: [
      "/kezi1.jpg", "/kezi2.jpg", "/kezi3.jpg", "/kezi4.jpg", "/kezi5.jpg", 
      "/kezi6.jpg", "/kezi7.png","/kezi8.jpg", "/kezi9.jpg", "/kezi10.jpg",
      "/kezi11.jpg", "/kezi12.jpg", "/kezi13.jpg", "/kezi14.jpg", "/kezi15.jpg", 
      "/kezi16.jpg", "/kezi17.jpg", "/kezi18.jpg", "/kezi19.jpg", "/kezi20.jpg",
      "/kezi21.jpg", "/kezi22.jpg", "/kezi23.jpg"
    ] 
  },
  "4": { 
    title: "后台经营效果", 
    desc: "成交数据成倍增长", 
    images: [
      "/houtai1.png", "/houtai2.png", "/houtai3.png", "/houtai4.png", "/houtai5.png"
    ] 
  },
  "5": { 
    title: "直播间人气", 
    desc: "人气爆棚，宣传、成交效果显著", 
    images: [
      "/zhibo1.jpg", "/zhibo2.jpg", "/zhibo3.jpg", "/zhibo4.jpg"
    ] 
  },
  "6": { 
    title: "爆款作品", 
    desc: "高播放量与强互动性内容创作", 
    images: [
      "/baokuan1.jpg", "/baokuan2.jpg", "/baokuan3.jpg", "/baokuan4.jpg", 
      "/baokuan5.jpg", "/baokuan6.jpg", "/baokuan7.jpg", "/baokuan8.jpg", 
      "/baokuan9.jpg", "/baokuan10.jpg", "/baokuan11.jpg", "/baokuan12.jpg",
      "/baokuan13.jpg"
    ] 
  }
};

export const CaseDetail = () => {
  const { id } = useParams();
  const caseInfo = casesData[id as keyof typeof casesData];
  
  const [previewIndex, setPreviewIndex] = useState<number>(-1);

  const openPreview = (index: number) => {
    setPreviewIndex(index);
  };

  const closePreview = () => {
    setPreviewIndex(-1);
  };

  const isPreviewOpen = previewIndex >= 0;
  const previewDouyinLink = id === "1" ? douyinProfileLinks[previewIndex + 1] : undefined;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!caseInfo) return;
    setPreviewIndex((prev) => (prev > 0 ? prev - 1 : caseInfo.images.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!caseInfo) return;
    setPreviewIndex((prev) => (prev < caseInfo.images.length - 1 ? prev + 1 : 0));
  };

  // 每次进入页面时滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePreview();
      } else if (e.key === 'ArrowLeft') {
        setPreviewIndex((prev) => {
           if (prev < 0 || !caseInfo) return prev;
           return prev > 0 ? prev - 1 : caseInfo.images.length - 1;
        });
      } else if (e.key === 'ArrowRight') {
        setPreviewIndex((prev) => {
           if (prev < 0 || !caseInfo) return prev;
           return prev < caseInfo.images.length - 1 ? prev + 1 : 0;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [caseInfo]);

  if (!caseInfo) {
    return (
      <div className="font-sans antialiased text-gray-900 dark:text-zinc-100 bg-slate-50 dark:bg-zinc-950 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-32 pb-20 px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">案例未找到</h1>
          <Link to="/cases" className="text-[#c82e29] hover:underline">返回案例列表</Link>
        </main>
        <Footer />
      </div>
    );
  }

  // 动态生成业务标签
  const businessTag = caseInfo.title.includes("运营") ? "账号运营" 
                    : caseInfo.title.includes("直播") ? "直播带货" 
                    : caseInfo.title.includes("客资") ? "客资转化" 
                    : caseInfo.title.includes("爆款") ? "内容创作"
                    : "数据增长";

  // 动态确定图片预览框的宽高比例
  const aspectClass = caseInfo.title.includes("直播带货数据") ? "aspect-[16/9]"
                    : (caseInfo.title.includes("抖音账号运营") || 
                       caseInfo.title.includes("客资转化案例") || 
                       caseInfo.title.includes("后台经营效果") || 
                       caseInfo.title.includes("直播间人气") ||
                       caseInfo.title.includes("爆款作品")) ? "aspect-[9/16]"
                    : "aspect-square";

  return (
    <div className="font-sans antialiased text-gray-900 dark:text-zinc-100 bg-slate-50 dark:bg-zinc-950 min-h-screen flex flex-col selection:bg-[#c82e29] selection:text-white overflow-x-hidden transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow pt-28 pb-0">
        
        {/* 模块 1 & 2：导航区和 Hero 区 */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          {/* 面包屑导航 */}
          <div className="flex items-center gap-3 mb-6">
            <Link to="/cases" className="inline-flex items-center gap-1.5 text-gray-500 dark:text-zinc-400 hover:text-[#c82e29] transition-colors text-sm font-medium">
              <ArrowLeft size={16} /> 返回
            </Link>
            <span className="text-gray-300 dark:text-zinc-700">|</span>
            <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-zinc-400">
              <Link to="/" className="hover:text-[#c82e29] transition-colors">首页</Link>
              <span>&gt;</span>
              <Link to="/cases" className="hover:text-[#c82e29] transition-colors">成功案例</Link>
              <span>&gt;</span>
              <span className="text-gray-900 dark:text-zinc-100 font-medium">{caseInfo.title}</span>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-zinc-50 mb-4 tracking-tight">{caseInfo.title}</h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-zinc-400 mb-6 leading-relaxed">{caseInfo.desc}</p>
          
          <div className="flex flex-wrap gap-2.5">
            <span className="rounded-full px-4 py-1.5 text-sm border border-gray-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 hover:bg-[#c82e29] hover:text-white hover:border-[#c82e29] transition-colors cursor-default shadow-sm hover:shadow-md">
              {businessTag}
            </span>
            <span className="rounded-full px-4 py-1.5 text-sm bg-red-50 dark:bg-red-950/30 text-[#c82e29] dark:text-red-400 border border-red-100 dark:border-red-900/50 font-medium hidden sm:inline-block">
              成果展示
            </span>
            <span className="rounded-full px-4 py-1.5 text-sm bg-[#c82e29] text-white border border-[#c82e29] font-medium hidden sm:inline-block shadow-sm">
              成功案例
            </span>
          </div>
        </div>
        
        {/* 模块 3：图片缩略图全览区 */}
        {caseInfo.images.length > 0 && (
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {caseInfo.images.map((img, idx) => {
                const isDouyinAccountCase = id === "1";
                const previewSrc = isDouyinAccountCase ? getCaseThumbnailPath(img) : img;

                return (
                  <div
                    key={img}
                    className={`${aspectClass} rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-white/10 cursor-pointer group`}
                    onClick={() => openPreview(idx)}
                  >
                    <img
                      src={siteAsset(previewSrc)}
                      alt={`${caseInfo.title} - 图片 ${idx + 1}`}
                      className={`w-full h-full object-cover ${isDouyinAccountCase ? 'object-top' : 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                      width={isDouyinAccountCase ? 480 : undefined}
                      height={isDouyinAccountCase ? 853 : undefined}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 模块 6：案例小结区 */}
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-white/10 text-center">
            <h3 className="text-xl font-bold text-[#c82e29] mb-4">案例总结</h3>
            <p className="text-gray-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl mx-auto">
              通过定制化的策略和专业的内容执行，我们为客户实现了显著的数据提升与商业转化。无论是品牌曝光还是直播带货，喆也传媒始终坚持以结果为导向。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="text-xs text-gray-500 dark:text-zinc-400 bg-gray-50 dark:bg-zinc-950 px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/10">专业运营服务</span>
              <span className="text-xs text-gray-500 dark:text-zinc-400 bg-gray-50 dark:bg-zinc-950 px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/10">精准直播策划</span>
              <span className="text-xs text-gray-500 dark:text-zinc-400 bg-gray-50 dark:bg-zinc-950 px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/10">高效流量转化</span>
              <span className="text-xs text-gray-500 dark:text-zinc-400 bg-gray-50 dark:bg-zinc-950 px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/10">优质内容共创</span>
            </div>
          </div>
        </div>

      </main>

      <Footer />

      {/* 灯箱预览区 */}
      {isPreviewOpen && caseInfo && (
        <div className="fixed inset-0 z-[100]">
          {/* 背景遮罩 */}
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={closePreview} />
          
          {/* 上下滚动区域 */}
          <div 
            className="absolute inset-0 overflow-y-auto overflow-x-hidden"
            onClick={closePreview}
          >
            <div className="min-h-full w-full flex items-start justify-center cursor-zoom-out">
              {previewDouyinLink ? (
                <a
                  href={previewDouyinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full cursor-pointer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`打开图片 ${previewIndex + 1} 对应的抖音主页`}
                  title="点击进入该账号的抖音主页"
                >
                  <img
                    src={siteAsset(caseInfo.images[previewIndex])}
                    alt={`Preview ${previewIndex + 1}`}
                    style={{ imageRendering: 'crisp-edges' }}
                    className="w-full h-auto block drop-shadow-2xl cursor-pointer"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                </a>
              ) : (
                <img
                  src={siteAsset(caseInfo.images[previewIndex])}
                  alt={`Preview ${previewIndex + 1}`}
                  style={{ imageRendering: 'crisp-edges' }}
                  className="w-full h-auto block drop-shadow-2xl cursor-default"
                  onClick={(e) => e.stopPropagation()}
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          </div>

          <button 
            className="fixed left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3 z-10 hidden sm:block shadow-lg"
            onClick={handlePrev}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>
          
          <button 
            className="fixed right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3 z-10 hidden sm:block shadow-lg"
            onClick={handleNext}
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>

          <button 
            className="fixed top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2 z-10 shadow-lg"
            onClick={closePreview}
            aria-label="Close preview"
          >
            <X size={24} />
          </button>
          
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm bg-black/50 px-4 py-1.5 rounded-full font-mono z-10 flex items-center gap-4 shadow-lg">
            <button className="sm:hidden p-1" onClick={handlePrev}><ChevronLeft size={20} /></button>
            <span>{previewIndex + 1} / {caseInfo.images.length}</span>
            <button className="sm:hidden p-1" onClick={handleNext}><ChevronRight size={20} /></button>
          </div>
        </div>
      )}
    </div>
  );
};
