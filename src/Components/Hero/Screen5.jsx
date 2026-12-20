
const steps = [
  {
    number: "01",
    title: "UNDERSTAND",
    description: "Learn about your goals, challenges, and audience.",
    position: "step-one",
  },
  {
    number: "02",
    title: "SHAPE",
    description: "Define the experience, functionality, and technology.",
    position: "step-two",
  },
  {
    number: "03",
    title: "BUILD",
    description: "Bring the plan to life through thoughtful design and development.",
    position: "step-three",
  },
  {
    number: "04",
    title: "IMPROVE",
    description: "Refine, learn, and evolve the solution as your needs grow.",
    position: "step-four",
  },
];

export default function Screen5() {
  return (
    <section className="bg-white p-2">
      <div className="relative min-h-[650px] overflow-hidden border border-red-500 bg-[#AEF0B9] px-5 py-8 sm:px-10 lg:px-12">

        {/* Header */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">

          <h1 className="text-5xl font-normal tracking-tight text-red-500 md:text-6xl lg:text-7xl">
            Our Approach
          </h1>

          <div className="max-w-xl pt-2 md:ml-auto md:pt-12">
            <p className="text-sm leading-[1.4] text-red-500">
              We believe great solutions aren't built by jumping straight
              into development. We take the time to understand the problem,
              shape the right direction, and build something that creates
              real value.
            </p>
            <p className="text-sm text-red-500">Four steps</p>
          </div>
        </div>

        {/* Infographic */}
        <div className="relative mx-auto mt-7 min-h-[470px] max-w-[1150px] overflow-hidden bg-[#F0F0F5]">

          {/* Three dot menu */}
          <div className="absolute left-4 top-4 z-20 flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-[30px] bg-white/70">
            <span className="h-2 w-2 rounded-full bg-black" />
            <span className="h-2 w-2 rounded-full bg-black" />
            <span className="h-2 w-2 rounded-full bg-black" />
          </div>

          {/* Circular background */}
          <div className="absolute left-1/2 top-[270px] h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-[#E5E6EE]" />

          {/* Progress circle */}
          <div className="absolute left-1/2 top-[280px] h-[360px] w-[360px] -translate-x-1/2 rounded-t-full border-[8px] border-b-0 border-red-800">
            <div className="absolute inset-0 rounded-t-full border-l-[8px] border-red-500" />
          </div>

          {/* Center circle */}
          <div className="absolute left-1/2 top-[335px] z-10 flex h-[270px] w-[270px] -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-lg">
            <div className="text-center">
              <p className="text-sm font-medium tracking-[0.3em] text-red-500">
                OUR PROCESS
              </p>
              <h2 className="mt-2 text-4xl font-bold text-black">
                4 STEPS
              </h2>
            </div>
          </div>

          {/* Step cards */}
          <div className="absolute left-[4%] top-[240px] z-10 hidden h-[190px] w-[210px] -rotate-[8deg] rounded-[25px] bg-white p-6 shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:flex sm:flex-col sm:justify-center">
            <span className="text-xs font-bold text-red-600">01</span>
            <h3 className="mt-2 text-sm font-bold text-red-600">
              UNDERSTAND
            </h3>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Learn about your goals, challenges, and audience.
            </p>
          </div>

          <div className="absolute left-[15%] top-[75px] z-10 hidden h-[190px] w-[210px] -rotate-[25deg] rounded-[25px] bg-white p-6 shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:flex sm:flex-col sm:justify-center">
            <span className="text-xs font-bold text-red-600">02</span>
            <h3 className="mt-2 text-sm font-bold text-red-600">
              SHAPE
            </h3>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Define the experience, functionality, and technology.
            </p>
          </div>

          <div className="absolute right-[15%] top-[75px] z-10 hidden h-[190px] w-[210px] rotate-[25deg] rounded-[25px] bg-white p-6 shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:flex sm:flex-col sm:justify-center">
            <span className="text-xs font-bold text-red-600">03</span>
            <h3 className="mt-2 text-sm font-bold text-red-600">
              BUILD
            </h3>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Bring the plan to life with thoughtful design and development.
            </p>
          </div>

          <div className="absolute right-[4%] top-[240px] z-10 hidden h-[190px] w-[210px] rotate-[8deg] rounded-[25px] bg-white p-6 shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:flex sm:flex-col sm:justify-center">
            <span className="text-xs font-bold text-red-600">04</span>
            <h3 className="mt-2 text-sm font-bold text-red-600">
              IMPROVE
            </h3>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Refine and evolve the solution as your needs grow.
            </p>
          </div>

          {/* Mobile steps */}
          <div className="relative z-20 grid gap-4 px-5 pb-8 pt-10 sm:hidden">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <span className="text-xs font-bold text-red-600">
                  {step.number}
                </span>
                <h3 className="mt-2 font-bold text-red-600">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Closing line */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-lg font-medium text-red-600 md:text-xl">
            Less guesswork. More intention. Better outcomes.
          </p>
          <span className="text-sm font-medium text-red-600">
            01 — 04
          </span>
        </div>

      </div>
    </section>
  );
}
