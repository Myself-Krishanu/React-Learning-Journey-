
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TextComponents from './TextComponents.jsx'
import { ContextProvider } from './context/MyContext.jsx'
import { MyShopContextProvider } from './context/MyCart.jsx'

createRoot(document.getElementById('root')).render(
    <MyShopContextProvider>
        <App />
    </MyShopContextProvider>
)
// What is DSM,GSM
//
// createRoot(document.getElementById('root')).render(
//     <ContextProvider>
//         <TextComponents/>
//     </ContextProvider>
// )