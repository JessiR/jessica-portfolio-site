export default function RaulstonProject() {
  return (
    <main>
      <a className="back-link" href="/#work">
        ← Back to selected work
      </a>

        <section className="project-intro">
            <p className="eyebrow">Custom WordPress website</p>
            <h1>Raulston Real Estate</h1>
        
            <a
            className="button"
            href="https://raulstonrealestate.com/"
            target="_blank"
            rel="noopener noreferrer"
            >
            Visit website <span aria-hidden="true">↗</span>
            </a>
        </section>

        <section className="content-section">
            <h2>The project</h2>

            <p>
                Raulston Real Estate wanted a website that introduced their team
                and helped visitors explore the Treasure Valley, browse homes,
                and connect with a realtor. Drone footage in the hero section
                gives visitors a look at the area, while featured listings on
                the homepage bring available properties into focus.
            </p>

            <p>
                Image cards lead to dedicated pages for popular Treasure Valley
                towns. Each town page brings together local property listings
                and recent blog posts, helping buyers get to know the communities
                where they're considering a home.
            </p>

            <h3>Features built around the client's needs</h3>

            <ul className="project-features">
                <li>Prominent calls to action for contacting a realtor.</li>
                <li>A hero video featuring drone footage of the Treasure Valley.</li>
                <li>A dedicated page introducing the real estate team.</li>
                <li>Featured property listings on the homepage.</li>
                <li>
                Individual town pages with property listings and
                community-focused blog posts.
                </li>
                <li>A testimonial slider sharing client experiences.</li>
                <li>A form for scheduling a call.</li>
                <li>An Instagram feed and a custom blog.</li>
            </ul>
        </section>


        <section className="content-section">
            <h2>My contribution</h2>

            <p>
                Our designer created the homepage design in Adobe XD. I developed
                it into a custom WordPress website and designed the remaining
                page layouts without additional wireframes. I used our
                ACF-powered theme framework, Foundation, and Flexbox to build
                responsive layouts and give the client control over their content.
            </p>

            <p>
                A big part of the build was organizing the property listings
                and community information. I integrated IDX property searches,
                added featured listings to the homepage, and built individual
                town pages with local listings and related blog posts.
                Image cards on the homepage give visitors a quick way to
                explore those towns.
            </p>

            <p>
                I also built the team page and custom blog, added a testimonial
                slider, call-scheduling form, and Instagram feed, and embedded
                the client-provided YouTube drone video in the hero section.
                Throughout the site, I added clear ways to call a realtor
                and adjusted the layouts for desktop, tablet, and mobile.
            </p>
        </section>

            <section className="content-section">
            <h2>Tools & technologies</h2>
            <ul className="project-tools">
            <li>WordPress</li>
            <li>PHP</li>
            <li>JavaScript</li>
            <li>HTML & CSS</li>
            <li>Advanced Custom Fields (ACF)</li>
            <li>Foundation Framework</li>
            <li>CSS Flexbox</li>
            <li>IDX integration</li>
            <li>Adobe Photoshop</li>
            <li>Adobe XD</li>
            </ul>
        </section>
    </main>
  );
}