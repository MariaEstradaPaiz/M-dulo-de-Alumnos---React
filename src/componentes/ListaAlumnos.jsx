function ListaAlumnos({ alumnos, onEliminar, onModificar }) {
    return (
        <div className="lista">
            <h2>Alumnos Registrados</h2>
            <ul>
                {
                    alumnos.length === 0 ? (<p>No hay alumnos registrados.</p>)
                        : (
                            <ul>
                                {
                                    alumnos.map((alumno) => (
                                        <li key={alumno.id}>
                                            <strong>{alumno.nombre}</strong>
                                            <strong>{alumno.apellido}</strong>
                                            <strong>{alumno.edad} años</strong>
                                            <strong>{alumno.correo}</strong>

                                            <button
                                                className="btn-borrar"
                                                onClick={() => onEliminar(alumno.id)}>
                                                Eliminar
                                            </button>

                                            <button
                                                className="btn-modificar"
                                                onClick={() => onModificar(alumno)}>
                                                Modificar
                                            </button>
                                        </li>
                                    ))
                                }
                            </ul>
                        )
                }
            </ul>
        </div>
    )
}

export default ListaAlumnos;