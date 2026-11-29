import { createContext } from "react";
import { useState } from "react";
export let MyShop = createContext()

export const MyShopContextProvider = ({children})=>{
    const [toggle, setToggle] = useState(false)
    const [addToCard, setAddToCard] = useState([])
    return <MyShop.Provider value={{toggle,setToggle,addToCard,setAddToCard}}>
        
        {children}
    </MyShop.Provider>
}