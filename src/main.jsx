import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import { Cart } from './component/Cart/Cart.jsx'
import App from './App.jsx'
import Main from './component/MainPage/Main.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Modal from './component/MainPage/Modal.jsx'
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
          }
        ]
      }
    ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router}/>
    
  </StrictMode>,
)
