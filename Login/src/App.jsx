import { useEffect, useState } from 'react'
import './App.css'
import Conversor from './conversor'

function App() {
const [usuario, setUsuario] = useState('')
const [clave, setClave] = useState('')
const [logueado, setLogueado] = useState(false)


//-------------------------------------------------------------FUNCIONES----------------------------


  function cambiarUsuario(e){
    setUsuario(e.target.value)
  }
  function cambiarClave(e){
    setClave(e.target.value)
  }

  async function ingresar(){
    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ usuario, clave }),
      })

      const data = await response.json();

      if (response.ok) {
        setLogueado(true)
        alert('Bienvenido ' + usuario)
      } else {
        alert(data?.message || 'Usuario o clave incorrectos')
      }
    } catch (err) {
      console.error('Error en login:', err)
      alert('Error de conexión con el servidor')
    }
  }
 
async function validar(){
 const response = await fetch('http://localhost:3000/validate', {credentials: 'include'})
  if (response.ok ){
  setLogueado(true)
 }
}
    

useEffect(() => { 
  validar()
}, [])
//---------------------------------------------FUNCIONES----------------------------
  
if(logueado) {
 return <Conversor />
}
  return (
        <>
        <h1>Login</h1>
          <input type="text" placeholder="Enter your username" name='usuario' id='usuario' value={usuario} onChange={cambiarUsuario} />
          <input type="password" placeholder="Enter your password" id='clave' value={clave} onChange={cambiarClave} />
          <button onClick={ingresar}>Login</button>
        </>
    
  )
}

export default App