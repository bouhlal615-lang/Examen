import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { ajouterDemande } from '../redux/formationSlice'

const AjouterDemande = () => {
  const dispatch = useDispatch()
  const [nomCandidat, setNomCandidat] = useState('')
  const [formation, setFormation] = useState('')
  const [secteur, setSecteur] = useState('')
  const [duree, setDuree] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!nomCandidat.trim() || !formation.trim() || !secteur.trim() || !duree) {
      setMessage('Veuillez remplir tous les champs.')
      return
    }

    dispatch(
      ajouterDemande({
        id: Date.now(),
        nomCandidat: nomCandidat.trim(),
        formation: formation.trim(),
        secteur: secteur.trim(),
        duree: Number(duree),
        statut: 'En attente',
      }),
    )

    setNomCandidat('')
    setFormation('')
    setSecteur('')
    setDuree('')
    setMessage('')
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Ajouter une demande</h5>
      </div>
      <div className="card-body">
        {message && (
          <div className="alert alert-danger py-2" role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nom du candidat</label>
            <input
              type="text"
              className="form-control"
              value={nomCandidat}
              onChange={(event) => setNomCandidat(event.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Formation</label>
            <input
              type="text"
              className="form-control"
              value={formation}
              onChange={(event) => setFormation(event.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Secteur</label>
            <input
              type="text"
              className="form-control"
              value={secteur}
              onChange={(event) => setSecteur(event.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Durée (mois)</label>
            <input
              type="number"
              min="1"
              className="form-control"
              value={duree}
              onChange={(event) => setDuree(event.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Ajouter
          </button>
        </form>
      </div>
    </div>
  )
}

export default AjouterDemande
