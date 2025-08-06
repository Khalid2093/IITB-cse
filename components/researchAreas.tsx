import Image from "next/image";

export function ResearchAreas() {
  const researchAreas = [
    {
      id: 1,
      name: "AI & Machine Learning",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 2,
      name: "Computing Education",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 3,
      name: "Data & Databases",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 4,
      name: "Human Computer Interaction",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 5,
      name: "Programming Languages",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 6,
      name: "Scientific & High Performance Computing",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 7,
      name: "Security & Privacy",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
    {
      id: 8,
      name: "Systems, Architecture & Networking",
      icon: "/CS_ResearchAreas_AI-Machine-Learning.svg",
    },
  ];

  return (
    <section style={{ backgroundColor: "#fdf6f1" }} className="py-16 md:py-24">
      <div className="w-full px-4 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-16">
          Research Areas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {researchAreas.map((area) => (
            <div
              key={area.id}
              className="flex items-center p-6  transition-colors cursor-pointer group"
            >
              <div className="flex-shrink-0 mr-6">
                <Image
                  src={area.icon}
                  alt={area.name}
                  width={80}
                  height={80}
                  className="w-20 h-20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-medium text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                  {area.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
