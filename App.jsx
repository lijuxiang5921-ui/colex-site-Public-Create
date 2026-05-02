import React, { useEffect } from "react";
import "./App.css";

export default function App() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.14 }
    );

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="site">
      <Hero />
      <Statement theme="white">客服，离成交最近。</Statement>
      <Statement theme="dark">但大多数企业，仍然把它当成成本。</Statement>
      <PainPoints />
      <Statement theme="soft">真正的增长，常常流失在对话里。</Statement>
      <ProductIntro />
      <ProductSystem />
      <Engine />
      <Value />
      <Cases />
      <DataWall />
      <Guarantee />
      <Warmth />
      <BrandStory />
      <FinalBelief />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <nav className="nav">
        <div className="brand-mini">
          <Logo size="mini" />
          <span>COLEX</span>
        </div>
        <div className="nav-links">
          <a href="#product">喜见 C1</a>
          <a href="#cases">案例</a>
          <a href="#contact">联系</a>
        </div>
        <a href="#contact" className="nav-button">预约演示</a>
      </nav>

      <div className="hero-inner reveal hero-reveal">
        <Logo size="large" animated />
        <p className="eyebrow">AI Customer Experience System</p>
        <h1>把客服，<br />从成本变成增长。</h1>
        <p className="hero-copy">
          COLEX 为电商与品牌企业构建客户体验系统。<br />
          用 AI、流程与数据，让服务成为增长能力。
        </p>
        <div className="hero-actions">
          <a href="#contact" className="primary">预约演示</a>
          <a href="#product" className="secondary">了解喜见 C1</a>
        </div>
      </div>
    </section>
  );
}

function Statement({ children, theme }) {
  return (
    <section className={`statement ${theme}`}>
      <div className="statement-inner reveal">
        <p>{children}</p>
      </div>
    </section>
  );
}

function PainPoints() {
  return (
    <section className="section gray">
      <div className="wrap section-head reveal">
        <p className="eyebrow blue">THE PROBLEM</p>
        <h2>每一次响应，<br />都在影响成交。</h2>
        <p className="subcopy">在电商和直播场景里，客户不会等待太久。服务效率，就是成交效率。</p>
      </div>
      <div className="wrap cards three stagger">
        <Feature title="响应慢一点" text="客户就走了。尤其在大促和直播场景里，等待就是流失。" />
        <Feature title="解释多一点" text="客服表达不一致，转化效率会被不断稀释。" />
        <Feature title="流程乱一点" text="售后、投诉、物流异常无法闭环，成本会持续失控。" />
      </div>
    </section>
  );
}

function ProductIntro() {
  return (
    <section className="section white" id="product">
      <div className="wrap product-layout reveal">
        <div>
          <p className="eyebrow blue">XIJIAN C1</p>
          <h2>喜见 C1</h2>
        </div>
        <p className="lead">
          第一代客户体验引擎。不是替代客服，而是把优秀客服的经验、话术、流程与判断，沉淀成可以持续运行的系统。
        </p>
      </div>
    </section>
  );
}

function ProductSystem() {
  return (
    <section className="section dark-block">
      <div className="wrap section-head reveal">
        <p className="eyebrow light-text">HOW IT WORKS</p>
        <h2>AI、流程、人工，<br />一起工作。</h2>
        <p className="subcopy dark-copy">系统接住重复问题，人工处理关键节点，让服务稳定、可控、可复盘。</p>
      </div>
      <div className="wrap cards three stagger">
        <Feature light title="AI 自动回复" text="承接高频问题，减少重复劳动，让客服更专注关键对话。" />
        <Feature light title="流程控制" text="从售前咨询到售后工单，让每一步都可追踪、可复盘。" />
        <Feature light title="人工协同" text="复杂问题交给人，标准问题交给系统，形成稳定协作。" />
      </div>
    </section>
  );
}

function Engine() {
  return (
    <section className="engine-section">
      <div className="engine-card reveal">
        <div>
          <p className="eyebrow light-text">POWERED BY COLEX C1</p>
          <h2>C1 / C1 Plus / C1 Pro</h2>
          <p>
            从基础接待，到复杂业务流程，再到全链路客户体验优化，COLEX C1 体系可以随着客户业务规模持续升级。
          </p>
        </div>
        <div className="engine-levels">
          <span>C1</span><span>C1 Plus</span><span>C1 Pro</span>
        </div>
      </div>
    </section>
  );
}

function Value() {
  return (
    <section className="section white" id="value">
      <div className="wrap split reveal">
        <h2>不只是降低成本。<br />更是提升增长。</h2>
        <p className="lead">
          客服不只是回答问题。它影响咨询转化、售后体验、用户复购和品牌口碑。COLEX 的目标，是让客服成为增长链路中的一部分。
        </p>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section className="section gray" id="cases">
      <div className="wrap section-head reveal">
        <p className="eyebrow blue">CASE STUDIES</p>
        <h2>真实业务里，<br />看见增长。</h2>
      </div>
      <div className="wrap case-grid">
        <Case title="某3C品牌" stat="转化率 +18%" text="通过专业产品知识库与关联推荐话术，售前咨询转化显著提升。" />
        <Case title="某服装品牌" stat="退货率下降 60%" text="尺码推荐、场景化导购和售后规则统一后，退换货问题明显减少。" />
        <Case title="某食品品牌" stat="一次解决率 +21%" text="全平台咨询、物流异常和私域服务统一管理，减少重复咨询。" />
        <Case title="某潮玩品牌" stat="响应 19s" text="新品发售高峰期自动分流，粉丝咨询被更快接住。" />
      </div>
    </section>
  );
}

function DataWall() {
  return (
    <section className="section white">
      <div className="wrap stats">
        <Stat num="13 年" label="电商客服沉淀" />
        <Stat num="10,000+" label="累计服务客户" />
        <Stat num="36+" label="主流平台覆盖" />
        <Stat num="1,000万+" label="真实话术数据" />
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="section dark-block blue-dark">
      <div className="wrap split reveal">
        <h2>用确定性，<br />应对业务的不确定。</h2>
        <div className="guarantee-list">
          <p>7×24 稳定运营</p>
          <p>大促弹性扩容</p>
          <p>标准化 SOP 接入</p>
          <p>数据复盘与持续优化</p>
        </div>
      </div>
    </section>
  );
}

function Warmth() {
  return <Statement theme="white">系统不是让服务变冷。</Statement>;
}

function BrandStory() {
  return (
    <section className="section warm" id="story">
      <div className="wrap narrow reveal">
        <p className="eyebrow">BRAND STORY</p>
        <h2>那些被认真对待的需求，<br />不应该被遗忘。</h2>
        <p className="lead story-lead">
          过去，我们靠人去记住这些在意。今天，我们用 COLEX，把经验留下来，把温度留下来。不是让系统变冷，而是让每一次用心的回应，都能在下一次继续发生。
        </p>
      </div>
    </section>
  );
}

function FinalBelief() {
  return <Statement theme="dark">而是让温度，<br />可以被保存。</Statement>;
}

function CTA() {
  return (
    <section className="contact final-hero" id="contact">
      <Logo size="large" animated />
      <p className="eyebrow blue">START WITH COLEX</p>
      <h2>让每一次对话，<br />都被看见。</h2>
      <p>预约一次 COLEX 喜见 C1 演示，看看你的客服还有多少增长空间。</p>
      <div className="hero-actions">
        <a href="mailto:hello@colex.ai" className="primary">联系我们</a>
        <a href="#top" className="secondary">回到首页</a>
      </div>
    </section>
  );
}

function Logo({ size = "medium", light = false, animated = false }) {
  return (
    <div className={`logo ${size} ${light ? "light" : ""} ${animated ? "animated" : ""}`}>
      <i />
      <i />
    </div>
  );
}

function Feature({ title, text, light = false }) {
  return (
    <div className={`feature reveal ${light ? "feature-light" : ""}`}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Case({ title, stat, text }) {
  return (
    <div className="case-card reveal">
      <span>{title}</span>
      <strong>{stat}</strong>
      <p>{text}</p>
    </div>
  );
}

function Stat({ num, label }) {
  return (
    <div className="stat reveal">
      <strong>{num}</strong>
      <span>{label}</span>
    </div>
  );
}
