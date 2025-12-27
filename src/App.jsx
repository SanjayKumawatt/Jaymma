import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import AboutUsPage from './Pages/AboutUsPage'
import ContactPage from './Pages/ContactPage'
import TurmericPage from './Pages/TurmericPage'
import ProductGrid from './Components/ProductGrid'
import Products from './Pages/Products'
import ProductDetails from './Components/ProductDetails'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<AboutUsPage/>
        },
        {
          path:"/products/:id",
          element:<ProductDetails/>
        },
        {
          path:"/products",
          element:<Products/>
        },
        {
          path:"/contact",
          element:<ContactPage/>
        },
        
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App