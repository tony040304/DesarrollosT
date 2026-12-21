import React, { useEffect } from 'react'
import { useRef, useState } from 'react';
import ValoresBox from './ValoresComponents/ValoresBox'
import { useTransform, motion, useScroll } from "framer-motion";

const Valores = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll();

    const background = useTransform(
        scrollYProgress,
        [0, 0.4, 0.6],
        ["#040B16", "#000020", "#FFFFFF"]
    );

    const text = useTransform(
        scrollYProgress,
        [0, 0.6],
        ["#FFFFFF", "#080954"]
    );


    return (
        <motion.div style={{ background }}>
<<<<<<< Updated upstream
            <div ref={containerRef} className="h-[500vh]  z-0">
                <div className="sticky top-0 h-screen flex items-center overflow-hidden">
=======
            <div ref={containerRef} className="h-[500dvh]  z-0">
                <div className="sticky top-0 h-dvh flex items-center overflow-hidden">
>>>>>>> Stashed changes
                    <motion.h3 style={{ color: text }} className='absolute top-20 w-full text-center text-4xl md:text-7xl font-bold z-10'>Nuestros valores</motion.h3>
                    <ValoresBox vh={"25"} posi={"300"} valor={"Innovación"} descripcion={"Aplicamos tecnología y nuevas ideas de manera estratégica, enfocándonos en resolver problemas concretos y mejorar resultados, evitando la complejidad innecesaria."} />
                    <ValoresBox vh={"25"} posi={"440"} valor={"Transparencia"} descripcion={"Mantenemos una comunicación clara y honesta en todo momento, brindando información precisa para la toma de decisiones, incluso en contextos desafiantes."} />
                    <ValoresBox vh={"25"} posi={"900"} valor={"Resultados reales"} descripcion={"Orientamos cada proyecto a la generación de valor tangible para el cliente, priorizando soluciones que impacten directamente en sus objetivos de negocio."} />
                    <ValoresBox vh={"25"} posi={"1200"} valor={"Compromiso"} descripcion={"Asumimos responsabilidad por cada entrega, cumpliendo plazos y estándares acordados, y respondiendo con seriedad ante cada desafío."} />
                </div>
            </div>
        </motion.div>
    )
}

export default Valores