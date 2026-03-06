function TarjetaMascota({nombre,especie,raza,edad,unidadEdad,peso,vacunado,emoji,imagen})
{
    return(
    <>
    <div className="tarjeta">
        <div className="avatar">
            <img src={imagen} alt={nombre}/>

        </div>
        <div> {emoji}</div>
        <h2>{nombre}</h2>
        <p>{especie} - {raza}</p>
        <p>Edad: {edad} {unidadEdad} </p>
        <p>Peso: {peso} kg</p>
        <p>
          {vacunado ? "Vacunado":"No vacunado"}
        </p>
     </div> 
     </>
    )
}
export default TarjetaMascota
