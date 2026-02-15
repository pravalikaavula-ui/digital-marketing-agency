import { useMemo, useState } from "react";
import "./Portfolio.css";

const PROJECTS = [
  {
    id: 1,
    title: "Local Gym – SEO Growth",
    category: "SEO",
    summary: "Improved organic traffic with on-page SEO + content strategy.",
  },
  {
    id: 2,
    title: "E-commerce – Paid Ads ROI",
    category: "Ads",
    summary: "Optimized Google Ads to reduce CPA and increase conversions.",
  },
  {
    id: 3,
    title: "Restaurant – Social Campaign",
    category: "Social",
    summary: "Boosted engagement with weekly reels + content calendar.",
  },
  {
    id: 4,
    title: "SaaS – Landing Page Content",
    category: "Content",
    summary: "Wrote conversion copy and improved sign-up rate.",
  },
  {
    id: 5,
    title: "Startup – SEO Technical Fixes",
    category: "SEO",
    summary: "Fixed site structure, speed issues, and improved indexing.",
  },
  {
    id: 6,
    title: "Brand – Paid + Social Combo",
    category: "Ads",
    summary: "Ran integrated campaigns to increase leads across channels.",
  },
];

const FILTERS = ["All", "SEO", "Ads", "Social", "Content"];

function ProjectCard({ title, category, summary }) {
  return (
    <div className="projectCard">
      <div className="projectTop">
        <h3 className="projectTitle">{title}</h3>
        <span className="tag">{category}</span>
      </div>

      <h4 className="caseTitle">Case Summary</h4>
      <p className="projectSummary">{summary}</p>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="portfolioPage">
      <section className="portfolioHero">
        <h1>Portfolio</h1>
        <p>
          A few examples of the results we’ve delivered across SEO, paid ads,
          social media, and content. Use filters to explore by category.
        </p>

        <div className="filters" role="tablist" aria-label="Portfolio filters">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={`filterBtn ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section className="portfolioGrid" aria-label="Portfolio projects">
        {filteredProjects.map((p) => (
          <ProjectCard
            key={p.id}
            title={p.title}
            category={p.category}
            summary={p.summary}
          />
        ))}
      </section>
    </div>
  );
}
