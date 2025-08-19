'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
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
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <i className="ri-restaurant-line text-3xl text-blue-600"></i>
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
                <span className="text-2xl font-[\'Pacifico\'] text-gray-800">Smart Fork</span>
              </div>

              <div className="hidden md:flex items-center space-x-8">
                <div className="relative">
                  <div className="flex items-center">
                    <Link
                      href="/solutions"
                      className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer mr-1"
                    >
                      Solutions
                    </Link>
                    <button
                      onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                      className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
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
      <section
        className="relative min-h-[90vh] flex items-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20restaurant%20technology%20operations%20center%20with%20digital%20ordering%20systems%2C%20sleek%20interfaces%20showing%20data%20analytics%20dashboards%2C%20contemporary%20minimalist%20design%20with%20blue%20and%20white%20color%20scheme%2C%20professional%20lighting%2C%20clean%20background%20suitable%20for%20text%20overlay%20on%20left%20side&width=1920&height=1080&seq=hero-bg&orientation=landscape')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent"></div>
        <div className="relative z-10 w-full px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Turn queues into pickups—and every order into staffing & replenishment actions
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Mobile Scan ordering, right-work style labor & scheduling, and central kitchen sync—your POS-native ops brain
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/book-demo"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book a Demo
                </Link>
                <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer">
                  Watch Demo
                </button>
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer">
                  Request Quote
                </button>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <i className="ri-check-line text-green-600"></i>
                  <span>Demo Lab Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="ri-store-2-line text-green-600"></i>
                  <span>Multi-Industry Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="ri-trophy-line text-green-600"></i>
                  <span>Proven Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Restaurant Operations Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Streamline every aspect of your restaurant operations with our integrated technology solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-smartphone-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Mobile Scan Ordering
              </h3>
              <p className="text-gray-600 mb-6">
                Transform customer experience with QR code ordering, seamless kiosk integration, and multi-payment options that reduce wait times and increase satisfaction.
              </p>
              <Link
                href="/solutions#mobile-scan"
                className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer"
              >
                Learn More →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-team-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Labor Efficiency & Scheduling
              </h3>
              <p className="text-gray-600 mb-6">
                Optimize staffing with intelligent dashboards and actionable insights that help you schedule the right people at the right times.
              </p>
              <Link
                href="/solutions#labor-efficiency"
                className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer"
              >
                Learn More →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow cursor-pointer relative">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-magic-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Smart Specials & Replenishment
              </h3>
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full">
                  Coming Soon
                </span>
              </div>
              <p className="text-gray-600 mb-6">
                AI-powered velocity-aware specials and intelligent replenishment drafts that maximize profitability while minimizing waste.
              </p>
              <button className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Join Waitlist →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple 3-step integration process</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Connect POS</h3>
              <p className="text-gray-600">
                Seamlessly integrate with your existing POS system. No disruption to current operations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Data Normalization
              </h3>
              <p className="text-gray-600">
                Our AI processes and normalizes your operational data for actionable insights.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Action Cards</h3>
              <p className="text-gray-600">
                Receive real-time recommendations and automated actions to optimize operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Real-Time Operations Dashboard
            </h2>
            <p className="text-xl text-gray-600">
              Monitor all key metrics from a single, intuitive interface
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <img
              src="https://static.readdy.ai/image/8b42f51d86df85f19e4c8e1d8749312d/9760aae02a651c738e63805d051175c0.png"
              alt="Dashboard Preview"
              className="w-full h-[600px] object-contain rounded-lg"
            />
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">$2.4K</div>
              <div className="text-sm text-gray-600">Daily Sales</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
              <div className="text-sm text-gray-600">Labor Efficiency</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-orange-600 mb-2">3.2min</div>
              <div className="text-sm text-gray-600">Avg Wait Time</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-purple-600 mb-2">4.8x</div>
              <div className="text-sm text-gray-600">Table Turnover</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-red-600 mb-2">15</div>
              <div className="text-sm text-gray-600">SKU Velocity</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-yellow-600 mb-2">2%</div>
              <div className="text-sm text-gray-600">Stock-out Risk</div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations & Hardware */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Verified Hardware & Integrations
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Works seamlessly with China's leading restaurant hardware and POS systems. Visit our Demo Lab to see it in action.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-600 text-xl"></i>
                  <span className="text-gray-700">Certified hardware compatibility</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-600 text-xl"></i>
                  <span className="text-gray-700">POS system integration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-600 text-xl"></i>
                  <span className="text-gray-700">Demo Lab testing available</span>
                </div>
              </div>

              <Link
                href="/hardware"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                View Hardware Guide
              </Link>
            </div>

            <div>
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20restaurant%20technology%20equipment%20display%20featuring%20modern%20POS%20terminals%2C%20tablet%20ordering%20systems%2C%20kitchen%20display%20monitors%2C%20QR%20code%20scanners%2C%20payment%20processing%20devices%2C%20sleek%20black%20and%20silver%20hardware%20arranged%20systematically%2C%20clean%20white%20studio%20background%2C%20professional%20product%20photography%20lighting%2C%20high-tech%20restaurant%20solutions%20showcase&width=600&height=500&seq=hardware-tech-2024&orientation=landscape"
                alt="Hardware Integrations"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white rounded-xl p-12 shadow-lg">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-sm text-blue-600 font-semibold mb-2">
                  CASE STUDY
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Brooklyn Bagel Shop Success Story
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-red-600 mb-2">
                      The Challenge
                    </h3>
                    <p className="text-gray-600">
                      Long queues during peak hours, inefficient staff scheduling, and frequent stockouts were hurting customer satisfaction and profitability.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-blue-600 mb-2">
                      Our Solution
                    </h3>
                    <p className="text-gray-600">
                      Implemented mobile scan ordering, optimized labor scheduling, and automated inventory management with predictive analytics.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-green-600 mb-2">
                      The Results
                    </h3>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          65%
                        </div>
                        <div className="text-sm text-gray-600">Queue Reduction</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          32%
                        </div>
                        <div className="text-sm text-gray-600">Labor Savings</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          28%
                        </div>
                        <div className="text-sm text-gray-600">Revenue Increase</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          90%
                        </div>
                        <div className="text-sm text-gray-600">Waste Reduction</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <img
                  src="https://readdy.ai/api/search-image?query=Thriving%20modern%20bagel%20shop%20interior%20showing%20happy%20customers%20using%20smartphones%20for%20mobile%20ordering%2C%20efficient%20staff%20serving%20fresh%20bagels%2C%20digital%20menu%20displays%2C%20clean%20contemporary%20restaurant%20design%20with%20warm%20lighting%2C%20busy%20but%20organized%20atmosphere%2C%20customers%20smiling%20while%20using%20QR%20codes%2C%20professional%20food%20service%20photography&width=600&height=500&seq=bagel-success-2024&orientation=landscape"
                  alt="Bagel Shop Success"
                  className="w-full h-80 object-cover object-top rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Restaurant Operations?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Tell us about your store—get a personalized demo within 24 hours
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/book-demo"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg whitespace-nowrap cursor-pointer"
            >
              Book Your Demo
            </Link>
            <button className="px-8 py-4 border border-gray-400 text-white rounded-lg hover:bg-gray-800 transition-colors text-lg whitespace-nowrap cursor-pointer">
              Get Started Free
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
                <span className="text-xl font-[\'Pacifico\'] text-blue-400">
                  Smart Fork
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Transforming restaurant operations with intelligent technology solutions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Solutions</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <Link
                    href="/solutions#mobile-scan"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Mobile Scan Ordering
                  </Link>
                </div>
                <div>
                  <Link
                    href="/solutions#labor-efficiency"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Labor Efficiency
                  </Link>
                </div>
                <div>
                  <Link
                    href="/solutions#central-kitchen"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Central Kitchen Sync
                  </Link>
                </div>
                <div>
                  <Link
                    href="/solutions#smart-specials"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Smart Specials
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <Link
                    href="/customers"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Customers
                  </Link>
                </div>
                <div>
                  <Link
                    href="/pricing"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Pricing
                  </Link>
                </div>
                <div>
                  <Link
                    href="/resources"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Resources
                  </Link>
                </div>
                <div>
                  <Link
                    href="/company"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Us
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <Link
                    href="/book-demo"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Book a Demo
                  </Link>
                </div>
                <div>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact Us
                  </Link>
                </div>
                <div className="hover:text-white transition-colors cursor-pointer">
                  Support
                </div>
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