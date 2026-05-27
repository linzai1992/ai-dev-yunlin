'use client';

import Slide from './Slide';
import { motion } from 'framer-motion';

export default function CBHighlightsSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
          CB 系统设计亮点
        </h1>
        
        {/* 三个亮点 */}
        <div className="space-y-6 md:space-y-8 max-w-4xl w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm border border-ticnote/20 rounded-xl p-6"
          >
            <span className="font-bold text-xl md:text-2xl text-ticnote">1. 多文件与文件夹:</span>
            <span className="ml-3 text-white text-lg md:text-xl">支持多文件协作，文件夹结构助力信息归档与内容生成</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-ticnote/20 rounded-xl p-6"
          >
            <span className="font-bold text-xl md:text-2xl text-ticnote">2. 项目体系:</span>
            <span className="ml-3 text-white text-lg md:text-xl">代表团队协作与权限管理，每个项目可独立管理团队成员</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/5 backdrop-blur-sm border border-ticnote/20 rounded-xl p-6"
          >
            <span className="font-bold text-xl md:text-2xl text-ticnote">3. Skill.md & Memory.md:</span>
            <span className="ml-3 text-white text-lg md:text-xl">可跨项目流转，支持知识沉淀、SOP积累与迁移。Skill.md 可沉淀最佳实践，实现复用。</span>
          </motion.div>
        </div>

      </div>
    </Slide>
  );
}
