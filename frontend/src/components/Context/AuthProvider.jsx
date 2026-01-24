import React from 'react'

import { useState } from 'react'
import { AuthContext } from './AuthContext.jsx'

export  let AuthProvider=( {children}) =>{
  const initialUser=localStorage.getItem('NewUser')
  const [Authuser,setAuthuser]=useState(
    initialUser?JSON.parse(initialUser):null
    
  )
  return (
    <AuthContext.Provider value={[Authuser,setAuthuser]}>
{children}
    </AuthContext.Provider>
  )
}



