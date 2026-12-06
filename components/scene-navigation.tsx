"use client";

import { useEffect, useState } from "react";

const scenes = [
  { id: "scene-01", number: "01", label: "故事路径" },
  { id: "scene-02", number: "02", label: "作品选读" },
  { id: "scene-03", number: "03", label: "正在发生" },
  { id: "scene-04", number: "04", label: "一起聊聊" },
] as const;

export function SceneNavigation() {
  const [activeSceneId, setActiveSceneId] = useState<string>(scenes[0].id);

  useEffect(() => {
    const targets = scenes
      .map((scene) => document.getElementById(scene.id))
      .filter((target): target is HTMLElement => target !== null);
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          )[0];

        if (current) setActiveSceneId(current.target.id);
      },
      { rootMargin: "-25% 0px -58% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const moveToScene = (index: number) => {
    const scene = scenes[index];
    if (!scene) return;

    setActiveSceneId(scene.id);
    document.getElementById(scene.id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    document.getElementById(`scene-link-${scene.id}`)?.focus();
  };

  return (
    <nav className="scene-navigation" aria-label="场次导航">
      <span className="scene-navigation-heading">SCENE 01 — 04</span>
      <div className="scene-navigation-links">
        {scenes.map((scene, index) => (
          <a
            className={`scene-navigation-link${activeSceneId === scene.id ? " is-active" : ""}`}
            href={`#${scene.id}`}
            id={`scene-link-${scene.id}`}
            key={scene.id}
            aria-label={`SCENE ${scene.number}：${scene.label}`}
            aria-current={activeSceneId === scene.id ? "location" : undefined}
            onClick={() => setActiveSceneId(scene.id)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                moveToScene(
                  (index + (event.key === "ArrowDown" ? 1 : -1) + scenes.length) %
                    scenes.length,
                );
              }
            }}
          >
            <span className="scene-navigation-number">{scene.number}</span>
            <span className="scene-navigation-label">{scene.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
