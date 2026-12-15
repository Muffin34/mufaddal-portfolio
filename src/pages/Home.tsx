import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Award,
  Trophy,
  Plus,
  Download,
  Mail,
  Expand,
  Clapperboard,
  Layers,
  AudioLines,
} from "lucide-react";
import content from "../content/home.json";
import work from "../content/work.json";
import InteractiveDemo from "../components/InteractiveDemo";
import {
  Header,
  Footer,
  SectionHeading,
  FilmCard,
  VideoPlayer,
  Modal,
  ContactForm,
  TextLink,
} from "../components/Portfolio";
import "./Home.css";

type GalleryImage = { src: string; alt: string };
const capabilityIcons = [Clapperboard, Layers, AudioLines];

export default function Home() {
  const [filmIndex, setFilmIndex] = useState<number | null>(null);
  const [gallery, setGallery] = useState<GalleryImage | null>(null);
  const films = content.selectedWorks.map((project) => ({
    id: project.videoId,
    title: project.title,
  }));

  return (
    <>
      <Header />
      <main id="main" className="employer-home">
        <section className="profile-intro wrap" aria-labelledby="hero-title">
          <div className="intro-meta">
            <img src={content.profileImage} alt="" width="64" height="64" />
            <div>
              <p className="intro-name">
                {content.hero.line1} {content.hero.line2}
              </p>
              <span className="intro-location">Nagpur, India</span>
              <span className="availability">
                <i />
                {content.availabilityText}
              </span>
            </div>
          </div>
          <h1 id="hero-title">{content.hero.highlight}</h1>
          <p className="intro-description">{content.hero.body}</p>
          <div className="intro-actions">
            <a
              className="button"
              href="#selected-work"
              aria-label="View selected work"
            >
              View work <ArrowDown size={18} />
            </a>
            <a
              className="button button-outline"
              download
              href={content.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Download resume <Download size={18} />
            </a>
          </div>
          <div className="intro-evidence">
            <dl className="intro-facts">
              {content.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
            <a className="intro-award" href="#awards">
              <Trophy size={26} aria-hidden="true" />
              <span>
                {content.awardsSection.awards.length} Telly Award-winning
                projects
                <small>Use of Generative AI, 2026</small>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section wrap featured-section" id="selected-work">
          <SectionHeading title="Selected work">
            <TextLink to="/work">View all work</TextLink>
          </SectionHeading>
          <div className="selected-grid">
            {content.selectedWorks.map((project, index) => (
              <article
                className="selected-project"
                key={project.videoId}
                id={
                  project.videoId === content.saasSpotlight.videoId
                    ? "product-motion"
                    : undefined
                }
              >
                <FilmCard
                  film={films[index]}
                  category={project.tags[0]}
                  onPlay={() => setFilmIndex(index)}
                />
                <p className="project-description">{project.result}</p>
                <div className="contribution">
                  <h4>My contribution</h4>
                  <p>{project.role}</p>
                </div>
                <p className="project-tools">{project.tools}</p>
              </article>
            ))}
            <InteractiveDemo demo={work.interactiveDemo} compact />
          </div>
        </section>

        <section id="awards" className="awards-band">
          <div className="wrap awards-layout">
            <div className="awards-intro">
              <p className="eyebrow">
                <Award size={20} />
                {content.awardsSection.eyebrow}
              </p>
              <h2>{content.awardsSection.title}</h2>
              <p>{content.awardsSection.description}</p>
            </div>
            <div className="award-list">
              {content.awardsSection.awards.map((award) => (
                <a
                  href={award.url}
                  target="_blank"
                  rel="noreferrer"
                  key={award.url}
                >
                  <h3>
                    {award.title.replace("Maximizing Your Education: ", "")}
                  </h3>
                  <p>{award.brief}</p>
                  <div>
                    <span>{award.category}</span>
                    <ArrowUpRight size={20} />
                  </div>
                  <span className="award-source">Official winner listing</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="capabilities">
          <SectionHeading
            label="What I bring"
            title={content.capabilitiesSection.title}
          >
            <p className="section-intro">
              {content.capabilitiesSection.description}
            </p>
          </SectionHeading>
          <div className="capabilities-grid">
            {content.capabilitiesSection.items.map((item, index) => {
              const Icon = capabilityIcons[index % capabilityIcons.length];
              return (
                <div className="capability" key={item.title}>
                  <Icon size={25} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>{item.tools}</span>
                </div>
              );
            })}
          </div>
          <div className="workflow-overview">
            <h3>My production workflow</h3>
            <ol>
              {content.capabilitiesSection.workflow.map((step, index) => (
                <li key={step.title}>
                  <span className="workflow-number">0{index + 1}</span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="cgi" className="section cgi-band">
          <div className="wrap">
            <SectionHeading
              label={content.cgiSection.eyebrow}
              title={content.cgiSection.title}
            >
              <p className="section-intro">{content.cgiSection.description}</p>
            </SectionHeading>
            <div className="cgi-projects">
              {content.cgiSection.cases.map((project) => {
                const images: GalleryImage[] =
                  "galleryImages" in project && project.galleryImages
                    ? project.galleryImages
                    : [];
                return (
                  <details className="cgi-project" key={project.title}>
                    <summary>
                      <div className="cgi-cover">
                        <img
                          src={images[2]?.src || project.image}
                          alt={project.title}
                          loading="lazy"
                        />
                        <span className="cgi-open">
                          <Plus size={23} />
                        </span>
                      </div>
                      <div className="cgi-caption">
                        <p className="eyebrow">{project.type}</p>
                        <h3>{project.title}</h3>
                        <p>{project.client}</p>
                        <span className="case-action">
                          Case study & workflow <Plus size={15} />
                        </span>
                      </div>
                    </summary>
                    <div className="cgi-details">
                      <p className="cgi-summary">{project.summary}</p>
                      {images.length > 0 && (
                        <div className="image-gallery">
                          {images.map((image) => (
                            <button
                              key={image.src}
                              onClick={() => setGallery(image)}
                              aria-label={`Expand ${image.alt}`}
                            >
                              <img
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                              />
                              <Expand size={16} />
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="case-columns">
                        <div>
                          <p className="eyebrow">The brief</p>
                          <p>{project.caseStudy}</p>
                          <p className="eyebrow">My contribution</p>
                          <p>{project.role}</p>
                        </div>
                        <div>
                          <p className="eyebrow">Production workflow</p>
                          <ol>
                            {project.workflow.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      </div>
                      <div className="pipeline">
                        <span className="eyebrow">Pipeline</span>
                        <p>{project.pipeline}</p>
                      </div>
                      <div className="case-footer">
                        <p>
                          <strong>Tools</strong>
                          {project.tools}
                        </p>
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Source project <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </section>

        <section className="clients-section" aria-label="Brand experience">
          <div className="wrap clients-heading">
            <h2>{content.clientsSection.title}</h2>
            <p>{content.clientsSection.description}</p>
          </div>
          <div className="logo-marquee">
            <div className="logo-track">
              {[0, 1].map((copy) => (
                <div className="logo-set" key={copy} aria-hidden={copy === 1}>
                  {content.clientsSection.clients.map((client) => (
                    <div
                      className={
                        client.largerLogo ? "client-logo larger" : "client-logo"
                      }
                      key={client.name}
                    >
                      <img
                        src={client.logo}
                        alt={copy === 0 ? client.name : ""}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="about">
          <div className="about-profile">
            <img
              src={content.profileImage}
              alt="Mufaddal Kachwala"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">About me</p>
              <h2>{content.leadershipSection.title}</h2>
              <p>{content.leadershipSection.description}</p>
            </div>
          </div>
          <div className="leadership-support">
            {content.leadershipSection.strengths.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <div id="experience" className="experience">
            <div>
              <p className="eyebrow">Career</p>
              <h3>Experience</h3>
              <a
                className="text-link"
                download
                href={content.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Download resume <Download size={17} />
              </a>
            </div>
            <div>
              {content.experiences.map((job, index) => (
                <details
                  className="experience-row"
                  key={job.company}
                  open={index === 0}
                >
                  <summary>
                    <span>
                      <strong>{job.company}</strong>
                      <span>{job.title}</span>
                      {"engagement" in job && (
                        <span className="engagement">{job.engagement}</span>
                      )}
                    </span>
                    <span className="experience-period">{job.period}</span>
                    <Plus size={18} />
                  </summary>
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
          <div className="toolkit">
            <p className="eyebrow">Tools & workflow</p>
            <div>
              {Array.from(
                new Set([
                  ...content.softwareSkills.map((skill) => skill.name),
                  "3ds Max",
                  "V-Ray",
                  "Substance Painter",
                  "PlayCanvas",
                  "Gen AI workflow",
                ]),
              ).map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
          <div className="education">
            <p className="eyebrow">Education</p>
            {content.education.map((item) => (
              <p key={item.school}>
                <strong>{item.school}</strong> / {item.program}
                <span>{item.period}</span>
              </p>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-band">
          <div className="wrap">
            <div className="contact-heading">
              <div>
                <p className="eyebrow">Get in touch</p>
                <h2>{content.contactCard.title}</h2>
              </div>
              <div className="contact-meta">
                <span className="availability">
                  <i />
                  {content.availabilityText}
                </span>
                <p>{content.availabilityFor.join(" / ")}</p>
              </div>
            </div>
            <div className="contact-grid">
              <div>
                <a
                  className="contact-email"
                  href={`mailto:${content.contactEmail}`}
                >
                  <Mail size={18} />
                  {content.contactEmail}
                </a>
                <a
                  className="text-link"
                  download
                  href={content.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download resume <Download size={18} />
                </a>
                <a
                  className="text-link"
                  href={content.linktreeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  More links <ArrowUpRight size={18} />
                </a>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {filmIndex !== null && (
        <VideoPlayer
          films={films}
          index={filmIndex}
          onChange={setFilmIndex}
          onClose={() => setFilmIndex(null)}
        />
      )}
      {gallery && (
        <Modal
          title={gallery.alt}
          onClose={() => setGallery(null)}
          className="image-dialog"
        >
          <img src={gallery.src} alt={gallery.alt} />
        </Modal>
      )}
    </>
  );
}
