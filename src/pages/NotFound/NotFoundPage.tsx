import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main>
      <h1>404 — Página no encontrada</h1>
      <Link to="/login">Volver al inicio</Link>
    </main>
  )
}

export default NotFoundPage
