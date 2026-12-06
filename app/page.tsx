import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, PenLine } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TextReveal } from "@/components/text-reveal";
import { CreativeDashboard } from "@/components/creative-dashboard";
import { ActionClapper, HeroSpotlight } from "@/components/hero-interactions";
import { SceneNavigation } from "@/components/scene-navigation";
import { WorkNoteDialog } from "@/components/work-note-dialog";
import { inDevelopment, works } from "@/lib/portfolio";
import { withBasePath } from "@/lib/site-path";

const featuredWorks = [works[0], works[4], works[9]];

export default function HomePage() {
  return (
    <main id="top">
      <SceneNavigation />
      <section className="home-hero page-width">
        <HeroSpotlight />
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="live-dot" /> 郭姝涵 · 编剧 / 故事策划
          </p>
          <h1>
            <span className="hero-title-line">
              <TextReveal>让故事从纸上，</TextReveal>
            </span>
            <span className="hero-title-line">
              <TextReveal delay={0.14}>
                <em>走到观众面前。</em>
              </TextReveal>
            </span>
          </h1>
          <p className="hero-description">
            从纪录片、剧本编审，到电影与剧集开发。我关心人物如何做出选择，也在意一个故事如何一步步成为作品。
          </p>
          <div className="hero-actions">
            <ActionClapper targetId="scene-01" />
            <Link className="quiet-link" href="/experience/">
              认识我的创作路径 <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="hero-caption">
            <span>从真实出发</span>
            <span className="caption-line" />
            <span>写到银幕之上</span>
          </div>
        </div>

        <Reveal className="hero-collage" aria-label="电影与剧集作品图像拼贴">
          <div className="collage-backdrop">
            <span className="collage-label">SELECTED STORIES</span>
            <span className="collage-number">01—11</span>
          </div>
          <div className="collage-photo collage-photo-main">
            <Image
              src={withBasePath("/images/zero-degrees.jpg")}
              alt="电影《零度极限》海报"
              fill
              priority
              sizes="(max-width: 760px) 85vw, 43vw"
            />
          </div>
          <div className="collage-photo collage-photo-small">
            <Image
              src={withBasePath("/images/eternal-love-of-dream.jpg")}
              alt="剧集《公子倾城》剧照"
              fill
              sizes="180px"
            />
          </div>
          <div className="collage-stamp">
            <PenLine size={17} strokeWidth={1.4} />
            <span>STORIES<br />IN PROGRESS</span>
          </div>
          <span className="collage-side-note">FILM · SERIES · WORDS</span>
        </Reveal>

        <a className="scroll-cue" href="#scene-01">
          <span>继续阅读</span> <ArrowDown size={14} />
        </a>
      </section>

      <section className="story-section section-pad" id="scene-01">
        <div className="page-width">
          <Reveal className="section-intro">
            <p className="eyebrow">01 / 一条故事的路径</p>
            <h2>
              从现实的观察，
              <br />
              到银幕上的<span>共鸣。</span>
            </h2>
            <p className="section-lede">
              我的工作始终围绕同一个问题：怎样把复杂的生活，整理成一个值得讲述的故事。
            </p>
          </Reveal>
          <div className="story-steps">
            <Reveal className="story-step" delay={0.04}>
              <span className="step-index">A</span>
              <div>
                <span className="step-kicker">观察 · 纪录片</span>
                <h3>先走进真实世界</h3>
                <p>从纪录片编导与双语制片起步，在人物和现场里寻找故事的入口。</p>
              </div>
              <span className="step-period">2003 — 2009</span>
            </Reveal>
            <Reveal className="story-step" delay={0.12}>
              <span className="step-index">B</span>
              <div>
                <span className="step-kicker">打磨 · 剧本编审</span>
                <h3>再把人物写清楚</h3>
                <p>进入剧本编审与策划工作，拆解结构、梳理人物，让表达落在可执行的文本里。</p>
              </div>
              <span className="step-period">2009 — 2015</span>
            </Reveal>
            <Reveal className="story-step" delay={0.2}>
              <span className="step-index">C</span>
              <div>
                <span className="step-kicker">开发 · 电影与剧集</span>
                <h3>让故事继续向前</h3>
                <p>在电影、剧集项目中参与内容策划、开发和剧本统筹，让文本走向制作。</p>
              </div>
              <span className="step-period">2015 — 2025</span>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <CreativeDashboard />
          </Reveal>
          <Link className="text-arrow" href="/experience/">
            查看完整经历 <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="selected-section section-pad" id="scene-02">
        <div className="page-width">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">02 / 作品选读</p>
              <h2>每一种媒介，<em>都是一种讲法。</em></h2>
            </div>
            <Link className="text-arrow desktop-only" href="/works/">
              浏览全部作品 <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="featured-grid">
            {featuredWorks.map((work, index) => (
              <Reveal className={`featured-card featured-card-${index + 1}`} key={work.id} delay={index * 0.08}>
                <WorkNoteDialog work={work}>
                  <button
                    type="button"
                    className="featured-art"
                    aria-label={`打开${work.title}作品档案`}
                  >
                    {work.image && (
                      <Image
                        src={withBasePath(work.image)}
                        alt={work.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 760px) 90vw, 33vw"
                      />
                    )}
                    <span className="featured-type">
                      {work.category === "film" ? "电影" : work.category === "series" ? "剧集" : "出版"}
                    </span>
                    <span className="featured-credit">
                      {work.story?.genre ?? work.note}
                    </span>
                    <span className="featured-note-prompt">
                      {work.story ? "展开故事档案" : "查看作品档案"}
                    </span>
                    <ArrowUpRight size={17} />
                  </button>
                </WorkNoteDialog>
                <div className="featured-caption">
                  <div>
                    <h3>{work.title}</h3>
                    <p>{work.format}</p>
                  </div>
                  <span>0{index + 1}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Link className="text-arrow mobile-only" href="/works/">
            浏览全部作品 <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="in-motion-section section-pad" id="scene-03">
        <div className="page-width in-motion-inner">
          <Reveal className="in-motion-copy">
            <p className="eyebrow">03 / 正在发生</p>
            <h2>
              有些故事，
              <br />
              <em>还在路上。</em>
            </h2>
            <p>
              从筹备制作到剧本写作中，这些项目仍在生长。每个阶段都有不同的创作问题，也等待合适的伙伴一起推进。
            </p>
            <Link className="button button-outline" href="/development/">
              走进开发现场 <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="project-index" aria-label="开发中项目选摘">
            {inDevelopment.slice(0, 4).map((project, index) => (
              <Reveal key={project.title} delay={index * 0.06}>
                <Link className="project-index-row" href="/development/">
                  <span>0{index + 1}</span>
                  <strong>{project.title}</strong>
                  <small>{project.category === "film" ? "电影" : "剧集"}</small>
                  <ArrowUpRight size={15} />
                </Link>
              </Reveal>
            ))}
            <span className="index-footnote">部分项目因创作阶段原因，暂不公开影像资料。</span>
          </div>
        </div>
      </section>

      <section className="home-contact section-pad" id="scene-04">
        <Reveal className="page-width contact-banner">
          <p className="eyebrow">04 / 一起聊聊</p>
          <h2>下一个故事，<em>也许从一次对话开始。</em></h2>
          <Link className="button button-light" href="/contact/">
            联系郭姝涵 <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
