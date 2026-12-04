import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home"
      className="min-h-screen flex items-center relative
      bg-gradient-to-r from-black via-black/90 to-black/40
      overflow-hidden">

      <div className="absolute inset-0 opacity-30
        bg-[radial-gradient(circle_at_75%_45%,#dc2626,transparent_45%)]">
      </div>

      <div className="relative max-w-7xl mx-auto px-6
        pt-32 pb-20 w-full">

        <p className="text-red-500 font-bold tracking-[5px]
          mb-6 text-sm">

          WELCOME TO TAYYAB'S FITNESS GYM
        </p>

        <h1 className="text-6xl md:text-8xl lg:text-9xl
          font-black uppercase leading-[0.9]">

          BUILD YOUR
          <br/>

          <span className="text-red-600">DREAM BODY.</span>

        </h1>

        <p className="text-gray-400 mt-8 max-w-xl
          text-base md:text-lg leading-8">

          Your fitness journey starts here.
          Train harder, become stronger and achieve
          the body you've always wanted.

        </p>

        <div className="flex flex-wrap gap-4 mt-10">

          <a href="#plans"
            className="bg-red-600 px-8 py-4 font-bold
            flex items-center gap-3 hover:bg-red-700 transition">

            JOIN OUR GYM
            <ArrowRight size={20}/>
          </a>

          <a href="#about"
            className="border border-white/30 px-8 py-4
            font-bold hover:bg-white hover:text-black transition">

            EXPLORE MORE
          </a>

        </div>

        <div className="flex gap-12 mt-20">

          <div>
            <h2 className="text-4xl font-black text-red-500">FIT</h2>
            <p className="text-gray-400 text-xs tracking-widest">
              STRONGER EVERY DAY
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-black text-red-500">YOU</h2>
            <p className="text-gray-400 text-xs tracking-widest">
              YOUR FITNESS JOURNEY
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}