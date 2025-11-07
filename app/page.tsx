export default function Projects() {
  const projects = [
    {
      title: "TTM Fleet Management Landing Page",
      description: "A modern responsive landing page built for a U.S-based fleet management company.",
      live: "https://ttm-landing-eta.vercel.app",
      code: "https://github.com/Sinannp07/ttm-landing",
    },
    {
      title: "Mock E-Commerce Cart System",
      description:
        "Full stack shopping cart system using React (frontend) and Node.js with Express (backend). Supports product listing, add/remove cart, and checkout flow.",
      live: "https://fluffy-jalebi-29aee2.netlify.app",
      code: "https://github.com/Sinannp07/mock-ecom-cart",
    },
    {
      title: "Stock Market Price Prediction",
      description:
        "Machine learning model for predicting stock price movement based on historical market data.",
      code: "https://github.com/Sinannp07",
    },
    {
      title: "Flight Delay Prediction System",
      description:
        "ML system predicting flight delays from past flight and weather data with accuracy-focused preprocessing.",
      code: "https://github.com/Sinannp07",
    }
  ];

  return (
    <section id="projects" className="py-20 bg-black text-white text-center">
      <h2 className="text-3xl sm:text-4xl font-bold">Projects</h2>
      <p className="mt-2 text-gray-400">Some of my work</p>

      <div className="mt-10 grid gap-8 max-w-4xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 border border-gray-700 rounded-lg text-left hover:border-blue-400 transition"
          >
            <h3 className="text-2xl font-semibold">{project.title}</h3>
            <p className="text-gray-400 mt-2">{project.description}</p>

            <div className="mt-4 flex gap-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition"
                >
                  View Live
                </a>
              )}
              <a
                href={project.code}
                target="_blank"
                className="px-4 py-2 border border-gray-500 hover:border-white rounded-lg transition"
              >
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
