import { useCallback, useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=24'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadProducts = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(PRODUCTS_URL)

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      setProducts(data.products ?? [])
    } catch (requestError) {
      setError(requestError.message || 'Could not load products.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  return { products, isLoading, error, retry: loadProducts }
}
