'use client'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-purple sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-white" href="/">
          <Image src="/assets/logo.png" alt="Kupun Logo" width={120} height={40} className="navbar-logo" style={{ height: '40px', width: 'auto' }} />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link href="/quienes-somos" className="nav-link custom-link">¿Quiénes Somos?</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" href="#">Precios</Link>
            </li>
            <li className="nav-item">
              <Link href="/blog" className="nav-link custom-link">Blog</Link>
            </li>
            <li className="nav-item">
              <Link href="/login" className="btn btn-purple-sm ms-lg-3">Iniciar Sesión</Link>
            </li>
            <li className="nav-item">
              <Link href="/registrar" className="btn btn-outline-dark-sm ms-2">Registrar</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
