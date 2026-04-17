import { motion as Motion } from 'framer-motion'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6'
import { Phone, MessageCircle, ShieldCheck, Star, TreePine, Timer, CheckCircle2, BadgeCheck, ArrowRight, MapPin, Users, Sparkles, PlayCircle, Menu, X } from 'lucide-react'
import 'swiper/css'

const serviceAreas = ['Boise', 'Meridian', 'Eagle', 'Garden City', 'Star', 'Kuna', 'Nampa', 'Caldwell', 'Middleton', 'Melba', 'Idaho City', 'Emmett']
const services = [
  { slug: 'tree-removal', title: 'Tree Removal', description: 'Safe, controlled removals for hazardous, dead, or unwanted trees.' },
  { slug: 'tree-trimming-pruning', title: 'Tree Trimming & Pruning', description: 'Precision pruning that improves structure, health, and curb appeal.' },
  { slug: 'stump-grinding', title: 'Stump Grinding', description: 'Fast, clean stump removal to reclaim and level your landscape.' },
  { slug: 'plant-health-care', title: 'Plant Health Care', description: 'Disease, pest, and soil health plans that protect long-term tree value.' },
]

const blogPosts = [
  { title: 'How to spot hazardous trees before storm season', category: 'Safety', excerpt: 'Learn the warning signs that indicate a tree may fail during high winds.' },
  { title: 'Best pruning schedule for Idaho homeowners', category: 'Maintenance', excerpt: 'Seasonal pruning tips to improve growth and keep trees healthy year-round.' },
  { title: 'When to remove vs preserve a mature tree', category: 'Consulting', excerpt: 'A practical guide to deciding between removal and restorative care.' },
]

const slideImages = [
  'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1483794344563-d27a8d18014e?auto=format&fit=crop&w=1800&q=80',
]
const internalImages = {
  about: 'https://images.unsplash.com/photo-1615201172515-35a8b6f4f0f2?auto=format&fit=crop&w=1500&q=80',
  service: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1500&q=80',
  city: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1500&q=80',
  blog: 'https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1500&q=80',
  referral: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1500&q=80',
  contact: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1500&q=80',
}

const stagger = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65 } },
}
const processSteps = [
  { title: '1. Quick Consultation', text: 'Call, text, or submit your details. We ask the right questions to understand urgency and scope.' },
  { title: '2. On-Site Assessment', text: 'Our team evaluates tree condition, access routes, and safety risks before giving recommendations.' },
  { title: '3. Clear Estimate', text: 'You get a straightforward quote with the scope, timeline, and cleanup details clearly listed.' },
  { title: '4. Professional Execution', text: 'Certified crews complete the work efficiently and leave your property clean and secure.' },
]
const homeVideos = [
  {
    title: 'How to Prune a Tree (Expert Demo)',
    embedUrl: 'https://www.youtube.com/embed/ALhAQ76iiG0',
  },
  {
    title: "Tree Pruning Tips: Do's and Don'ts",
    embedUrl: 'https://www.youtube.com/embed/PzQcyT7M0uo',
  },
  {
    title: "Ask an Arborist: ABC's of Pruning",
    embedUrl: 'https://www.youtube.com/embed/IQhmIK-0HOc',
  },
]
const fallbackImage = 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1800&q=80'

function SafeImage({ src, alt, className, loading = 'lazy' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = fallbackImage
      }}
    />
  )
}

function Seo({ title, description }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Arborman Tree Care',
    image: 'https://arbormantreecare.net/wp-content/uploads/2024/01/logo.png',
    telephone: '+1-208-000-0000',
    address: { '@type': 'PostalAddress', addressLocality: 'Eagle', addressRegion: 'ID', addressCountry: 'US' },
    areaServed: serviceAreas,
    url: 'https://arbormantreecare.net',
    sameAs: [
      'https://www.linkedin.com/in/arbormantreecare/',
      'https://www.youtube.com/@ArbormanTreeCare',
      'https://www.facebook.com/arbormantreecare/',
      'https://x.com/Arborman_Tree',
      'https://www.instagram.com/arborman.jessica/',
    ],
  }
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className={`site-header ${menuOpen ? 'menu-open' : ''}`}>
      <Link to="/" className="logo" onClick={closeMenu}>Arborman Tree Care</Link>
      <nav className="nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/service-areas">Service Areas</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-cta">
        <a href="tel:+12080000000" className="btn btn-light">Call Now</a>
        <a href="tel:+12080000000" className="btn btn-emergency">24/7 Emergency</a>
      </div>
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={`mobile-nav ${menuOpen ? 'show' : ''}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
        <NavLink to="/service-areas" onClick={closeMenu}>Service Areas</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/blog" onClick={closeMenu}>Blog</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <a href="tel:+12080000000" className="btn btn-light">Call Now</a>
        <a href="tel:+12080000000" className="btn btn-emergency">24/7 Emergency</a>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Arborman Tree Care</h3>
        <p>Professional arborist services for Boise, Eagle, and the Treasure Valley.</p>
      </div>
      <div className="socials">
        <a href="https://www.facebook.com/arbormantreecare/" target="_blank" rel="noreferrer"><FaFacebookF /></a>
        <a href="https://www.instagram.com/arborman.jessica/" target="_blank" rel="noreferrer"><FaInstagram /></a>
        <a href="https://www.linkedin.com/in/arbormantreecare/" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
        <a href="https://www.youtube.com/@ArbormanTreeCare" target="_blank" rel="noreferrer"><FaYoutube /></a>
        <a href="https://x.com/Arborman_Tree" target="_blank" rel="noreferrer"><FaXTwitter /></a>
      </div>
    </footer>
  )
}

function FloatingActions() {
  return (
    <>
      <a className="whatsapp-float" href="https://wa.me/12080000000" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
      <div className="mobile-sticky">
        <a href="tel:+12080000000"><Phone size={16} /> Call</a>
        <a href="sms:+12080000000"><MessageCircle size={16} /> Text</a>
        <Link to="/contact">Estimate</Link>
      </div>
    </>
  )
}

function LeadForm({ qr = false }) {
  return (
    <form className="lead-form">
      <h3>{qr ? 'QR Exclusive Estimate Form' : 'Request Your Free Estimate'}</h3>
      {qr && <p className="muted">Use code <strong>TREESAVE10</strong> for your mailer discount.</p>}
      <input placeholder="Name" required />
      <input placeholder="Phone Number" required />
      <input type="email" placeholder="Email Address" required />
      <input placeholder="Home Address" required />
      <select><option>Service Type (Optional)</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select>
      <textarea placeholder="Tell us about your project" rows="4" />
      <button className="btn btn-primary" type="submit">Submit Estimate Request</button>
      <p className="muted">HouseCall Pro API Ready: POST this form payload to CRM endpoint.</p>
    </form>
  )
}

function InnerBanner({ title, subtitle, image }) {
  return (
    <section className="inner-banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="inner-overlay" />
      <div className="container inner-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  )
}

function StorySection({ title, text, image, reverse = false }) {
  return (
    <section className="section container">
      <div className={`story-grid ${reverse ? 'reverse' : ''}`}>
        <SafeImage src={image} alt={title} />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="story-points">
            <span><CheckCircle2 size={16} /> Detail-first planning</span>
            <span><CheckCircle2 size={16} /> Professional execution</span>
            <span><CheckCircle2 size={16} /> Satisfaction follow-up</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessSection({ title = 'How Our Service Process Works' }) {
  return (
    <section className="section container">
      <div className="center">
        <h2>{title}</h2>
      </div>
      <div className="cards">
        {processSteps.map((step) => (
          <article key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ImageGridSection({ title, images }) {
  return (
    <section className="section container">
      <h2>{title}</h2>
      <div className="image-grid">
        {images.map((image) => (
          <SafeImage key={image} src={image} alt={title} />
        ))}
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <Seo title="Arborman Tree Care | Boise Tree Service Experts" description="Premium tree care in Boise and Treasure Valley. Tree removal, trimming, stump grinding, and emergency service." />
      <section className="hero">
        <iframe
          className="hero-video-frame"
          src="https://www.youtube.com/embed/ALhAQ76iiG0?autoplay=1&mute=1&controls=0&loop=1&playlist=ALhAQ76iiG0&modestbranding=1&rel=0&playsinline=1"
          title="Tree care background video"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div className="hero-overlay" />
        <div className="container hero-grid">
          <Motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="hero-left">
            <p className="eyebrow">Boise + Eagle Trusted Arborists</p>
            <h1>Premium Tree Care That Protects Your Home, Property, and Peace of Mind</h1>
            <p>Agency-grade service experience for homeowners who value safety, clear communication, and a polished final result.</p>
            <div className="cta-row">
              <Link to="/contact" className="btn btn-primary">Request Free Estimate</Link>
              <a href="tel:+12080000000" className="btn btn-light">Call Now</a>
              <a href="sms:+12080000000" className="btn btn-outline">Text Us a Photo</a>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={16} /> Licensed & Insured</span>
              <span><Star size={16} /> 5-Star Rated</span>
              <span><BadgeCheck size={16} /> Award-Winning Service</span>
            </div>
            <div className="hero-stats">
              <article><h3>1500+</h3><p>Projects Completed</p></article>
              <article><h3>24/7</h3><p>Emergency Response</p></article>
              <article><h3>12</h3><p>Local Service Areas</p></article>
            </div>
          </Motion.div>
          <div className="hero-right">
            <LeadForm />
            <article className="glass-card">
              <p><Sparkles size={16} /> New this month: free canopy health check with full trimming package.</p>
              <a href="https://www.youtube.com/@ArbormanTreeCare" target="_blank" rel="noreferrer"><PlayCircle size={16} /> Watch Service Walkthrough</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section container">
        <Motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="center">
          <h2>Tree Care Built for Conversion and Trust</h2>
          <p>Every section is engineered to answer customer doubts quickly, build authority, and guide homeowners to take action.</p>
        </Motion.div>
        <div className="cards four">
          <article><TreePine /><h3>Modern Equipment</h3><p>High-performance tools for safer and cleaner execution.</p></article>
          <article><Timer /><h3>Fast Response</h3><p>Same-day callbacks and rapid scheduling windows.</p></article>
          <article><CheckCircle2 /><h3>Detailed Quotes</h3><p>No hidden fees, clear scopes, and honest recommendations.</p></article>
          <article><ShieldCheck /><h3>Safety First</h3><p>Industry protocols and insured crews on every project.</p></article>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <h2>Featured Services</h2>
          <div className="cards">
            {services.map((service) => (
              <Motion.article initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} key={service.slug}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to={`/services/${service.slug}`}>Learn More <ArrowRight size={14} /></Link>
              </Motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <h2>Google Review Style Testimonials</h2>
        <Swiper modules={[Autoplay]} autoplay={{ delay: 3500 }} loop spaceBetween={20} slidesPerView={1}>
          {['Great communication, punctual crew, and clean finish.', 'They removed a dangerous tree quickly after a storm.', 'Professional team with fair pricing and excellent results.'].map((quote, i) => (
            <SwiperSlide key={quote}>
              <article className="testimonial"><p>"{quote}"</p><strong>Verified Customer {i + 1}</strong></article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="section container">
        <h2>Project Gallery</h2>
        <Swiper modules={[Autoplay]} autoplay={{ delay: 2800 }} loop spaceBetween={16} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
          {slideImages.map((image) => (
            <SwiperSlide key={image}><SafeImage className="gallery-image" src={image} alt="Arborman tree service project" /></SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="section container">
        <h2>Service Video Gallery</h2>
        <p className="video-subtext">Play each video for practical arborist tips and business-relevant service education.</p>
        <div className="video-gallery">
          {homeVideos.map((video) => (
            <article className="video-card" key={video.embedUrl}>
              <div className="video-frame-wrap">
                <iframe
                  src={`${video.embedUrl}?rel=0&modestbranding=1`}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <h3>{video.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <StorySection
        title="Plant Health Care That Prevents Costly Tree Loss"
        text="Our plant health care programs combine diagnostics, soil conditioning, pest treatment, and ongoing monitoring. This protects your landscape investment and helps your trees stay strong through Idaho weather shifts."
        image="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1500&q=80"
      />
      <ProcessSection />
      <ImageGridSection
        title="Recent Tree Care Projects Across Treasure Valley"
        images={[
          'https://images.unsplash.com/photo-1593024792813-495672c28f5b?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1500&q=80',
        ]}
      />

      <section className="section dark">
        <div className="container cta-band">
          <div>
            <h2>Need Immediate Help After a Storm?</h2>
            <p>Our emergency team is ready for fallen limbs, hazardous trees, and urgent property threats.</p>
          </div>
          <a href="tel:+12080000000" className="btn btn-emergency">Call Emergency Team</a>
        </div>
      </section>

      <section className="section container faq">
        <h2>Frequently Asked Questions</h2>
        <details><summary>Do you offer emergency tree services?</summary><p>Yes, our 24/7 emergency crew handles storm damage and immediate hazards.</p></details>
        <details><summary>How quickly can I get an estimate?</summary><p>Most inquiries receive same-day response with a quick scheduling window.</p></details>
        <details><summary>Do you serve all Treasure Valley cities?</summary><p>Yes, including Boise, Meridian, Nampa, Eagle, and surrounding communities.</p></details>
      </section>
    </>
  )
}

function ServicesPage() {
  return (
    <main>
      <Seo title="Tree Services | Arborman Tree Care" description="Explore tree removal, trimming, stump grinding, and plant health services." />
      <InnerBanner title="Professional Tree Services" subtitle="Strategic tree care plans designed to improve safety, visual appeal, and long-term landscape health." image={internalImages.service} />
      <section className="section container">
        <div className="cards">{services.map((service) => <article key={service.slug}><h3>{service.title}</h3><p>{service.description}</p><Link to={`/services/${service.slug}`}>View Service Details</Link></article>)}</div>
      </section>
      <StorySection
        title="Why Homeowners Choose Arborman"
        text="From the first call to final cleanup, every process is optimized for trust and clarity. We provide proactive communication, photo updates, and service recommendations based on your property goals."
        image="https://images.unsplash.com/photo-1574263867128-a3d5c1b18db1?auto=format&fit=crop&w=1800&q=80"
      />
      <ProcessSection title="Our Service Execution Standards" />
      <ImageGridSection
        title="Service-Specific Field Work"
        images={[
          'https://images.unsplash.com/photo-1534710961216-75c88202f43e?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=1500&q=80',
        ]}
      />
    </main>
  )
}

function ServiceDetailPage() {
  const { serviceSlug } = useParams()
  const service = services.find((item) => item.slug === serviceSlug) || services[0]
  return (
    <main>
      <Seo title={`${service.title} | Arborman Tree Care`} description={service.description} />
      <InnerBanner title={service.title} subtitle={service.description} image={internalImages.service} />
      <section className="section container">
        <div className="split">
          <div>
            <h2>What You Get</h2>
            <ul className="service-list">
              <li>On-site evaluation by experienced team</li>
              <li>Property protection and controlled operations</li>
              <li>Thorough cleanup with final walkthrough</li>
              <li>Transparent recommendations and pricing</li>
            </ul>
            <SafeImage className="feature-image" src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1300&q=80" alt="Tree care crew at work" />
          </div>
          <LeadForm />
        </div>
      </section>
      <StorySection
        title={`Why ${service.title} Requires Skilled Execution`}
        text="Poorly planned tree work can damage structures, landscaping, and long-term tree health. Our certified workflow keeps the process safe, efficient, and predictable from start to finish."
        image="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1500&q=80"
        reverse
      />
      <section className="section container faq">
        <h2>{service.title} FAQs</h2>
        <details><summary>How soon can this service be scheduled?</summary><p>Most projects are scheduled quickly based on urgency, season, and weather conditions.</p></details>
        <details><summary>Will cleanup be included?</summary><p>Yes. Every project includes thorough debris cleanup and a final quality check.</p></details>
      </section>
    </main>
  )
}

function ServiceAreasPage() {
  return (
    <main>
      <Seo title="Service Areas | Arborman Tree Care" description="Serving Boise, Meridian, Eagle, Nampa and all Treasure Valley locations." />
      <InnerBanner title="Treasure Valley Service Areas" subtitle="Hyper-local pages built for city-level ranking and stronger maps visibility." image={internalImages.city} />
      <section className="section container">
        <div className="cards three">
          <article><MapPin /><h3>Localized Teams</h3><p>Fast dispatch routes for faster service windows across the valley.</p></article>
          <article><Users /><h3>Neighborhood Focus</h3><p>Property-friendly procedures with communication homeowners appreciate.</p></article>
          <article><ShieldCheck /><h3>Consistent Standards</h3><p>Same quality control process in every city we serve.</p></article>
        </div>
        <div className="city-grid">{serviceAreas.map((city) => <Link key={city} to={`/service-areas/${city.toLowerCase().replace(' ', '-')}`}>{city}</Link>)}</div>
      </section>
      <StorySection
        title="Locally Focused Teams for Faster Arrivals"
        text="Our route planning and service area structure are optimized for quicker arrival windows, better communication, and consistent quality no matter which Treasure Valley city you are in."
        image="https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1500&q=80"
      />
    </main>
  )
}

function CityPage() {
  const { citySlug } = useParams()
  const city = citySlug?.split('-').map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(' ')
  return (
    <main>
      <Seo title={`${city} Tree Service | Arborman`} description={`Local tree services in ${city}, Idaho including removal, trimming and emergency response.`} />
      <InnerBanner title={`${city} Tree Service Experts`} subtitle={`Premium tree removal, pruning, stump grinding, and emergency response in ${city}, Idaho.`} image={internalImages.city} />
      <section className="section container">
        <div className="split">
          <div>
            <h2>{city} Property Care, Done Right</h2>
            <p>We deliver responsive service, premium workmanship, and clean finishes for residential and commercial properties in {city}.</p>
            <SafeImage className="feature-image" src="https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?auto=format&fit=crop&w=1300&q=80" alt={`${city} tree service`} />
          </div>
          <LeadForm />
        </div>
      </section>
      <section className="section container">
        <div className="cards three">
          <article><h3>Local Knowledge</h3><p>We understand neighborhood tree patterns, weather stress, and property layouts in {city}.</p></article>
          <article><h3>Reliable Scheduling</h3><p>Our regional routing model helps maintain dependable appointment windows.</p></article>
          <article><h3>Consistent Quality</h3><p>Every city receives the same quality assurance process and customer support.</p></article>
        </div>
      </section>
    </main>
  )
}

function AboutPage() {
  return (
    <main>
      <Seo title="About Arborman Tree Care" description="Learn about our team, values, certifications and mission." />
      <InnerBanner title="About Our Team" subtitle="A people-first tree care company focused on safety, integrity, and service quality." image={internalImages.about} />
      <StorySection
        title="Built on Communication and Craftsmanship"
        text="We believe homeowners deserve clear timelines, honest recommendations, and a professional site finish every time. Our team is trained to balance arborist science with practical execution."
        image={internalImages.about}
      />
      <ImageGridSection
        title="Inside Our Team Culture"
        images={[
          'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1500&q=80',
          'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1500&q=80',
        ]}
      />
    </main>
  )
}
function GalleryPage() {
  return (
    <main>
      <Seo title="Awards and Gallery | Arborman" description="See awards, recognition, and before-after project imagery." />
      <InnerBanner title="Awards & Recognition" subtitle="Proof of performance, trust, and consistent customer satisfaction." image={slideImages[0]} />
      <section className="section container">
        <div className="cards">
          {slideImages.map((image) => (
            <article key={image}><SafeImage className="gallery-image" src={image} alt="Arborman award and project visual" /></article>
          ))}
        </div>
      </section>
      <section className="section container">
        <div className="cards three">
          <article><h3>Safety Certifications</h3><p>Recognized training and adherence to professional arborist safety practices.</p></article>
          <article><h3>Community Recognition</h3><p>Positive reputation built through transparent work and dependable service quality.</p></article>
          <article><h3>Client Satisfaction</h3><p>Strong reviews across local platforms from homeowners and businesses.</p></article>
        </div>
      </section>
    </main>
  )
}
function BlogPage() {
  return (
    <main>
      <Seo title="Tree Care Learning Center | Arborman" description="Tree care educational resources and blog articles for homeowners." />
      <InnerBanner title="Blog / Learning Center" subtitle="Helpful, practical tree care resources for homeowners and property managers." image={internalImages.blog} />
      <section className="section container">
        <div className="cards">
          {blogPosts.map((post) => (
            <article key={post.title}>
              <small>{post.category}</small>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <SafeImage className="feature-image small" src={internalImages.blog} alt={post.title} />
            </article>
          ))}
        </div>
      </section>
      <section className="section container faq">
        <h2>Popular Learning Topics</h2>
        <details><summary>How often should mature trees be professionally inspected?</summary><p>At least once yearly, plus after major storms or visible structural changes.</p></details>
        <details><summary>Can pruning improve tree health long-term?</summary><p>Yes. Correct seasonal pruning supports structure, airflow, and disease prevention.</p></details>
      </section>
    </main>
  )
}
function ReferralPage() {
  return (
    <main>
      <Seo title="Referral Program | Arborman" description="Refer friends and earn discounts through our referral rewards." />
      <InnerBanner title="Referral Program" subtitle="Refer a neighbor and both receive savings on qualified tree care services." image={internalImages.referral} />
      <section className="section container">
        <div className="cards three">
          <article><h3>Step 1</h3><p>Share Arborman with neighbors, family, and local groups.</p></article>
          <article><h3>Step 2</h3><p>They mention your name when booking service.</p></article>
          <article><h3>Step 3</h3><p>You both receive referral credits or seasonal discounts.</p></article>
        </div>
      </section>
      <StorySection
        title="Grow Through Trust-Based Referrals"
        text="Referral programs work best when service quality is consistently strong. We focus on clear communication and excellent field execution so customers confidently recommend us."
        image="https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1500&q=80"
      />
    </main>
  )
}
function ContactPage() {
  return (
    <main>
      <Seo title="Contact Arborman Tree Care" description="Get your free estimate for tree care in Boise and surrounding cities." />
      <InnerBanner title="Get In Touch" subtitle="Call, text, WhatsApp, or submit a quick estimate request." image={internalImages.contact} />
      <section className="section container">
        <div className="split">
          <div className="contact-card">
            <h2>Fast Response Team</h2>
            <p>Our office team responds quickly and helps you choose the right next step for your tree care project.</p>
            <a className="btn btn-primary" href="tel:+12080000000">Call Now</a>
          </div>
          <LeadForm />
        </div>
      </section>
      <section className="section container">
        <div className="cards three">
          <article><h3>Phone Support</h3><p>Speak directly with our team for fast scheduling and emergency requests.</p></article>
          <article><h3>Text Updates</h3><p>Receive status updates and appointment reminders directly by SMS.</p></article>
          <article><h3>Digital Convenience</h3><p>Submit project photos and details online for quicker estimate preparation.</p></article>
        </div>
      </section>
    </main>
  )
}
function QrOfferPage() {
  return (
    <main>
      <Seo title="QR Discount Offer | Arborman Tree Care" description="Exclusive QR campaign form for discounted tree care estimates." />
      <InnerBanner title="Special QR Offer Landing Page" subtitle="Thanks for scanning. Claim your local mailer discount with this quick form." image={slideImages[1]} />
      <section className="section container">
        <div className="split">
          <div className="contact-card">
            <h2>Exclusive Mailer Discount</h2>
            <p>Use your code today for priority scheduling and a limited-time pricing incentive.</p>
          </div>
          <LeadForm qr />
        </div>
      </section>
      <section className="section container faq">
        <h2>QR Campaign FAQs</h2>
        <details><summary>Who can use this discount?</summary><p>This QR page offer is available to local homeowners who received Arborman mailers/cards.</p></details>
        <details><summary>How long is the offer valid?</summary><p>Offers are seasonal; submit your form today to lock your priority scheduling window.</p></details>
      </section>
    </main>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="/service-areas" element={<ServiceAreasPage />} />
        <Route path="/service-areas/:citySlug" element={<CityPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/awards-gallery" element={<GalleryPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/referral-program" element={<ReferralPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/qr-offer" element={<QrOfferPage />} />
      </Routes>
      <Footer />
      <FloatingActions />
    </div>
  )
}

export default App
