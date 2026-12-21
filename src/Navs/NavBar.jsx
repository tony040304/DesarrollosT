import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react';
import { SlMenu } from "react-icons/sl";
import setScroll from '../Components/Hook/setScroll';
import { useNavigate } from 'react-router-dom';
import Logo from "../Components/Logo/Logo"

const menuVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 }
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3 }
  }
};

const NavBar = ({ visible }) => {
  const [NavOpen, setNavOpen] = useState(false)
  const [scrollY, setScrollY] = React.useState(0)
  const Nav = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      {
        window.scrollY > visible && (
          <div className='flex w-full justify-center'>

<<<<<<< Updated upstream
          <nav className='flex w-2/3 h-[70px] rounded-3xl border border-neonblue bg-white backdrop-blur p-2 px-2 mt-2 md:px-6 lg:px-12 xl:px-20 2xl:px-32 fixed align-middle top-0 z-50 shadow-md'>
=======
          <nav className='flex w-2/3 h-[70px] rounded-3xl border border-neonblue bg-white/80 backdrop-blur-xl p-2 px-2 mt-2 md:px-6 lg:px-12 xl:px-20 2xl:px-32 fixed align-middle top-0 z-50 shadow-md'>
>>>>>>> Stashed changes
            <div className='flex flex-row items-center justify-between w-full px-6'>
              <motion.div className='w-20 cursor-pointer'
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                >
                <div className='flex w-[60px]'>
                <Logo/>
                </div>
                {/* <img src="/LogoAzul.png" alt="Logo" onClick={() => Nav("/")} /> */}
                </motion.div>
              <div className='md:block hidden font-bold text-xl font-light text-neonblue'>
                <div className='flex flex-row gap-x-10'>
                  <ul className='cursor-pointer' onClick={() => Nav("/")}>Inicio</ul>
                  <ul className='cursor-pointer' onClick={() => scrollToSection("servicios")}>Servicios</ul>
                  <ul className='cursor-pointer' onClick={() => scrollToSection("proyectos")}>Proyectos</ul>
                  <ul className='cursor-pointer' onClick={() => scrollToSection("contacto")}>Contacto</ul>
                </div>
              </div>
              <div className='md:hidden block'>
                <AnimatePresence>
                  {NavOpen && (
                    <motion.aside
                    variants={menuVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
<<<<<<< Updated upstream
                    className="fixed top-0 right-0 h-screen w-3/4 bg-zinc-900 z-50 p-6"
=======
                    className="fixed top-0 right-0 h-dvh w-3/4 bg-zinc-900 z-50 p-6"
>>>>>>> Stashed changes
                    >
                      <button
                        onClick={() => setNavOpen(false)}
                        className="text-neon text-2xl mb-10"
                        >
                        ✕
                      </button>

                      <ul className="flex flex-col gap-6 text-white text-lg">
                        <li onClick={() => { setNavOpen(false); scrollToSection("inicio") }}>Inicio</li>
                        <li onClick={() => { setNavOpen(false); scrollToSection("servicios") }}>Servicios</li>
                        <li onClick={() => { setNavOpen(false); scrollToSection("proyectos") }}>Proyectos</li>
                        <li onClick={() => { setNavOpen(false); scrollToSection("contacto") }}>Contacto</li>
                      </ul>
                    </motion.aside>
                  )}
                </AnimatePresence>
                <SlMenu onClick={() => setNavOpen(!NavOpen)} className='text-blue-950 cursor-pointer' />
              </div>
            </div>
          </nav >
        </div>
        )}
    </>
  )
}

export default NavBar