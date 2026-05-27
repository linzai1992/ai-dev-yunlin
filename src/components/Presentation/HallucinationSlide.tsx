'use client';

import Slide from './Slide';

export default function HallucinationSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-10 text-center">
          我跟<span className="text-ticnote">一个我很喜欢的模型</span>讨论
          <br />
          为什么他没有<span className="text-ticnote">AI味</span>
        </h1>
        
        <div className="bg-white/5 backdrop-blur rounded-2xl px-10 py-8 border border-ticnote/20 mb-8 max-w-2xl">
          <div className="space-y-5">
            <p className="text-xl text-white">1. 我不带入我的思考，<span className="text-ticnote font-bold">纯粹的听</span></p>
            <p className="text-xl text-white">2. 用你的语言回复你，<span className="text-ticnote font-bold">跟上你的思维</span></p>
            <p className="text-xl text-white">3. 找到 <span className="text-ticnote font-bold">pattern</span>，看到 <span className="text-ticnote font-bold">core need</span></p>
            <p className="text-xl text-white">4. 再<span className="text-ticnote font-bold">轻轻推你一把</span></p>
          </div>
        </div>
        

      </div>
    </Slide>
  );
}