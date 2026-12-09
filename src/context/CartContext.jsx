import  { createContext, useContext, useEffect, useState } from 'react'


 const CartContext = createContext()

 export const useCart = ()=> useContext(CartContext)
  export const CartProvider = ({children})=>{
      const [cartItems, setCartItems] = useState(()=>{
          const savedCart = localStorage.getItem("velora-cart")
          return savedCart ? JSON.parse(savedCart) : []
        })
        
        useEffect(() => {
            localStorage.setItem("velora-cart",JSON.stringify(cartItems))
        }, [cartItems])


    


    const addToCart = (product, quantity = 1) => {
  setCartItems(prevItems => {
    const existingProduct = prevItems.find(
      item => item.id === product.id
    )

    if (existingProduct) {
      return prevItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      )
    }

    return [...prevItems, { ...product, quantity }]
  })
         
}

    const removeFromCart = (productId)=>{
        setCartItems((prevItems)=> prevItems.filter((items)=> items.id !== productId))
    }

    const updateQuantity =(productId, quantity)=>{
      
        if(quantity > 0) return setCartItems((prevItems)=>
        prevItems.map((item)=> item.id === productId ? {...item, quantity } : item))

    }
     
    const clearCart = ()=> setCartItems([])

    const cartCount = cartItems.reduce((total,item)=>total + item.quantity,0)
    const cartTotal = cartItems.reduce((total,item)=>total + item.price * item.quantity, 0)

    return(
        <CartContext.Provider value={
            {
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal

            }
        }>

            {children}


        </CartContext.Provider>
    )

    
  }



