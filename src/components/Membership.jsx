
import { Check } from 'lucide-react'

const WHATSAPP_NUMBER = "91XXXXXXXXXX"

const plans = [
  {
    name: 'MONTHLY',
    duration: '1 Month',
    price: 'Contact for price',
    popular: false
  },
  {
    name: 'QUARTERLY',
    duration: '3 Months',
    price: 'Contact for price',
    popular: true
  },
  {
    name: 'YEARLY',
    duration: '12 Months',
    price: 'Contact for price',
    popular: false
  }
]

export default function Membership() {

  function enquirePlan(plan) {
    const message = encodeURIComponent(
      `Hello Tayyab's Fitness Gym! I am interested in the ${plan.name} membership (${plan.duration}). Please share the details and pricing.`
    )

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      '_blank'
    )
  }

  return (
    <section id="plans" className="py-24 bg-[#101010]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-red-500 tracking-widest font-bold">
            MEMBERSHIP
          </p>

          <h2 className="text-5xl md:text-7xl font-black mt-3">
            CHOOSE YOUR <span className="text-red-600">PLAN</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Choose a membership that fits your fitness goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (

            <div key={plan.name}
              className={`relative p-9 border ${
                plan.popular
                  ? 'border-red-600 bg-red-600/10'
                  : 'border-white/10 bg-[#181818]'
              }`}>

              {plan.popular && (
                <span className="absolute top-0 right-0
                  bg-red-600 px-4 py-2 text-xs font-bold">
                  POPULAR
                </span>
              )}

              <h3 className="text-3xl font-black">
                {plan.name}
              </h3>

              <p className="text-gray-400 mt-2">
                {plan.duration}
              </p>

              <h2 className="text-3xl font-bold mt-8">
                {plan.price}
              </h2>

              <div className="border-t border-white/10 my-8"/>

              {[
                'Access to gym facilities',
                'Professional equipment',
                'Fitness support'
              ].map((item) => (

                <div key={item}
                  className="flex items-center gap-3 mb-5">

                  <Check className="text-red-500" size={19}/>

                  <span className="text-gray-300 text-sm">
                    {item}
                  </span>

                </div>
              ))}

              <button
                onClick={() => enquirePlan(plan)}
                className="w-full text-center bg-red-600
                  hover:bg-red-700 py-4 mt-8 font-bold transition">

                ENQUIRE NOW

              </button>

            </div>

          ))}

        </div>
      </div>
    </section>
  )
}
