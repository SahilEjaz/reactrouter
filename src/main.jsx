import React from 'react'
import  ReactDOM  from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import Contact from './Components/Contact/Contact.jsx'
import User from './Components/User/User.jsx'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Github from './Components/Github/Github.jsx'






const router= createBrowserRouter(
    createRoutesFromElements(
        <Route path='/' element={<Layout />}>
             <Route path='' element={<Home/>}/>
             <Route path='about' element={< About/>}/>
             <Route path='contact' element={< Contact/>}/>
             <Route path='user/:userid' element={<User/>}/>
             <Route path='Github' element={<Github/>}/>
             
         

        </Route>

    )

)

ReactDOM.createRoot(document.getElementById('root')).render(
 
<RouterProvider router={router}/>
)
