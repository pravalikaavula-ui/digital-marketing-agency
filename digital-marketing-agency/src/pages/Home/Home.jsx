import "./Home.css";

function ServiceCard({ icon, title, desc }) {
  return (
    <div className="serviceCard">
      <div className="serviceTop">
        <span className="serviceIcon" aria-hidden="true">
          {icon}
        </span>
        <h3>{title}</h3>
      </div>
      <p>{desc}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div>
          <span className="badge">Digital Marketing Agency</span>
          <h1>Grow your brand with smart marketing</h1>
          <p>
            Elevate Digital helps businesses increase traffic, generate leads, and
            improve conversions through SEO, paid ads, and social media campaigns.
          </p>

          <div className="heroActions">
            <button className="btn btnPrimary">Get a Free Consultation</button>
            <button className="btn btnSecondary">View Our Work</button>
          </div>
        </div>

        <aside className="heroCard" aria-label="Key outcomes">
          <h3>What you’ll get</h3>
          <ul className="heroList">
            <li>SEO strategy + on-page improvements</li>
            <li>High-converting ad campaigns</li>
            <li>Content plan for consistent growth</li>
            <li>Monthly performance reporting</li>
          </ul>
        </aside>
      </section>

      {/* SERVICES */}
      <section>
        <h2 className="sectionTitle">Our Services</h2>

        <div className="servicesGrid">
          <ServiceCard
            icon="📈"
            title="SEO Optimization"
            desc="Improve rankings and drive consistent organic traffic."
          />
          <ServiceCard
            icon="🎯"
            title="Paid Ads"
            desc="Run Google & Meta ads focused on ROI and conversions."
          />
          <ServiceCard
            icon="📣"
            title="Social Media"
            desc="Build audience, engagement, and brand trust across platforms."
          />
          <ServiceCard
            icon="✍️"
            title="Content Marketing"
            desc="Create content that attracts, educates, and converts customers."
          />
        </div>
      </section>
    </div>
  );
}
