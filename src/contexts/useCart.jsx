import { createContext,useContext } from "react";

export const CartContext = createContext({
    Items : []
})

export const CartContextProvider = CartContext.Provider

export default useCart = ()=>{
    return useContext(CartContext)
}