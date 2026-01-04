import { createDirectus, authentication, rest } from '@directus/sdk';
// import type { ApiCollections } from '@/api/api-collection'
export const apiClient = createDirectus(import.meta.env.VITE_DIRECTUS_BASE_URL as string).with(authentication()).with(rest());