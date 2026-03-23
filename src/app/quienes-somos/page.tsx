import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const teamMembers = [
  { name: 'Walter Barreto', role: 'CEO', img: 'walter.png' },
  { name: 'Claudio Rojas', role: 'COO', img: 'claudio.png' },
  { name: 'Luis Terrones', role: 'CTO', img: 'luis.jpg' },
  { name: 'Yaquelin Galvez', role: 'CMO', img: 'yaquelin.png' },
  { name: 'Johan Becerra', role: 'CTO', img: 'johan.png' },
]

export default function QuienesSomos() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero hero-secondary">
        <div className="container">
          <h1>Especialistas en IA <br /> expertos en marketing para MYPES</h1>
          <p>
            Kupun nace de la unión entre inteligencia artificial y conocimiento real del marketing para pequeños negocios. <br />
            Creamos agentes de IA que ayudan a las MYPES a tomar mejores decisiones, validar estrategias y crecer con datos, no con suposiciones.
          </p>
        </div>
      </section>

      {/* MISIÓN */}
      <section className="about-section">
        <div className="about-grid">
          <div className="about-text">
            <h2>Nuestra Misión</h2>
            <p>
              Empoderar a las MYPES con inteligencia artificial aplicada al marketing,
              ayudándolas a tomar mejores decisiones, validar estrategias y atraer
              más clientes mediante datos, no intuición.
            </p>
          </div>
          <Image src="/assets/mision.png" alt="Nuestra misión" width={500} height={400} />
        </div>
      </section>

      {/* VISIÓN */}
      <section className="about-section">
        <div className="about-grid reverse">
          <div className="about-text">
            <h2>Nuestra Visión</h2>
            <p>
              Ser la plataforma de referencia en marketing inteligente con IA para
              las MYPES en Latinoamérica, reduciendo la brecha tecnológica y
              permitiendo competir en igualdad de condiciones.
            </p>
          </div>
          <Image src="/assets/vision.png" alt="Nuestra visión" width={500} height={400} />
        </div>
      </section>

      {/* OBJETIVO */}
      <section className="about-section">
        <div className="about-grid">
          <div className="about-text">
            <h2>Nuestro Objetivo</h2>
            <p>
              Democratizar el marketing inteligente con IA para que las MYPES
              puedan crecer de forma sostenible y medible.
            </p>
          </div>
          <Image src="/assets/objetivo.png" alt="Nuestro objetivo" width={500} height={400} />
        </div>
      </section>

      {/* EQUIPO */}
      <h3 className="section-title">
        Conoce a nuestro <span>equipo de expertos</span>
      </h3>
      <div className="team-container">
        {teamMembers.map((member) => (
          <div key={member.name} className="team-card">
            <div className="team-img">
              <Image src={`/assets/${member.img}`} alt={member.name} width={260} height={260} />
            </div>
            <h5>{member.name}</h5>
            <p className="role">{member.role}</p>
          </div>
        ))}
      </div>

      <Footer />
    </>
  )
}
