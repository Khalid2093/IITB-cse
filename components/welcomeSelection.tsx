import { ChevronRight } from "lucide-react";
export function WelcomeSection() {
  return (
    <section className="bg-gray-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gray-100 rounded-lg  overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Left Column - Image */}
            <div className="lg:w-1/2 h-80 lg:h-auto pr-16 py-16">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url(/office_hero4.jpeg)",
                }}
              />
            </div>

            {/* Right Column - Text Content */}
            <div className="lg:w-1/2 px-8 md:px-12 relative border-l border-black">
              {/* Black line separator with yellow section for heading */}
              <div className="absolute left-0 top-0 md:top-0 bottom-8 md:bottom-12 w-0 bg-black">
                {/* Yellow section for the heading area */}
                <div className="absolute top-0 h-16 md:h-20 w-0.5 bg-yellow-400"></div>
              </div>

              <div className="ml-6">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-sans">
                  Welcome to IITB CS
                </h2>

                {/* Main Paragraph */}
                <p className="text-gray-700 font-sans text-lg leading-relaxed mb-8">
                  The IITB is a unique environment for computer science. Here,
                  students and faculty can explore all corners of the field,
                  from theory to applications. They can work at the intersection
                  of computer science and other disciplines, including the
                  social and physical sciences, policy, business, and
                  biomedicine, benefit from the world-class city of Chicago, and
                  make an immediate impact, both locally and globally.
                </p>

                {/* Links */}
                <div className="space-y-4">
                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      An Expanding, Award-Winning CS Faculty
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      Interdisciplinary and Experiential CS Education
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      Groundbreaking, Collaborative, and Interdisciplinary
                      Research
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      Our Building: A Modern, Collaborative Research Hub
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WelcomeSectionReverse() {
  return (
    <section className="bg-gray-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gray-100 rounded-lg  overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Right Column - Text Content */}
            <div className="lg:w-1/2 px-8 md:px-12 relative border-l border-black">
              {/* Black line separator with yellow section for heading */}
              <div className="absolute left-0 top-0 md:top-0 bottom-8 md:bottom-12 w-0 bg-black">
                {/* Yellow section for the heading area */}
                <div className="absolute top-0 h-16 md:h-20 w-0.5 bg-yellow-400"></div>
              </div>

              <div className="ml-6">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-sans">
                  Welcome to IITB CS
                </h2>

                {/* Main Paragraph */}
                <p className="text-gray-700 font-sans text-lg leading-relaxed mb-8">
                  The IITB is a unique environment for computer science. Here,
                  students and faculty can explore all corners of the field,
                  from theory to applications. They can work at the intersection
                  of computer science and other disciplines, including the
                  social and physical sciences, policy, business, and
                  biomedicine, benefit from the world-class city of Chicago, and
                  make an immediate impact, both locally and globally.
                </p>

                {/* Links */}
                <div className="space-y-4">
                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      An Expanding, Award-Winning CS Faculty
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      Interdisciplinary and Experiential CS Education
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      Groundbreaking, Collaborative, and Interdisciplinary
                      Research
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-between group hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                  >
                    <span className="text-blue-600 font-medium">
                      Our Building: A Modern, Collaborative Research Hub
                    </span>
                    <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Left Column - Image */}
            <div className="lg:w-1/2 h-80 lg:h-auto pl-16 py-16">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url(/office_hero4.jpeg)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
