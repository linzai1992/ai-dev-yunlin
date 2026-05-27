'use client';

import Slide from './Slide';
import { motion } from 'framer-motion';

export default function CollaborationParadoxSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-10 md:mb-14">
          研发知识沉淀在<span className="text-ticnote">哪里</span>？
        </h1>
        
        {/* 两列对比 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10 md:mb-14 w-full max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm border border-ticnote/20 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-6">现状</h3>
            <div className="text-white text-lg md:text-xl space-y-3">
              <p>• 张三用 Claude Code，效率 10x</p>
              <p>• 李四用 Cursor，日产千行代码</p>
              <p>• 王五用 Gemini，设计方案一流</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-ticnote/20 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-red-400 mb-6">问题</h3>
            <div className="text-white text-lg md:text-xl space-y-3">
              <p>• 技术决策散落在各人的 Chat 里</p>
              <p>• Prompt 和上下文无法共享</p>
              <p>• 个体很强，团队研发没变强</p>
            </div>
          </motion.div>
        </div>
        
        {/* 引用 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <p className="text-2xl md:text-3xl font-bold text-ticnote italic">
            &quot;Tools make individuals powerful.<br />
            Systems make teams powerful.&quot;
          </p>
        </motion.div>
      </div>
    </Slide>
  );
}
