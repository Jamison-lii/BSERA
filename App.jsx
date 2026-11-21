import { useState } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#fields", label: "Fields" },
  { href: "#officers", label: "Officers" },
  { href: "#resources", label: "Resources" },
  { href: "#contact", label: "Contacts" },
];

const FIELDS = [
  { title: "Biochemistry & Biotechnology", text: "Biochemical processes, biotechnology, genetic engineering, and biomedical applications." },
  { title: "Cancer & Molecular Biology", text: "Cancer mechanisms, genetics, molecular diagnostics, and cellular biology." },
  { title: "Clinical & Reproductive Sciences", text: "Clinical embryology, reproductive biology, fertility, and developmental science." },
  { title: "Laboratory Medicine & Diagnostics", text: "Medical laboratory science, histopathology, cytopathology, and diagnostic methods." },
  { title: "Microbiology, Immunology & Bioinformatics", text: "Microorganisms, immune responses, biomedical data, and computational analysis." },
  { title: "Neuroscience, Pharmacology & Regenerative Medicine", text: "Nervous system research, drug action and safety, tissue engineering, and regeneration." },
  { title: "Public Health & Epidemiology", text: "Disease patterns, prevention, population health, and evidence-based interventions." },
];

const RESOURCES = [
  {
    title: "Papers & Journals",
    text: "Search for biomedical articles and discover published research.",
    links: [
      { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/" },
      { label: "Google Scholar", href: "https://scholar.google.com/" },
      { label: "Directory of Open Access Journals", href: "https://doaj.org/" },
    ],
  },
  {
    title: "Books & Reference",
    text: "Access textbooks and scholarly book collections.",
    links: [
      { label: "NCBI Bookshelf", href: "https://www.ncbi.nlm.nih.gov/books/" },
      { label: "OpenStax Science", href: "https://openstax.org/subjects/science" },
      { label: "Directory of Open Access Books", href: "https://www.doabooks.org/" },
    ],
  },
  {
    title: "Research Education",
    text: "Build skills in literature searching, reporting, and academic referencing.",
    links: [
      { label: "PubMed Search Help", href: "https://pubmed.ncbi.nlm.nih.gov/help/" },
      { label: "Vancouver / NLM Referencing", href: "https://www.nlm.nih.gov/bsd/uniform_requirements.html" },
      { label: "EQUATOR Reporting Guidelines", href: "https://www.equator-network.org/" },
    ],
  },
];

const OFFICERS = [
  { role: "President / Coordinator", text: "Leadership, coordination, and strategic direction." },
  { role: "Research Officer", text: "Research activities, scientific engagement, and collaboration." },
  { role: "Education Officer", text: "Learning activities, educational resources, and skills development." },
];

const DEFAULT_NOTE = "Preview form only — connect an official email or form service before launch.";
const SUBMIT_NOTE = "This is a preview. Add BSERA’s official email address to enable message sending.";

function Header() {
  return (
    <header>
      <a href="#home" className="brand">
        <div className="mark">B</div>
        <div>
          <div className="brandname">BSERA</div>
          <div className="brandline">Biomedical Research &amp; Education</div>
        </div>
      </a>
      <nav>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="eyebrow">Research · Learning · Collaboration</div>
      <h1>Advancing Biomedical Research and Education</h1>
      <p>
        Connecting biomedical science, research, and education to encourage scientific inquiry,
        strengthen knowledge, and support the development of future biomedical professionals.
      </p>
      <div className="actions">
        <a className="btn primary" href="#fields">Explore Our Fields</a>
        <a className="btn secondary" href="#about">Learn About BSERA</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="aboutgrid">
        <div>
          <div className="kicker">Who We Are</div>
          <h2>About BSERA</h2>
          <p>
            Biomedical Research and Education (BSERA) is a platform focused on promoting biomedical
            knowledge, research engagement, and educational development.
          </p>
          <p>
            Through shared learning, access to scientific resources, and collaboration across
            biomedical disciplines, BSERA aims to help students and researchers develop the skills
            and knowledge needed to contribute to science and healthcare.
          </p>
        </div>
        <aside className="note">
          <strong>Our purpose</strong>
          <p>
            To encourage evidence-informed learning, responsible research, and collaboration across
            biomedical sciences.
          </p>
          <p>
            <strong>Our approach</strong>
            <br />
            Learn continuously. Research responsibly. Share knowledge.
          </p>
        </aside>
      </div>
    </section>
  );
}

function Fields() {
  return (
    <section className="section fields" id="fields">
      <div className="sectionhead">
        <div className="kicker">Areas of Interest</div>
        <h2>Our Research Fields</h2>
        <p className="intro">
          Seven broad research areas bring related disciplines together, making the website easier
          to explore without overcrowding the page.
        </p>
      </div>
      <div className="fieldgrid">
        {FIELDS.map((field, i) => (
          <article className="field" key={field.title}>
            <div className="num">{String(i + 1).padStart(2, "0")}</div>
            <h3>{field.title}</h3>
            <p>{field.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section className="section" id="resources">
      <div className="sectionhead">
        <div className="kicker">Learn &amp; Explore</div>
        <h2>Research &amp; Educational Resources</h2>
        <p className="intro">
          Useful starting points for finding scientific literature, learning from books, and
          improving research skills.
        </p>
      </div>
      <div className="resourcegrid">
        {RESOURCES.map((res) => (
          <article className="resource" key={res.title}>
            <h3>{res.title}</h3>
            <p>{res.text}</p>
            {res.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} ↗
              </a>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}

function Officers() {
  return (
    <section className="section officers" id="officers">
      <div className="sectionhead">
        <div className="kicker">Our Team</div>
        <h2>Officers</h2>
        <p className="intro">
          The people responsible for guiding BSERA's activities and supporting its research and
          educational goals.
        </p>
      </div>
      <div className="officergrid">
        {OFFICERS.map((officer) => (
          <article className="officer" key={officer.role}>
            <h3>{officer.role}</h3>
            <p>{officer.text}</p>
          </article>
        ))}
      </div>
      <p className="previewtag">
        Officer names and photographs can be added when the official details are available.
      </p>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [note, setNote] = useState(DEFAULT_NOTE);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNote(SUBMIT_NOTE);
  };

  return (
    <section className="section" id="contact">
      <div className="contactgrid">
        <div>
          <div className="kicker">Get in Touch</div>
          <h2>Contact BSERA</h2>
          <p>
            For questions, research collaboration, educational activities, or resource
            contributions, use the contact form or add the organisation's official contact details
            here.
          </p>
          <p>
            <strong>Official email:</strong> To be added
            <br />
            <strong>Location:</strong> To be confirmed
          </p>
        </div>
        <form className="contactform" onSubmit={handleSubmit}>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Your email address" value={form.email} onChange={handleChange} required />
          <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
          <textarea name="message" placeholder="Your message" value={form.message} onChange={handleChange} required />
          <button type="submit">Prepare Message</button>
          <p className="previewtag">{note}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>BSERA</strong>
        <br />
        <span>Biomedical Research &amp; Education</span>
      </div>
      <div>Research with purpose. Education for progress.</div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <div className="topline" />
      <Header />
      <Hero />
      <About />
      <Fields />
      <Resources />
      <Officers />
      <Contact />
      <Footer />
    </>
  );
}
