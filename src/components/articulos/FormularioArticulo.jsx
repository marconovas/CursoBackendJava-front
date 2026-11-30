import { useEffect, useState } from "react";

const API_CATEGORIAS = "http://localhost:8080/api/categorias";

function FormularioArticulo({ 
    onAgregarArticulo, 
    onModificarArticulo, 
    articuloAEditar,
    isSaving
}) {
    const [nombre, setNombre] = useState(articuloAEditar?.nombre ?? "");
    const [precio, setPrecio] = useState(articuloAEditar?.precio ?? "");
    const [stock, setStock] = useState(articuloAEditar?.stock ?? "");
    const [categoriaId, setCategoriaId] = useState(
        articuloAEditar?.categoria.id ?? ""
    );
    const [categorias, setCategorias] = useState([]);
    const [errorValidacion, setErrorValidacion] = useState("");

    useEffect(() => {
        fetch(API_CATEGORIAS)
            .then(response => {
                if(!response.ok) {
                    throw new Error("Error http: " + response.status);
                }
                
                return response.json()
            })
            .then(data => setCategorias(data))
            .catch(error => console.error("Error al cargar categorias:", error)
            )
    }, []);


    async function manejarEnvio(e) {
        e.preventDefault();
        setErrorValidacion("");

        if(nombre.trim() === "") {
            setErrorValidacion("El nombre no puede estar vacío.");
            return;
        }
        
        if(Number.isNaN(Number(precio)) || Number(precio) <= 0) {
            setErrorValidacion("El precio debe ser mayor que cero.");
            return;
        } 
        
        if(Number.isNaN(Number(stock)) || Number(stock) < 0 || !Number.isInteger(Number(stock))) {
            setErrorValidacion("El stock debe ser un número entero, mayor o igual que cero.");
            return;
        } 

        if(categoriaId === "") {
            setErrorValidacion("Debés seleccionar una categoría.");
            return;
        }

        const articulo = {
            nombre: nombre.trim(),
            precio : Number(precio),
            stock: Number(stock),
            categoria: {
                id: Number(categoriaId)
            }
        }

        try{
            if(articuloAEditar) {
                await onModificarArticulo(articuloAEditar.id, articulo);   
            } else {
                await onAgregarArticulo(articulo);
            }

            setNombre("");
            setPrecio("");
            setStock("");
            setCategoriaId("");

        } catch(error) {
            setErrorValidacion(error.message);
            console.error("Error al guardar el artículo:", error);
        }
    }

    return(
        <form onSubmit={manejarEnvio}>

            <div className="row">

                <div className="mb-3 col-12 col-md-6">
                    <label className="form-label">Nombre</label>
                    <input
                        type="text"
                        className="form-control"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3 col-12 col-md-6">
                    <label className="form-label">Precio</label>
                    <input
                        type="number"
                        className="form-control"
                        min={0}
                        value={precio}
                        onChange={e => setPrecio(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3 col-12 col-md-6">
                    <label className="form-label">Stock</label>
                    <input
                        type="number"
                        className="form-control"
                        min={0}
                        value={stock}
                        onChange={e => setStock(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3 col-12 col-md-6">
                    <label className="form-label">Categoría</label>
                    <select
                        className="form-select"
                        value={categoriaId}
                        onChange={e => setCategoriaId(e.target.value)}
                        required
                    >
                        <option value="">Seleccionar categoría</option>

                        {categorias.map(categoria => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {errorValidacion && (
                <div className="alert alert-danger" role="alert">
                    {errorValidacion}
                </div>
            )}

            <button
                type="submit"
                className="btn btn-primary"
                disabled={isSaving}
            >
                {isSaving ? "Guardando..." : "Crear artículo"}
            </button>
        </form>
    )
}

export default FormularioArticulo;