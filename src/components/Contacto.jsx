"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Zap, CheckCircle, User, Building } from "lucide-react"

export default function Contacto() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envío del formulario
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
      })
    }, 3000)
  }

  const services = [
    "Desarrollo Web",
    "Aplicación Móvil",
    "E-commerce",
    "Diseño UX/UI",
    "Consultoría Digital",
    "Mantenimiento",
    "Otro",
  ]

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@divindeystudio.com",
      description: "Respuesta en 24 horas",
      href: "mailto:info@divindeystudio.com",
    },
    {
      icon: Phone,
      title: "Teléfono",
      value: "+1 (234) 567-890",
      description: "Lun - Vie, 9:00 - 18:00",
      href: "tel:+1234567890",
    },
  ]

  const workingHours = [
    { day: "Lunes - Viernes", hours: "9:00 AM - 6:00 PM" },
    { day: "Sábados", hours: "10:00 AM - 2:00 PM" },
    { day: "Domingos", hours: "Cerrado" },
  ]

  return (
    <section
      id="contacto"
      className="relative min-h-screen overflow-hidden py-20"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center space-y-6 mb-16">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 backdrop-blur-sm">
            <Zap className="w-4 h-4 mr-2 text-black" />
            Hablemos de tu Proyecto
          </div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Hagamos Realidad{" "}
            <span className="relative">
              <span className="text-black relative z-10">tu Visión</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-[#3c6300]/50 -skew-x-12"></span>
            </span>
          </h2>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            ¿Tienes una idea brillante? Estamos aquí para convertirla en una experiencia digital extraordinaria.
            Cuéntanos sobre tu proyecto y comencemos esta aventura juntos.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="space-y-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200/50">
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="w-6 h-6 text-black" />
                <h3 className="text-2xl font-bold text-gray-900">Envíanos un mensaje</h3>
              </div>

              {isSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">¡Mensaje enviado!</h4>
                  <p className="text-gray-600">Te contactaremos pronto. Gracias por confiar en nosotros.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Nombre completo *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                          placeholder="Tu nombre"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                        Empresa
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                          placeholder="Tu empresa"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700">
                        Servicio de interés
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm text-black"
                      >
                        <option value="">Selecciona un servicio</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                      Mensaje *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm resize-none"
                      placeholder="Cuéntanos sobre tu proyecto, objetivos, timeline y cualquier detalle importante..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full bg-black text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensaje
                        <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="group block bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl p-6 border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-black/80 p-3 rounded-xl text-white group-hover:bg-black transition-all duration-300">
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{info.title}</h4>
                      <p className="text-black font-medium mb-1">{info.value}</p>
                      <p className="text-sm text-gray-600">{info.description}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Working Hours */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200/50">
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="w-6 h-6 text-black" />
                <h4 className="text-lg font-semibold text-gray-900">Horarios de atención</h4>
              </div>
              <div className="space-y-3">
                {workingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">{schedule.day}</span>
                    <span className="text-gray-600">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Response Promise */}
            <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Zap className="w-6 h-6 text-white" />
                <h4 className="text-lg font-semibold">Respuesta rápida garantizada</h4>
              </div>
              <p className="text-gray-200 text-sm leading-relaxed">
                Nos comprometemos a responder tu mensaje en menos de 24 horas. Tu proyecto es importante para nosotros.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
