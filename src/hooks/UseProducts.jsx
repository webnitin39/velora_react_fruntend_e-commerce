import { useEffect, useState } from 'react'
import { GetProduct } from '../services/ProductServise'

const UseProducts = () => {
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [product, setProduct] = useState([])

    useEffect(() => {
      const fetchProduct = async () => {
        try {
            setLoading(true)
            const data = await GetProduct()
            setProduct(data)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
      }

      fetchProduct()
    }, [])
    

  return { loading, product, error }
}

export default UseProducts