export function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$19/mo",
      popular: false,
      features: ["Gym Access", "Basic Machines"],
    },
    {
      name: "Standard",
      price: "$39/mo",
      popular: true,
      features: ["All Equipment", "Group Classes", "Sauna Access"],
    },
    {
      name: "Premium",
      price: "$59/mo",
      popular: false,
      features: ["All Access", "Personal Trainer", "Diet Plan", "VIP Lounge"],
    },
  ];

  return (
    <section className="py-20 bg-white px-6">
      <div className="text-center mb-14">
        <h2 className="text-4xl font-extrabold">Membership Plans</h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Choose the plan that matches your goals and unlock your best performance.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative p-8 rounded-2xl shadow-lg border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
              plan.popular ? "bg-black text-white border-red-600 scale-105" : "bg-white"
            }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                MOST POPULAR
              </div>
            )}

            {/* Plan Name */}
            <h3
              className={`text-2xl font-bold mb-2 ${
                plan.popular ? "text-white" : "text-gray-900"
              }`}
            >
              {plan.name}
            </h3>

            {/* Price */}
            <p className="text-4xl font-extrabold mb-5">{plan.price}</p>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {plan.features.map((f, index) => (
                <li key={index} className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-5 h-5 ${
                      plan.popular ? "text-red-400" : "text-red-600"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className={`${plan.popular ? "text-gray-200" : "text-gray-700"}`}>
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button */}
            <button
              className={`w-full py-3 rounded-xl font-semibold transition ${
                plan.popular
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-black text-white hover:bg-gray-900"
              }`}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}