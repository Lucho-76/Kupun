import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="main-footer mt-5">
      <div className="container">
        <div className="row py-5 g-4 text-white">
          <div className="col-lg-3">
            <Image src="/assets/logo.png" alt="Kupun Logo" width={150} height={50} className="footer-logo mb-3" style={{ height: '50px', width: 'auto' }} />
            <p className="opacity-75">La plataforma líder de cupones y descuentos impulsada por IA.</p>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3">Empresa</h6>
            <ul className="list-unstyled opacity-75">
              <li>Sobre nosotros</li>
              <li>Equipo</li>
              <li>Carreras</li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3">Producto</h6>
            <ul className="list-unstyled opacity-75">
              <li>Precios</li>
              <li>Agenda llamada</li>
              <li>Regístrate</li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="fw-bold mb-3">Recursos</h6>
            <ul className="list-unstyled opacity-75">
              <li>Blog</li>
              <li>Noticias</li>
              <li>Ebooks</li>
            </ul>
          </div>
        </div>
        <hr className="border-white opacity-25" />
        <div className="text-center py-3 text-white opacity-50 small">
          © 2026 Kúpun. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
