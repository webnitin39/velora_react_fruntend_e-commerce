const API_URL = "https://dummyjson.com/products"

export const GetProduct = async () => {
    const response = await fetch(API_URL)
    if (!response.ok) {
        throw new Error(`Products request failed: ${response.status}`)
    }

    const data = await response.json()
    return data.products
}