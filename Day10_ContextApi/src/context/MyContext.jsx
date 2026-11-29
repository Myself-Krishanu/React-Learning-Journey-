import { createContext } from "react";
import { useState } from "react";

//setup our blank store
export const MyStore = createContext()

//make a provider of our store who take out data and serve to coustomer 
export const ContextProvider = ({children})=>{

    const [centralValue, setCentralValue] = useState("I am from context")

    return <MyStore.Provider value={centralValue}>
        {children}
    </MyStore.Provider>
}

//Make a folder name as => Context
//Create your context(store)=> creatContext()
//Make your context provider
    //Make a context provider function which except a children
    //return <MyStore.Provider>{children}</MyStore.Provider>
//Hold your data inside context provider
//pass value prop and pass the data
//wrap your main single functional component in your main.jsx file 