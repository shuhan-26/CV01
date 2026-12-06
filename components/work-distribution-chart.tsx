"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  categoryColors,
  categoryLabels,
  works,
  type WorkCategory,
} from "@/lib/portfolio";

const chartData = (Object.keys(categoryLabels) as WorkCategory[]).map(
  (category) => ({
    category,
    name: categoryLabels[category],
    value: works.filter((work) => work.category === category).length,
  }),
);

type Props = {
  onSelect: (category: WorkCategory) => void;
};

export function WorkDistributionChart({ onSelect }: Props) {
  return (
    <aside className="work-chart">
      <div className="chart-heading">
        <span className="eyebrow">作品档案 · 分类</span>
        <h2>故事的不同形状</h2>
        <p>所列作品按呈现形式归档。选择图表或图例，筛选作品。</p>
      </div>
      <div
        className="chart-visual"
        role="img"
        aria-label="作品类型分布：电影 4 项，剧集 5 项，出版 2 项"
      >
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={82}
              paddingAngle={4}
              stroke="var(--surface)"
              strokeWidth={3}
              onClick={(_, index) => {
                const selectedCategory = chartData[index];
                if (selectedCategory) onSelect(selectedCategory.category);
              }}
            >
              {chartData.map((item) => (
                <Cell key={item.category} fill={categoryColors[item.category]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} 项`, name]}
              contentStyle={{
                border: "1px solid var(--line)",
                borderRadius: 0,
                background: "var(--surface)",
                color: "var(--ink)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="chart-total">
          <strong>{works.length}</strong>
          <span>项作品</span>
        </div>
      </div>
      <div className="chart-legend">
        {chartData.map((item) => (
          <button
            type="button"
            className="legend-item"
            key={item.category}
            onClick={() => onSelect(item.category)}
          >
            <span style={{ backgroundColor: categoryColors[item.category] }} />
            {item.name}
            <strong>{item.value}</strong>
          </button>
        ))}
      </div>
      <p className="chart-note">分类统计基于本页收录的作品，并非全部创作记录。</p>
    </aside>
  );
}
