export function JoinUsBanner() {
  return (
    <section className="bg-white container mx-auto px-8 md:px-24 py-4 md:py-12">
      <div
        style={{ backgroundColor: "#eaaa00" }}
        className=" mx-auto py-2 md:py-6 relative overflow-hidden"
      >
        <div className="max-w-[1600px] mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            {/* Left - Join Us Heading */}
            <div className="flex-shrink-0">
              <h2 className="text-2xl md:text-4xl font-bold text-black leading-tight">
                Join
                <br />
                Us
              </h2>
            </div>

            {/* Middle - Hiring Description */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-base md:text-lg text-black font-medium leading-relaxed">
                We are currently hiring tenure-track faculty, teaching faculty,
                and research, technical, and administrative staff positions.
              </p>
            </div>

            {/* Right - Opportunities Button */}
            <div className="flex-shrink-0">
              <button className="bg-black text-white px-4 py-2 rounded-full font-semibold text-base hover:bg-gray-800 transition-colors flex items-center space-x-2 group">
                <span>Opportunities</span>
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Custom shape overlay for the unique banner design */}
        <div className="absolute bottom-0 right-0 w-16 h-16 bg-white transform rotate-45 translate-x-10 translate-y-8"></div>
        {/* <div className="absolute bottom-0 right-0 w-16 h-16 bg-yellow-400 rounded-full translate-x-8 translate-y-8"></div> */}
      </div>
    </section>
  );
}

export function JoinUsBanner2() {
  return (
    <section className="bg-white container mx-auto px-8 md:px-24 py-4 md:py-12">
      <div
        style={{ backgroundColor: "#00718e" }}
        className=" mx-auto py-2 md:py-6 relative overflow-hidden"
      >
        <div className="max-w-[1600px] mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            {/* Left - Join Us Heading */}
            <div className="flex-shrink-0">
              <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                Join
                <br />
                Us
              </h2>
            </div>

            {/* Middle - Hiring Description */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-base md:text-lg text-white font-medium leading-relaxed">
                We are currently hiring tenure-track faculty, teaching faculty,
                and research, technical, and administrative staff positions.
              </p>
            </div>

            {/* Right - Opportunities Button */}
            <div className="flex-shrink-0">
              <button className="bg-black text-white px-4 py-2 rounded-full font-semibold text-base hover:bg-gray-800 transition-colors flex items-center space-x-2 group">
                <span>Opportunities</span>
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Custom shape overlay for the unique banner design */}
        <div className="absolute bottom-0 right-0 w-16 h-16 bg-white transform rotate-45 translate-x-10 translate-y-8"></div>
        {/* <div className="absolute bottom-0 right-0 w-16 h-16 bg-yellow-400 rounded-full translate-x-8 translate-y-8"></div> */}
      </div>
    </section>
  );
}

export function JoinUsBanner3() {
  return (
    <section className="bg-white container mx-auto px-8 md:px-24 py-4 md:py-12">
      <div
        style={{ backgroundColor: "#00718e" }}
        className=" mx-auto py-2 md:py-6 relative overflow-hidden"
      >
        <div className="max-w-[1600px] mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            {/* Left - Join Us Heading */}
            <div className="flex-shrink-0">
              <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                Join
                <br />
                Us
              </h2>
            </div>

            {/* Middle - Hiring Description */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-base md:text-lg text-white font-medium leading-relaxed">
                We are currently hiring tenure-track faculty, teaching faculty,
                and research, technical, and administrative staff positions.
              </p>
            </div>

            {/* Right - Email Input Component */}
            <div className="flex-shrink-0">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="bg-white/20 backdrop-blur-sm text-black px-6 py-3 w-80 rounded-full focus:outline-none placeholder-black/70 italic border border-white/30"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black text-white px-4 py-2 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center space-x-2">
                  <span>Submit</span>
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Custom shape overlay for the unique banner design */}
        <div className="absolute bottom-0 right-0 w-16 h-16 bg-white transform rotate-45 translate-x-10 translate-y-8"></div>
        {/* <div className="absolute bottom-0 right-0 w-16 h-16 bg-yellow-400 rounded-full translate-x-8 translate-y-8"></div> */}
      </div>
    </section>
  );
}
