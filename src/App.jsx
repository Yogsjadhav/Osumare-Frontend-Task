import { useState } from 'react'
import {
  ArrowLeft, ArrowRight, AtSign, Camera, ChartNoAxesCombined, ChevronDown, ChevronUp, CirclePlay, Clapperboard, FileText, Mail, Monitor, MousePointer2,
  MousePointerClick, PanelsTopLeft,
  Phone,
  Play, Search, Share2,
  ShieldCheck, Smartphone, ThumbsUp,
  TrendingUp, UsersRound,
} from 'lucide-react'
import './App.css'
import cityscape from './assets/background-complete 1.png'
import heroHouse from './assets/Header image.png'
import growthIllustration from './assets/cuate.png'
import houseIllustration from './assets/House.png'
import expertIllustration from './assets/Frame 892.png'
import testimonialImage from './assets/Video.png'
import osumareLogo from './assets/Osumare Logo-01 (2) 4.png'

const services = [
  [Search, 'Real Estate SEO', 'Help local buyers find your listings with search strategies built around the neighborhoods you serve.'],
  [MousePointer2, 'PPC Campaigns', 'Reach people actively looking to buy or rent, and make your campaign budget work harder.'],
  [Share2, 'Social Acceleration', 'Build a stronger presence and engage buyers across the social platforms they use every day.'],
  [FileText, 'Content Excellence', 'Tell your story with useful, compelling content that earns attention and inspires action.'],
  [Monitor, 'Web Design', 'Create seamless, high-performing digital experiences that turn visitors into customers.'],
  [ChartNoAxesCombined, 'Data-Driven Insights', 'Make informed decisions with clear reporting and insights that keep your strategy moving forward.'],
  [Share2, 'End-to-End Solutions', 'From the first interaction to post-purchase loyalty, we support every step of the customer journey.'],
  [Clapperboard, 'Video Marketing', 'Bring your brand to life with memorable video content that captures attention.'],
]

const insights = [
  [TrendingUp, 'Market Trends Analysis', 'Predictive insights to guide real estate strategies.'],
  [UsersRound, 'Targeted Buyer Persona', 'Understand and connect with your ideal property buyers.'],
  [ShieldCheck, 'Competitor Insights', 'Stand out in the property market with informed strategies.'],
  [Search, 'Visual Content Appeal', 'Captivate buyers with appealing visuals and immersive experiences.'],
]

const conversionFeatures = [
  [MousePointerClick, 'Call-to-Action Optimization', 'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.'],
  [PanelsTopLeft, 'Landing Page Efficiency', 'Tailored landing pages offer a seamless experience and a clear path to property enquiry.'],
  [Share2, 'Social Proof Utilization', 'Testimonials and success stories build trust and help hesitant prospects take action.'],
  [Smartphone, 'Mobile-Friendly Experience', 'Responsive design makes it easy to browse and enquire on any device.'],
]

const caseStudies = [
  [MousePointerClick, 'Effective CTAs', 'See how strategic calls to action drove more property enquiries and accelerated sales.'],
  [PanelsTopLeft, 'Conversion-Optimized Landing Pages', 'A considered landing page experience can make every visit more valuable.'],
  [ShieldCheck, 'Trust Building with Social Proof', 'Discover how client stories helped build buyer confidence for a property development project.'],
  [Smartphone, 'Mobile-First Success', 'A mobile-responsive approach helps more people enquire while they are on the go.'],
]

const questions = [
  ['How do you help real estate businesses grow online?', 'We bring strategy, creative, and performance marketing together to help you reach the right buyers and turn interest into enquiries.'],
  ['Which digital marketing services do you offer?', 'Our team supports SEO, paid campaigns, social media, content, web design, video, and full-funnel digital strategy.'],
  ['How does Osumare measure campaign success?', 'We track meaningful outcomes such as qualified enquiries, conversion rates, and campaign performance, then use those insights to keep improving.'],
]

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Osumare home">
      <img src={osumareLogo} alt="Osumare" />
    </a>
  )
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading mb-4 mb-lg-5">
      <h2>{title}</h2>
      {subtitle && <p className="mb-0">{subtitle}</p>}
    </div>
  )
}

function App() {
  const [openQuestion, setOpenQuestion] = useState(2)

  return (
    <>
      <header className="site-header container" >
        <div className="header-inner">
          <Logo />
          <a className="contact-link" href="#contact">Contact us</a>
        </div>
      </header>

      <main>
        <section className="hero py-5 px-3 px-md-4">
          <img className="cityscape" src={cityscape} alt=""  />
          <div className="hero-copy">
            <h1>Elevate <span>Real Estate Success</span> with<br className="d-none d-md-block" /> Osumare's Digital Expertise</h1>
            <p>Tailored Solutions for Thriving in the Digital Real Estate Landscape</p>
            <a className="button" href="#contact">Get started</a>
          </div>
          <img className="hero-house" src={heroHouse} alt="home"  />
        </section>

        <section className="mastery container py-5">
          <SectionHeading title="Real Estate-Focused Digital Mastery" />
          <div className="mastery-content row g-4 align-items-center">
            <div className="growth-art col-12 col-md-5">
              <img src={growthIllustration} alt="arrow" loading="lazy" />
            </div>
            <div className="mastery-copy col-12 col-md-7">
              <h3>Unlock the Potential of Digital Real Estate Excellence</h3>
              <p>At Osumare, we understand that the real estate landscape demands a digital presence that aligns with the intricacies of property marketing. Our range of specialized services is meticulously designed to catapult your brand&apos;s success in the ever-evolving digital property market.</p>
              <a className="button button-small" href="#contact">Get started</a>
            </div>
          </div>
        </section>

        <section className="services-section py-5" id="services">
          <div className="container">
            <SectionHeading title="Our Service Offerings" subtitle="Strategies that Drive Property Market Excellence" />
            <div className="service-grid row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 g-lg-4">
              {services.map(([Icon, title, description]) => (
                <div className="col" key={title}>
                  <article className="service-card h-100">
                    <span className="service-icon" ><Icon /></span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </div>
              ))}
            </div>
            <a className="button button-small services-cta" href="#contact">Get started</a>
          </div>
        </section>

        <section className="landscape-section container py-5">
          <SectionHeading title="Navigating Real Estate's Digital Landscape" subtitle="Insights for Real Estate Marketing Advantage" />
          <div className="landscape-content row g-4 align-items-center">
            <div className="insight-list col-12 col-md-5 d-grid gap-3">
              {insights.map(([Icon, title, description]) => (
                <article className="insight-card" key={title}>
                  <span className="insight-icon" ><Icon /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
            <div className="col-12 col-md-7">
              <img className="expert-art" src={expertIllustration} alt="Marketing expert presenting a real estate strategy" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="conversion-section container py-5">
          <SectionHeading title="Driving Property Inquiries to Conversions" 
          subtitle="Streamlined Strategies for Real Estate Success" />
          <div className="conversion-intro row g-4 align-items-center mx-md-4 mb-5">
            <div className="house-art col-12 col-md-5">
              <img src={houseIllustration} alt="Illustration of a modern home" loading="lazy" />
            </div>
            <div className="col-12 col-md-7">
              <h3>Optimized Path to Property Purchase</h3>
              <p>In the dynamic realm of real estate, the journey from a property inquiry to a successful conversion demands a well-crafted approach. At Osumare, we specialize in guiding potential buyers through this journey seamlessly, maximizing inquiries-turned-conversions with expert strategies.</p>
              <a className="button button-small" href="#contact">Get started</a>
            </div>
          </div>
          <h2 className="conversion-title">Driving Property Inquiries to Conversions</h2>
          <div className="feature-grid row row-cols-1  row-cols-sm-2 g-4">
            {conversionFeatures.map(([Icon, title, description]) => (
              <div className="col" key={title}>
                <article className="feature h-50">
                  <span className="feature-icon" ><Icon /></span>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section container py-5" id="expertise">
          <SectionHeading title="Our Expertise in Action" />
          <div className="feature-grid case-grid row row-cols-1 row-cols-sm-2 g-4">
            {caseStudies.map(([Icon, title, description]) => (
              <div className="col" key={title}>
                <article className="feature h-100">
                  <span className="feature-icon" ><Icon /></span>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="peace-section py-5">
          <div className="container peace-content">
            <h2>Your Peace of Mind</h2>
            <p>Through our conversion-focused strategies, we ensure that property seekers are not just visitors, but engaged prospects ready to make their next move in the real estate market.</p>
            <a className="button button-small" href="#contact">Get started</a>
          </div>
        </section>

        <section className="testimonial-section container py-5">
          <SectionHeading title="What Our Pharma Partners Say"
            subtitle="Driving Transformations, One Brand at a Time" />
          <article className="testimonial-card">
            <div className="row g-4 align-items-center">
              <div className="testimonial-photo col-12 col-md-7">
                <img src={testimonialImage} alt="Osumare client sharing a video testimonial" loading="lazy" />
                <span className="play-mark" ><Play fill="currentColor" /></span>
              </div>
              <div className="testimonial-copy col-12 col-md-5">
                <div className="testimonial-byline">
                  <span className="avatar" >T</span>
                  <strong>Tabish Khan</strong>
                  <span className="quote-mark" >”</span>
                </div>
                <blockquote>Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.</blockquote>
              </div>
            </div>
          </article>
          <div className="slider-controls" >
            <span><ArrowLeft  /></span>
            <span><ArrowRight /></span>
          </div>
        </section>

        <section className="faq-section">
          <div className="container">
            <SectionHeading title="Frequently Asked Questions"
              subtitle="Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand." />
            <div className="faq-list">
              {questions.map(([question, answer], index) => (
                <article className="faq-item" key={question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={openQuestion === index}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}
                    >
                      <span>{question}</span><span className="faq" >{openQuestion === index ? <ChevronUp /> : <ChevronDown />}</span>
                    </button>
                  </h3>
                  <p id={`faq-answer-${index}`} className="faq-answer" hidden={openQuestion !== index}>{answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section py-5" >
          <div className="container">
            <SectionHeading title="Connect with Our Digital Marketing Experts"
              subtitle={<>Reach Out for Tailored Strategies and Results-Driven Solutions.<br />Let's Elevate Your Online Presence Together</>} />
            <form className="contact-form p-4">
              <div className="form-fields row g-3">
                <div className="form-column col-12 col-md-6">
                  <label htmlFor="name">Name</label>
                  <input name="name" type="text" placeholder="Enter your name" required />
                  <label htmlFor="phone">Phone</label>
                  <input  name="phone" type="tel" placeholder="Enter your number" />
                  <label htmlFor="email">Email</label>
                  <input  name="email" type="email" placeholder="Enter your email" required />
                </div>
                <div className="form-column message-column col-12 col-md-6">
                  <label htmlFor="message">Message</label>
                  <textarea  name="message" placeholder="Tell us what you are looking for..." />
                </div>
              </div>
              <button className="button form-submit" type="submit">Get started</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer container pt-5 pb-3">
        <div className="footer-panel">
          <div className="row g-4">
            <div className="footer-about col-12 col-sm-6 col-lg-6">
              <Logo />
              <p>The best digital marketing agency in Pune with a proven track record of consistently delivering quality service.</p>
              <h3>Address</h3>
              <address>Survey No. 43, Pathare<br />Thube Nagar, Nagar Road,<br />Kharadi, Pune-14,<br />Maharashtra, India.</address>
              <h3>Contacts</h3>
              <a href="#"><Mail /> Hello@osumare.in</a>  
              <a href="#"><Phone /> +91 8459876226</a>
            </div>
            <nav className="footer-menu col-6 col-sm-3 col-lg-3" aria-label="Footer navigation">
              <h3>Menu</h3>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#expertise">Work</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="footer-social col-6 col-sm-3 col-lg-3">
              <h3>Social</h3>
              <div className="social-links">
                <a href="#">
                  <AtSign  />
                </a>
                <a href="#" >
                  <ThumbsUp  />
                </a>
                <a href="#" >
                  <CirclePlay  />
                </a>
                <a href="#" >
                  <Camera  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className="copyright">© 2025 Osumare. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
