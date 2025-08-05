"use client"

import { useState, useEffect } from "react"
import { ArrowRight, Play, Code, Smartphone, Globe, Zap } from "lucide-react"

import Navbar from "./Navbar"

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0)
  const words = ["Innovadoras", "Modernas", "Escalables", "Únicas"]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    { icon: Code, text: "Desarrollo Web" },
    { icon: Smartphone, text: "Apps Móviles" },
    { icon: Globe, text: "E-commerce" },
    { icon: Zap, text: "Performance" },
  ]

  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 backdrop-blur-sm">
              <Zap className="w-4 h-4 mr-2 text-black" />
              Desarrollo Web de Vanguardia
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Creamos Soluciones{" "}
                <span className="relative">
                  <span className="text-black relative z-10">{words[currentWord]}</span>
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-[#fe9a00]/50 -skew-x-12 transition-all duration-500"></span>
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                En <strong>Divindey</strong> transformamos ideas en experiencias digitales excepcionales.
                Desarrollamos sitios web, aplicaciones y plataformas que impulsan tu negocio hacia el futuro.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-black text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl">
                Comenzar Proyecto
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="group bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-black transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl">
                <Play className="mr-2 w-5 h-5" />
                Ver Nuestro Trabajo
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center space-y-2 p-4 rounded-xl bg-white backdrop-blur-sm border border-gray-200/50 hover:bg-white/80 transition-all duration-300"
                >
                  <feature.icon className="w-8 h-8 text-black" />
                  <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Card */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-xs text-gray-400">divindey.com</div>
                  </div>

                  {/* Code Preview */}
                  <div className="bg-gray-900 rounded-lg p-4 text-sm">
                    <div className="text-green-400 mb-2">// Divindey</div>
                    <div className="text-blue-400">
                      <p>const <span className="text-yellow-400">createAmazingWeb</span> = () =&gt; {`{`}</p>
                    </div>
                    <div className="text-gray-300 ml-4">return (</div>
                    <div className="text-purple-400 ml-8">&lt;Innovation</div>
                    <div className="text-gray-300 ml-12">
                      creativity={`{`}true{`}`}
                    </div>
                    <div className="text-gray-300 ml-12">
                      performance={`{`}"optimal"{`}`}
                    </div>
                    <div className="text-purple-400 ml-8">&gt;</div>
                    <div className="text-gray-300 ml-4">)</div>
                    <div className="text-blue-400">{`}`}</div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">50+</div>
                      <div className="text-xs text-gray-500">Proyectos</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">100%</div>
                      <div className="text-xs text-gray-500">Satisfacción</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">24/7</div>
                      <div className="text-xs text-gray-500">Soporte</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-black text-white p-3 rounded-xl shadow-lg animate-bounce">
                <Code className="w-6 h-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg border animate-pulse">
                <Globe className="w-6 h-6 text-black" />
              </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-10 right-10 w-20 h-20 bg-black/5 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-gray-900/5 rounded-full blur-2xl"></div>
          </div>
        </div>

        {/* Scroll Indicator 
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div> */}
      </div>
    </section>
  )
}
