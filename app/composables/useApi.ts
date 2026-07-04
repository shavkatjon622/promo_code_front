import type {
  Category,
  Brand,
  BrandDetail,
  PromoCodeList,
  PromoCodeDetail,
  PaginatedResponse
} from '~/types'

export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const getCategories = async (): Promise<Category[]> => {
    const data = await $fetch<PaginatedResponse<Category> | Category[]>('/categories/', { baseURL })
    return Array.isArray(data) ? data : data.results
  }

  const getBrands = async (): Promise<Brand[]> => {
    const data = await $fetch<PaginatedResponse<Brand> | Brand[]>('/brands/', { baseURL })
    return Array.isArray(data) ? data : data.results
  }

  const getBrandDetail = async (id: number): Promise<BrandDetail> => {
    return await $fetch<BrandDetail>(`/brands/${id}/`, { baseURL })
  }

  const getPromos = async (params?: {
    category?: number
    brand?: number
    search?: string
    page?: number
  }): Promise<PaginatedResponse<PromoCodeList>> => {
    return await $fetch<PaginatedResponse<PromoCodeList>>('/promos/', {
      baseURL,
      query: params
    })
  }

  const getPromoDetail = async (id: number): Promise<PromoCodeDetail> => {
    return await $fetch<PromoCodeDetail>(`/promos/${id}/`, { baseURL })
  }

  return {
    getCategories,
    getBrands,
    getBrandDetail,
    getPromos,
    getPromoDetail
  }
}