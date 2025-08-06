export function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#1a1a1a" }}
      className="text-white py-16 md:py-20 font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Left Column - Branding and Contact Information */}
          <div className="text-center md:text-left">
            <div className="mb-8">
              <div className="flex flex-col items-center md:items-start">
                <div className="bg-white rounded w-16 h-16 flex items-center justify-center border border-gray-300 mb-6">
                  <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="16" fill="#111" />
                    <text
                      x="16"
                      y="22"
                      textAnchor="middle"
                      fill="white"
                      fontSize="16"
                      fontWeight="bold"
                    >
                      CS
                    </text>
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3">
                  THE IITB
                </h3>
                <p className="text-sm md:text-base text-gray-300">
                  DEPARTMENT OF COMPUTER SCIENCE
                </p>
              </div>
            </div>

            <div className="text-sm md:text-base text-gray-300 space-y-3 mb-8">
              <p>John Crerar Library Building</p>
              <p>5730 South Ellis Avenue</p>
              <p>Mumbai</p>
              <p>Main: 773.702.6614</p>
              <p>cswebmaster@cs.iitb.edu</p>
            </div>

            <p className="text-xs md:text-sm text-gray-400">
              © 2025 Copyright IITB
            </p>
          </div>

          {/* Middle Column - Navigation Links */}
          <div className="border-l border-gray-700 pl-8 md:pl-12">
            <div className="grid grid-cols-2 gap-12">
              <div>
                <ul className="space-y-4 text-sm md:text-base">
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Research
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Academics
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      People
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      News & Events
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-4 text-sm md:text-base">
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Admission
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Student Organizations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Contact
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Non-Discrimination Statement
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-gray-300 transition-colors font-medium"
                    >
                      Accessibility
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column - Get Updates & Follow */}
          <div className="border-l border-gray-700 pl-8 md:pl-12">
            <div className="space-y-10">
              {/* GET UPDATES Section */}
              <div>
                <h4 className="text-sm md:text-base font-semibold uppercase mb-6">
                  GET UPDATES
                </h4>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="bg-gray-800 text-white px-6 py-4 w-full rounded-full focus:outline-none placeholder-gray-400 italic text-sm"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center space-x-2">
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

              {/* FOLLOW Section */}
              <div>
                <h4 className="text-sm md:text-base font-semibold uppercase mb-6">
                  FOLLOW
                </h4>
                <div className="flex space-x-6">
                  <a href="#" className="hover:text-gray-300 transition-colors">
                    <svg
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  </a>
                  <a href="#" className="hover:text-gray-300 transition-colors">
                    <svg
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  <a href="#" className="hover:text-gray-300 transition-colors">
                    <svg
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
