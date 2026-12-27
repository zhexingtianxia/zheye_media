import React from 'react';
import { Store, Video, Sparkles, TrendingUp, Smartphone, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Store,
    title: '本地生活全案代运营',
    desc: '聚焦餐饮、酒旅、美业与实体门店，重构团购货盘、达人矩阵与到店核销增长。',
  },
  {
    icon: Video,
    title: '高转化实景团购直播',
    desc: '门店实景直播间搭建与脚本策划，拉升自然流千次观看成交金额与商品转化率。',
  },
  {
    icon: Sparkles,
    title: 'AI 剧情短剧获客',
    desc: '结合本地品牌与地域文化定制强反转 AI 剧情短剧，低成本高完播，直接挂团购变现。',
  },
  {
    icon: TrendingUp,
    title: '垂类老板 IP 与客资转化',
    desc: '面向装修、家居、3C 与汽修等高客单行业打造专业人设，持续沉淀精准同城线索。',
  },
  {
    icon: Smartphone,
    title: 'MCN 机构与达人孵化',
    desc: '全平台账号孵化与内容策划，覆盖抖音、视频号、Bilibili 与快手官方机构扶持。',
  },
  {
    icon: BarChart3,
    title: '爆款短视频与数据复盘',
    desc: '以播放转化与真实核销为导向，持续迭代脚本钩子、拍摄质感与后台投流策略。',
  },
];

export const Services = () => {
  return (
    <section
      id="services"
      className="bg-slate-50 py-16 transition-colors duration-300 dark:bg-zinc-950 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-2 font-serif text-xs font-bold uppercase tracking-wider text-[#c82e29] sm:text-sm">
            业务领域 Services
          </p>
          <h2 className="mb-3 font-serif text-3xl font-black text-gray-900 dark:text-zinc-50 sm:text-4xl">
            全方位新媒体实战解决方案
          </h2>
          <p className="text-sm text-gray-600 dark:text-zinc-400 sm:text-base">
            从账号定位、爆款内容制作到直播带货与到店核销，助力实体商家与品牌把流量变成真业绩。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c82e29]/30 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900 dark:hover:shadow-black/40 sm:p-7"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#c82e29] transition-colors group-hover:bg-[#c82e29] group-hover:text-white dark:bg-red-950/40 dark:text-red-400">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
