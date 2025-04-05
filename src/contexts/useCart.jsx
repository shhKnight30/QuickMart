import { createContext,useContext } from "react";

export const CartContext = createContext({
    Items : [],
    Products : [],
})

export const CartContextProvider = CartContext.Provider
 const useCart = ()=>{
    return useContext(CartContext)
}

export default useCart