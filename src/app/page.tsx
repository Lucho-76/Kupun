import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <header className="hero-section">
        <div className="container">
          <div className="row align-items-center" style={{ minHeight: '75vh' }}>
            <div className="col-lg-6 mb-5 mb-lg-0 text-white">
              <h1 className="display-3 fw-bold mb-4">
                Impulsamos las ventas de tu negocio con <span className="text-accent">IA</span>
              </h1>
              <p className="lead mb-5" style={{ opacity: 0.9 }}>
                Kúpun automatiza conversaciones, atrae clientes con intención real y convierte ventas por WhatsApp, 24/7.
              </p>
              <button className="btn-orange-lg shadow-lg">Agendar una llamada</button>
            </div>
            <div className="col-lg-6 text-center position-relative">
              <div className="phone-mockup shadow-lg">
                <Image src="/assets/celular01.png" alt="App Preview" width={320} height={600} className="img-fluid" />
              </div>
              <div className="wa-float shadow">
                <i className="bi bi-whatsapp"></i>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* BRANDS */}
      <section className="brands-section py-5">
        <div className="brands-header">
          <h2 className="fw-bold display-5">
            <span className="text-primary">Marcas reconocidas que confian en Kúpun</span>
          </h2>
        </div>
        <div className="brands-wrapper">
          <div className="brands-track">
            {['Qrico', 'fiesta', 'chiclayo', 'marea', 'caserio', 'next', 'salud'].map((brand) => (
              <Image key={brand} src={`/assets/${brand}.png`} alt={brand} width={120} height={100} />
            ))}
            {/* duplicados para loop continuo */}
            {['Qrico', 'fiesta', 'chiclayo', 'marea', 'caserio', 'next', 'salud'].map((brand) => (
              <Image key={`${brand}-2`} src={`/assets/${brand}.png`} alt={brand} width={120} height={100} />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section py-5 position-relative">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold display-5">
              <span className="text-primary">Beneficios que impactan</span>
            </h2>
            <p className="text-muted">Todo lo que necesitas para vender más de forma inteligente.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card benefit-card shadow-sm border-0 h-100 p-4">
                <div className="icon-circle mb-3"><i className="bi bi-rocket-takeoff"></i></div>
                <h4>Más ingresos</h4>
                <p className="text-muted">Conecta tu negocio con clientes que tienen intención real de compra.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card benefit-card shadow-sm border-0 h-100 p-4">
                <div className="icon-circle mb-3"><i className="bi bi-graph-up-arrow"></i></div>
                <h4>Segmentación precisa</h4>
                <p className="text-muted">Las promociones se muestran según demanda y ubicación exacta.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card benefit-card shadow-sm border-0 h-100 p-4">
                <div className="icon-circle mb-3"><i className="bi bi-bullseye"></i></div>
                <h4>Publicidad eficiente</h4>
                <p className="text-muted">Invierte solo en usuarios con alta probabilidad de compra final.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="metrics-section py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">
            La plataforma que <span className="text-primary">ayuda a los negocios</span><br />
            a vender más, en el momento correcto
          </h2>
          <p className="text-muted mb-5">
            Con Kúpun, los negocios convierten promociones en ventas reales y llegan a clientes interesados cerca de ellos.
          </p>
          <div className="row g-4 justify-content-center">
            {[
              { value: '+100 mil', label: 'negocios afiliados' },
              { value: '+7 mill', label: 'cupones canjeados' },
              { value: '+2 mill', label: 'usuarios interactuando' },
            ].map((m) => (
              <div key={m.label} className="col-6 col-md-3">
                <div className="metric-card">
                  <h3>{m.value}</h3>
                  <p>{m.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="partners-section py-5">
        <div className="container text-center">
          <h3 className="partners-title mb-5">
            <span className="text-primary">Empresas</span> que nos apoyan
          </h3>
          <div className="row align-items-center justify-content-center g-4">
            {[
              { src: 'uss', alt: 'USS' },
              { src: 'incuba-uss', alt: 'Incuba USS' },
              { src: 'scale', alt: 'Scale Incubadora' },
              { src: 'usat', alt: 'USAT' },
              { src: 'ees', alt: 'EES' },
            ].map((p) => (
              <div key={p.src} className="col-6 col-md-2">
                <Image src={`/assets/${p.src}.png`} alt={p.alt} width={120} height={100} className="partner-logo" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
