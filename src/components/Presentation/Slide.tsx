'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SlideProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function Slide({ children, className = '', style = {} }: SlideProps) {
  return (
    <motion.div
      className={`w-full h-full flex flex-col justify-center items-center relative overflow-hidden ${className}`}
      style={style}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 内容容器 - 响应式内边距 */}
      <div className="w-full h-full flex flex-col justify-center items-center px-4 py-6 sm:px-8 sm:py-8 md:px-12 md:py-10 lg:px-16 lg:py-12 xl:px-20 xl:py-16 relative">
        {children}
      </div>
    </motion.div>
  );
}
