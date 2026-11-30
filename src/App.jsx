import './App.css'
import ListaArticulos from './components/articulos/ListaArticulos.jsx'
import ListaCategorias from './components/categorias/ListaCategorias.jsx'

function App() {

  return (
    <div className='min-vh-100 bg-light'>

      <nav className='navbar navbar-dark bg-dark shadow-sm'>
        <div className='container'>
          <span className='navbar-brand fw-bold'>
            TalentoTech
          </span>
        </div>

      </nav>

      <main className='container py-4'>
        <h1 className='h2 fw-bold'>
          Panel de Gestión
        </h1>

        <p className='text-secondary'>
          Administrá tus artículos y categorías
        </p>
      </main>
      
      <div className='row g-4'>
        <div className='col-12'>
          <ListaArticulos />
        </div>

        <div className='col-12'>
          <ListaCategorias />
        </div>

      </div>

    </div> 
  )
}

export default App
