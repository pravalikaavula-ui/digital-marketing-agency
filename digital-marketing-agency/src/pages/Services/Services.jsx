import { useState } from "react";
import "./Services.css";

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="faqItem">
      <button
        className="faqButton"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      {open && <div className="faqAnswer">{answer}</div>}
    </div>
  );
}

export default function Services() {
  return (
    <div className="servicesPage">
      <section className="servicesHero">
        <h1>Services</h1>
        <p>
          We help brands grow with full-funnel digital marketing—strategy,
          execution, and reporting. Pick what you need or combine services for
          maximum impact.
        </p>

        <div className="servicesGrid">
          <div className="serviceBox">
            <h3>SEO Optimization</h3>
            <p>Keyword research, on-page SEO, technical fixes, and content strategy.</p>
          </div>

          <div className="serviceBox">
            <h3>Paid Ads (PPC)</h3>
            <p>Google & Meta campaigns focused on leads, sales, and ROI.</p>
          </div>

          <div className="serviceBox">
            <h3>Social Media</h3>
            <p>Content planning, posting, engagement, and brand growth.</p>
          </div>

          <div className="serviceBox">
            <h3>Content Marketing</h3>
            <p>Blogs, landing pages, and conversion-focused copywriting.</p>
          </div>

          <div className="serviceBox">
            <h3>Email Marketing</h3>
            <p>Campaigns, automation flows, segmentation, and optimization.</p>
          </div>

          <div className="serviceBox">
            <h3>Analytics & Reporting</h3>
            <p>Monthly dashboards and insights to track performance.</p>
          </div>
        </div>
      </section>

      <section className="faqSection">
        <h2>FAQ</h2>

        <FaqItem
          question="How long does SEO take to show results?"
          answer="Most sites see early movement in 4–8 weeks, with stronger results in 3–6 months depending on competition and site health."
        />

        <FaqItem
          question="Do you manage Google Ads and Meta Ads?"
          answer="Yes. We can set up, optimize, and report on campaigns—focused on conversions and cost efficiency."
        />

        <FaqItem
          question="Will I get reports?"
          answer="Yes. We provide regular performance reporting with key metrics, insights, and next-step recommendations."
        />
      </section>
    </div>
  );
}
