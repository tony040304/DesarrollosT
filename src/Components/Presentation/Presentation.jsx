import React from 'react'
import PresentationComponents from './PresentationComponents'
import '../../App.css'
import MySvg from '../../MySvg.jsx'
import NavBar from '../../Navs/NavBar.jsx'

const Presentation = () => {
  return (
    <>
      <NavBar visible={700} />
      <section
        id="presentation"
<<<<<<< Updated upstream
        className="relative min-h-screen h-full flex flex-col items-center justify-center p-4 bg-primario overflow-hidden bg-[#02051E] bg-cover bg-cente"
=======
        className="relative min-h-dvh h-full flex flex-col items-center justify-center p-4 bg-primario overflow-hidden bg-[#02051E] bg-cover bg-cente"
>>>>>>> Stashed changes
      >
        <div className="relative z-10 w-full flex flex-col items-center">
          <PresentationComponents
            title=" Contenido audiovisual profesional"
            paragraph="Creamos contenido profesional de foto y video para que tu negocio destaque en redes y en internet."
            info=""
            where={'PlanEdicion'}
          />
            <PresentationComponents
              title="Redes sociales"
              paragraph="Diseñamos sitios web personalizados para mostrar tus servicios, generar confianza y captar nuevos clientes."
              info=""
              where={'Redes sociales'}
            />
          <PresentationComponents
            title="Paginas web"
            paragraph="Gestionamos tus redes sociales para fortalecer tu marca y conectar con tu audiencia."
            extra=""
            info=""
            where={'PlanWeb'}
          />
        </div>
      </section>
    </>
  )
}

export default Presentation