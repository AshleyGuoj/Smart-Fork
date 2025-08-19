'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SolutionsPage() {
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
                      <i
                        className={`ri-arrow-down-s-line transition-transform ${
                          isSolutionsOpen ? 'rotate-180' : ''
                        }`}
                      ></i>
                    </button>
                  </div>

                  {isSolutionsOpen && (
                    <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg">
                      <div className="p-2">
                        <Link
                          href="/solutions/mobile-scan"
                          className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          Mobile Scan Ordering
                        </Link>
                        <Link
                          href="/solutions/labor-efficiency"
                          className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          Labor Efficiency & Scheduling
                        </Link>
                        <Link
                          href="/solutions/central-kitchen"
                          className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          Central Kitchen Sync
                        </Link>
                        <Link
                          href="/solutions/smart-specials"
                          className="block px-3 py-2 text-gray-500 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          Smart Specials & Replenishment{' '}
                          <span className="text-xs">(Coming Soon)</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/hardware"
                  className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Hardware
                </Link>
                <Link
                  href="/customers"
                  className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Customers
                </Link>
                <Link
                  href="/pricing"
                  className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Pricing
                </Link>
                <Link
                  href="/resources"
                  className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Resources
                </Link>
                <Link
                  href="/company"
                  className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Company
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Contact
                </Link>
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
                      <button className="block w-full text-left px-2 py-1 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
                        中
                      </button>
                      <button className="block w-full text-left px-2 py-1 text-blue-600 hover:bg-gray-50 rounded cursor-pointer">
                        EN
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/book-demo"
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                Book a Demo
              </Link>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Complete Restaurant Technology Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            From mobile ordering to labor optimization and inventory management, discover how our integrated platform transforms every aspect of your restaurant operations.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid gap-16">
            {/* Mobile Scan Ordering */}
            <div id="mobile-scan" className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-4">
                  <i className="ri-smartphone-line mr-2"></i>
                  Mobile Scan Ordering
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Eliminate Queues with Smart Mobile Ordering
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Transform customer experience with QR ordering, seamless kiosk integration, and flexible payment options that reduce wait times and increase satisfaction.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <i className="ri-qr-code-line text-blue-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">QR Code Ordering</h3>
                      <p className="text-gray-600 text-sm">Contactless ordering directly from customer tables</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-computer-line text-blue-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Kiosk & KDS Sync</h3>
                      <p className="text-gray-600 text-sm">Seamless integration with existing kitchen systems</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-bank-card-line text-blue-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Multi-Payment Support</h3>
                      <p className="text-gray-600 text-sm">Accept all major payment methods and mobile wallets</p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Link
                    href="/book-demo"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book a Demo
                  </Link>
                  <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer">
                    Download Setup PDF
                  </button>
                </div>
              </div>

              <div>
                <img
                  src="https://readdy.ai/api/search-image?query=Restaurant%20customer%20using%20smartphone%20to%20scan%20QR%20code%20for%20mobile%20ordering%2C%20modern%20dining%20environment%2C%20seamless%20digital%20ordering%20experience%2C%20contactless%20payment%2C%20clean%20professional%20setting%20with%20good%20lighting&width=600&height=500&seq=mobile-scan-solution&orientation=landscape"
                  alt="Mobile Scan Ordering"
                  className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
                />
              </div>
            </div>

            {/* Labor Efficiency & Scheduling */}
            <div id="labor-efficiency" className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full mb-4">
                  <i className="ri-team-line mr-2"></i>
                  Labor Efficiency & Scheduling
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Optimize Staffing with Intelligent Insights
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Make data-driven staffing decisions with real-time dashboards and actionable recommendations that maximize efficiency while controlling costs.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <i className="ri-dashboard-line text-green-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Real-time Dashboards</h3>
                      <p className="text-gray-600 text-sm">Monitor labor metrics and performance indicators</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-lightbulb-line text-green-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Action Cards</h3>
                      <p className="text-gray-600 text-sm">Receive specific recommendations for optimization</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-calendar-line text-green-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Smart Scheduling</h3>
                      <p className="text-gray-600 text-sm">Predictive scheduling based on demand patterns</p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer">
                    Sample Report
                  </button>
                  <Link
                    href="/book-demo"
                    className="px-6 py-3 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book a Demo
                  </Link>
                </div>
              </div>

              <div className="lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Labor Efficiency Dashboard"
                  className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
                />
              </div>
            </div>

            {/* Central Kitchen Sync */}
            <div id="central-kitchen" className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full mb-4">
                  <i className="ri-restaurant-line mr-2"></i>
                  Central Kitchen Sync
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Seamless Multi-Location Coordination
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Synchronize inventory, forecasting, and replenishment across all locations with intelligent central kitchen management and predictive analytics.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <i className="ri-git-branch-line text-purple-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Multi-Location Sync</h3>
                      <p className="text-gray-600 text-sm">Real-time inventory synchronization across branches</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-line-chart-line text-purple-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Demand Forecasting</h3>
                      <p className="text-gray-600 text-sm">AI-powered prediction of ingredient needs</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-file-list-line text-purple-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Replenishment Drafts</h3>
                      <p className="text-gray-600 text-sm">Automated purchase order generation</p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap cursor-pointer">
                    Sample Sheet
                  </button>
                  <button className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors whitespace-nowrap cursor-pointer">
                    Contact Sales
                  </button>
                </div>
              </div>

              <div>
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Central Kitchen Sync"
                  className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
                />
              </div>
            </div>

            {/* Smart Specials & Replenishment */}
            <div id="smart-specials" className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2 relative">
                <div className="absolute top-0 right-0 z-10">
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 text-sm font-semibold rounded-full">
                    Coming Soon
                  </span>
                </div>
                <div className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full mb-4">
                  <i className="ri-magic-line mr-2"></i>
                  Smart Specials & Replenishment
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  AI-Powered Menu Optimization
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Maximize profitability with velocity-aware specials and intelligent replenishment that adapts to real-time demand patterns and inventory levels.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <i className="ri-speed-line text-orange-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Velocity-Aware Specials</h3>
                      <p className="text-gray-600 text-sm">
                        Dynamic pricing based on item popularity and inventory
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-brain-line text-orange-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Smart Recommendations</h3>
                      <p className="text-gray-600 text-sm">AI suggests optimal menu modifications</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-recycle-line text-orange-600 text-xl mt-1"></i>
                    <div>
                      <h3 className="font-semibold text-gray-900">Waste Reduction</h3>
                      <p className="text-gray-600 text-sm">
                        Minimize food waste through intelligent planning
                      </p>
                    </div>
                  </div>
                </div>

                <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap cursor-pointer">
                  Join the Waitlist
                </button>
              </div>

              <div className="lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Smart Specials & Replenishment"
                  className="w-full h-96 object-cover object-top rounded-xl shadow-lg opacity-75"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Optimize Your Restaurant Operations?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Choose the solutions that fit your needs, or get the complete platform for maximum efficiency
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/book-demo"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg whitespace-nowrap cursor-pointer"
            >
              Schedule Consultation
            </Link>
            <button className="px-8 py-4 border border-gray-400 text-white rounded-lg hover:bg-gray-800 transition-colors text-lg whitespace-nowrap cursor-pointer">
              View Pricing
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
                <div className="hover:text-white transition-colors cursor-pointer">
                  Mobile Scan Ordering
                </div>
                <div className="hover:text-white transition-colors cursor-pointer">
                  Labor Efficiency
                </div>
                <div className="hover:text-white transition-colors cursor-pointer">
                  Central Kitchen Sync
                </div>
                <div className="hover:text-white transition-colors cursor-pointer">
                  Smart Specials
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <Link href="/customers" className="hover:text-white transition-colors cursor-pointer">
                    Customers
                  </Link>
                </div>
                <div>
                  <Link href="/pricing" className="hover:text-white transition-colors cursor-pointer">
                    Pricing
                  </Link>
                </div>
                <div>
                  <Link href="/resources" className="hover:text-white transition-colors cursor-pointer">
                    Resources
                  </Link>
                </div>
                <div>
                  <Link href="/company" className="hover:text-white transition-colors cursor-pointer">
                    About Us
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <Link href="/contact" className="hover:text-white transition-colors cursor-pointer">
                    Contact Us
                  </Link>
                </div>
                <div>
                  <Link href="/book-demo" className="hover:text-white transition-colors cursor-pointer">
                    Book a Demo
                  </Link>
                </div>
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