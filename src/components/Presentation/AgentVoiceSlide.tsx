'use client';

import Slide from './Slide';
import { motion } from 'framer-motion';

export default function AgentVoiceSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <div className="mb-8 md:mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            <span className="text-ticnote">Agent AI</span> × 语音
          </h1>
          <p className="text-xl md:text-2xl text-white/60">
            语音不再只是输入方式，而是 Agent 的记忆来源
          </p>
        </div>

        {/* 演进路线 */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-2 max-w-5xl w-full mb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 border border-white/20 rounded-xl p-4 md:p-5 flex-1 text-center"
          >
            <div className="text-2xl mb-2">🎙️</div>
            <div className="text-white/40 text-sm">过去</div>
            <div className="text-white font-semibold text-lg">ASR 语音识别</div>
            <div className="text-white/50 text-sm mt-1">语音 → 文字</div>
          </motion.div>

          <div className="text-ticnote/40 text-2xl hidden md:block">→</div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 border border-white/20 rounded-xl p-4 md:p-5 flex-1 text-center"
          >
            <div className="text-2xl mb-2">🤖</div>
            <div className="text-white/40 text-sm">现在</div>
            <div className="text-white font-semibold text-lg">语音助手</div>
            <div className="text-white/50 text-sm mt-1">语音 → 理解 → 回答</div>
          </motion.div>

          <div className="text-ticnote/40 text-2xl hidden md:block">→</div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-ticnote/10 to-blue-500/10 border border-ticnote/50 rounded-xl p-4 md:p-5 flex-1 text-center"
          >
            <div className="text-2xl mb-2">🧠</div>
            <div className="text-ticnote text-sm font-semibold">未来已来</div>
            <div className="text-ticnote font-bold text-lg">Voice Agent</div>
            <div className="text-white/70 text-sm mt-1">语音 → 记忆 → 决策 → 执行</div>
          </motion.div>
        </div>

        {/* 关键洞察 */}
        <div className="space-y-3 max-w-3xl w-full">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote text-xl">💡</span>
            <span className="text-white text-base md:text-lg">
              每场会议的语音数据 = Agent 的 <span className="text-ticnote font-bold">Context</span>（上下文记忆）
            </span>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote text-xl">🔗</span>
            <span className="text-white text-base md:text-lg">
              语音 + Agent = 从「记录」到「<span className="text-ticnote font-bold">自动执行</span>」的跃迁
            </span>
          </div>
        </div>

      </div>
    </Slide>
  );
}
