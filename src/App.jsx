import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Datos del portafolio
  const portfolioData = {
    name: "GABRIEL CARRANZA",
    img: "/img/cvcportfolio.jpg",
    title: "Desarrollador Web",
    description: "Soy un apasionado desarrollador web con experiencia en crear aplicaciones modernas y elegantes.",
    skills: [
      { name: "HTML", icon: "/img/html-5.png", level: 90 },
      { name: "CSS", icon: "/img/css-3.png", level: 85 },
      { name: "JavaScript", icon: "/img/js.png", level: 88 },
      { name: "React", icon: "/img/react_original_wordmark_logo_icon_146375.png", level: 85 },
      { name: "Node.js", icon: "/img/nodejs.png", level: 80 },
      { name: "Express", icon: "/img/express_original_wordmark_logo_icon_146528.png", level: 78 },
      { name: "MongoDB", icon: "/img/mongodb_original_wordmark_logo_icon_146425.png", level: 75 },
      { name: "Git", icon: "/img/git.png", level: 85 },
      { name: "SQL Server", icon: "/img/icons8-sql-48.png", level: 70 }
    ],
    projects: [
      { 
        id: 1,
        title: "Proyecto 1",
        description: "Una aplicación web moderna con React y Node.js",
        image: "https://via.placeholder.com/300",
        technologies: ["React", "Node.js", "MongoDB"],
        link: "#"
      },
      {
        id: 2,
        title: "Proyecto 2",
        description: "Sitio web responsivo con animaciones elegantes",
        image: "https://via.placeholder.com/300",
        technologies: ["HTML", "CSS", "JavaScript"],
        link: "#"
      },
      {
        id: 3,
        title: "Proyecto 3",
        description: "Aplicación de comercio electrónico con carrito de compras",
        image: "https://via.placeholder.com/300",
        technologies: ["React", "Firebase", "Stripe"],
        link: "#"
      }
    ],
    contact: {
      email: "gabrielcarranzasilva@gmail.com",
      phone: "+51 921 844 151",
      location: "Celendin, Perú"
    },
    social: [
      { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
      { name: "GitHub", url: "https://github.com", icon: "github" },
      { name: "Twitter", url: "https://twitter.com", icon: "twitter" }
    ]
  }

  // Efecto para manejar el scroll y actualizar la sección activa
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      const scrollPosition = window.scrollY + 200

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight
        const sectionId = section.getAttribute('id')

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Función para manejar el scroll suave a las secciones
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 70,
        behavior: 'smooth'
      })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  return (
    <div className="portfolio">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <h1>{portfolioData.name.split(' ')[0]}<span>.</span></h1>
        </div>
        <div className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className="hamburger"></div>
        </div>
        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => scrollToSection('home')}>Inicio</a></li>
            <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => scrollToSection('about')}>Sobre Mí</a></li>
            <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={() => scrollToSection('skills')}>Habilidades</a></li>
            <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={() => scrollToSection('projects')}>Proyectos</a></li>
            <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => scrollToSection('contact')}>Contacto</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Hola, soy <span>{portfolioData.name}</span></h1>
          <h2>{portfolioData.title}</h2>
          <p>{portfolioData.description}</p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => scrollToSection('projects')}>Ver Proyectos</button>
            <button className="btn secondary" onClick={() => scrollToSection('contact')}>Contactar</button>
          </div>
          <div className="social-icons">
            {portfolioData.social.map((social, index) => (
              <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className={`social-icon ${social.icon}`}>
                <i className={`fab fa-${social.icon}`}></i>
              </a>
            ))}
          </div>
        </div>
        <div className="hero-image">
          <div className="image-container">
            <img src="/img/cvcporfolio.jpg" alt="Imagen de perfil" className="profile-image" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-title">
          <h2>Sobre Mí</h2>
          <div className="underline"></div>
        </div>
        <div className="about-content">
          <div className="about-image">
            <div className="image-container">
              <img src="/public/img/images25.png" alt="Imagen de perfil 2" className="profile-image 2" />
              <div className="about-placeholder"></div>
            </div>
          </div>
          <div className="about-text">
            <h3>¿Quién soy?</h3>
            <p>
              Soy un desarrollador web apasionado por crear experiencias digitales atractivas y funcionales.
              Me especializo en el desarrollo frontend con React y tengo experiencia en el desarrollo backend con Node.js.
            </p>
            <p>
              Mi objetivo es combinar diseño y funcionalidad para crear aplicaciones web que no solo se vean bien,
              sino que también proporcionen una excelente experiencia de usuario.
            </p>
            <div className="about-details">
              <div className="detail">
                <span className="label">Nombre:</span>
                <span className="value">{portfolioData.name}</span>
              </div>
              <div className="detail">
                <span className="label">Email:</span>
                <span className="value">{portfolioData.contact.email}</span>
              </div>
              <div className="detail">
                <span className="label">Ubicación:</span>
                <span className="value">{portfolioData.contact.location}</span>
              </div>
              <div className="detail">
                <span className="label">Disponibilidad:</span>
                <span className="value">Disponible para proyectos</span>
              </div>
            </div>
            <button className="btn primary" onClick={() => window.open('cv.pdf', '_blank')}>Descargar CV</button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-title">
          <h2>Mis Habilidades</h2>
          <div className="underline"></div>
        </div>
        <div className="skills-content">
          <div className="skills-text">
            <p>
              A lo largo de mi carrera, he adquirido diversas habilidades técnicas que me permiten
              desarrollar aplicaciones web completas y modernas. Estas son algunas de las tecnologías
              con las que trabajo:
            </p>
          </div>
          <div className="skills-grid">
            {portfolioData.skills.map((skill, index) => (
              <div className="skill-item" key={index}>
                <div className="skill-icon">
                  <img src={skill.icon} alt={skill.name} />
                </div>
                <h4>{skill.name}</h4>
                <div className="skill-meter" role="progressbar" aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100">
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${skill.level}%` }}></div>
                  </div>
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-title">
          <h2>Mis Proyectos</h2>
          <div className="underline"></div>
        </div>
        <div className="projects-grid">
          {portfolioData.projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    Ver Proyecto
                  </a>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-title">
          <h2>Contacto</h2>
          <div className="underline"></div>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <h3>¡Hablemos!</h3>
            <p>
              Estoy interesado en oportunidades de trabajo freelance o posiciones a tiempo completo.
              Si tienes alguna pregunta o solicitud, no dudes en contactarme.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <p>{portfolioData.contact.email}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div className="contact-text">
                  <h4>Teléfono</h4>
                  <p>{portfolioData.contact.phone}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-text">
                  <h4>Ubicación</h4>
                  <p>{portfolioData.contact.location}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form>
              <div className="form-group">
                <input type="text" placeholder="Nombre" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Asunto" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Mensaje" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn primary">Enviar Mensaje</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>{portfolioData.name.split(' ')[0]}<span>.</span></h2>
          </div>
          <div className="footer-social">
            {portfolioData.social.map((social, index) => (
              <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className={`social-icon ${social.icon}`}>
                <i className={`fab fa-${social.icon}`}></i>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {portfolioData.name}. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
