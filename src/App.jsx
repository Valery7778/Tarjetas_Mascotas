import './App.css'
import siames from "./assets/siames.jpg"
import labrador from "./assets/labrador.jpg"
import TarjetaMascota from './TarjetaMascota'


function App() {
 

  return (
    <>
    <div className="contenedor-tarjetas">
      <h1>TARJETA DE MASCOTAS</h1>
    
      <TarjetaMascota 
      nombre="Kiara"
      especie="Gato"
      raza="Siames"
      edad={1}
      unidadEdad="año"
      peso={3.5}
      vacunado={true}
      emoji="🐈🐱" 
      imagen={siames}/>

      <TarjetaMascota 
      nombre="Luna"
      especie="Perro"
      raza="Labrador"
      edad={2}
      unidadEdad="meses"
      peso={8}
      vacunado={true}
      emoji="🐕🐶" 
      imagen={labrador}/>
    </div>

  
    </>
  )
}

export default App
