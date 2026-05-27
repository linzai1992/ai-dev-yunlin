'use client';

import { motion } from 'framer-motion';

export default function WhyTitleWorksSlide() {
  return (
    <div className="slide-content flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
      {/* Section indicator */}
      <div className="absolute top-8 left-8 text-green-400 text-sm">
        01 反直觉1：换title比换工具更有效
      </div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-12 text-center"
      >
        为什么换title有效？
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-3xl text-green-400 mb-12"
      >
        Title 定义心理边界
      </motion.div>

      <div className="space-y-8 max-w-4xl w-full">
        {/* Wrong approach */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border border-red-500/30 rounded-lg p-6 bg-red-900/10"
        >
          <div className="text-red-400 text-2xl mb-2">❌ "网站前端工程师"</div>
          <div className="text-xl text-gray-300">→ 后端bug？不是我的事</div>
        </motion.div>

        {/* Right approach */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border border-green-500/30 rounded-lg p-6 bg-green-900/10"
        >
          <div className="text-green-400 text-2xl mb-2">✅ "全栈工程师"</div>
          <div className="text-xl text-gray-300">→ 后端bug？AI能不能帮我搞定？</div>
        </motion.div>
      </div>

      {/* Bottom insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-16 text-2xl text-center text-gray-400 flex items-center gap-2"
      >
        <span className="text-3xl">→</span>
        <span className="text-white">先改组织设计，再谈工具选型</span>
      </motion.div>
    </div>
  );
}