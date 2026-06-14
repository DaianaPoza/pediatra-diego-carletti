import doctorPhoto from '../assets/dr-diego-carletti.png'
import './Hero.css'

function Hero() {
  return (
    <section className="profile-panel">
      <div className="brand-mark" aria-label="Doctor Diego Carletti, Pediatría">
        <span className="brand-symbol">DC</span>
        <span className="brand-text">Pediatría</span>
      </div>

      <div className="photo-frame">
        <img src={doctorPhoto} alt="Dr. Diego Carletti, médico pediatra" />
      </div>

      <div className="profile-intro">
        <h1>
          Dr. Diego
          <br />
          Carletti
        </h1>
        <p className="kicker">Especialista en pediatría</p>

        <p className="profile-note">
          Cuidado cercano y profesional para acompañar la salud de los niños, niñas y adolescentes.
        </p>
      </div>
    </section>
  )
}

export default Hero
