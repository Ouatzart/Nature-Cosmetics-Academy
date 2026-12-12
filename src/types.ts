export type Course = {
  id: string
  title: string
  description: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  price: number
  image: string
  category: string
  learn: string[]
  ingredients: string[]
  lessons: string[]
  instructor: string
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  available: boolean
  tag?: string
}

export type Article = {
  id: string
  title: string
  author: string
  date: string
  category: string
  image: string
  excerpt: string
  body: string[]
}

export type CartItem = { product: Product; quantity: number }
