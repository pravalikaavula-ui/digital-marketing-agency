import "./About.css";

function Stat({ number, label }) {
  return (
    <div className="statCard">
      <p className="statNumber">{number}</p>
      <p className="statLabel">{label}</p>
    </div>
  );
}

function ValueCard({ icon, title, desc }) {
  return (
    <div className="valueCard">
      <div className="valueTop">
        <span className="valueIcon" aria-hidden="true">
          {icon}
        </span>
        <h3>{title}</h3>
      </div>
      <p>{desc}</p>
    </div>
  );
}

function TeamCard({ initials, name, role, bio }) {
  return (
    <div className="teamCard">
      <div className="avatar" aria-hidden="true">
        {initials}
      </div>
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <p>{bio}</p>
    </div>
  );
}

export default function About() {
  return (
    <div className="aboutPage">
      <section className="aboutHero">
        <h1>About</h1>
        <p>
          Elevate Digital is a performance-focused marketing team helping
          businesses grow through SEO, paid ads, content, and analytics. We keep
          strategy simple, execution sharp, and reporting transparent.
        </p>

        <div className="stats" aria-label="Company stats">
          <Stat number="120+" label="Campaigns launched" />
          <Stat number="35%" label="Avg. conversion lift" />
          <Stat number="50+" label="Happy clients" />
          <Stat number="4.8/5" label="Client rating" />
        </div>
      </section>

      <section>
        <h2 className="sectionTitle">Our Values</h2>
        <div className="valuesGrid">
          <ValueCard
            icon="🧠"
            title="Strategy First"
            desc="We start with research, goals, and a clear plan—then execute."
          />
          <ValueCard
            icon="📊"
            title="Data-Driven"
            desc="Every decision is guided by metrics, tests, and performance insights."
          />
          <ValueCard
            icon="🤝"
            title="Transparency"
            desc="You’ll always know what we did, why we did it, and what’s next."
          />
        </div>
      </section>

      <section>
        <h2 className="sectionTitle">Meet the Team</h2>
        <div className="teamGrid">
          <TeamCard
            initials="AD"
            name="Aisha Desai"
            role="Growth Strategist"
            bio="Builds full-funnel plans that align marketing with business outcomes."
          />
          <TeamCard
            initials="JM"
            name="Jordan Miller"
            role="Paid Media Specialist"
            bio="Optimizes search and social ads to maximize ROI and reduce CPA."
          />
          <TeamCard
            initials="SR"
            name="Sofia Reyes"
            role="SEO & Content Lead"
            bio="Creates content + technical SEO improvements that drive organic growth."
          />
        </div>
      </section>
    </div>
  );
}
