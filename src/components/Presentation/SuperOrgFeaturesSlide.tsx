'use client';

import { motion } from 'framer-motion';

const SuperOrgFeaturesSlide = () => {
  return (
    <div className="slide-content">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="text-5xl font-bold mb-12 text-center">⭐ 超级组织的5大特征</h1>
        
        <div className="space-y-8 text-left">
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">1️⃣ AI First：AI是正式员工，不是工具</h2>
            <div className="ml-8 space-y-2">
              <p className="text-gray-400">传统：AI辅助人类完成任务（Copilot模式）</p>
              <p className="text-white">超级组织：AI Agent拥有工号、权限、任务清单，与人类平等协作。人负责战略和创意，AI负责执行和优化</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">2️⃣ 扁平组织：去除层级，直接面向目标</h2>
            <div className="ml-8 space-y-2">
              <p className="text-gray-400">传统：CEO → VP → 总监 → 经理 → 员工（信息层层传递）</p>
              <p className="text-white">超级组织：项目Owner + 临时协作团队。每个人都可以发起项目，AI自动匹配合适的人和Agent</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">3️⃣ 员工全栈：T型人才，人人可独立交付</h2>
            <div className="ml-8 space-y-2">
              <p className="text-gray-400">传统：产品只懂需求，开发只懂代码，设计只懂UI</p>
              <p className="text-white">超级组织：每个人都有一技之长（T的竖），同时具备跨领域基础能力（T的横）。产品能看代码，开发能调设计</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">4️⃣ 从线性到原型：跳过中间环节，直接交付</h2>
            <div className="ml-8 space-y-2">
              <p className="text-gray-400">传统：需求文档 → 设计稿 → 开发 → 测试 → 上线（每一步都是瀑布流）</p>
              <p className="text-white">超级组织：想法 → AI生成原型 → 人工微调 → 直接上线。跳过PRD和设计稿，直接在可运行的原型上迭代</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">5️⃣ 人机协作：多个AI Agent与人类组成混合团队</h2>
            <div className="ml-8 space-y-2">
              <p className="text-gray-400">传统：5个人的团队 = 5个人</p>
              <p className="text-white">超级组织：5个人的团队 = 5个人 + 10个AI Agent（前端Agent、后端Agent、测试Agent、UI Agent...），产出相当于15-20人团队</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SuperOrgFeaturesSlide;