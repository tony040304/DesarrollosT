import React from 'react'
<<<<<<< Updated upstream
import { motion } from "framer-motion";
=======
>>>>>>> Stashed changes
import CardLogo from './Card/CardLogo';

const logoRows = [
    
        {
            src: '/Logos/MostraGalery.png',
            alt: '',
            position: 'right-0',
            imageClassName: 'w-15 lg:w-40 h-full rounded-xl',
        },
        {
            src: '/Logos/ColegioOpticos.png',
            alt: '',
            position: 'top-90 left-50',
            imageClassName: 'w-15 lg:w-40 rounded-xl',
        },
        {
            src: '/Logos/Musa.png',
            alt: '',
            position: 'left-130 -top-20',
            imageClassName: 'lg:w-40 w-15 rounded-4xl',
        },
        {
            src: '/Logos/Marvel.png',
            alt: '',
            position: 'top-80 right-0',
            imageClassName: 'w-15 lg:w-40',
        },
        {
            src: '/Logos/Opticadelsiglo.png',
            alt: '',
            position: 'right-350 top-70',
            imageClassName: 'w-20 lg:w-40',
        }
];

const Proyects = ({ title }) => {
    return (
<<<<<<< Updated upstream
        <div className={`h-screen flex flex-col items-center justify-start  bg-[url('/blanco.png')] bg-cover bg-center object-bottom-right gap-40`}>
            <h1 className='font-black pt-4 text-5xl md:text-7xl xl:text-7xl text-nowrap text-neonblue  w-full flex justify-center items-center text-center'>{title}</h1>
            <div className="h-screen flex-col items-center justify-center gap-8">
                <div className="relative flex flex-row items-end justify-center gap-8 xl:gap-70">
                    <CardLogo>
                        <img src="/Logos/MostraGalery.png" alt="" className="w-15 lg:w-40 h-full rounded-xl" />
                    </CardLogo>
                    <CardLogo>
                        <img src="/Logos/ColegioOpticos.png" alt=""className="w-15 lg:w-40 rounded-xl" />
                    </CardLogo>
                    <CardLogo>
                        <img src="/Logos/Musa.png" alt="" className="lg:w-40 w-15 rounded-4xl" />
                    </CardLogo>
                </div>
                <div className="flex flex-row items-end justify-center gap-4 xl:gap-70">
                    <CardLogo>
                        <img src="/Logos/Marvel.png" alt="" className="w-15 lg:w-40" />
                    </CardLogo>
                    <CardLogo>
                        <img src="/Logos/Opticadelsiglo.png" alt="" className="w-20 lg:w-40" />
                    </CardLogo>
=======
        <div className={`h-dvh flex flex-col items-center justify-start  bg-[url('/blanco.png')] bg-cover bg-center object-bottom-right gap-40`}>
            <h1 className='font-black pt-24 text-5xl md:text-7xl xl:text-7xl text-nowrap text-neonblue  w-full flex justify-center items-center text-center'>{title}</h1>
            <div className='flex flex-col justify-center items-center bg-white/90 shadow-lg blur-shadow-black border-2 border-black/40 w-fit py-8 px-8 rounded-xl z-30 hover:bg-white hover:brightness-110 hover:shadow-[0_0_20px_rgba(0,0,0,0)] transition-all'>
                <h2 className='text-2xl'>Marcas con las que trabajamos</h2>
                <p className='text-lg font-thin text-black/70'>Marcas que nos eligieron para llevar a cavo sus ideas y crecer digitalmente</p>
            </div>
            <div className="h-fit absolute gap-8 z-10">
                <div className="relative flex flex-row top-50 items-end justify-center gap-8 xl:gap-70">
                    {logoRows.map((logo) => (
                        <CardLogo key={logo.src} position={logo.position}>
                            <img src={logo.src} alt={logo.alt} className={logo.imageClassName} />
                        </CardLogo>
                    ))}
>>>>>>> Stashed changes
                </div>
            </div>
        </div>
    )
}

export default Proyects