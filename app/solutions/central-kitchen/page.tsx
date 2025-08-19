'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function CentralKitchenPage() {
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
                          className="block px-3 py-2 text-blue-600 bg-blue-50 rounded cursor-pointer"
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

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600 cursor-pointer">
              Home
            </Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link href="/solutions" className="hover:text-blue-600 cursor-pointer">
              Solutions
            </Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-purple-600">Central Kitchen Sync</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 text-sm font-semibold rounded-full mb-6">
                <i className="ri-restaurant-line mr-2"></i>
                Central Kitchen Solution
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Synchronize Multi-Location Operations
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Streamline inventory management, demand forecasting, and replenishment across all
                locations with intelligent central kitchen coordination and predictive analytics.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap cursor-pointer">
                  View Sample Sheet
                </button>
                <button className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors whitespace-nowrap cursor-pointer">
                  Contact Sales
                </button>
              </div>
            </div>
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=Modern%20central%20kitchen%20operations%20facility%20with%20digital%20inventory%20management%20systems%2C%20multiple%20restaurant%20locations%20coordination%20display%2C%20supply%20chain%20management%20technology%2C%20professional%20commercial%20kitchen%20environment%2C%20advanced%20food%20service%20equipment%2C%20clean%20industrial%20design&width=600&height=500&seq=central-kitchen-hero-fix-2024&orientation=landscape"
                alt="Central Kitchen Operations"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Location Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Unified Multi-Location Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Monitor and coordinate inventory across all your restaurant locations from a single
              dashboard
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-purple-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">15</div>
              <div className="text-sm text-gray-600">Connected Locations</div>
              <div className="text-xs text-purple-600 mt-1">Real-time sync</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">247</div>
              <div className="text-sm text-gray-600">SKUs Managed</div>
              <div className="text-xs text-blue-600 mt-1">Automated tracking</div>
            </div>
            <div className="bg-green-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">98.5%</div>
              <div className="text-sm text-gray-600">Forecast Accuracy</div>
              <div className="text-xs text-green-600 mt-1">AI-powered predictions</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">2.3hrs</div>
              <div className="text-sm text-gray-600">Avg Delivery Time</div>
              <div className="text-xs text-orange-600 mt-1">Optimized logistics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Central Kitchen Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage multi-location inventory and supply chain operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-git-branch-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Multi-Location Sync</h3>
              <p className="text-gray-600">
                Real-time inventory synchronization across all restaurant locations with
                centralized control
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-line-chart-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Demand Forecasting</h3>
              <p className="text-gray-600">
                AI-powered prediction of ingredient needs based on historical data and seasonal trends
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-file-list-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Auto Replenishment</h3>
              <p className="text-gray-600">
                Automated purchase order generation and supplier coordination for optimal inventory
                levels
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-truck-line text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Logistics Optimization</h3>
              <p className="text-gray-600">
                Smart routing and delivery scheduling to minimize costs and ensure timely deliveries
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-alert-line text-2xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Stock Alert System</h3>
              <p className="text-gray-600">
                Proactive alerts for low stock, expiry dates, and quality control issues
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-bar-chart-box-line text-2xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Analytics & Reports</h3>
              <p className="text-gray-600">
                Comprehensive reporting on inventory turnover, waste reduction, and cost optimization
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Streamlined Workflow Process
            </h2>
            <p className="text-xl text-gray-600">From demand prediction to delivery coordination</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Demand Analysis</h3>
              <p className="text-gray-600">
                AI analyzes sales patterns, seasonal trends, and upcoming events to predict ingredient
                needs
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Auto Generation</h3>
              <p className="text-gray-600">
                System automatically creates optimized replenishment orders and coordinates with suppliers
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Distribution</h3>
              <p className="text-gray-600">
                Central kitchen prepares and distributes ingredients based on each location's specific
                needs
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Live Monitoring</h3>
              <p className="text-gray-600">
                Real-time tracking of deliveries, inventory levels, and quality control across all
                locations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white rounded-xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Proven Results Across Operations
              </h2>
              <p className="text-xl text-gray-600">
                See how central kitchen sync transforms multi-location efficiency
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">45%</div>
                <div className="text-sm text-gray-600">Inventory Cost Reduction</div>
                <div className="text-xs text-purple-600 mt-1">Optimized purchasing</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">60%</div>
                <div className="text-sm text-gray-600">Food Waste Reduction</div>
                <div className="text-xs text-purple-600 mt-1">Better forecasting</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">78%</div>
                <div className="text-sm text-gray-600">Faster Replenishment</div>
                <div className="text-xs text-purple-600 mt-1">Automated processes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">35%</div>
                <div className="text-sm text-gray-600">Operational Efficiency</div>
                <div className="text-xs text-purple-600 mt-1">Streamlined workflow</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-600">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Synchronize Your Operations?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Transform your multi-location inventory management with intelligent central kitchen
            coordination
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold whitespace-nowrap cursor-pointer">
              Download Sample Sheet
            </button>
            <button className="px-8 py-4 border border-white text-white rounded-lg hover:bg-purple-700 transition-colors text-lg whitespace-nowrap cursor-pointer">
              Schedule Consultation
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
                <div>
                  <Link href="/solutions/mobile-scan" className="hover:text-white transition-colors cursor-pointer">
                    Mobile Scan Ordering
                  </Link>
                </div>
                <div>
                  <Link href="/solutions/labor-efficiency" className="hover:text-white transition-colors cursor-pointer">
                    Labor Efficiency
                  </Link>
                </div>
                <div>
                  <Link href="/solutions/central-kitchen" className="hover:text-white transition-colors cursor-pointer">
                    Central Kitchen Sync
                  </Link>
                </div>
                <div>
                  <Link href="/solutions/smart-specials" className="hover:text-white transition-colors cursor-pointer">
                    Smart Specials
                  </Link>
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