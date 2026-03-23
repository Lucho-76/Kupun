import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const reconocimientos = [
  {
    title: 'Concurso Emprendedor USS 4G – Segundo puesto',
    description: `Kupun nació como una primera idea llamada Cuponera. Con ese proyecto participamos en el Concurso Emprendedor USS 4G, organizado por IncubaUSS de la Universidad Señor de Sipán. El concurso reunió a más de 20 proyectos emprendedores con propuestas enfocadas en innovación, impacto social y sostenibilidad. Para nuestro equipo, esta experiencia nos permitió presentar nuestra visión, comunicar claramente el problema que abordamos y fortalecer nuestras capacidades como emprendedores. Obtener el segundo puesto fue un hito importante que impulsó el crecimiento del proyecto y marcó el inicio de una evolución constante.`,
    img: 'premio1.png',
    alt: '2do Puesto',
    reverse: false,
  },
  {
    title: '3er Puesto',
    description: `Kupun obtuvo el tercer puesto en el Concurso Nacional de Emprendedores – CONADE 2025, destacando entre más de 50 proyectos a nivel nacional e internacional.

CONADE es uno de los espacios más relevantes del ecosistema emprendedor del país, donde participan startups y equipos con propuestas innovadoras y alto potencial de impacto. Este logro refleja el trabajo constante del equipo y la consolidación de nuestra propuesta.

De todas las iniciativas presentadas, solo 10 startups llegaron a la final y expusieron su proyecto mediante un pitch en vivo ante un jurado especializado el 6 de diciembre. En este escenario, Kupun alcanzó el tercer lugar, reafirmando su proyección y posicionamiento dentro del ecosistema emprendedor.`,
    img: 'premio2.png',
    alt: '3er Puesto',
    reverse: true,
  },
  {
    title: 'Beca Completa',
    description: `Kupun fue seleccionado para recibir una BECA COMPLETA para el Impact Startup Competition 2025/2026, un programa internacional orientado a startups con enfoque en impacto social, innovación y escalabilidad.

Esta beca brinda acceso a un programa intensivo de 7 semanas, que incluye talleres, mentorías y acompañamiento estratégico, enfocados en fortalecer el modelo de negocio, ampliar el impacto y preparar el proyecto para su siguiente etapa de crecimiento.

Además, el programa permite formar parte de una comunidad internacional, interactuar con founders del ecosistema latinoamericano y participar en la Final Internacional ISC 25/26, con oportunidades de acceso a capital semilla y certificación internacional.`,
    img: 'premio3.png',
    alt: 'Beca completa',
    reverse: false,
  },
]
export default function Blog() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero hero-secondary">
        <div className="container">
          <h1>Conoce nuestros logros <br /> expertos en marketing para MYPES</h1>
          <p>
            Kupun nace de la unión entre inteligencia artificial y conocimiento real del marketing para pequeños negocios. <br />
            Creamos agentes de IA que ayudan a las MYPES a tomar mejores decisiones, validar estrategias y crecer con datos, no con suposiciones.
          </p>
        </div>
      </section>

      <br />
      <h3 className="section-title">
        Nuestros <span>Reconocimientos</span>
      </h3>

      {reconocimientos.map((r) => (
        <section key={r.title} className="about-section">
          <div className={`about-grid${r.reverse ? ' reverse' : ''}`}>
            <div className="about-text">
              <h2>{r.title}</h2>
              <p>{r.description}</p>
            </div>
            <Image src={`/assets/${r.img}`} alt={r.alt} width={500} height={400} />
          </div>
        </section>
      ))}

      <Footer />
    </>
  )
}
