'use client';

import { useState, useEffect } from 'react';
import Slide from './Slide';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const tips = [
  {
    emoji: '📈',
    title: 'Gradually, Then Suddenly',
    content: '指数增长的陡峭曲线来临之前，平静的海面只看到线性增长',
  },
  {
    emoji: '🏋️',
    title: '像训练模型一样训练自己',
    content: '养成习惯，输入决定涌现。时间花在哪里，强化什么，结果就会涌现什么。',
  },
  {
    emoji: '🌊',
    title: '水漫金山 vs 水涨船高',
    content: '种一棵树最好的时间是十年前，其次是"现在"。',
  },
  {
    emoji: '🧠',
    title: '开放心态，忘记所谓的经验',
    content: '科学上网，努力创造条件。没时间解释，先上车再说。',
  },
  {
    emoji: '🎯',
    title: '提升你的 Prompt 能力',
    content: '明确且具体 · 交代背景 · 结构化需求 · 确定输出形式',
  },
  {
    emoji: '🚀',
    title: '从"AI尝鲜期"到"AI共生期"',
    content: '不要因为短期的不足而忽视长期的潜力。',
  },
  {
    emoji: '✨',
    title: 'Be Authentic & True',
    content: 'AI味的文章已经泛滥，不要拿AI来偷懒。让AI辅助自己进步。',
  },
  {
    emoji: '🎧',
    title: '将收听变成学习习惯',
    content: 'Notebook LM, Snipd, 小宇宙。通勤 = 40小时学习。',
  },
  {
    emoji: '💎',
    title: '人类的价值：品味(Taste)',
    content: '文化、阅历、审美、判断力的综合体。',
  },
  {
    emoji: '💪',
    title: '勤奋依然是最优解',
    content: 'AI为所有人提速，真正拉开差距的，依然是你的投入与坚持。',
  },
  {
    emoji: '🎯',
    title: 'Define Your Own Reward Model',
    content: '人生是一场大型强化学习。定义属于你的奖励函数，不被他人的期待左右。',
  },
  {
    emoji: '🔥',
    title: '别废话',
    content: '不用AI工具的都优化 —— 飞哥',
    isSpecial: true,
  },
];

export default function TipsSlide() {
  const [currentCard, setCurrentCard] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // 自动轮播
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentCard((prev) => (prev < tips.length - 1 ? prev + 1 : 0));
    }, 2000); // 每2秒切换

    return () => clearInterval(timer);
  }, [isAutoPlaying, currentCard]);

  const handlePrev = () => {
    setIsAutoPlaying(false); // 手动操作时停止自动播放
    setCurrentCard((prev) => (prev > 0 ? prev - 1 : tips.length - 1));
  };

  const handleNext = () => {
    setIsAutoPlaying(false); // 手动操作时停止自动播放
    setCurrentCard((prev) => (prev < tips.length - 1 ? prev + 1 : 0));
  };

  const currentTip = tips[currentCard];
  const isSpecial = currentTip.isSpecial;

  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[0%] right-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-6 md:px-12 py-8">
        
        {/* 标题 */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl md:text-6xl font-bold text-white">
            💡 <span className="text-ticnote">锦囊妙计</span>
          </h1>
        </div>

        {/* 卡片 - 米黄色背景 */}
        <div className="w-full max-w-2xl">
          <div className="rounded-2xl p-8 md:p-12 shadow-2xl min-h-[250px] md:min-h-[280px] flex flex-col items-center justify-center text-center transition-all duration-300 bg-[#faf8f5]">
            <div className="text-5xl md:text-6xl mb-4 md:mb-6">
              {currentTip.emoji}
            </div>
            <h3 className={`text-xl md:text-2xl font-bold mb-3 md:mb-4 ${
              isSpecial ? 'text-red-600' : 'text-ticnote'
            }`}>
              {currentTip.title}
            </h3>
            <p className={`text-base md:text-lg leading-relaxed max-w-md ${
              isSpecial ? 'text-red-600' : 'text-gray-800'
            }`}>
              {currentTip.content}
            </p>
          </div>
        </div>

        {/* 控制区域 - 按钮放卡片下方 */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* 指示器 */}
          <div className="flex items-center gap-2">
            {tips.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentCard(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentCard
                    ? 'bg-ticnote w-6'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* 计数器 */}
        <div className="mt-3 text-white/40 text-sm">
          {currentCard + 1} / {tips.length}
        </div>

      </div>
    </Slide>
  );
}