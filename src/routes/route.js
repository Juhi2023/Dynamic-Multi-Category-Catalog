export const routes={
  HOME_ENDPOINT:'/',
  PRODUCT_DETAILS_ENDPOINT: (id = ':id') => `/products/${id}`,
}