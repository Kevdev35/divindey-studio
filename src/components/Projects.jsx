"use client"

import { useState } from "react"
import { ExternalLink, Github, ArrowRight, Code, Smartphone, Globe, ShoppingCart, Zap, Eye } from "lucide-react"

export default function Proyectos() {
  const [activeFilter, setActiveFilter] = useState("todos")

  const filters = [
    { id: "todos", name: "Todos", icon: Globe },
    { id: "web", name: "Web Apps", icon: Code },
    { id: "mobile", name: "Móvil", icon: Smartphone },
    { id: "ecommerce", name: "E-commerce", icon: ShoppingCart },
  ]

  const projects = [
    {
      id: 1,
      title: "TechFlow Dashboard",
      description: "Dashboard administrativo con análisis en tiempo real y gestión de usuarios avanzada.",
      category: "web",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Node.js", "PostgreSQL", "Tailwind"],
      status: "Completado",
      link: "#",
      github: "#",
    },
    {
      id: 2,
      title: "ShopMaster Pro",
      description: "Plataforma de e-commerce completa con pagos integrados y gestión de inventario.",
      category: "ecommerce",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Next.js", "Stripe", "MongoDB", "Vercel"],
      status: "En desarrollo",
      link: "#",
      github: "#",
    },
    {
      id: 3,
      title: "FitTracker Mobile",
      description: "App móvil para seguimiento de ejercicios con sincronización en la nube.",
      category: "mobile",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React Native", "Firebase", "Redux", "Expo"],
      status: "Completado",
      link: "#",
      github: "#",
    },
    {
      id: 4,
      title: "CryptoWallet Web",
      description: "Wallet de criptomonedas con interfaz intuitiva y máxima seguridad.",
      category: "web",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Vue.js", "Web3", "Solidity", "SCSS"],
      status: "Completado",
      link: "#",
      github: "#",
    },
    {
      id: 5,
      title: "RestaurantOS",
      description: "Sistema completo de gestión para restaurantes con pedidos online.",
      category: "ecommerce",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Express", "MySQL", "Socket.io"],
      status: "En desarrollo",
      link: "#",
      github: "#",
    },
    {
      id: 6,
      title: "MindfulMed App",
      description: "Aplicación de salud mental con meditaciones guiadas y seguimiento.",
      category: "mobile",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Flutter", "Dart", "Firebase", "Stripe"],
      status: "Completado",
      link: "#",
      github: "#",
    },
  ]

  const filteredProjects =
    activeFilter === "todos" ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <section
      id="proyectos"
      className="relative min-h-screen  overflow-hidden py-20"
    >

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center space-y-6 mb-16">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 backdrop-blur-sm">
            <Zap className="w-4 h-4 mr-2 text-black" />
            Nuestro Portafolio
          </div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Proyectos que{" "}
            <span className="relative">
              <span className="text-black relative z-10">Transforman</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-[#c10007]/50 -skew-x-12"></span>
            </span>
          </h2>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Cada proyecto es una oportunidad de crear algo extraordinario. Descubre cómo hemos ayudado a nuestros
            clientes a alcanzar sus objetivos digitales.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`group flex items-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-black text-white shadow-lg"
                  : "bg-white/50 text-gray-700 hover:bg-white/80 border border-gray-200/50"
              }`}
            >
              <filter.icon className="w-4 h-4 mr-2" />
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-200/50 hover:border-gray-300/50"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === "Completado" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-3">
                    <a
                      href={project.link}
                      className="bg-white text-black p-3 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      aria-label="Ver proyecto"
                    >
                      <Eye className="w-5 h-5" />
                    </a>
                    <a
                      href={project.github}
                      className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors duration-200"
                      aria-label="Ver código"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-black transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200/50">
                  <a
                    href={project.link}
                    className="flex items-center text-black hover:text-gray-700 font-medium text-sm transition-colors duration-200"
                  >
                    Ver proyecto
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                  <a
                    href={project.github}
                    className="text-gray-500 hover:text-black transition-colors duration-200"
                    aria-label="Ver en GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-6">
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">¿Tienes un proyecto en mente?</h3>
            <p className="text-gray-600 mb-6">
              Trabajemos juntos para crear algo extraordinario que impulse tu negocio hacia el futuro.
            </p>
            <button className="group bg-black text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all duration-300 flex items-center justify-center mx-auto shadow-lg hover:shadow-xl">
              Comenzar Proyecto
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
