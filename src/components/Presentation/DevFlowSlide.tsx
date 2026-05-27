'use client';

import Slide from './Slide';
import { motion } from 'framer-motion';

export default function DevFlowSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 md:mb-12 text-center">
          研发流程的<span className="text-ticnote">前后对比</span>
        </h1>

        <div className="w-full max-w-5xl space-y-6">
          {/* 传统流程 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-white/40 text-sm font-mono mb-2">❌ 传统流程（线性瀑布）</div>
            <div className="flex items-center gap-2 md:gap-3 flex-wrap">
              {['需求文档', '→', '设计评审', '→', '设计稿', '→', '前端开发', '→', '后端开发', '→', '联调测试', '→', '上线'].map((item, i) => (
                item === '→' 
                  ? <span key={i} className="text-white/20 text-lg">→</span>
                  : <span key={i} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 text-xs md:text-sm">{item}</span>
              ))}
            </div>
            <div className="text-white/30 text-sm mt-2">⏱️ 周期：2-4 周</div>
          </motion.div>

          {/* 分隔 */}
          <div className="border-t border-white/10" />

          {/* AI 研发流程 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-ticnote text-sm font-mono mb-2">✅ 我们的流程</div>
            <div className="flex items-center gap-2 md:gap-3 flex-wrap">
              {['会议讨论', '→', 'AI 生成原型', '→', '产品 & 设计介入', '→', '设计调整 UI', '→', '上线'].map((item, i) => (
                item === '→' 
                  ? <span key={i} className="text-ticnote/40 text-lg">→</span>
                  : <span key={i} className="px-3 py-2 bg-ticnote/10 border border-ticnote/30 rounded-lg text-white text-xs md:text-sm font-medium">{item}</span>
              ))}
            </div>
            <div className="text-ticnote/60 text-sm mt-2">⚡ AI 先出原型，人再介入优化</div>
          </motion.div>
        </div>

        {/* 底部洞察 */}
        <div className="mt-8 md:mt-10 text-center">
          <p className="text-lg md:text-xl text-white/60">
            跳过中间环节，直接从<span className="text-ticnote font-semibold">想法</span>到<span className="text-ticnote font-semibold">可运行的产品</span>
          </p>
        </div>

      </div>
    </Slide>
  );
}
