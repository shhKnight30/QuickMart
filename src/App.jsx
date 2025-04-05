import Navbar from './component/header/Navbar'
import Footer from './component/footer/Footer'
import { Outlet} from 'react-router-dom'
import {CartContextProvider} from './contexts/useCart.jsx'
import { use, useState } from 'react'

function App() {
    
const [Items,setItems] = useState([])
  return (
    <CartContextProvider value={{Items,setItems}}>
      <Navbar/>
      <Outlet/>
      <Footer/>

    </CartContextProvider>
  )
}

export default App
