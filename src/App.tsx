import { Mail, Linkedin, Github, Briefcase, GraduationCap, Code, Award, ExternalLink } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">Portafolio</h1>
          <div className="flex gap-6">
            <a href="#about" className="text-slate-600 hover:text-slate-900 transition-colors">Sobre mí</a>
            <a href="#experience" className="text-slate-600 hover:text-slate-900 transition-colors">Experiencia</a>
            <a href="#projects" className="text-slate-600 hover:text-slate-900 transition-colors">Proyectos</a>
            <a href="#contact" className="text-slate-600 hover:text-slate-900 transition-colors">Contacto</a>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <div className="mb-8 inline-block p-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full">
            <div className="bg-white rounded-full p-4">
              <Code className="w-16 h-16 text-blue-600" />
            </div>
          </div>
          <h1 className="text-6xl font-bold text-slate-900 mb-4">
            Daniel Santiago Quintana Cruz
          </h1>
          <p className="text-2xl text-slate-600 mb-8">
            Desarrollador Full Stack & Diseñador de Experiencias
          </p>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Creando soluciones digitales innovadoras con pasión por el código limpio
            y experiencias de usuario excepcionales.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#contact" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
              Contáctame
            </a>
            <a href="#projects" className="px-8 py-3 bg-white text-slate-800 rounded-lg hover:bg-slate-50 transition-all transform hover:scale-105 shadow-lg">
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Sobre Mí</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Soy un desarrollador apasionado. Mi enfoque combina excelencia técnica
                con diseño centrado en el usuario.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
              
                Siempre estoy aprendiendo y buscando nuevos desafíos que me permitan crecer
                profesionalmente.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-xl">
                <Briefcase className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-slate-900 mb-1">1+</h3>
                <p className="text-slate-600 text-sm">Años Experiencia</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl">
                <Code className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-slate-900 mb-1">50+</h3>
                <p className="text-slate-600 text-sm">Proyectos Completados</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl">
                <Award className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-slate-900 mb-1">10+</h3>
                <p className="text-slate-600 text-sm">Certificaciones</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl">
                <GraduationCap className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-slate-900 mb-1">Técnico</h3>
                <p className="text-slate-600 text-sm">Tecnologia y Aplicaciones</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Habilidades</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'React & TypeScript', level: 95 },
              { name: 'Node.js & Express', level: 90 },
              { name: 'SQL & NoSQL', level: 85 },
              { name: 'UI/UX Design', level: 80 },
              { name: 'Cloud & DevOps', level: 75 },
              { name: 'Testing & QA', level: 85 },
            ].map((skill) => (
              <div key={skill.name} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-slate-900">{skill.name}</span>
                  <span className="text-blue-600">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Experiencia</h2>
          <div className="space-y-8">
            {[
              
              {
                title: 'Full Stack Developer',
                company: 'Digital Agency',
                period: '2020 - 2022',
                description: 'Desarrollo de soluciones web personalizadas para clientes. Trabajo en equipo ágil con enfoque en calidad.'
              },
              {
                title: 'Junior Developer',
                company: 'Startup Inc',
                period: '2019 - 2020',
                description: 'Desarrollo frontend y backend. Aprendizaje de tecnologías modernas y metodologías ágiles.'
              },
            ].map((job, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-blue-500">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-500" />
                <div className="bg-slate-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{job.title}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{job.company}</p>
                  <p className="text-sm text-slate-500 mb-3">{job.period}</p>
                  <p className="text-slate-600">{job.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Proyectos Destacados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'E-Commerce Platform',
                description: 'Plataforma completa de comercio electrónico con pasarela de pagos integrada.',
                tech: ['React', 'Node.js', 'PostgreSQL']
              },
              {
                title: 'Task Management App',
                description: 'Aplicación de gestión de tareas con colaboración en tiempo real.',
                tech: ['TypeScript', 'WebSockets', 'MongoDB']
              },
              {
                title: 'Analytics Dashboard',
                description: 'Dashboard interactivo para visualización de datos y métricas empresariales.',
                tech: ['React', 'D3.js', 'Express']
              },
            ].map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-cyan-500 relative">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center">
                    <ExternalLink className="text-white w-10 h-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Trabajemos Juntos</h2>
          <p className="text-lg text-slate-600 mb-12">
            ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él y ver cómo puedo ayudarte.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="mailto:tu@email.com" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
              <Mail className="w-5 h-5" />
              Email
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-all transform hover:scale-105 shadow-lg">
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-all transform hover:scale-105 shadow-lg">
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">© 2024 Daniel Cruz. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
