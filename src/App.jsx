import Navbar from './component/header/Navbar'
import Footer from './component/footer/Footer'
import { Outlet} from 'react-router-dom'
import {CartContextProvider} from './contexts/useCart.jsx'
import {  useState } from 'react'
import Login from './component/login/Login.jsx'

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
