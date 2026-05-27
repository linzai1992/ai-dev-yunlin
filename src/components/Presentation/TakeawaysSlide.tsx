'use client';
import Slide from './Slide';
export default function TakeawaysSlide() {
const items = [
{id: '01', title: 'Act Before Perfect', desc: '：时代会奖励在模糊中先迈出一小步的人'},
{id: '02', title: '"User Override"', desc: '：(我说了算) 原则'},
{id: '03', title: '从一封邮件、一个KOL追踪开始', desc: '：小需求有大效果'},
{id: '04', title: '协作友好', desc: '：能力强的个体写Skill，让同事接着做下去'},
{id: '05', title: '启动友好', desc: '：CB环境超级友好，无需配置环境、部署、API'}
];
return (
<Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
<div className="absolute top-[10%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
<div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />
<div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
<div className="mb-8 text-center">
<h1 className="text-3xl md:text-6xl font-bold text-white">
💡 我<span className="text-ticnote">看到</span>了什么？
</h1>
</div>
<div className="space-y-2.5 max-w-3xl w-full">
{items.map((item) => (
<div key={item.id} className="flex items-start gap-3 border border-ticnote/30 rounded-lg p-2.5 bg-white/[0.02]">
<span className="text-ticnote font-mono text-sm">{item.id}</span>
<div className="text-sm">
<span className="font-semibold text-ticnote">{item.title}</span>
<span className="text-white">{item.desc}</span>
</div>
</div>
))}
</div>
</div>
</Slide>
);
}
