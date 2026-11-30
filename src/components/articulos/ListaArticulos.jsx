import { useEffect, useState } from "react";
import FormularioArticulo from "./FormularioArticulo";

const API_URL = "http://localhost:8080/api/articulos";

function ListaArticulos() {

    const [articulos, setArticulos] = useState([]);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [articuloAEditar, setArticuloAEditar] = useState(null);

    const [mensaje, setMensaje] = useState("");
    const[eliminandoArticulo, setEliminandoArticulo] = useState(null);
    const[isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetch(API_URL)
            .then(response => {
                if(!response.ok) {
                    throw new Error("Error http: " + response.status);
                }

                return response.json();
            })
            .then(data => setArticulos(data))
            .catch(error => setError(error.message))
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    async function agregarArticulo(articulo) {
        setError(null);
        setIsSaving(true);

        try{
            setMensaje("");

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(articulo)
            });

            if(!response.ok) {
                throw new Error("Error HTTP: " + response.status);
            }

            const nuevoArticulo = await response.json();

            setArticulos(prev => [
                ...prev,
                nuevoArticulo
            ]);

            setMensaje("Artículo creado correctamente.");

        } catch(error) {
            setError(error.message);
            console.error(error);
            throw error;
        } finally {
            setIsSaving(false);
        }
    }

    async function editarArticulo(id, articulo) {
        setError(null);
        setIsSaving(true);

        try{
            setMensaje("");

            const response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(articulo)
            })

            if(!response.ok) {
                throw new Error("Http Error: " + response.status);
            }

            const articuloModificado = await response.json();

            setArticulos(prev => 
                prev.map(item => 
                    item.id === id ? 
                        articuloModificado
                    : item
                )
            );

            setArticuloAEditar(null);

            setMensaje("Articulo modificado exitosamente.");

        } catch(error) {
            setError(error.message);
            console.error(error);
            throw error;
        } finally {
            setIsSaving(false);
        }
    }

    async function eliminarArticulo(id) {
        setError(null);
        setEliminandoArticulo(id);

        try{
            setMensaje("");

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            })

            if(!response.ok) {
                throw new Error("Error http: " + response.status);
            }

            setArticulos(prev => 
                prev.filter(item => item.id !== id)
            );

            setMensaje("Artículo eliminado exitosamente.");

        } catch(error) {
            setError(error.message);
            console.error(error);
            throw error;
        } finally {
            setEliminandoArticulo(null);
        }
    }

    return(
        <>
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white">
                    <h2 className="h5 mb-0">Artículos</h2>
                </div>

                <div className="card-body">

                    {isLoading ? (
                        <div className="d-flex align-items-center gap-2 text-secondary">
                            <div className="spinner-border spinner-border-sm" role="status">
                                <span className="visually-hidden">Cargando...</span>
                            </div>
                            Cargando articulos...
                        </div>
                    ) : error !== null ? (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                    ) : (
                        articulos.length === 0 ? (
                            <div className="alert alert-info mb-0">
                                Todavía no hay artículos registrados.
                            </div>    
                        ) : (

                            <ul className="list-group">
                                {articulos.map(articulo => (
                                    <li 
                                        className="list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3"
                                        key={articulo.id}
                                    >
                                        <div>
                                            <h6 className="mb-1">{articulo.nombre}</h6>
                                            <small className="text-secondary">
                                                ${articulo.precio} | Stock: {articulo.stock}
                                            </small>
                                        </div>

                                        <div className="d-flex gap-2 flex-wrap justify-content-start justify-content-sm-end">
                                            <button 
                                            className="btn btn-outline-danger btn-sm"
                                            disabled={eliminandoArticulo === articulo.id}
                                            onClick={() => {
                                                if(window.confirm("¿Estás seguro de que deseas eliminar este artículo?")) {
                                                    eliminarArticulo(articulo.id);
                                                }
                                            }}>
                                                {eliminandoArticulo === articulo.id ? "Eliminando..." : "Eliminar"}
                                            </button>
                                            
                                            <button 
                                                className="btn btn-outline-primary btn-sm"
                                                onClick={() => {
                                                    setArticuloAEditar(articulo);
                                                }}
                                            >
                                                Editar Artículo
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                    
                    {mensaje && (
                        <div className="alert alert-success mb-0 mt-3" role="alert">
                            {mensaje}
                        </div>
                    )}
                </div>
            </div>

            <div className="card shadow-sm border-0 mt-4">
                <div className="card-header bg-white">
                    <h2 className="h5 mb-0">Formulario de artículos</h2>
                </div>

                <div className="card-body">
                    <FormularioArticulo 
                        key={articuloAEditar?.id ?? "nuevo"} 
                        onAgregarArticulo={agregarArticulo}
                        onModificarArticulo={editarArticulo}
                        articuloAEditar={articuloAEditar} 
                        isSaving={isSaving}
                    />
                </div>
            </div>
        </>
       
    );

}

export default ListaArticulos;