'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsRight, ChevronsLeft, Maximize, Minimize } from 'lucide-react';

interface SlideContainerProps {
  slides: React.ReactNode[];
  isDark?: boolean;
  onThemeToggle?: () => void;
}

export default function SlideContainer({ slides, isDark = true, onThemeToggle }: SlideContainerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const goToLastSlide = useCallback(() => {
    setCurrentSlide(slides.length - 1);
  }, [slides.length]);

  const goToFirstSlide = useCallback(() => {
    setCurrentSlide(0);
  }, []);

  // 全屏切换
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  }, []);

  // 监听全屏状态变化
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // 键盘导航：支持上下左右键、空格、回车、PageUp/PageDown、ESC退出全屏
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 翻页器和键盘导航
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToFirstSlide();
      } else if (e.key === 'End') {
        e.preventDefault();
        goToLastSlide();
      } else if (e.key === 'f' || e.key === 'F') {
        // 按 F 键切换全屏
        toggleFullscreen();
      }
      // ESC 退出全屏由浏览器自动处理
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, goToFirstSlide, goToLastSlide, toggleFullscreen]);

  return (
    <div className={`fixed inset-0 overflow-hidden font-sans ${isDark ? 'bg-black text-white' : 'bg-[#F5F0E8] text-gray-900'}`}>
      {/* Main Slide Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.05, ease: 'easeOut' }}
          className="w-full h-full"
        >
          {slides[currentSlide]}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="fixed bottom-6 right-8 flex items-center gap-4 z-50">
        <button
          onClick={goToFirstSlide}
          disabled={currentSlide === 0}
          className={`p-2 rounded-full transition-all disabled:opacity-30 ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-800/10 hover:bg-gray-800/20 text-gray-800'}`}
          title="回到首页 (Home)"
        >
          <ChevronsLeft size={24} />
        </button>
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-2 rounded-full transition-all disabled:opacity-30 ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-800/10 hover:bg-gray-800/20 text-gray-800'}`}
          title="上一页 (←/↑/PageUp)"
        >
          <ChevronLeft size={24} />
        </button>
        <span className={`text-sm font-mono ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
          {currentSlide + 1} / {slides.length}
        </span>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-2 rounded-full transition-all disabled:opacity-30 ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-800/10 hover:bg-gray-800/20 text-gray-800'}`}
          title="下一页 (→/↓/PageDown/空格)"
        >
          <ChevronRight size={24} />
        </button>
        <button
          onClick={goToLastSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-2 rounded-full transition-all disabled:opacity-30 ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-800/10 hover:bg-gray-800/20 text-gray-800'}`}
          title="跳转到最后一页 (End)"
        >
          <ChevronsRight size={24} />
        </button>
      </div>

      {/* Top Right Controls */}
      <div className="fixed top-6 right-8 flex items-center gap-3 z-50">
        {/* Fullscreen Button */}
        <button
          onClick={toggleFullscreen}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-800/10 hover:bg-gray-800/20 text-gray-800'}`}
          title={isFullscreen ? '退出全屏 (ESC)' : '全屏显示 (F)'}
        >
          {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
        </button>
        
        {/* Theme Toggle Button */}
        {onThemeToggle && (
          <button
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
            style={{
              background: isDark ? '#F5F0E8' : '#030712',
            }}
            title={isDark ? 'Switch to Light' : 'Switch to Dark'}
          >
            <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-white/10">
        <motion.div
          className="h-full bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </div>
  );
}
