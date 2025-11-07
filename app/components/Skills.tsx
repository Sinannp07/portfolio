export default function Skills() {
  const skills = [
    "Python",
    "Machine Learning",
    "React",
    "HTML & CSS",
    "JavaScript",
    "SQL",
    "Git & GitHub",
    "Linux",
    "Tailwind CSS",
  ];

  return (
    <section id="skills" className="py-20 bg-black text-white text-center">
      <h2 className="text-3xl sm:text-4xl font-bold">Skills & Tools</h2>
      <p className="mt-2 text-gray-400">Technologies I work with</p>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="px-4 py-2 border border-gray-700 rounded-lg hover:border-blue-400 hover:text-blue-400 transition cursor-pointer"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
