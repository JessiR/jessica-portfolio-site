import ProjectCard from '@/components/ProjectCard';
import NorthArrowIcon from '@/components/NorthArrowIcon';
export default function Home() {
  return (
    <>

      <main>
        <section className="hero" aria-labelledby="intro-heading">
          <p className="eyebrow">Web developer. Artist. Creative thinker.</p>

          <h1 id="intro-heading">
            Thoughtful websites.
            <br />
            <span>A creative touch.</span>
          </h1>

          <p className="intro">
            I&apos;m Jessica, a WordPress developer with 16+ years of experience.
            I enjoy bringing designs to life, solving technical challenges,

            and building websites that are easy to use.
          </p>

          <a className="button" href="#work">
            Explore my work  <NorthArrowIcon className="arrow-icon" />
          </a>
        </section>

        <section id="work" className="content-section">
          <p className="eyebrow">Selected projects</p>
          <h2>Work I&apos;ve helped bring to life.</h2>

          <div className="project-grid">
            <ProjectCard
              title="Raulston Real Estate"
              shape="wide"
              category="WordPress · IDX Integration"
              description="Property searches, featured listings, and community pages for exploring the Treasure Valley."
              slug="raulston-real-estate"
              image="/images/projects/raulston-real-estate/raulston-card.webp"
            />

            <ProjectCard
              title="Vimana Fusion"
              shape="square"
              category="WordPress · WooCommerce · Membership"
              description="A membership website with a video catalog and exclusive member resources."
              slug="vimana-fusion"
            />

            <ProjectCard
              title="Mad House Farms"
              shape="standard"
              category="WooCommerce · Subscriptions"
              description="An online microgreens store with weekly subscriptions, one-time purchases, and recipes."
              slug="mad-house-farms"
            />

            <ProjectCard
              title="Sierra Fire Equipment"
              shape="square"
              category="WordPress · Product Catalog"
              description="A custom product catalog with organized equipment information and printer-friendly product pages."
              slug="sierra-fire-equipment"
            />

            <ProjectCard
              title="International Christians in Communion"
              shape="standard"
              category="WordPress · Nonprofit"
              description="A website sharing the organization's mission, events, and ways to get involved."
              slug="international-christians-in-communion"
            />

            <ProjectCard
              title="Trophy Ranch Realty"
              shape="wide"
              category="WordPress · Property Listings · Ranch & Land Sales"
              description="A real estate website featuring large hero images, property listings, and individual property pages with details and photo galleries."
              slug="trophy-ranch"
            />
          </div>
        </section>

        <section id="about" className="content-section">
          <p className="eyebrow">A little about me</p>
          <h2>Creativity is part of how I work.</h2>
          <p>
            I&apos;m based in Nampa, Idaho. I enjoy collaborating with a team
            and finding thoughtful solutions to challenging projects.
            Away from the screen, you&apos;ll often find me making art.
          </p>
        </section>

        <section id="contact" className="content-section">
          <p className="eyebrow">Get in touch</p>
          <h2>Let's connect.</h2>
          <a className="contact-link" href="mailto:hello@jessicarodgers.dev">
            hello@jessicarodgers.dev
          </a>
        </section>
      </main>

    </>
  );
}