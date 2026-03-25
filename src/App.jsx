import React from 'react'
import { RouterProvider } from 'react-router-dom'
import AppRoute from './route/AppRoute'
import { Toaster} from "react-hot-toast"

function App() {
  
  return (
    <>
    <Toaster/>
      <RouterProvider router={AppRoute} ></RouterProvider>
    </>
  )
}
export default App