import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NavBar from './components/NavBar';

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <div><NavBar/>Home</div>
    },
    {
      path: "/about",
      element: <div><NavBar/>about</div>
    }
  ]
);



function App() {

  return (
   <>
    <RouterProvider router={router}/>
    </>

  )
}

export default App
