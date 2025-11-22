import React, {useState} from 'react'
import Login from './Login'
import Logout from './Logout'

const Sesion = () => {

    const [isLoggedIn, setIsloggedIn] = useState(false)
  return (
    <div>
      {isLoggedIn ? <Logout/> : <Login/>}
      <button
        onClick={()=>setIsloggedIn(!isLoggedIn)}
      >{isLoggedIn ? 'Cerrar sesion' : 'Iniciar sesion'}</button>
    </div>
  )
}

export default Sesion
