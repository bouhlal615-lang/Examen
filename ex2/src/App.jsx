import AjouterDemande from './components/AjouterDemande'
import ListeDemandes from './components/ListeDemandes'

const App = () => {
  return (
    <>
      <nav className="navbar navbar-dark bg-primary mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            Gestion des demandes de formation
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        <div className="row">
          <div className="col-lg-4">
            <AjouterDemande />
          </div>
          <div className="col-lg-8">
            <ListeDemandes />
          </div>
        </div>
      </main>
    </>
  )
}

export default App
