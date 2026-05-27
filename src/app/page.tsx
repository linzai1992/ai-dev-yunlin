'use client';

import SlideContainer from '../components/Presentation/SlideContainer';

// Import all slides
import CoverSlide from '../components/Presentation/CoverSlide';
import OrganizationChallengeSlide from '../components/Presentation/OrganizationChallengeSlide';
import ResultSlide from '../components/Presentation/ResultSlide';
import HowWeDidItSlide from '../components/Presentation/HowWeDidItSlide';
import StructureSlide from '../components/Presentation/StructureSlide';
import MiddlemanSlide from '../components/Presentation/MiddlemanSlide';
import DevFlowSlide from '../components/Presentation/DevFlowSlide';
import AgentVoiceSlide from '../components/Presentation/AgentVoiceSlide';
import Phase2Slide from '../components/Presentation/Phase2Slide';
import AIEmployeeSlide from '../components/Presentation/AIEmployeeSlide';
import TicNoteShareSlide from '../components/Presentation/TicNoteShareSlide';
import ProdFlowSlide from '../components/Presentation/ProdFlowSlide';
import MeetingToWebsiteSlide from '../components/Presentation/MeetingToWebsiteSlide';
import AICodingSlide from '../components/Presentation/AICodingSlide';
import CodeBananaSlide from '../components/Presentation/CodeBananaSlide';
import CodeBananaPageSlide from '../components/Presentation/CodeBananaPageSlide';
import FavoriteCBProjectsSlide from '../components/Presentation/FavoriteCBProjectsSlide';
import Phase3Slide from '../components/Presentation/Phase3Slide';
import CollaborationParadoxSlide from '../components/Presentation/CollaborationParadoxSlide';
import CBHighlightsSlide from '../components/Presentation/CBHighlightsSlide';
import EquationSlide from '../components/Presentation/EquationSlide';
import SummarySlide from '../components/Presentation/SummarySlide';
import SoulQuestionSlide from '../components/Presentation/SoulQuestionSlide';
import AdviceSlide from '../components/Presentation/AdviceSlide';
import WechatArticleSlide from '../components/Presentation/WechatArticleSlide';
import BeingHumanSlide from '../components/Presentation/BeingHumanSlide';
import ThankYouSlide from '../components/Presentation/ThankYouSlide';

import './page.css';

export default function Home() {
  const slides = [
    // ===== 开篇：研发模式在变 =====
    <CoverSlide key="cover" />,                          // 1 - 封面
    <OrganizationChallengeSlide key="org-challenge" />,  // 2 - 研发模式正在巨变
    <ResultSlide key="result" />,                        // 3 - 我们的研发效率变化
    <HowWeDidItSlide key="howwedidit" />,                // 4 - 两个核心武器

    // ===== 第一部分：AI 如何改变研发流程 =====
    <StructureSlide key="structure" />,                  // 5 - 换Title比换工具 + AI时代新角色
    <MiddlemanSlide key="middleman" />,                  // 6 - 研发中的中间环节
    <DevFlowSlide key="devflow" />,                      // 8 - 研发流程前后对比

    // ===== 第二部分：语音 Agent × 研发 =====
    <AgentVoiceSlide key="agentvoice" />,                // 8 - Agent AI × 语音
    <Phase2Slide key="phase2" />,                        // 9 - Context is ALL you need
    <TicNoteShareSlide key="ticnoteshare" />,            // 10 - TicNote 产品介绍（iframe）
    <MeetingToWebsiteSlide key="meetingtowebsite" />,    // 11 - 会议实时生成官网

    // ===== 第三部分：AI 编程 × 研发 =====
    <AICodingSlide key="aicoding" />,                    // 16 - AI编程三阶段
    <CodeBananaSlide key="codebanana" />,                // 17 - CodeBanana介绍
    <CodeBananaPageSlide key="codebananapage" />,        // 18 - CodeBanana产品页（iframe）
    <FavoriteCBProjectsSlide key="favoritecbprojects" />, // 19 - 团队用CB做的真实项目
    <Phase3Slide key="phase3" />,                        // 20 - 一个人做出完整产品

    // ===== 第四部分：研发团队协作新范式 =====
    <CollaborationParadoxSlide key="collab-paradox" />,  // 21 - 研发知识沉淀在哪里
    <CBHighlightsSlide key="cb-highlights" />,           // 22 - CB系统设计亮点
    <EquationSlide key="equation" />,                    // 23 - 1人=100人？

    // ===== 总结 =====
    <SummarySlide key="summary" />,                      // 24 - AI时代研发三板斧
    <SoulQuestionSlide key="soulquestion" />,            // 25 - 研发人的灵魂拷问
    <AdviceSlide key="advice" />,                        // 26 - 给学弟学妹的3个建议
    <WechatArticleSlide key="wechat-article" />,         // 27 - 公众号文章：价值与焦虑
    <BeingHumanSlide key="beinghuman" />,                // 28 - Being Human
    <ThankYouSlide key="thankyou" />,                    // 29 - 谢谢
  ];

  return (
    <SlideContainer 
      slides={slides} 
      isDark={true}
    />
  );
}
