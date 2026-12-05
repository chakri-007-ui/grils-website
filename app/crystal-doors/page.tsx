import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { ServiceData } from '@/components/structured-data'
import { ServiceCoverage } from '@/components/service-coverage'
import { SiteImage } from '@/components/site-image'

export const metadata = pageMetadata('/crystal-doors')

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

export default function CrystalDoorsPage() {
  return (
    <main className="details-page crystal-doors-page">
      <ServiceData path="/crystal-doors" name="Crystal doors" />
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Vizag Invisible Grills home">
          <SiteImage
            className="brand-mark"
            src="/images/prasad-enterprises-logo.png"
            alt="Vizag Invisible Grills"
          />
          <span>
            <strong>VIZAG</strong>
            <small>CRYSTAL DOORS</small>
          </span>
        </Link>

        <nav className="details-nav">
          <Link href="/">Home</Link>
          <a href="#overview">Overview</a>
          <a href="#design">The design</a>
          <a href="#applications">Applications</a>
        </nav>

        <Link className="header-cta" href="/#contact">
          Get a free quote <Arrow />
        </Link>
      </header>
      <nav className="coverage-breadcrumb section-pad" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Crystal doors</span></nav>

      <section className="details-hero scroll-reveal">
        <div className="details-hero-pattern" />
        <div className="details-hero-copy">
          <div className="eyebrow light">
            <span />
            CRYSTAL DOORS · VIZAG
          </div>
          <div className="details-hero-index">03 / HOME DESIGN</div>
          <h1>
            Bring the light in.
            <br />
            <em>Open up your home.</em>
          </h1>
          <p>
            A contemporary glass-door look that helps your interiors feel
            brighter, more connected and beautifully open.
          </p>
          <div className="hero-actions">
            <Link className="button button-saffron" href="/#contact">
              Discuss your project <Arrow />
            </Link>
            <Link className="text-link light-link" href="/">
              Back to home <Arrow />
            </Link>
          </div>
        </div>
        <div className="details-hero-meta">
          <span>CRYSTAL</span>
          <small>
            A BRIGHTER FEEL
            <br />
            FOR YOUR HOME
          </small>
        </div>
      </section>

      <section className="details-intro section-pad scroll-reveal" id="overview">
        <div className="section-kicker">A CLEAR, CONTEMPORARY LOOK</div>
        <div className="details-intro-grid">
          <h2>
            An open feel.
            <em> A considered finish.</em>
          </h2>
          <p className="lead">
            Crystal Doors bring a light, modern character to an opening.
            Share where you would like to use them and we can discuss the
            layout and finish that best suit your space.
          </p>
        </div>
      </section>

      <section className="feature-split section-pad scroll-reveal" id="design">
        <div className="feature-split-image">
          <SiteImage
            src="/images/crystal-doors-installation.png"
            alt="Crystal door installation with clear vertical panels in a modern home"
          />
        </div>
        <div className="feature-split-copy">
          <div className="section-kicker">A FEATURE THAT FEELS AT HOME</div>
          <h2>
            Make room for
            <em> more light.</em>
          </h2>
          <p className="lead">
            The clear, refined appearance creates a visual connection between
            spaces while adding a distinctive feature to your home. Every
            project starts with a conversation about your opening and the look
            you have in mind.
          </p>
          <ul className="feature-points">
            <li>A bright, contemporary appearance for your interior</li>
            <li>A graceful transition between connected spaces</li>
            <li>Layout and finish discussed around your opening</li>
          </ul>
        </div>
      </section>

      <section
        className="details-uses section-pad scroll-reveal"
        id="applications"
      >
        <div className="section-heading">
          <div>
            <div className="section-kicker">DESIGNED AROUND YOUR SPACE</div>
            <h2>
              One thoughtful detail.
              <br />
              <em>Many ways to use it.</em>
            </h2>
          </div>
          <p>
            Tell us about your home and the opening you have in mind, and
            we will help you explore a suitable Crystal Doors layout.
          </p>
        </div>

        <div className="details-use-grid">
          <div>
            <span>01</span>
            <h3>Living spaces</h3>
            <p>
              Create a brighter connection between rooms while keeping the
              overall look clean and contemporary.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Room entrances</h3>
            <p>
              Give an interior opening a distinctive glass-door feature that
              complements your home.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Made for your opening</h3>
            <p>
              Discuss your measurements, preferred layout and finish with our
              team before planning your project.
            </p>
          </div>
        </div>
      </section>

      <section className="details-cta section-pad scroll-reveal">
        <div>
          <div className="section-kicker light">LET’S PLAN YOUR PROJECT</div>
          <h2>
            A brighter home
            <br />
            <em>starts here.</em>
          </h2>
          <p>
            Get in touch to discuss Crystal Doors and find a look that suits
            your space.
          </p>
          <Link className="button button-saffron" href="/#contact">
            Get a free quote <Arrow />
          </Link>
        </div>
        <Link className="text-link light-link" href="/">
          Return to home <Arrow />
        </Link>
      </section>

      <footer className="details-footer">
        <Link className="brand" href="/">
          <SiteImage
            className="brand-mark"
            src="/images/prasad-enterprises-logo.png"
            alt="Vizag Invisible Grills"
          />
          <span>
            <strong>VIZAG</strong>
            <small>CRYSTAL DOORS</small>
          </span>
        </Link>
        <span>Visakhapatnam · Andhra Pradesh</span>
        <a href="tel:+917013378477">+91 7013378477</a>
      </footer>

      <div className="site-copyright-bar">
        © 2026 Vizag Invisible Grills · All rights reserved.
      </div>
    <ServiceCoverage />
    </main>
  )
}
