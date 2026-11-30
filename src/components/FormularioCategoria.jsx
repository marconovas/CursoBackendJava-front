import { useState } from "react";

function FormularioCategoria ({ onAgregarCategoria, onEditarCategoria, categoriaAEditar, isSaving}) {
    const [nombre, setNombre] = useState(categoriaAEditar?.nombre ?? "");
    const [errorValidacion, setErrorValidacion] = useState("");

    async function manejarCategoria(e) {
        e.preventDefault();
        setErrorValidacion("");

        if(nombre.trim() === "") {
            setErrorValidacion("El nombre es obligatorio.");
            return;
        }

        const categoria = {
            nombre: nombre.trim()
        }

        try{
            if(categoriaAEditar) {
                await onEditarCategoria(categoria);
            } else {
                await onAgregarCategoria(categoria);
            }

            setNombre("");
        } catch(error) {
            setErrorValidacion(error.message);
            console.error(error);
        }

    }

    return(
        <form
            onSubmit={manejarCategoria}
        >
            <div className="row">
                <div className="mb-3 col-12 col-md-6">
                    <label className="form-label">Nombre de la categoría</label>
                    <input
                        className="form-control" 
                        onChange={e => setNombre(e.target.value)}
                        value={nombre}
                        type="text" 
                        required
                    />
                </div>
            </div>

            {errorValidacion && (
                <div className="alert alert-danger" role="alert">
                    {errorValidacion}
                </div>
            )}

            <button
                className="btn btn-primary"
                type="submit"
                disabled={isSaving}
            >
                {isSaving ? "Guardando..." : "Enviar"}
            </button>

        </form>
    )
}

export default FormularioCategoria;