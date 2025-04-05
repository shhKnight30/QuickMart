import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import { Cart } from './component/cart/Cart.jsx'
import App from './App.jsx'
import Main from './component/mainPage/Main.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Modal from './component/mainPage/Modal.jsx'
import Login from './component/login/Login.jsx'
import Seller from './component/seller/Seller.jsx'
    const router = createBrowserRouter([
      {
        path:"/",
        element:<App/>,
        children:[
          {
            index:true,
            element:<Main/>

          },
          {
            path:'/cart',
            element:<Cart/>
          },
          {
            path:'/modal',
            element:<Modal/>
          },
          {
            path:'/login',
            element:<Login/>
          },
          {
            path:'/seller',
            element:<Seller/>
          }
        ]
      }
    ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router}/>
    
  </StrictMode>,
)
