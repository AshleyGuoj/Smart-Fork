'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function LaborEfficiencyPage() {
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
                      {/* Fixed template literal syntax */}
                      <i className={`ri-arrow-down-s-line transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`}></i>
                    </button>
                  </div>

                  {isSolutionsOpen && (
                    <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg">
                      <div className="p-2">
                        <Link href="/solutions/mobile-scan" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
                          Mobile Scan Ordering
                        </Link>
                        <Link href="/solutions/labor-efficiency" className="block px-3 py-2 text-blue-600 bg-blue-50 rounded cursor-pointer">
                          Labor Efficiency & Scheduling
                        </Link>
                        <Link href="/solutions/central-kitchen" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
                          Central Kitchen Sync
                        </Link>
                        <Link href="/solutions/smart-specials" className="block px-3 py-2 text-gray-500 hover:bg-gray-50 rounded cursor-pointer">
                          Smart Specials & Replenishment <span className="text-xs">(Coming Soon)</span>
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
            <span className="text-green-600">Labor Efficiency & Scheduling</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 text-sm font-semibold rounded-full mb-6">
                <i className="ri-team-line mr-2"></i>
                Labor Efficiency Solution
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Optimize Staffing with Data-Driven Insights
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Maximize labor efficiency and reduce costs with intelligent scheduling, real-time performance dashboards, and actionable recommendations that help you make better staffing decisions.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer">
                  View Sample Report
                </button>
                <Link href="/book-demo" className="px-6 py-3 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors whitespace-nowrap cursor-pointer">
                  Book a Demo
                </Link>
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Restaurant%20manager%20analyzing%20labor%20efficiency%20dashboard%20on%20tablet%20device%2C%20workforce%20scheduling%20interface%20showing%20staff%20performance%20metrics%2C%20modern%20restaurant%20management%20office%20setting%2C%20professional%20business%20analytics%20display%2C%20clean%20contemporary%20design&width=600&height=500&seq=labor-efficiency-hero-fix-2024&orientation=landscape"
                alt="Labor Efficiency Dashboard"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Track What Matters Most</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Monitor key performance indicators that directly impact your bottom line
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-green-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
              <div className="text-sm text-gray-600">Labor Efficiency</div>
              <div className="text-xs text-green-600 mt-1">+15% vs last month</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">$18.5</div>
              <div className="text-sm text-gray-600">Cost per Labor Hour</div>
              <div className="text-xs text-blue-600 mt-1">-8% vs last month</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">4.2min</div>
              <div className="text-sm text-gray-600">Avg Order Prep Time</div>
              <div className="text-xs text-purple-600 mt-1">-12% vs last month</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">96%</div>
              <div className="text-sm text-gray-600">Staff Utilization</div>
              <div className="text-xs text-orange-600 mt-1">+7% vs last month</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Labor Management Suite</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to optimize your workforce and reduce labor costs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-dashboard-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Real-time Dashboards</h3>
              <p className="text-gray-600">
                Monitor labor metrics, productivity, and efficiency in real-time with intuitive dashboards
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-lightbulb-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Action Cards</h3>
              <p className="text-gray-600">
                Receive specific, actionable recommendations to optimize staffing and improve efficiency
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-calendar-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Scheduling</h3>
              <p className="text-gray-600">
                AI-powered scheduling that predicts demand and optimizes staff allocation
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-line-chart-line text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Performance Analytics</h3>
              <p className="text-gray-600">
                Track individual and team performance with detailed analytics and benchmarking
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-alarm-line text-2xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Peak Time Alerts</h3>
              <p className="text-gray-600">
                Automatic alerts when staffing levels don't match demand patterns
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-money-dollar-circle-line text-2xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Optimization</h3>
              <p className="text-gray-600">
                Identify opportunities to reduce labor costs while maintaining service quality
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-green-50 rounded-xl p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-sm text-green-600 font-semibold mb-2">SUCCESS STORY</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Metro Diner Reduces Labor Costs by 32%
                </h2>

                <blockquote className="text-lg text-gray-600 mb-6 italic">
                  "Smart Fork's labor efficiency dashboard helped us identify peak times and optimize our scheduling. We reduced our labor costs by 32% while actually improving service speed."
                </blockquote>

                <div className="flex items-center space-x-4">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%20restaurant%20manager%20headshot%2C%20business%20portrait%2C%20confident%20restaurant%20industry%20executive%2C%20modern%20professional%20photography%2C%20clean%20background&width=80&height=80&seq=manager-portrait-fix&orientation=squarish"
                    alt="Manager"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">Sarah Chen</div>
                    <div className="text-sm text-gray-600">General Manager, Metro Diner</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">32%</div>
                  <div className="text-sm text-gray-600">Labor Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">18%</div>
                  <div className="text-sm text-gray-600">Faster Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
                  <div className="text-sm text-gray-600">Staff Utilization</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">25%</div>
                  <div className="text-sm text-gray-600">Overtime Reduction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Optimize Your Labor Costs?</h2>
          <p className="text-xl text-green-100 mb-8">
            Start making data-driven staffing decisions that improve efficiency and reduce costs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold whitespace-nowrap cursor-pointer">
              Get Sample Report
            </button>
            <Link href="/book-demo" className="px-8 py-4 border border-white text-white rounded-lg hover:bg-green-700 transition-colors text-lg whitespace-nowrap cursor-pointer">
              Book a Demo
            </Link>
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
