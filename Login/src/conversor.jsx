import { useState } from 'react'
import './App.css'

function Conversor() {
  const [textoAVoz, setTextoAVoz] = useState('')
const [vozATexto, setVozATexto] = useState('')

//-------------------------------------------------------------FUNCIONES----------------------------


  function cambiarTexto(e){
    setTextoAVoz(e.target.value)
  }
  function convertirTextoAVoz(){
   const synth = window.speechSynthesis
   const utterance = new SpeechSynthesisUtterance(textoAVoz)
   synth.speak(utterance)
   setTextoAVoz('')
   alert('Texto convertido a voz')
  }
  function grabarVozATexto(){
    const recognition = new window.webkitSpeechRecognition()
    recognition.lang = 'es-ES'
    recognition.start()
    recognition.onresult = function(event){
      const transcript = event.results[0][0].transcript
      setVozATexto(transcript)
    }
  }


//-------------------------------------------------------------FUNCIONES----------------------------
  


  return (
    <>
          <br />
          <h3>Conversor de texto a voz</h3>
          <input type="text" id="textoAVoz" value={textoAVoz} onChange={cambiarTexto} />
          <button onClick={convertirTextoAVoz}>Convertir</button>
          <h3>Conversor de voz a texto</h3>
          <button onClick={grabarVozATexto}>Grabar</button>
          <p>{vozATexto}</p>
        </>
       );
   
  
}

export default Conversor
