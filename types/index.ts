export interface Category {
  id: number
  name: string
  image: string | null
  created_at: string
}

export interface Brand {
  id: number
  name: string
  image: string
  created_at: string
}

export interface BrandSlider {
  id: number
  brand: number
  image: string
  position: number
}

export interface BrandDetail extends Brand {
  sliders: BrandSlider[]
}

// Ro'yxat (list) view uchun — `code` maydoni yo'q
export interface PromoCodeList {
  id: number
  title: string
  image: string | null
  brand: Brand
  category: Category
  expires_at: string | null
}

// Detail view uchun — `code` bilan birga
export interface PromoCodeDetail {
  id: number
  title: string
  code: string
  description: string | null
  image: string | null
  url: string | null
  brand: Brand
  category: Category
  expires_at: string | null
  created_at: string
}

// Django REST Framework paginatsiya formati
export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}
export interface SiteSettings {
  max_sliders: number
}
