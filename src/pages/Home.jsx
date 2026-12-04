import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Membership from '../components/Membership'

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <section id="about"
        className="py-24 px-6 bg-black">

        <div className="max-w-6xl mx-auto text-center">

          <p className="text-red-500 font-bold tracking-widest">
            ABOUT OUR GYM
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            MORE THAN JUST A <span className="text-red-600">
              WORKOUT
            </span>
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto
            mt-8 leading-8">

            Tayyab's Fitness Gym is where your fitness journey
            begins. Build strength, improve your fitness and
            work towards becoming the best version of yourself.

          </p>

        </div>
      </section>

      <section id="facilities"
        className="py-20 bg-[#101010] text-center">

        <h2 className="text-5xl font-black">
          TRAIN <span className="text-red-600">HARDER</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Your goals. Your dedication. Your transformation.
        </p>

      </section>

      <Membership />

      <section id="contact"
        className="py-24 text-center bg-black">

        <p className="text-red-500 font-bold">
          START YOUR JOURNEY
        </p>

        <h2 className="text-5xl md:text-7xl font-black mt-4">
          READY TO GET <span className="text-red-600">
            STRONGER?
          </span>
        </h2>

        <p className="text-gray-400 mt-6">
          Contact us to learn about membership plans.
        </p>

      </section>

      <footer className="border-t border-white/10
        py-8 text-center text-gray-500">

        © 2026 Tayyab's Fitness Gym. All rights reserved.

      </footer>
    </>
  )
}