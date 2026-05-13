import { useEffect, useState } from "react";

function Formulario({ onGuardar, onEditar, editar }) {

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [edad, setEdad] = useState("");
    const [correo, setCorreo] = useState("");

    useEffect(() => {

        if (editar) {
            setNombre(editar.nombre)
            setApellido(editar.apellido)
            setEdad(editar.edad)
            setCorreo(editar.correo)
        }

    }, [editar])

    const manejarSubmit = (e) => {
        e.preventDefault()

        if (nombre.trim() === "" || edad.trim() === "" || apellido.trim() === "" || correo.trim() === "") {
            alert("Todos los campos son obligatorios");
            return;
        }

        const nuevoAlumno = {
            id: editar ? editar.id : Date.now(),
            nombre,
            apellido,
            correo,
            edad
        }

        if (editar) {
            onEditar(nuevoAlumno)
        }

        else {
            onGuardar(nuevoAlumno)
        }

        setNombre("")
        setEdad("")
        setApellido("")
        setCorreo("")
    }

    return (
        <form className="formulario" onSubmit={manejarSubmit}>

            <p>Ingrese sus nombres</p>
            <input
                type="text"
                placeholder="Nombres"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />

            <p>Ingrese sus apellidos</p>
            <input
                type="text"
                placeholder="Apellidos"
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
            />

            <p>Ingrese su correo</p>
            <input
                type="text"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />

            <p>Ingrese su edad</p>
            <input
                type="number"
                placeholder="Edad"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
            />

            <button type="submit">
                {
                    editar ? "Modificar" : "Guardar"
                }
            </button>

        </form>
    )
}

export default Formulario;