
import {
  Mail,
  Phone,
  MapPin,
  Code,
  User,
  Briefcase,
  GraduationCap,
  Send,
  ArrowUpRight,
  ArrowLeft,
  Menu,
  X,
  Database,
  Monitor,
  Layers,
  Globe,
} from 'lucide-react'

import { useState } from 'react'
import { motion } from 'framer-motion'
import profileImage from './assets/profile.png'
import aboutImage from './assets/aboutme.png'
// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

const fadeRight = {
  hidden: { opacity: 0, x: 55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardAnimation = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

// ==========================================
// SKILLS
// ==========================================

const skills = [
  {
    title: 'Frontend Development',
    icon: <Monitor />,
    description:
      'I build responsive, interactive and user-friendly web applications with modern frontend technologies.',
    items: [
      'React.js',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'SCSS',
      'Tailwind CSS',
      'Framer Motion',
    ],
    experience: [
      'Developing reusable React components.',
      'Building responsive interfaces using Next.js and Tailwind CSS.',
      'Managing application state using Zustand and Context API.',
      'Creating animations and interactive user experiences.',
    ],
    relatedProjects: [
      'Warranty Management System',
      'Emmvio – Company Website & Admin Panel',
      'Emmvee TeamSpace',
    ],
  },
  {
    title: 'Backend Development',
    icon: <Code />,
    description:
      'I work on backend development and API integration using Python and FastAPI.',
    items: ['Python', 'FastAPI', 'REST APIs', 'Swagger / OpenAPI', 'JSON'],
    experience: [
      'Integrating REST APIs with frontend applications.',
      'Working with FastAPI backend services.',
      'Understanding API request and response handling.',
      'Testing API endpoints using Swagger and Postman.',
    ],
    relatedProjects: [
      'Emmvio – Company Website & Admin Panel',
      'Emmvee TeamSpace',
      'Warranty Management System',
    ],
  },
  {
    title: 'Database',
    icon: <Database />,
    description:
      'I work with relational databases to store, manage and retrieve application data.',
    items: ['PostgreSQL', 'SQL'],
    experience: [
      'Writing SQL queries to retrieve and manage data.',
      'Working with PostgreSQL databases.',
      'Understanding relational database structures.',
      'Connecting application APIs with database operations.',
    ],
    relatedProjects: [
      'Emmvio – Company Website & Admin Panel',
      'Emmvee TeamSpace',
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: <Layers />,
    description:
      'I use development tools and state management technologies to build and maintain applications.',
    items: [
      'Git',
      'GitHub',
      'Bitbucket',
      'Postman',
      'VS Code',
      'Zustand',
      'Context API',
    ],
    experience: [
      'Managing source code using Git and Bitbucket.',
      'Working with GitHub repositories.',
      'Testing APIs using Postman.',
      'Managing frontend application state.',
      'Collaborating through version control workflows.',
    ],
    relatedProjects: [
      'Warranty Management System',
      'Emmvio – Company Website & Admin Panel',
      'Emmvee TeamSpace',
    ],
  },
]

// ==========================================
// PROJECTS
// ==========================================

const projects = [
  {
    number: '01',
    title: 'Warranty Management System',
    image: '/images/projects/warranty-management.png',
    description:
      'An enterprise application for managing warranty claims, quality checks, replacement, refund, rework, dashboards and user access.',
    technologies: [
      'React.js',
      'Next.js',
      'TypeScript',
      'FastAPI',
      'REST API',
      'RBAC',
    ],
  },
  {
    number: '02',
    title: 'Emmvio – Company Website & Admin Panel',
    image: '/images/projects/emmvio.png',
    description:
      'A full-stack company website with an admin panel for dynamic project management, content updates, image uploads and REST API integration. Built with a responsive frontend and Python FastAPI backend.',
    technologies: [
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'REST API',
    ],
    // liveUrl: 'https://www.emmvio.com/',
  },
  {
    number: '03',
    title: 'Emmvee TeamSpace – Enterprise Management System',
    image: '/images/projects/teamspace.png',
    description:
      'An enterprise team management platform for multiple departments, featuring employee updates, task management, calendar scheduling, leave management, project tracking and role-based access control.',
    technologies: [
      'Next.js',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'REST API',
      'RBAC',
    ],
  },
]

// ==========================================
// APP
// ==========================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState(null)

  const closeMenu = () => setMenuOpen(false)

  const sectionViewport = {
    once: true,
    amount: 0.15,
  }

  return (
    <>
      {/* NAVBAR */}

      <motion.header
        className="navbar"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <a href="#home" className="logo" onClick={closeMenu}>
          Kasineni Nireekshna<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {[
            'Home',
            'About',
            'Skills',
            'Experience',
            'Projects',
            'Education',
            'Contact',
          ].map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.2 + index * 0.08,
              }}
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </motion.header>

      <main>

        {/* HOME SECTION */}

        <section className="hero section" id="home">

          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeLeft}
          >
            <motion.p className="intro" variants={fadeUp}>
              Hello, It's Me
            </motion.p>

            <motion.h1 variants={fadeUp}>
              Kasineni Venkata Sai <span>Nireekshna</span>
            </motion.h1>

            <motion.h2 variants={fadeUp}>
              And I'm a <span>Frontend Developer</span>
            </motion.h2>

            <motion.p
              className="hero-description"
              variants={fadeUp}
            >
              I build responsive and user-friendly web applications using
              React.js, Next.js, TypeScript, JavaScript and Python FastAPI.
              Passionate about creating modern interfaces and reliable
              application experiences.
            </motion.p>

            <motion.div
              className="hero-buttons"
              variants={fadeUp}
            >
              <motion.a
                href="#projects"
                className="primary-btn"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Projects <ArrowUpRight size={18} />
              </motion.a>

              <motion.a
                href="#contact"
                className="secondary-btn"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
              </motion.a>
            </motion.div>

            <motion.div
              className="social-links"
              variants={fadeUp}
            >
              <motion.a
                href="https://Nireekshna-12.github.io/kk/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -6, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Code />
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/kasineninireekshna-18039831b"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -6, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Globe />
              </motion.a>

              <motion.a
                href="mailto:K.v.s.nireekshana@gmail.com"
                aria-label="Email"
                whileHover={{ y: -6, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: 'easeOut',
            }}
          >
            <motion.div
              className="image-circle"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <img
  src={profileImage}
  alt="Nireekshna profile"
/>

              <div className="image-placeholder">
                <User size={100} />
                <span>Add Your Photo</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-card"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Code size={20} />
              <span>Building Digital Experiences</span>
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT SECTION */}

        <motion.section
          className="about section"
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={staggerContainer}
        >
          <motion.div className="section-heading" variants={fadeUp}>
            <p>Get To Know Me</p>
            <h2>About <span>Me</span></h2>
          </motion.div>

          <div className="about-content">

            <motion.div
              className="about-image"
              variants={fadeLeft}
            >
              <img
  src={aboutImage}
  alt="About Nireekshna"
/>

              <div className="about-placeholder">
                <User size={90} />
                <span>Your About Image</span>
              </div>
            </motion.div>

            <motion.div
              className="about-text"
              variants={fadeRight}
            >
              <h3>Frontend Developer</h3>

              <p>
                I'm Kasineni Venkata Sai Nireekshna, a developer currently
                working at Emmvee Technologies Private Limited in Bengaluru,
                India.
              </p>

              <p>
                I specialize in building responsive enterprise web
                applications using React.js, Next.js, TypeScript and
                JavaScript. I also work with Python, FastAPI, PostgreSQL
                and REST API integration.
              </p>

              <p>
                I enjoy developing reusable components, implementing
                role-based access control and creating clean, accessible
                user experiences.
              </p>

              <div className="about-stats">
                <div>
                  <h4>9.0</h4>
                  <span>B.Tech CGPA</span>
                </div>

                <div>
                  <h4>3+</h4>
                  <span>Projects</span>
                </div>

                <div>
                  <h4>2026</h4>
                  <span>Professional Journey</span>
                </div>
              </div>

              <motion.a
                href="#contact"
                className="primary-btn"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Connect <ArrowUpRight size={18} />
              </motion.a>
            </motion.div>
          </div>
        </motion.section>

        {/* SKILLS SECTION */}

        {/* SKILLS SECTION */}

<motion.section
  className="skills section"
  id="skills"
  initial="hidden"
  whileInView="visible"
  viewport={sectionViewport}
  variants={staggerContainer}
>
  {selectedSkill ? (
    <motion.div
      className="skill-detail-page"
      key={selectedSkill.title}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <button
        className="skill-back-btn"
        onClick={() => setSelectedSkill(null)}
      >
        <ArrowLeft size={18} />
        Back to Skills
      </button>

      <div className="skill-detail-heading">
        <div className="skill-icon">
          {selectedSkill.icon}
        </div>

        <p>My Technical Expertise</p>
        <h2>{selectedSkill.title}</h2>
        <p>{selectedSkill.description}</p>
      </div>

      <div className="skill-detail-content">
        <div className="skill-detail-card">
          <h3>Technologies I Work With</h3>

          <div className="skill-tags">
            {selectedSkill.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="skill-detail-card">
          <h3>Practical Experience</h3>

          <ul>
            {selectedSkill.experience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="skill-detail-card">
          <h3>Related Projects</h3>

          <ul>
            {selectedSkill.relatedProjects.map((project) => (
              <li key={project}>{project}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  ) : (
    <>
      <motion.div className="section-heading" variants={fadeUp}>
        <p>What I Work With</p>
        <h2>
          My <span>Skills</span>
        </h2>
      </motion.div>

      <motion.div
        className="skills-grid"
        variants={staggerContainer}
      >
        {skills.map((skill) => (
          <motion.div
            className="skill-card"
            key={skill.title}
            variants={cardAnimation}
            whileHover={{
              y: -8,
              transition: { duration: 0.3 },
            }}
            onClick={() => setSelectedSkill(skill)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedSkill(skill)
              }
            }}
          >
            <div className="skill-icon">{skill.icon}</div>

            <h3>{skill.title}</h3>

            <div className="skill-tags">
              {skill.items.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ scale: 1.08 }}
                >
                  {item}
                </motion.span>
              ))}
            </div>

            <span className="skill-view-more">
              View Details <ArrowUpRight size={16} />
            </span>
          </motion.div>
        ))}
      </motion.div>
    </>
  )}
</motion.section>

        {/* EXPERIENCE SECTION */}

        <motion.section
          className="experience section"
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={staggerContainer}
        >
          <motion.div className="section-heading" variants={fadeUp}>
            <p>My Professional Journey</p>
            <h2>My <span>Experience</span></h2>
          </motion.div>

          <div className="timeline">

            <motion.div
              className="timeline-item"
              variants={fadeLeft}
            >
              <div className="timeline-icon">
                <Briefcase />
              </div>

              <div className="timeline-content">
                <span className="timeline-date">
                  June 2026 – Present
                </span>

                <h3>Frontend Web Developer</h3>

                <h4>Emmvee Technologies Private Limited</h4>

                <p>
                  Developing and maintaining enterprise web applications
                  using React.js, Next.js, TypeScript, JavaScript and SCSS.
                  Integrating REST APIs, building reusable UI components
                  and implementing role-based access control.
                </p>

                <div className="skill-tags">
                  <span>React.js</span>
                  <span>Next.js</span>
                  <span>TypeScript</span>
                  <span>FastAPI</span>
                  <span>RBAC</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="timeline-item"
              variants={fadeRight}
            >
              <div className="timeline-icon">
                <Briefcase />
              </div>

              <div className="timeline-content">
                <span className="timeline-date">
                  January 2026 – May 2026
                </span>

                <h3>Frontend Developer Intern</h3>

                <h4>Emmvee Technologies Private Limited</h4>

                <p>
                  Developed responsive web interfaces, created reusable
                  components, integrated APIs and collaborated with the
                  development team using Git, Bitbucket and Postman.
                </p>

                <div className="skill-tags">
                  <span>React.js</span>
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>Git</span>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* PROJECTS SECTION */}

        <motion.section
          className="projects section"
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={staggerContainer}
        >
          <motion.div className="section-heading" variants={fadeUp}>
            <p>What I've Built</p>
            <h2>My <span>Projects</span></h2>
          </motion.div>

          <motion.div
            className="projects-grid"
            variants={staggerContainer}
          >
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                variants={cardAnimation}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <div className="project-info">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="skill-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-btn"
                      style={{ marginTop: '20px' }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Live Project
                      <ArrowUpRight size={18} />
                    </motion.a>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        {/* EDUCATION SECTION */}

        <motion.section
          className="education section"
          id="education"
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={staggerContainer}
        >
          <motion.div className="section-heading" variants={fadeUp}>
            <p>My Academic Background</p>
            <h2>My <span>Education</span></h2>
          </motion.div>

          <motion.div
            className="education-grid"
            variants={staggerContainer}
          >
            <motion.div
              className="education-card"
              variants={cardAnimation}
              whileHover={{ y: -8 }}
            >
              <GraduationCap />

              <span>2022 – 2025</span>

              <h3>
                B.Tech – Electronics & Communication Engineering
              </h3>

              <p>Bapatla Women’s Engineering College</p>

              <strong>CGPA: 9.0 / 10</strong>
            </motion.div>

            <motion.div
              className="education-card"
              variants={cardAnimation}
              whileHover={{ y: -8 }}
            >
              <GraduationCap />

              <span>2019 – 2022</span>

              <h3>
                Diploma – Electronics & Communication Engineering
              </h3>

              <p>Velaga Nageswara Rao College of Engineering</p>

              <strong>GPA: 89.9 / 100</strong>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* CONTACT SECTION */}

        <motion.section
          className="contact section"
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={staggerContainer}
        >
          <motion.div className="section-heading" variants={fadeUp}>
            <p>Have a Project or Opportunity?</p>
            <h2>Let's <span>Connect</span></h2>
          </motion.div>

          <div className="contact-content">

            <motion.div
              className="contact-info"
              variants={fadeLeft}
            >
              <h3>Let's work together!</h3>

              <p>
                I'm interested in software development opportunities and
                building meaningful digital products. Feel free to contact me.
              </p>

              <a href="mailto:K.v.s.nireekshana@gmail.com">
                <Mail /> K.v.s.nireekshana@gmail.com
              </a>

              <a href="tel:+919398682643">
                <Phone /> +91 9398682643
              </a>

              <p className="location">
                <MapPin /> Bengaluru, India
              </p>

              <div className="social-links">
                <motion.a
                  href="https://github.com/Nireekshna-12"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  whileHover={{ y: -6, scale: 1.1 }}
                >
                  <Code />
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/kasineninireekshna-18039831b"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  whileHover={{ y: -6, scale: 1.1 }}
                >
                  <Globe />
                </motion.a>
              </div>
            </motion.div>

            <motion.form
              className="contact-form"
              variants={fadeRight}
              onSubmit={(e) => {
                e.preventDefault()

                const form = e.currentTarget
                const name = form.elements.name.value
                const email = form.elements.email.value
                const message = form.elements.message.value

                const subject = encodeURIComponent(
                  `Portfolio Contact from ${name}`
                )

                const body = encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
                )

                window.location.href =
                  `mailto:K.v.s.nireekshana@gmail.com?subject=${subject}&body=${body}`
              }}
            >
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Your Email"
                required
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                required
              />

              <motion.button
                type="submit"
                className="primary-btn"
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message <Send size={18} />
              </motion.button>
            </motion.form>
          </div>
        </motion.section>

      </main>

      {/* FOOTER */}

      <motion.footer
        className="footer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <a href="#home" className="logo">
          Nireekshna<span>.</span>
        </a>

        <p>Designed & Developed by Nireekshna © 2026</p>

        <motion.a
          href="#home"
          className="back-top"
          whileHover={{ y: -4 }}
        >
          Back to Top <ArrowUpRight size={16} />
        </motion.a>
      </motion.footer>
    </>
  )
}

export default App
