'use client'
import { FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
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
      </div>

      <div className="form-box">
        <div className="form-card">
          <h3 className="fw-bold mb-4 text-center">Iniciar Sesión en Kupun</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Usuario</label>
              <input
                type="text"
                className="form-control"
                placeholder="Número de móvil o correo electrónico"
                required
              />
            </div>
            <div className="mb-2">
              <label className="form-label fw-bold">Contraseña</label>
              <input
                type="password"
                className="form-control"
                placeholder="Contraseña"
                required
              />
            </div>
            <button type="submit" className="btn-ingresar">Ingresar</button>
            <div className="text-end mb-3 mt-2">
              <a href="#" className="text-muted small text-decoration-none">¿Has olvidado tu contraseña?</a>
            </div>
          </form>
        </div>
        <p className="text-center small">
          ¿Eres nuevo en Kupun?{' '}
          <Link href="/registrar" className="text-primary fw-bold text-decoration-none">Crea una cuenta.</Link>
        </p>
      </div>
    </div>
  )
}
