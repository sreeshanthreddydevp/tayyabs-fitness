
import { useState } from 'react'
import { Dumbbell, Menu, X } from 'lucide-react'

const WHATSAPP_NUMBER = "91XXXXXXXXXX"

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  function openWhatsApp() {
    const message = encodeURIComponent(
      "Hello Tayyab's Fitness Gym! I am interested in joining your gym. Please share the membership details."
    )

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    )
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      bg-black/90 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4
        flex justify-between items-center">

        {/* LOGO */}
        <a href="#home" className="flex items-center gap-2">
          <Dumbbell className="text-red-500" size={30}/>

          <span className="text-xl font-black tracking-wide">
            TAYYAB'S
            <span className="text-red-500"> FITNESS</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex gap-8 text-sm
          font-semibold text-gray-300">

          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#plans">PLANS</a>
          <a href="#facilities">FACILITIES</a>
          <a href="#contact">CONTACT</a>

        </div>

        
{/* DESKTOP BUTTONS */}
<div className="hidden md:flex gap-3">

  <button
    onClick={openWhatsApp}
    className="bg-green-600 px-5 py-3 font-bold
    text-sm hover:bg-green-700 transition">
    WhatsApp
  </button>

  <a
    href="/login"
    className="border border-white px-5 py-3
    font-bold text-sm hover:bg-white hover:text-black transition">
    LOGIN
  </a>

  <a href="#plans"
    className="bg-red-600 px-6 py-3
    font-bold text-sm hover:bg-red-700 transition">
    JOIN NOW
  </a>

</div>


        {/* MOBILE MENU BUTTON */}
        <a
  href="/login"
  onClick={() => setMenuOpen(false)}
  className="bg-red-600 p-3 text-center font-bold">
  LOGIN / MEMBER PORTAL
</a>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
          aria-label="Toggle navigation menu">

          {menuOpen ? <X size={27}/> : <Menu size={27}/>}

        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-[#151515] p-6
          flex flex-col gap-5">

          {["home", "about", "plans", "facilities", "contact"].map(
            (item) => (

              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMenuOpen(false)}
                className="uppercase text-white hover:text-red-500">

                {item}

              </a>
            )
          )}

          <button
            onClick={openWhatsApp}
            className="bg-green-600 p-3 font-bold">
            WhatsApp Us
          </button>

        </div>
      )}

    </nav>
  )
}
