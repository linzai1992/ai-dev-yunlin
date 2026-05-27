'use client';

import Slide from './Slide';
import { motion } from 'framer-motion';

export default function AdviceSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[30%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-8 md:mb-12 text-center">
          给学弟学妹的 <span className="text-ticnote">3 个建议</span>
        </h1>
        
        {/* 三个建议 */}
        <div className="space-y-4 md:space-y-6 max-w-4xl w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-start gap-4 border border-ticnote/30 rounded-xl p-5 md:p-6 bg-white/[0.02]"
          >
            <span className="text-ticnote font-mono text-2xl font-bold">01</span>
            <div>
              <div className="text-white text-lg md:text-xl font-semibold mb-1">
                学会和 AI 协作，比精通一门语言更重要
              </div>
              <div className="text-white/50 text-sm md:text-base">
                Prompt Engineering、Agent 工作流、系统设计 — 这些是新时代的核心技能
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-start gap-4 border border-ticnote/30 rounded-xl p-5 md:p-6 bg-white/[0.02]"
          >
            <span className="text-ticnote font-mono text-2xl font-bold">02</span>
            <div>
              <div className="text-white text-lg md:text-xl font-semibold mb-1">
                做 T 型人才：一专多能
              </div>
              <div className="text-white/50 text-sm md:text-base">
                有 AI 加持，产品经理可以写代码，工程师可以做设计，边界在模糊
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-start gap-4 border border-ticnote/30 rounded-xl p-5 md:p-6 bg-white/[0.02]"
          >
            <span className="text-ticnote font-mono text-2xl font-bold">03</span>
            <div>
              <div className="text-white text-lg md:text-xl font-semibold mb-1">
                保持 Being Human
              </div>
              <div className="text-white/50 text-sm md:text-base">
                AI 能执行一切，但创意、同理心、审美、判断力 — 这些依然属于人类
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </Slide>
  );
}
