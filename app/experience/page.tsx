import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { education, experiences } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "工作经历",
  description: "从纪录片编导、剧本编审到电影与剧集开发，郭姝涵的工作经历与教育背景。",
};

export default function ExperiencePage() {
  return (
    <main className="page-width detail-main">
      <header className="detail-heading">
        <p className="eyebrow">01 / 创作履历</p>
        <h1>
          十余年与故事相处，
          <br />
          <em>从纪录片走向大银幕。</em>
        </h1>
        <p className="detail-lede">
          从真实人物与现场出发，在剧本、影视策划和项目开发之间，寻找故事更有力量的表达。
        </p>
      </header>

      <section className="timeline-section" aria-labelledby="career-heading">
        <div className="subsection-heading">
          <span className="eyebrow">工作轨迹</span>
          <h2 id="career-heading">从观察到开发</h2>
        </div>
        <div className="career-timeline">
          {experiences.map((item, index) => (
            <Reveal className="career-item" key={`${item.period}-${item.role}`}>
              <span className="career-marker" aria-hidden="true">
                0{index + 1}
              </span>
              <div className="career-period">{item.period}</div>
              <div className="career-content">
                <h3>{item.role}</h3>
                <p className="career-organization">{item.organization}</p>
                <p className="career-description">{item.description}</p>
                <div className="tag-row">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="education-section" aria-labelledby="education-heading">
        <div className="education-heading">
          <GraduationCap size={23} strokeWidth={1.4} />
          <div>
            <span className="eyebrow">学习经历</span>
            <h2 id="education-heading">跨越电影与商业</h2>
          </div>
        </div>
        <div className="education-list">
          {education.map((item, index) => (
            <Reveal className="education-item" key={item.school}>
              <span>0{index + 1}</span>
              <strong>{item.school}</strong>
              <p>{item.program}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="page-next">
        <span>继续读下去</span>
        <Link href="/works/">
          作品经历 <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}
