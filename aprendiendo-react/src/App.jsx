import { useState } from "react"
import Contador from "./Components/Contador"
import Controles from "./Components/Controles"
import Props from "./Components/Props"
import InputTexto from "./Components/InputTexto"
import Formulario from "./Components/Formulario"
import MensajeCondicional from "./Components/MensajeCondicional"
import Sesion from "./Components/Sesion"
import MensajeConsola from "./Components/MensajeConsola"
import ContadorEfect from "./Components/ContadorEfect"
import ConsumoApi from "./Components/ConsumoApi"
function App() {

   const [contador, setContador] = useState(0)
 
  const nombre = "Juan"
  const apellidos = "Perez"
  return (
    <>
     <Props nombre={nombre} apellidos={apellidos}/>
     <hr/>
     <Contador contador={contador}/>
     <Controles setContador={setContador}/>
     <hr/>
     <InputTexto/>
     <hr/>
     <Formulario/>
     <hr/>
     <MensajeCondicional/>
     <hr/>
     <Sesion/>
     <hr/>
     <MensajeConsola/>
     <hr/>
     <ContadorEfect/>
      <hr/>
      <ConsumoApi/>


    </>
  )
}

export default App
