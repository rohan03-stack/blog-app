import React from 'react'
import { Route, Routes } from 'react-router-dom'
import {About} from  '../Pages/About'
import {Home} from '../Pages/Home'
import { Contact } from '../Pages/contact'

export const AllRoutes = () => {
  return (
<Routes>
    <Route path='/' element={<Home/>}></Route>
       <Route path='/about' element={<About/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
</Routes>

  )
}
