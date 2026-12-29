import { useDispatch, useSelector } from 'react-redux'
import {
  modifierStatut,
  supprimerDemande,
} from '../redux/formationSlice'

const ListeDemandes = () => {
  const demandes = useSelector((state) => state.formation)
  const dispatch = useDispatch()

  const getStatutBadge = (statut) => {
    if (statut === 'Acceptée') {
      return 'bg-success'
    }
    if (statut === 'Refusée') {
      return 'bg-danger'
    }
    return 'bg-warning text-dark'
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Liste des demandes</h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Candidat</th>
                <th>Formation</th>
                <th>Secteur</th>
                <th>Durée</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {demandes.map((demande) => (
                <tr key={demande.id}>
                  <td>{demande.nomCandidat}</td>
                  <td>{demande.formation}</td>
                  <td>{demande.secteur}</td>
                  <td>{demande.duree} mois</td>
                  <td>
                    <span className={`badge ${getStatutBadge(demande.statut)}`}>
                      {demande.statut}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-success btn-sm me-2"
                      onClick={() =>
                        dispatch(
                          modifierStatut({
                            id: demande.id,
                            statut: 'Acceptée',
                          }),
                        )
                      }
                    >
                      Accepter
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm me-2"
                      onClick={() =>
                        dispatch(
                          modifierStatut({
                            id: demande.id,
                            statut: 'Refusée',
                          }),
                        )
                      }
                    >
                      Refuser
                    </button>
                    {demande.statut === 'En attente' && (
                      <button
                        type="button"
                        className="btn btn-warning btn-sm"
                        onClick={() =>
                          dispatch(supprimerDemande(demande.id))
                        }
                      >
                        Supprimer
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {demandes.length === 0 && (
          <p className="text-center text-muted my-3">
            Aucune demande disponible.
          </p>
        )}
      </div>
    </div>
  )
}

export default ListeDemandes
