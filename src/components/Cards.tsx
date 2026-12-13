import { ArrowRight, Clock3, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Article, Course, Product } from '../types'

export function CourseCard({ course, isCarouselClone = false }: { course: Course; isCarouselClone?: boolean }) {
  return <article className="course-card" aria-hidden={isCarouselClone || undefined}>
    <Link to={`/courses/${course.id}`} className="card-image-link" aria-label={`View ${course.title}`} tabIndex={isCarouselClone ? -1 : undefined}><img src={course.image} alt="" loading="lazy" /><span className="level-pill">{course.level}</span></Link>
    <div className="course-card-content"><span className="eyebrow">{course.category}</span><h3><Link to={`/courses/${course.id}`} tabIndex={isCarouselClone ? -1 : undefined}>{course.title}</Link></h3><p>{course.description}</p><div className="card-meta"><span><Clock3 size={15} />{course.duration}</span><strong>${course.price}</strong></div><Link className="text-link" to={`/courses/${course.id}`} tabIndex={isCarouselClone ? -1 : undefined}>Explore course <ArrowRight size={15} /></Link></div>
  </article>
}

export function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  return <article className="product-card">
    <Link className="product-image" to={`/products/${product.id}`}><img src={product.image} alt="" loading="lazy" />{product.tag && <span className="product-tag">{product.tag}</span>}</Link>
    <div className="product-card-content"><span className="eyebrow">{product.category}</span><h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3><div className="product-buy"><strong>${product.price.toFixed(2)}</strong><button className="icon-button" disabled={!product.available} onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`} title={product.available ? 'Add to bag' : 'Currently unavailable'}><ShoppingBag size={17} /></button></div>{!product.available && <span className="availability">Currently unavailable</span>}</div>
  </article>
}

export function BlogCard({ article }: { article: Article }) {
  return <article className="blog-card">
    <Link to={`/journal/${article.id}`} className="blog-image"><img src={article.image} alt="" loading="lazy" /></Link>
    <div className="blog-card-copy"><span className="eyebrow">{article.category}</span><h3><Link to={`/journal/${article.id}`}>{article.title}</Link></h3><p>{article.excerpt}</p><div className="blog-byline"><span>{article.author}</span><span>{article.date}</span></div><Link className="text-link blog-read-more" to={`/journal/${article.id}`}>Read more <ArrowRight size={15} /></Link></div>
  </article>
}

export function Testimonial({ quote, name, course }: { quote: string; name: string; course: string }) {
  return <article className="testimonial-card"><span className="demo-label">DEMONSTRATION CONTENT</span><div className="stars" aria-label="5 out of 5 stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>“{quote}”</blockquote><div className="testimonial-name"><strong>{name}</strong><span>{course}</span></div></article>
}
