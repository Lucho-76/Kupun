'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Registrar() {
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/')
  }

  return (
    <div className="login-page">
      <div className="login-visual text-center">
        <Image
          src="/assets/logo.png"
          alt="Kupun Logo"
          width={240}
          height={80}
          className="login-logo"
          style={{ maxWidth: '240px', height: 'auto' }}
        />
        <p className="mt-4 small" style={{ opacity: 0.75 }}>Aprovecha nuestras promociones diarias.</p>
      </div>

      <div className="form-box">
        <div className="form-card">
          <h3 className="fw-bold mb-4 text-center">Crear Cuenta en Kúpun</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Nombre Completo</label>
              <input type="text" className="form-control" placeholder="Tu nombre completo" required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Correo Electrónico</label>
              <input type="email" className="form-control" placeholder="tu@correo.com" required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Número de Teléfono</label>
              <input type="tel" className="form-control" placeholder="+51 900 000 000" required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Contraseña</label>
              <input type="password" className="form-control" placeholder="Crea una contraseña" required />
            </div>
            <div className="mb-2">
              <label className="form-label fw-bold">Confirmar Contraseña</label>
              <input type="password" className="form-control" placeholder="Confirma tu contraseña" required />
            </div>
            <button type="submit" className="btn-ingresar">Crear Cuenta</button>
          </form>
        </div>
        <p className="text-center small">
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" className="text-primary fw-bold text-decoration-none">Inicia sesión aquí.</Link>
        </p>
      </div>
    </div>
  )
}
