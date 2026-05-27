'use client';

import Slide from './Slide';
import { motion } from 'framer-motion';

export default function AICodingSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-yellow-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <div className="mb-8 md:mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            <span className="text-ticnote">AI 编程</span>：我的亲身体验
          </h1>
          <p className="text-xl md:text-2xl text-white/60">
            从 Copilot 到 Coding Agent，编程方式正在被颠覆
          </p>
        </div>

        {/* 三个阶段 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6"
          >
            <div className="text-white/40 text-sm font-mono mb-2">Before</div>
            <div className="text-yellow-400 text-xl md:text-2xl font-bold mb-3">传统编程</div>
            <div className="text-white/80 text-sm md:text-base space-y-2">
              <p>• 写需求文档</p>
              <p>• 查 API → 写代码 → Debug</p>
              <p>• 一个功能 = 几天</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-ticnote/30 rounded-xl p-5 md:p-6"
          >
            <div className="text-ticnote/60 text-sm font-mono mb-2">Now</div>
            <div className="text-ticnote text-xl md:text-2xl font-bold mb-3">AI Copilot</div>
            <div className="text-white/80 text-sm md:text-base space-y-2">
              <p>• AI 补全代码片段</p>
              <p>• 人还是主导，AI 辅助</p>
              <p>• 效率提升 2-3x</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-ticnote/10 to-blue-500/10 backdrop-blur-sm border border-ticnote/50 rounded-xl p-5 md:p-6"
          >
            <div className="text-ticnote text-sm font-mono mb-2">Future is Here</div>
            <div className="text-ticnote text-xl md:text-2xl font-bold mb-3">Coding Agent 🚀</div>
            <div className="text-white/80 text-sm md:text-base space-y-2">
              <p>• 你描述需求，Agent 交付产品</p>
              <p>• AI 主导，人审核</p>
              <p>• 效率提升 <span className="text-ticnote font-bold">10-100x</span></p>
            </div>
          </motion.div>
        </div>

        {/* 底部 Insight */}
        <div className="mt-8 md:mt-10 text-center">
          <p className="text-lg md:text-xl text-white/60 italic">
            &quot;不是人在写代码，而是人在<span className="text-ticnote font-semibold">指挥 AI</span> 写代码&quot;
          </p>
        </div>

      </div>
    </Slide>
  );
}
