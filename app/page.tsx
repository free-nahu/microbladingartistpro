"use client"

import Image from "next/image"
import Link from "next/link"
import { Phone, MapPin, Star, Check, X, Clock, Users, TrendingUp, Award, Mail, Calendar } from "lucide-react"
import { Playfair_Display, Lato } from "next/font/google"
import type React from "react" // Import React
import Script from "next/script"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" })
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans", display: "swap" })

export default function Page() {
  // Actualizar la función handlePhoneCall
  const handleCalendly = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault()
    window.open("https://calendly.com/leandroghion/reunion-informativa-modern-beauty", "_blank", "noopener,noreferrer")
  }

  return (
    <div className={`flex min-h-screen flex-col bg-white ${playfair.variable} ${lato.variable} font-sans`}>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="container flex h-24 items-center justify-between px-4 md:px-8">
          <Link href="#" className="flex items-center space-x-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cd5be942-f564-4e04-b98e-fd486e407a54-removebg-preview-cIBCVPqKpZUBMv8FKbjEhYKvScLs56.png"
              alt="Modern Beauty Aca Logo"
              width={200}
              height={80}
              className="h-14 w-auto"
            />
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link href="#programa" className="text-[#B68627] transition-colors hover:text-[#BEA539] relative group">
              <span>Programa</span>
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#BEA539] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link href="#beneficios" className="text-[#B68627] transition-colors hover:text-[#BEA539] relative group">
              <span>Beneficios</span>
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#BEA539] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link href="#casos" className="text-[#B68627] transition-colors hover:text-[#BEA539] relative group">
              <span>Casos de Éxito</span>
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#BEA539] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link href="#garantia" className="text-[#B68627] transition-colors hover:text-[#BEA539] relative group">
              <span>Garantía</span>
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#BEA539] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
          </nav>
          <Button
            className="bg-[#B68627] hover:bg-[#BEA539] text-white transform hover:scale-105 transition-all duration-300 px-6 py-2.5 text-base font-medium rounded-md"
            onClick={handleCalendly}
          >
            Reserva tu cupo
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#B68627] to-[#CBB469]">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-12 text-white">
              <div className="space-y-6 max-w-4xl">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight font-serif">
                  LA SOLUCIÓN #1 PARA ASPIRANTES A PROFESIONALES
                </h1>
                <p className="text-xl md:text-2xl text-white font-serif">Descubre el Arte del Microblading</p>
              </div>

              <div className="w-full max-w-4xl mx-auto">
                <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border-4 border-white/20">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/iumNusZU59Y"
                    title="Video de Microblading"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>

              <div className="space-y-8 max-w-3xl">
                <p className="text-xl md:text-2xl text-[#E0E0A5]">
                  El microblading es una de las pocas oportunidades en la industria de la belleza que aún no está
                  saturada. Las que dominen esta técnica serán las artistas más buscadas y mejor pagadas en 2025.
                </p>

                <div className="flex flex-col items-center gap-6">
                  <Button
                    size="lg"
                    className="bg-white text-[#B68627] hover:bg-[#E0E0A5] hover:text-[#B68627] transform hover:scale-105 transition-all duration-300 text-lg px-8 py-6 rounded-md font-medium"
                    onClick={handleCalendly}
                    aria-label="Reservar tu cupo ahora"
                  >
                    Reserva tu cupo
                  </Button>

                  <div className="flex items-center gap-4 text-sm text-[#E0E0A5] bg-black/20 px-6 py-3 rounded-full">
                    <Clock className="w-5 h-5" />
                    Cupos limitados – Únete antes de que cierren las inscripciones
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-24 md:py-32 bg-[#E0E0A5]" id="beneficios">
          <div className="container px-4 md:px-8">
            <h2 id="section-title" className="text-3xl font-bold mb-12 text-center text-[#B68627] font-serif">
              Beneficios de Nuestro Programa
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="w-8 h-8 text-[#BEA539]" />
                  </div>
                  <h3 className="font-bold text-[#B68627] font-serif">Domina técnicas avanzadas</h3>
                  <p className="text-[#000000]">
                    Diferénciate de la competencia con técnicas exclusivas de Microblading & Powder Brows
                  </p>
                </CardContent>
              </Card>
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Users className="w-8 h-8 text-[#BEA539]" />
                  </div>
                  <h3 className="font-bold text-[#B68627] font-serif">Construye tu clientela premium</h3>
                  <p className="text-[#000000]">
                    Atrae y retén clientes que valoren tu trabajo y paguen lo que realmente mereces
                  </p>
                </CardContent>
              </Card>
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-8 h-8 text-[#BEA539]" />
                  </div>
                  <h3 className="font-bold text-[#B68627] font-serif">Escalabilidad garantizada</h3>
                  <p className="text-[#000000]">
                    En solo 2 días intensivos y 1 mes de coaching, estarás lista para empezar tu negocio
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section with Social Proof */}
        <section className="py-24 md:py-32 bg-[#E0E0A5]">
          <div className="container px-4 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-[#B68627] font-serif">RESULTADOS QUE HABLAN POR SÍ MISMOS</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-[#B68627]">500+</div>
                  <p className="text-[#000000]">Graduadas Exitosas</p>
                </CardContent>
              </Card>
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-[#B68627]">300%</div>
                  <p className="text-[#000000]">Incremento en Ingresos</p>
                </CardContent>
              </Card>
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-[#B68627]">2</div>
                  <p className="text-[#000000]">Días Intensivos</p>
                </CardContent>
              </Card>
              <Card className="border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-[#B68627]">100%</div>
                  <p className="text-[#000000]">Garantía de Satisfacción</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Casos de Éxito */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-[#B68627] to-[#CBB469] text-white" id="casos">
          <div className="container px-4 md:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center font-serif">Casos de Éxito de Nuestras Graduadas</h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
              <Card className="bg-white/10 backdrop-blur hover:bg-white/20 transition-all duration-300">
                <CardContent className="p-6">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/johana-KXWLWslEeQRpFQvP74QkJMjOiLrDmI.png"
                    width={150}
                    height={150}
                    alt="Johana mostrando su certificado"
                    className="rounded-full mx-auto mb-4 border-4 border-white/20 w-[150px] h-[150px] object-cover"
                  />
                  <h3 className="text-xl font-bold mb-2">De Estancada a Referente Local</h3>
                  <p className="text-sm mb-4">
                    Johana pasó de competir con descuentos a tener su agenda llena semanas por adelantado. Hoy, es
                    sinónimo de calidad en su ciudad.
                  </p>
                  <p className="text-xs italic">Ya no busca clientes, los clientes la buscan a ella.</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur hover:bg-white/20 transition-all duration-300">
                <CardContent className="p-6">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kathian-FCgEsWRKvA5clRdK0RiXHTvHqcHcOF.png"
                    width={150}
                    height={150}
                    alt="Kathian mostrando su certificado"
                    className="rounded-full mx-auto mb-4 border-4 border-white/20 w-[150px] h-[150px] object-cover"
                  />
                  <h3 className="text-xl font-bold mb-2">Hobby a Negocio Rentable</h3>
                  <p className="text-sm mb-4">
                    Kathian transformó su pasión en una profesión. Ahora disfruta de la libertad de hacer lo que ama con
                    un negocio en crecimiento.
                  </p>
                  <p className="text-xs italic">Vive la vida que siempre quiso.</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur hover:bg-white/20 transition-all duration-300">
                <CardContent className="p-6">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ingrid%204.png-13ymrXnrSJLWcV8axx56ZFHHIbWpYS.jpeg"
                    width={150}
                    height={150}
                    alt="Ingrid mostrando su certificado"
                    className="rounded-full mx-auto mb-4 border-4 border-white/20 w-[150px] h-[150px] object-cover"
                  />
                  <h3 className="text-xl font-bold mb-2">Mamá Soltera con Agenda Llena</h3>
                  <p className="text-sm mb-4">
                    Ingrid equilibra su tiempo entre familia y pasión. Atrae clientas sin depender de horarios rígidos.
                  </p>
                  <p className="text-xs italic">Es dueña de su tiempo y de su futuro.</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur hover:bg-white/20 transition-all duration-300">
                <CardContent className="p-6">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/elena.png-SZdJieLXCfczWScOgbTO4oGqF2nuwI.jpeg"
                    width={150}
                    height={150}
                    alt="Elena mostrando su certificado"
                    className="rounded-full mx-auto mb-4 border-4 border-white/20 w-[150px] h-[150px] object-cover"
                  />
                  <h3 className="text-xl font-bold mb-2">De Insegura a Artista Reconocida</h3>
                  <p className="text-sm mb-4">
                    Elena superó sus miedos y se convirtió en una artista admirada. Su trabajo es reconocido por su
                    calidad y precisión.
                  </p>
                  <p className="text-xs italic">Pasó de dudar de sí misma a ser una artista segura de su talento.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Program Content */}
        <section className="py-24 md:py-32 bg-white" id="programa">
          <div className="container px-4 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-[#B68627] font-serif">¿QUÉ INCLUYE EL PROGRAMA?</h2>
              <p className="text-lg text-[#000000] max-w-2xl mx-auto">
                Microblading Artist Pro no es un curso más. Es el único sistema que combina técnica, negocio y
                posicionamiento para convertirte en una experta reconocida.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#B68627]/10 to-transparent p-6 rounded-lg border border-[#B68627]/20">
                  <h3 className="text-xl font-bold text-[#B68627] mb-4 flex items-center gap-2">
                    <Award className="w-6 h-6" />
                    Módulos que Transformarán tu Carrera
                  </h3>
                  <ul className="space-y-4 divide-y divide-[#B68627]/10">
                    {[
                      "Técnicas avanzadas de Microblading & Powder Brows",
                      "Prácticas en látex hasta que domines cada trazo",
                      "Trabajo en modelo real para garantizar tu aprendizaje",
                      "Estrategias de fidelización de clientes",
                      "Marketing para artistas: cómo atraer clientes premium",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 pt-4 first:pt-0">
                        <Check className="w-5 h-5 text-[#BEA539] mt-1 flex-shrink-0" />
                        <span className="text-[#000000] font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#B68627] to-[#CBB469] text-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Star className="w-6 h-6" />
                    Bonos Exclusivos de Alto Valor
                  </h3>
                  <div className="space-y-6">
                    <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Kit Completo de Microblading</h4>
                      <p className="text-sm opacity-90">Todo lo necesario para tus primeras 20 clientas</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Mentoría Personalizada</h4>
                      <p className="text-sm opacity-90">6 meses de acompañamiento 1:1 con expertos</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Acceso Exclusivo</h4>
                      <p className="text-sm opacity-90">Actualizaciones y clases adicionales de por vida</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-24 md:py-32 bg-[#E0E0A5]">
          <div className="container px-4 md:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 text-[#B68627] font-serif">ANTES vs. DESPUÉS DE MAP</h2>
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              <Card className="bg-white border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-[#B68627] mb-6">ANTES</h3>
                  <ul className="space-y-4">
                    {[
                      "Frustración por cursos breves que no enseñan lo necesario",
                      "Resultados mediocres y clientes que no vuelven",
                      "Sentirte perdida en un mercado saturado y competitivo",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#000000]">
                        <X className="w-5 h-5 mt-1 flex-shrink-0 text-red-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-white border-[#CBB469] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-[#B68627] mb-6">DESPUÉS</h3>
                  <ul className="space-y-4">
                    {[
                      "Técnicas avanzadas que te diferencian de la competencia",
                      "Clientes fieles que pagan lo que realmente mereces",
                      "Reconocimiento y autoridad como una profesional",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#000000]">
                        <Check className="w-5 h-5 mt-1 flex-shrink-0 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-[#B68627] to-[#CBB469] text-white">
          <div className="container px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl font-bold font-serif">¿POR QUÉ ACTUAR AHORA?</h2>
              <p className="text-lg">
                El microblading aún no está saturado... pero pronto lo estará. Las que aprendan ahora serán las que se
                quedarán con los mejores clientes en los próximos años.
              </p>
              <Card className="bg-white text-[#000000] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-[#B68627] font-serif">Al inscribirte HOY recibes:</h3>
                  <ul className="space-y-4">
                    {[
                      "Kit completo de microblading",
                      "6 meses de mentoría 1:1",
                      "Acceso de por vida a actualizaciones ",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-[#BEA539]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-6 bg-[#B68627] hover:bg-[#BEA539] text-white transform hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-medium rounded-md"
                    onClick={handleCalendly}
                  >
                    ¡Reserva tu cupo ahora!
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Guarantee Section */}
        <section className="py-24 md:py-32 bg-white" id="garantia">
          <div className="container px-4 md:px-8">
            <Card className="max-w-2xl mx-auto border-4 border-[#B68627] hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold mb-4 text-[#B68627] font-serif">GARANTÍA DE SATISFACCIÓN</h2>
                <p className="text-lg mb-6 text-[#000000]">
                  100% de Satisfacción o tu Dinero de Vuelta. Creemos tanto en nuestro método que, si completas el curso
                  y no ves una diferencia real, te devolvemos tu inversión.
                </p>
                <p className="font-semibold text-[#B68627]">Sin riesgo, sin dudas. Solo resultados.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#B68627] text-white">
        <div className="container px-4 md:px-8 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cd5be942-f564-4e04-b98e-fd486e407a54-removebg-preview-cIBCVPqKpZUBMv8FKbjEhYKvScLs56.png"
                alt="Modern Beauty Aca Logo"
                width={120}
                height={48}
                className="mb-4 w-auto h-auto"
              />
              <p className="text-[#E0E0A5]">Permanent Makeup Clinic</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 font-serif">Contacto</h3>
              <div className="space-y-2">
                <a href="tel:+16096352326" className="flex items-center text-[#E0E0A5] hover:text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  +1 (609) 635-2326
                </a>
                <div className="flex items-start text-[#E0E0A5]">
                  <MapPin className="w-4 h-4 mr-2 mt-1" />
                  60 E Bridge st Suite, Morrisville, PA 19067
                </div>
                <a
                  href="mailto:admin@modernbeautyaca.com"
                  className="flex items-center text-[#E0E0A5] hover:text-white"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  admin@modernbeautyaca.com
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 font-serif">Enlaces</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-[#E0E0A5] hover:text-white">
                    Política de Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-[#E0E0A5] hover:text-white">
                    Términos y Condiciones
                  </Link>
                </li>
                <li>
                  <Link href="https://www.modernbeautyaca.com" className="text-[#E0E0A5] hover:text-white">
                    www.modernbeautyaca.com
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="#"
        onClick={handleCalendly}
        className="fixed bottom-4 left-4 bg-[#B68627] text-white p-4 rounded-full shadow-lg hover:bg-[#BEA539] transition-colors hover:scale-110 transform duration-200 ease-in-out flex items-center justify-center"
        aria-label="Reservar tu cupo"
      >
        <Calendar className="w-6 h-6" />
      </a>

      {/* Script to remove v0 built-with button */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              function removeV0Button() {
                const v0Button = document.getElementById('v0-built-with-button-d027f9e6-2357-487c-afae-6f80178db913');
                if (v0Button) {
                  v0Button.remove();
                }
              }
              
              // Try to remove immediately
              removeV0Button();
              
              // Also try after DOM is loaded
              if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', removeV0Button);
              }
              
              // And try periodically in case it's added later
              const interval = setInterval(() => {
                removeV0Button();
                // Stop checking after 10 seconds
                setTimeout(() => clearInterval(interval), 10000);
              }, 500);
            })();
          `,
        }}
      />

      {/* Microsoft Clarity Script */}
      <Script id="microsoft-clarity-script">
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "swsxjy7odp");
        `}
      </Script>
    </div>
  )
}
