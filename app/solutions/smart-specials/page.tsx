
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SmartSpecialsPage() {
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              {/* Smart Fork Logo */}
              <Link href="/" className="flex items-center space-x-2 cursor-pointer">
                <div className="relative">
                  <i className="ri-restaurant-line text-3xl text-blue-600"></i>
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
                <span className="text-2xl font-[\'Pacifico\'] text-gray-800">Smart Fork</span>
              </Link>

              <div className="hidden md:flex items-center space-x-8">
                <div className="relative">
                  <div className="flex items-center">
                    <Link
                      href="/solutions"
                      className="text-blue-600 font-semibold transition-colors whitespace-nowrap cursor-pointer mr-1"
                    >
                      Solutions
                    </Link>
                    <button
                      onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                      className="text-blue-600 font-semibold transition-colors cursor-pointer"
                    >
                      <i className={`ri-arrow-down-s-line transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`}></i>
                    </button>
                  </div>

                  {isSolutionsOpen && (
                    <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg">
                      <div className="p-2">
                        <Link href="/solutions/mobile-scan" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
                          Mobile Scan Ordering
                        </Link>
                        <Link href="/solutions/labor-efficiency" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
                          Labor Efficiency & Scheduling
                        </Link>
                        <Link href="/solutions/central-kitchen" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
                          Central Kitchen Sync
                        </Link>
                        <Link href="/solutions/smart-specials" className="block px-3 py-2 text-blue-600 bg-blue-50 rounded cursor-pointer">
                          Smart Specials & Replenishment <span className="text-xs text-orange-600">(Coming Soon)</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link href="/hardware" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">Hardware</Link>
                <Link href="/customers" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">Customers</Link>
                <Link href="/pricing" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">Pricing</Link>
                <Link href="/resources" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">Resources</Link>
                <Link href="/company" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">Company</Link>
                <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">Contact</Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  中 / EN
                </button>

                {isLanguageOpen && (
                  <div className="absolute top-full right-0 mt-1 w-20 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <div className="p-1">
                      <button className="block w-full text-left px-2 py-1 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">中</button>
                      <button className="block w-full text-left px-2 py-1 text-blue-600 hover:bg-gray-50 rounded cursor-pointer">EN</button>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/book-demo" className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer">
                Book a Demo
              </Link>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600 cursor-pointer">Home</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link href="/solutions" className="hover:text-blue-600 cursor-pointer">Solutions</Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-orange-600">Smart Specials & Replenishment</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 text-sm font-semibold rounded-full mb-6">
                <i className="ri-magic-line mr-2"></i>
                Smart Specials Solution
                <span className="ml-2 px-2 py-1 bg-orange-200 text-orange-700 text-xs rounded-full">Coming Soon</span>
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                AI-Powered Menu Optimization
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Maximize profitability with velocity-aware specials and intelligent replenishment that adapts to real-time demand patterns, inventory levels, and customer preferences.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap cursor-pointer">
                  Join the Waitlist
                </button>
                <button className="px-6 py-3 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors whitespace-nowrap cursor-pointer">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-100/50 to-transparent rounded-xl"></div>
              <img 
                src="https://readdy.ai/api/search-image?query=Futuristic%20AI-powered%20restaurant%20menu%20optimization%20interface%20displaying%20dynamic%20pricing%20algorithms%2C%20smart%20menu%20recommendations%2C%20food%20waste%20reduction%20analytics%2C%20intelligent%20inventory%20management%20dashboard%2C%20advanced%20restaurant%20technology%20with%20holographic%20displays%2C%20modern%20sleek%20design&width=600&height=500&seq=smart-specials-hero-fix-2024&orientation=landscape"
                alt="Smart Specials AI Interface"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Revolutionary Menu Intelligence</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The next generation of restaurant profitability optimization is coming
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-orange-50 rounded-xl p-8 relative">
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-200 text-orange-700 text-xs font-semibold rounded-full">Q2 2024</span>
              </div>
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-speed-line text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Velocity-Aware Specials</h3>
              <p className="text-gray-600">
                Dynamic pricing and promotion suggestions based on real-time item popularity and inventory turnover rates
              </p>
            </div>

            <div className="bg-orange-50 rounded-xl p-8 relative">
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-200 text-orange-700 text-xs font-semibold rounded-full">Q2 2024</span>
              </div>
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-brain-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">AI Menu Recommendations</h3>
              <p className="text-gray-600">
                Intelligent suggestions for menu modifications, seasonal items, and profit-maximizing combinations
              </p>
            </div>

            <div className="bg-orange-50 rounded-xl p-8 relative">
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-200 text-orange-700 text-xs font-semibold rounded-full">Q3 2024</span>
              </div>
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-recycle-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Waste Reduction Engine</h3>
              <p className="text-gray-600">
                Predictive analytics to minimize food waste through optimal portion sizing and inventory management
              </p>
            </div>

            <div className="bg-orange-50 rounded-xl p-8 relative">
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-200 text-orange-700 text-xs font-semibold rounded-full">Q3 2024</span>
              </div>
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-magic-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Dynamic Pricing</h3>
              <p className="text-gray-600">
                Real-time price optimization based on demand, inventory levels, competitor analysis, and market conditions
              </p>
            </div>

            <div className="bg-orange-50 rounded-xl p-8 relative">
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-200 text-orange-700 text-xs font-semibold rounded-full">Q4 2024</span>
              </div>
              <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-pulse-line text-2xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Preference Learning</h3>
              <p className="text-gray-600">
                Machine learning algorithms that understand customer preferences and suggest personalized recommendations
              </p>
            </div>

            <div className="bg-orange-50 rounded-xl p-8 relative">
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-200 text-orange-700 text-xs font-semibold rounded-full">Q4 2024</span>
              </div>
              <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-bar-chart-line text-2xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Profitability Analytics</h3>
              <p className="text-gray-600">
                Advanced analytics dashboard showing ingredient costs, profit margins, and optimization opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expected Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Expected Impact</h2>
            <p className="text-xl text-gray-600">Projected improvements based on our AI models and beta testing</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-orange-600 mb-2">25%</div>
              <div className="text-sm text-gray-600">Profit Margin Increase</div>
              <div className="text-xs text-orange-600 mt-1">Through optimized pricing</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-green-600 mb-2">40%</div>
              <div className="text-sm text-gray-600">Food Waste Reduction</div>
              <div className="text-xs text-green-600 mt-1">Smart inventory management</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">18%</div>
              <div className="text-sm text-gray-600">Sales Volume Increase</div>
              <div className="text-xs text-blue-600 mt-1">Optimized menu offerings</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-purple-600 mb-2">35%</div>
              <div className="text-sm text-gray-600">Customer Satisfaction</div>
              <div className="text-xs text-purple-600 mt-1">Personalized experiences</div>
            </div>
          </div>
        </div>
      </section>

      {/* Beta Program */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Join Our Beta Program</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
              Be among the first restaurants to experience the future of menu optimization. Limited spots available for our exclusive beta program.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8 text-left">
              <div className="bg-white/10 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="ri-vip-crown-line text-2xl text-yellow-300"></i>
                  <h3 className="text-lg font-semibold text-white">Early Access</h3>
                </div>
                <p className="text-orange-100 text-sm">Get exclusive access to features 6 months before general release</p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="ri-customer-service-line text-2xl text-yellow-300"></i>
                  <h3 className="text-lg font-semibold text-white">Dedicated Support</h3>
                </div>
                <p className="text-orange-100 text-sm">Direct access to our development team and priority support</p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="ri-discount-percent-line text-2xl text-yellow-300"></i>
                  <h3 className="text-lg font-semibold text-white">Special Pricing</h3>
                </div>
                <p className="text-orange-100 text-sm">Lock in beta pricing for 2 years after launch</p>
              </div>
            </div>
            
            <button className="px-8 py-4 bg-white text-orange-600 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold whitespace-nowrap cursor-pointer">
              Apply for Beta Access
            </button>
          </div>
        </div>
      </section>

      {/* Stay Updated */}
      <section className="py-20 bg-orange-600">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Stay Updated on Our Progress</h2>
          <p className="text-xl text-orange-100 mb-8">
            Be the first to know when Smart Specials & Replenishment launches
          </p>
          
          <div className="max-w-md mx-auto mb-8">
            <div className="flex gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button className="px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Notify Me
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 border border-white text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap cursor-pointer">
              Download Roadmap
            </button>
            <button className="px-6 py-3 border border-white text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap cursor-pointer">
              Schedule Preview
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="relative">
                  <i className="ri-restaurant-line text-2xl text-blue-400"></i>
                  <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                </div>
                <span className="text-xl font-[\'Pacifico\'] text-blue-400">Smart Fork</span>
              </div>
              <p className="text-gray-400 text-sm">
                Transforming restaurant operations with intelligent technology solutions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Solutions</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div><Link href="/solutions/mobile-scan" className="hover:text-white transition-colors cursor-pointer">Mobile Scan Ordering</Link></div>
                <div><Link href="/solutions/labor-efficiency" className="hover:text-white transition-colors cursor-pointer">Labor Efficiency</Link></div>
                <div><Link href="/solutions/central-kitchen" className="hover:text-white transition-colors cursor-pointer">Central Kitchen Sync</Link></div>
                <div><Link href="/solutions/smart-specials" className="hover:text-white transition-colors cursor-pointer">Smart Specials</Link></div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div><Link href="/customers" className="hover:text-white transition-colors cursor-pointer">Customers</Link></div>
                <div><Link href="/pricing" className="hover:text-white transition-colors cursor-pointer">Pricing</Link></div>
                <div><Link href="/resources" className="hover:text-white transition-colors cursor-pointer">Resources</Link></div>
                <div><Link href="/company" className="hover:text-white transition-colors cursor-pointer">About Us</Link></div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div><Link href="/contact" className="hover:text-white transition-colors cursor-pointer">Contact Us</Link></div>
                <div><Link href="/book-demo" className="hover:text-white transition-colors cursor-pointer">Book a Demo</Link></div>
                <div className="hover:text-white transition-colors cursor-pointer">Support</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Smart Fork Restaurant Operations Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

