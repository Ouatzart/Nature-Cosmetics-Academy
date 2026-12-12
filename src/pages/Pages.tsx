import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock3, Download, Heart, Leaf, MapPin, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { articles, blogCategories, categories, courses, imageSet, partners, products } from '../data/catalog'
import type { Product } from '../types'
import { BlogCard, CourseCard, ProductCard, Testimonial } from '../components/Cards'
import { ContactForm } from '../components/Forms'
import { NewsletterForm, SocialLinks } from '../components/SiteLayout'

type AddProduct = (product: Product) => void

const featuredCourses = courses.slice(0, 6)
const courseCarouselSlides = [
  ...featuredCourses.map((course) => ({ course, isClone: true })),
  ...featuredCourses.map((course) => ({ course, isClone: false })),
  ...featuredCourses.map((course) => ({ course, isClone: true })),
]

function PageIntro({ label, title, copy, image }: { label: string; title: string; copy: string; image?: string }) {
  return <section className={`page-intro ${image ? 'page-intro-image' : ''}`} style={image ? { backgroundImage: `linear-gradient(90deg, rgba(33,50,37,.74), rgba(33,50,37,.15)), url("${image}")` } : undefined}>
    <div className="container"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{copy}</p></div>
  </section>
}

function SectionHeading({ eyebrow, title, link, to }: { eyebrow: string; title: string; link?: string; to?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{link && to && <Link className="text-link" to={to}>{link}<ArrowRight size={16} /></Link>}</div>
}

export function HomePage({ onAdd }: { onAdd: AddProduct }) {
  const courseTrackRef = useRef<HTMLDivElement>(null)
  const courseScrollTimerRef = useRef<number | null>(null)
  const [isCarouselHovered, setIsCarouselHovered] = useState(false)
  const [isCarouselFocused, setIsCarouselFocused] = useState(false)
  const moveCourses = useCallback((direction: -1 | 1) => {
    const track = courseTrackRef.current
    const firstCard = track?.querySelector<HTMLElement>('.course-card')
    if (!track || !firstCard) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: 'smooth' })
  }, [])

  const resetCourseLoop = useCallback(() => {
    const track = courseTrackRef.current
    const firstCard = track?.querySelector<HTMLElement>('.course-card')
    if (!track || !firstCard) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const loopWidth = (firstCard.getBoundingClientRect().width + gap) * featuredCourses.length
    let nextScrollLeft = track.scrollLeft
    if (nextScrollLeft < loopWidth - 1) nextScrollLeft += loopWidth
    else if (nextScrollLeft >= loopWidth * 2 - 1) nextScrollLeft -= loopWidth
    else return
    track.classList.add('is-resetting')
    track.scrollLeft = nextScrollLeft
    requestAnimationFrame(() => track.classList.remove('is-resetting'))
  }, [])

  const handleCourseScroll = useCallback(() => {
    if (courseScrollTimerRef.current !== null) window.clearTimeout(courseScrollTimerRef.current)
    courseScrollTimerRef.current = window.setTimeout(resetCourseLoop, 120)
  }, [resetCourseLoop])

  useEffect(() => {
    const track = courseTrackRef.current
    const firstCard = track?.querySelector<HTMLElement>('.course-card')
    if (!track || !firstCard) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollLeft = (firstCard.getBoundingClientRect().width + gap) * featuredCourses.length
  }, [])

  useEffect(() => () => {
    if (courseScrollTimerRef.current !== null) window.clearTimeout(courseScrollTimerRef.current)
  }, [])

  useEffect(() => {
    if (isCarouselHovered || isCarouselFocused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const interval = window.setInterval(() => moveCourses(1), 4500)
    return () => window.clearInterval(interval)
  }, [isCarouselFocused, isCarouselHovered, moveCourses])

  return <>
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-overlay" />
      <div className="hero-copy"><span className="hero-kicker"><span /> NATURAL BEAUTY, THOUGHTFULLY MADE</span><h1>Discover the Art of <em>Natural Cosmetics</em></h1><p>Learn, create and master natural beauty formulations through professional lessons and practical knowledge.</p><div className="hero-actions"><Link className="button button-cream" to="/academy">Explore our courses <ArrowRight size={16} /></Link><Link className="button button-outline-light" to="/shop">Discover our shop <ArrowUpRight size={16} /></Link></div><div className="hero-note"><span className="hero-note-icon"><Leaf size={17} /></span><span>Grounded in nature.<br /><strong>Guided by knowledge.</strong></span></div></div>
      <a className="hero-scroll" href="#welcome"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
    </section>
    <section className="welcome-section section-pad" id="welcome"><div className="container welcome-grid"><div className="welcome-image-wrap"><img src="/images/welcome-textures.jpeg" alt="Skincare cream and serum textures on a neutral background" /><span className="image-caption">A more mindful way to make</span><div className="welcome-stamp"><Leaf size={21} /><span>LEARN<br />WITH INTENTION</span></div></div><div className="welcome-copy"><span className="eyebrow">WELCOME TO THE ACADEMY</span><h2>Make room for<br /><em>curiosity & care.</em></h2><p>From your first blend to thoughtful formulation, our learning space brings practical skills and ingredient knowledge together — so you can create with confidence.</p><p>We believe good cosmetics education starts with asking better questions, respecting the science and enjoying the process.</p><Link className="text-link" to="/about">Get to know us <ArrowRight size={16} /></Link><div className="welcome-stats"><div><strong>10</strong><span>Practical lessons<br />to explore</span></div><div><strong>01</strong><span>Curious community<br />and growing</span></div><div><strong>∞</strong><span>Ways to<br />keep learning</span></div></div></div></div></section>
    <section className="featured-section section-pad"><div className="container"><SectionHeading eyebrow="LEARN AT YOUR OWN PACE" title="A good place to begin" link="View all courses" to="/academy" /><div className="course-carousel" onMouseEnter={() => setIsCarouselHovered(true)} onMouseLeave={() => setIsCarouselHovered(false)} onFocusCapture={() => setIsCarouselFocused(true)} onBlurCapture={(event) => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setIsCarouselFocused(false) }}><div className="course-carousel-controls" role="group" aria-label="Featured course controls"><button type="button" className="course-carousel-button" onClick={() => moveCourses(-1)} aria-label="Previous featured course"><ChevronLeft size={20} /></button><button type="button" className="course-carousel-button" onClick={() => moveCourses(1)} aria-label="Next featured course"><ChevronRight size={20} /></button></div><div className="course-carousel-track" ref={courseTrackRef} onScroll={handleCourseScroll} role="region" aria-label="Featured courses" aria-roledescription="carousel" tabIndex={0}>{courseCarouselSlides.map(({ course, isClone }, index) => <CourseCard key={`${isClone ? 'clone' : 'course'}-${index}-${course.id}`} course={course} isCarouselClone={isClone} />)}</div></div></div></section>
    <section className="shop-feature section-pad"><div className="container"><SectionHeading eyebrow="TOOLS FOR YOUR PRACTICE" title="A considered collection" link="Shop all ingredients" to="/shop" /><div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div><div className="kit-banner"><div><span className="eyebrow eyebrow-light">MADE FOR YOUR MAKING TABLE</span><h3>Cosmetics Making Kits</h3><p>Bring a lesson to life with carefully chosen tools and ingredients.</p></div><Link className="button button-cream" to="/shop?category=Cosmetics%20Making%20Kits">Explore the kits <ArrowRight size={16} /></Link></div></div></section>
    <section className="why-section section-pad"><div className="container"><div className="center-heading"><span className="eyebrow">A THOUGHTFUL APPROACH</span><h2>Learn more than a recipe.</h2><p>Build skills that stay with you long after the lesson ends.</p></div><div className="value-grid"><div><span className="value-icon"><Leaf /></span><h3>Ingredient understanding</h3><p>Learn the role, limits and purpose of the materials in your formula.</p></div><div><span className="value-icon"><Sparkles /></span><h3>Practical confidence</h3><p>Clear demonstrations and useful guidance help you move from idea to batch.</p></div><div><span className="value-icon"><ShieldCheck /></span><h3>Safety at the centre</h3><p>Explore hygiene, preservation and responsible formulation from day one.</p></div></div></div></section>
    <section className="journal-section section-pad"><div className="container"><SectionHeading eyebrow="THE BOTANICAL JOURNAL" title="Ideas for curious makers" link="Visit the journal" to="/blog" /><div className="blog-grid">{articles.slice(0, 3).map((article) => <BlogCard key={article.id} article={article} />)}</div></div></section>
    <section className="testimonial-section section-pad"><div className="container"><SectionHeading eyebrow="KIND WORDS FROM OUR COMMUNITY" title="Learning, shared." /><p className="demo-notice">The testimonials below are demonstration content and are not statements from real students.</p><div className="testimonial-grid"><Testimonial quote="The lessons made the ingredients feel less mysterious. I finally understand why each part of a formula is there." name="Maya R." course="Natural Skincare Foundations" /><Testimonial quote="A calm, thoughtful introduction. I loved that safety and good habits were part of the learning from the start." name="Lina K." course="Botanical Face Cream" /><Testimonial quote="I came away with a process I can repeat, not just a recipe to copy. Exactly what I was looking for." name="Samira T." course="Ingredient Literacy" /></div></div></section>
    <section className="partners-strip"><div className="container partners-strip-inner"><span className="eyebrow">IN GOOD COMPANY</span><strong>Rooted in relationships</strong><span className="partner-wordmark">VERDANT <i>BOTANICALS</i></span><span className="partner-wordmark">form & vessel</span><span className="partner-wordmark">THE PRACTICAL LAB</span><Link className="text-link" to="/partners">Meet our partners <ArrowRight size={15} /></Link></div></section>
    <section className="newsletter-section section-pad"><div className="newsletter-flower"><Leaf size={60} strokeWidth={0.8} /></div><div className="container newsletter-inner"><span className="eyebrow">A NOTE FROM THE STUDIO</span><h2>Good things take root<br /><em>when we keep learning.</em></h2><p>Get thoughtful notes, practical ideas and first looks at new lessons.</p><NewsletterForm /></div></section>
  </>
}

export function AcademyPage() {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All levels')
  const filtered = courses.filter((course) => `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(query.toLowerCase()) && (level === 'All levels' || course.level === level))
  return <><PageIntro label="THE ONLINE ACADEMY" title="Learn the art of making." copy="Practical, considered lessons for anyone curious about natural cosmetics — wherever you are in your making journey." image={imageSet.leaves} /><main className="container page-content"><div className="catalog-toolbar"><p><strong>{filtered.length}</strong> lessons to explore</p><div className="catalog-controls"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search lessons" aria-label="Search courses" /></label><select aria-label="Filter by experience level" value={level} onChange={(event) => setLevel(event.target.value)}><option>All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div></div>{filtered.length ? <div className="course-grid">{filtered.map((course) => <CourseCard key={course.id} course={course} />)}</div> : <div className="empty-state">No lessons match your search. Try another term or level.</div>}<div className="access-note"><ShieldCheck /><p><strong>Learning, at your pace.</strong><br />Course purchases and protected student access are not enabled in this demonstration. Lesson materials will be added when the academy launches its learning platform.</p></div></main></>
}

export function CoursePage() {
  const { id = '' } = useParams()
  const course = courses.find((item) => item.id === id)
  const [notice, setNotice] = useState('')
  if (!course) return <NotFoundPage />
  return <><div className="breadcrumb container"><Link to="/academy">Academy</Link><span>/</span><span>{course.title}</span></div><main className="container course-detail"><div className="course-detail-main"><span className="eyebrow">{course.category} · {course.level}</span><h1>{course.title}</h1><p className="lead">{course.description}</p><div className="detail-byline"><span><Clock3 size={16} /> {course.duration}</span><span>with {course.instructor}</span></div><img className="detail-hero-img" src={course.image} alt={`${course.title} course`} /><section className="detail-section"><h2>What you’ll learn</h2><ul className="check-list">{course.learn.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></section><section className="detail-section"><h2>Inside the course</h2><div className="lesson-list">{course.lessons.map((lesson, index) => <div key={lesson}><span>0{index + 1}</span><strong>{lesson}</strong><span className="lesson-access">Lesson</span></div>)}</div></section><section className="detail-section"><h2>Ingredients & equipment</h2><ul className="bullet-list">{course.ingredients.map((item) => <li key={item}>{item}</li>)}</ul></section><section className="instructor-card"><div className="instructor-avatar">N</div><div><span className="eyebrow">YOUR INSTRUCTOR</span><h3>{course.instructor}</h3><p>Our instructor profiles will be updated with verified biographies and credentials before launch.</p></div></section></div><aside className="course-purchase"><img src={course.image} alt="" /><span className="eyebrow">SELF-PACED LESSON</span><strong className="course-price">${course.price}</strong><p>One-time course price · demonstration</p><button className="button button-dark button-full" onClick={() => setNotice('Course checkout is not connected yet. No payment has been taken.')}>Purchase this course <ArrowRight size={16} /></button>{notice && <span className="form-message" role="status">{notice}</span>}<div className="purchase-includes"><span><Check size={15} /> Step-by-step lessons</span><span><Check size={15} /> Downloadable resources (planned)</span><span><Check size={15} /> Learn at your own pace</span></div><p className="small-note">Student-only lessons and downloads require account, payment and access-control integration.</p></aside></main><section className="related-section section-pad"><div className="container"><SectionHeading eyebrow="KEEP EXPLORING" title="Related lessons" link="All courses" to="/academy" /><div className="course-grid">{courses.filter((item) => item.id !== course.id).slice(0, 3).map((item) => <CourseCard key={item.id} course={item} />)}</div></div></section></>
}

export function ShopPage({ onAdd }: { onAdd: AddProduct }) {
  const [query, setQuery] = useState('')
  const params = new URLSearchParams(window.location.search)
  const [category, setCategory] = useState(params.get('category') || 'All')
  const filtered = products.filter((product) => (category === 'All' || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase()))
  return <><PageIntro label="THE MAKING TABLE" title="Ingredients for your next idea." copy="A small, considered collection of ingredients, useful tools and lesson-ready kits." image={imageSet.oils} /><main className="container page-content"><section className="kit-spotlight"><img src={imageSet.ingredients} alt="Natural cosmetic-making ingredients" /><div><span className="eyebrow">THE MAKING TABLE, MADE SIMPLE</span><h2>Cosmetics Making Kits</h2><p>Start with a thoughtfully assembled kit that brings the materials and tools for a lesson together.</p><a className="text-link" href="#kits">Find your kit <ArrowRight size={15} /></a></div></section><div id="kits" className="shop-category-heading"><h2>Shop the collection</h2><p>Demonstration product listings — availability and pricing are sample content.</p></div><div className="catalog-toolbar"><p><strong>{filtered.length}</strong> products</p><div className="catalog-controls"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" aria-label="Search products" /></label><select aria-label="Filter product category" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></div></div>{filtered.length ? <div className="product-grid product-grid-wide">{filtered.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <div className="empty-state">No products found. Try a different search or category.</div>}<div className="shop-footnote">Product photos and details are examples. Orders, inventory, shipping and checkout require a connected commerce backend.</div></main></>
}

export function ProductPage({ onAdd }: { onAdd: AddProduct }) {
  const { id = '' } = useParams()
  const product = products.find((item) => item.id === id)
  const [added, setAdded] = useState(false)
  if (!product) return <NotFoundPage />
  return <><div className="breadcrumb container"><Link to="/shop">Shop</Link><span>/</span><span>{product.name}</span></div><main className="container product-detail"><img src={product.image} alt={product.name} /><div><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="lead">{product.description}</p><strong className="product-detail-price">${product.price.toFixed(2)}</strong><p className={product.available ? 'stock-status' : 'stock-status unavailable'}>{product.available ? 'Available · sample listing' : 'Currently unavailable'}</p><button className="button button-dark" disabled={!product.available} onClick={() => { onAdd(product); setAdded(true) }}>Add to bag <ArrowRight size={16} /></button>{added && <p className="inline-success" role="status">Added to your demo shopping bag.</p>}<div className="detail-section"><h2>About this product</h2><p>Product information shown here is illustrative. Final ingredient specifications, packaging, sourcing, usage guidance and availability should be confirmed by the academy before sale.</p><p>Always review supplier documentation and relevant safety information for your intended use.</p></div></div></main></>
}

export function BlogPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = articles.filter((article) => (category === 'All' || article.category === category) && `${article.title} ${article.excerpt}`.toLowerCase().includes(query.toLowerCase()))
  return <><PageIntro label="THE BOTANICAL JOURNAL" title="Knowledge worth sharing." copy="Approachable notes on ingredients, formulation and the small details that make thoughtful making." image={imageSet.botanicals} /><main className="container page-content"><div className="blog-controls"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the journal" aria-label="Search articles" /></label><div className="filter-chips">{blogCategories.map((item) => <button key={item} className={category === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setCategory(item)}>{item}</button>)}</div></div><div className="blog-grid blog-grid-wide">{filtered.map((article) => <BlogCard key={article.id} article={article} />)}</div></main></>
}

export function ArticlePage() {
  const { id = '' } = useParams()
  const article = articles.find((item) => item.id === id)
  if (!article) return <NotFoundPage />
  const relatedCourse = courses.find((course) => course.category.toLowerCase().includes('formulation')) || courses[0]
  return <><div className="breadcrumb container"><Link to="/blog">Journal</Link><span>/</span><span>{article.category}</span></div><article className="article-page container"><header><span className="eyebrow">{article.category}</span><h1>{article.title}</h1><p className="article-byline">Words by {article.author} <span>·</span> {article.date}</p></header><img className="article-cover" src={article.image} alt="" /><div className="article-body">{article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<aside className="safety-callout"><ShieldCheck /><p><strong>Formulate responsibly.</strong> Natural origin does not automatically mean safe. Check supplier guidance, assess product safety and use an appropriate preservation and testing plan for products containing water.</p></aside><div className="article-share"><strong>Share this article</strong><button onClick={() => navigator.clipboard?.writeText(window.location.href)}>Copy link <ArrowUpRight size={15} /></button></div></div><div className="article-related"><span className="eyebrow">CONTINUE LEARNING</span><h2>Explore a related lesson</h2><CourseCard course={relatedCourse} /></div></article></>
}

export function StudentPage() {
  const [tab, setTab] = useState<'courses' | 'profile' | 'login' | 'register'>('courses')
  const [notice, setNotice] = useState('')
  const purchased = [courses[0], courses[5]]
  function submitDemoAuth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('This is a form preview only. Account creation and sign-in require a configured authentication backend.')
  }
  return <><PageIntro label="YOUR LEARNING SPACE" title="Welcome back, maker." copy="A preview of the student area — sign-in and protected course access are not connected yet." image={imageSet.leaves} /><main className="container page-content student-layout"><aside className="student-sidebar"><div className="student-avatar">M</div><strong>Demo Student</strong><span>student@example.com</span><div className="student-nav"><button onClick={() => { setTab('courses'); setNotice('') }} className={tab === 'courses' ? 'active' : ''}>My courses</button><button onClick={() => { setTab('profile'); setNotice('') }} className={tab === 'profile' ? 'active' : ''}>My profile</button><button onClick={() => { setTab('login'); setNotice('') }}>Sign in</button><button onClick={() => { setTab('register'); setNotice('') }}>Create account</button><button onClick={() => setNotice('Demo sign-out: no account session is active.')}>Sign out</button></div></aside><div className="student-main">{tab === 'courses' ? <><div className="student-title"><div><span className="eyebrow">YOUR LEARNING LIBRARY</span><h2>My courses <span>02</span></h2></div><Link className="text-link" to="/academy">Explore courses <ArrowRight size={15} /></Link></div><div className="student-courses">{purchased.map((course, index) => <article className="student-course" key={course.id}><img src={course.image} alt="" /><div><span className="eyebrow">{course.level} · DEMO ACCESS</span><h3>{course.title}</h3><div className="progress-track"><span style={{ width: index === 0 ? '45%' : '12%' }} /></div><small>{index === 0 ? '45% complete' : '12% complete'} · Demonstration progress</small><button className="text-link" onClick={() => setNotice('Lesson content will be available when course hosting and student access are connected.')}>Continue learning <ArrowRight size={15} /></button></div></article>)}</div><div className="access-note"><Download /><p><strong>Learning materials</strong><br />Downloads and recorded lessons are placeholders until secure course hosting is configured.</p></div></> : tab === 'profile' ? <div className="profile-panel"><span className="eyebrow">YOUR DETAILS</span><h2>Student profile</h2><label>Full name<input value="Demo Student" readOnly /></label><label>Email address<input value="student@example.com" readOnly /></label><p>This sample profile is not linked to an account.</p><button className="button button-dark" onClick={() => setNotice('Profile updates require a configured student account.')}>Edit profile</button></div> : <div className="profile-panel"><span className="eyebrow">STUDENT ACCOUNT · PREVIEW</span><h2>{tab === 'login' ? 'Sign in to your account' : 'Create your account'}</h2><form className="contact-form" onSubmit={submitDemoAuth}><label>Email address<input type="email" required placeholder="you@example.com" /></label>{tab === 'register' && <label>Your name<input required minLength={2} placeholder="Name" /></label>}<label>Password<input type="password" required minLength={8} placeholder="At least 8 characters" /></label><button className="button button-dark" type="submit">{tab === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={16} /></button></form><p>Form preview only — no password or account data is stored.</p></div>}{notice && <p className="form-message" role="status">{notice}</p>}</div></main><div className="container demo-banner">This student dashboard uses sample data. Registration, login, course progress and private resources need backend authentication and access control.</div></>
}

export function AboutPage() {
  return <><PageIntro label="OUR STORY" title="A little more knowledge. A lot more possibility." copy="An independent learning space for curious makers, rooted in thoughtful practice and a deep respect for the craft." image={imageSet.leaves} /><main className="container page-content"><section className="about-story"><div><span className="eyebrow">WHY WE’RE HERE</span><h2>Curiosity is a beautiful place to start.</h2><p>Nature Cosmetics Academy is a placeholder for a real-world education business with a physical teaching location and a growing community of customers. We are creating a home online for its classes, practical knowledge and carefully chosen making supplies.</p><p>Our mission is to make cosmetic formulation more understandable and accessible — while treating safety, evidence and responsible practice as essential parts of creativity.</p><span className="placeholder-note">Business history, owner biography, credentials, studio address and class details need to be supplied by the academy.</span></div><img src={imageSet.cream} alt="Natural skincare products in a calm studio setting" /></section><section className="values-panel"><span className="eyebrow">OUR TEACHING PHILOSOPHY</span><h2>Practical. Curious. Responsible.</h2><div className="value-grid"><div><Leaf /><h3>Respect the materials</h3><p>Understand ingredients for what they are, what they do and how they need to be handled.</p></div><div><Heart /><h3>Teach for confidence</h3><p>Clear steps, useful context and room to experiment thoughtfully.</p></div><div><ShieldCheck /><h3>Safety is part of the craft</h3><p>Responsible making includes hygiene, preservation and product-specific safety assessment.</p></div></div></section><section className="location-preview"><MapPin /><div><span className="eyebrow">A PLACE TO LEARN TOGETHER</span><h2>Our physical studio</h2><p>We’re preparing the studio location and visit details for this page. Contact us for current class information.</p></div><Link to="/contact" className="text-link">Get in touch <ArrowRight size={15} /></Link></section></main></>
}

export function PartnersPage() {
  return <><PageIntro label="PARTNERS & COLLABORATIONS" title="Good work grows together." copy="We believe thoughtful education is strengthened by the people who share their knowledge, materials and craft." image={imageSet.botanicals} /><main className="container page-content"><div className="demo-notice partner-notice">The organisations shown are demonstration examples and are not confirmed business partners.</div><div className="partner-grid">{partners.map((partner, index) => <article className="partner-card" key={partner.name}><div className="partner-logo">{index === 0 ? <Leaf /> : index === 1 ? <Sparkles /> : <Heart />}</div><span className="eyebrow">{partner.kind}</span><h2>{partner.name}</h2><p>{partner.description}</p><a href={partner.url} target="_blank" rel="noreferrer" className="text-link">Visit website <ArrowUpRight size={15} /></a><span className="example-tag">EXAMPLE PROFILE</span></article>)}</div><section className="partnership-cta"><span className="eyebrow eyebrow-light">LET’S MAKE SOMETHING MEANINGFUL</span><h2>Interested in working together?</h2><p>We welcome conversations with ingredient and packaging suppliers, cosmetic brands, laboratories, educators and community collaborators.</p><Link to="/contact" className="button button-cream">Start a conversation <ArrowRight size={16} /></Link></section></main></>
}

export function ContactPage() {
  return <><PageIntro label="WE’RE HERE TO HELP" title="Let’s start a conversation." copy="Questions about a lesson, a product or a possible collaboration? We’d love to hear from you." /><main className="container page-content contact-layout"><section><span className="eyebrow">SEND US A NOTE</span><h2>We’ll be glad to hear from you.</h2><ContactForm /></section><aside className="contact-side">    <div><span className="eyebrow">GET IN TOUCH</span><a href="mailto:hello@natureacademy.example">hello@natureacademy.example</a><a href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={15} /></a><SocialLinks /></div><div className="map-placeholder"><MapPin size={28} /><strong>Studio location</strong><span>Map and physical address to be added</span><span className="map-pin-dot" /></div><div className="faq-list"><span className="eyebrow">A FEW QUICK ANSWERS</span><details><summary>Are courses available to purchase online?</summary><p>The catalogue is a demonstration. Online payments and protected lesson access have not been connected.</p></details><details><summary>Can I visit the physical studio?</summary><p>Studio details and appointment information will be added when supplied by the owner.</p></details><details><summary>Do you ship shop orders?</summary><p>Shipping, inventory and checkout need to be configured before real orders can be placed.</p></details></div></aside></main></>
}

export function AdminPage() {
  return <><PageIntro label="OWNER PREVIEW" title="Your academy, at a glance." copy="A demonstration of the future admin experience. No business data or management actions are connected." image={imageSet.jars} /><main className="container page-content admin-page"><div className="demo-notice">Admin preview only · Connect a secure backend before managing real students, orders or content.</div><div className="admin-stats"><div><span>Courses</span><strong>10</strong><small>Sample catalogue</small></div><div><span>Products</span><strong>12</strong><small>Sample catalogue</small></div><div><span>Students</span><strong>—</strong><small>Backend required</small></div><div><span>Sales</span><strong>—</strong><small>Payment integration required</small></div></div><div className="admin-actions"><h2>Management tools</h2>{['Courses and lessons', 'Products and inventory', 'Orders and customers', 'Students and access', 'Journal and partners'].map((item) => <div key={item}><span>{item}</span><span>Backend connection required <ArrowUpRight size={14} /></span></div>)}</div></main></>
}

export function NotFoundPage() {
  return <main className="not-found container"><span className="eyebrow">PAGE NOT FOUND</span><h1>We can’t find that page.</h1><p>The page may have moved, or the link may be incorrect.</p><Link to="/" className="button button-dark">Return home <ArrowRight size={16} /></Link></main>
}
