import { useEffect, useState } from "react";
import FormularioCategoria from "./FormularioCategoria";

const API_URL="http://localhost:8080/api/categorias";

function ListaCategorias() {

    const [categorias, setCategorias] = useState([]);
    const [categoriaAEditar, setCategoriaAEditar] = useState(null);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [categoriaEliminando, setCategoriaEliminando] = useState(null);

    useEffect(() => {
        fetch(API_URL)
            .then(response => {
                if(!response.ok) {
                    throw new Error("Error http: " + response.status);
                }
                
                return response.json()

            })
            .then(data => setCategorias(data))
            .catch(error => setError(error.message))
            .finally(() => setIsLoading(false))
    }, [])

    async function nuevaCategoria(categoria) {

        setMensaje("");
        setError(null);
        setIsSaving(true);

        try{
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(categoria)
            })

            if(!response.ok) {
                throw new Error("Error http: " + response.status);
            }
            
            const nuevaCategoria = await response.json();

            setCategorias(prev => [
                ...prev,
                nuevaCategoria
            ]);

            setMensaje("Categoría creada exitosamente.");

        } catch(error) {

            setError(error.message);
            console.error("No se puedo crear la categoría:", error);
            throw error;
        
        } finally {
        
            setIsSaving(false);
        
        }
        
    }

    async function editarCategoria(categoria) {
        
        setMensaje("");
        setError(null);
        setIsSaving(true);

        try{
            const response = await fetch(`${API_URL}/${categoriaAEditar.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(categoria)
            });


            if(!response.ok) {
                throw new Error("Error http: " + response.status);
            }

            const categoriaModificada = await response.json();
            
            setCategorias(prev => prev.map(categoria => 
                categoria.id === categoriaModificada.id ?
                categoriaModificada 
                : categoria
            ));

            setMensaje("Categoría modificada exitosamente.");
            setCategoriaAEditar(null);
        } catch(error) {
            setError(error.message);
            console.error(error);
            throw error;
        } finally {
            setIsSaving(false);
        }
    }

    async function eliminaCategoria(id) {
        const respuesta = window.confirm("¿Estás seguro de que deseas eliminar esta categoría?");

        
        if(respuesta) {
            setCategoriaEliminando(id);

            setMensaje("");
            setError(null);
        
            try{
                const response = await fetch(`${API_URL}/${id}`, {
                    method: "DELETE"
                });
    
                if(!response.ok) {
                    throw new Error("Http error:" + response.status);
                }
    
                setCategorias(prev => 
                    prev.filter(categoria => 
                        categoria.id !== id
                    )
                );
            
                setMensaje("Categoría eliminada exitosamente.");

            } catch(error) {
                setError(error.message);
                console.error("No se pudo eliminar la categoria:", error);
            } finally {
                setCategoriaEliminando(null);
            }
        }
    }

    return(
        <>
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white">
                    <h2 className="h5 mb-0">Gestión de Categorías</h2>
                </div>

                <div className="card-body">

                    {mensaje && (
                        <div className="alert alert-success" role="alert">
                            {mensaje}
                        </div>
                    )}


                    {isLoading ? (
                        <div className="d-flex align-items-center gap-2 text-secondary">
                            <div className="spinner-border spinner-border-sm" role="status">
                                <span className="visually-hidden">Cargando...</span>
                            </div>
                            Cargando categorías...
                        </div>
                    ) : error ? (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    ) : (
                        categorias.length === 0 ? (
                            <div className="alert alert-info mb-0">
                                Todavía no hay categorías registradas.
                            </div>
                        ) : (
                        <ul className="list-group">
                            {categorias.map(categoria => 
                                <li 
                                    className="list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3"
                                    key={categoria.id}
                                >
                                    <div>
                                        {categoria.nombre}
                                    </div>

                                    <div className="d-flex gap-2 flex-wrap justify-content-start justify-content-sm-end">
                                        <button
                                            className="btn btn-outline-primary btn-sm"
                                            onClick={() => setCategoriaAEditar(categoria)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            disabled={categoriaEliminando === categoria.id}
                                            onClick={() => eliminaCategoria(categoria.id)}
                                        >
                                            {categoriaEliminando === categoria.id ?
                                                "Eliminando..." 
                                                : "Eliminar"
                                            }
                                        </button>
                                    </div>
                                </li>
                            )}
                        </ul>)
                    )}
                </div>
            </div>
            
            <div className="card shadow-sm border-0 mt-4">
                <div className="card-header bg-white">
                    <h2 className="h5 mb-0">Formulario de categorías</h2>
                </div>

                <div className="card-body">
                    <FormularioCategoria 
                        key={categoriaAEditar?.id ?? "nueva"}
                        onAgregarCategoria={nuevaCategoria}
                        onEditarCategoria={editarCategoria}
                        categoriaAEditar={categoriaAEditar}    
                        isSaving={isSaving}
                    />
                </div>
            </div>

        </>
    );
}

export default ListaCategorias;