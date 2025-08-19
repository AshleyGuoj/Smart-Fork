'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MobileScanPage() {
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
                        <Link href="/solutions/mobile-scan" className="block px-3 py-2 text-blue-600 bg-blue-50 rounded cursor-pointer">
                          Mobile Scan Ordering
                        </Link>
                        <Link href="/solutions/labor-efficiency" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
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
            <span className="text-blue-600">Mobile Scan Ordering</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full mb-6">
                <i className="ri-smartphone-line mr-2"></i>
                Mobile Scan Ordering Solution
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Transform Your Restaurant with QR Code Ordering
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Eliminate queues, reduce wait times, and enhance customer satisfaction with our comprehensive mobile ordering platform that seamlessly integrates with your existing POS system.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book-demo" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                  Book a Demo
                </Link>
                <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer">
                  Download Setup Guide
                </button>
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20restaurant%20customer%20using%20smartphone%20to%20scan%20QR%20code%20on%20table%20for%20mobile%20ordering%2C%20contactless%20dining%20experience%2C%20clean%20professional%20restaurant%20interior%2C%20seamless%20digital%20payment%20process%2C%20contemporary%20design%20with%20good%20lighting&width=600&height=500&seq=mobile-scan-hero&orientation=landscape"
                alt="Mobile Scan Ordering"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Mobile Ordering Solution</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to implement contactless ordering and streamline operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-qr-code-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">QR Code Integration</h3>
              <p className="text-gray-600">
                Customers scan QR codes at tables to access menus and place orders directly from their smartphones
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-computer-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Kiosk & KDS Sync</h3>
              <p className="text-gray-600">
                Seamless integration with existing kiosks and kitchen display systems for unified operations
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-bank-card-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Multi-Payment Support</h3>
              <p className="text-gray-600">
                Accept credit cards, mobile wallets, and digital payments with secure processing
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-settings-3-line text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Menu Customization</h3>
              <p className="text-gray-600">
                Easily update menus, prices, and availability in real-time across all ordering channels
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-notification-line text-2xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Order Notifications</h3>
              <p className="text-gray-600">
                Real-time notifications to customers and kitchen staff for seamless order management
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-bar-chart-line text-2xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Analytics Dashboard</h3>
              <p className="text-gray-600">
                Track ordering patterns, peak times, and customer preferences with detailed insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Quick Implementation Process</h2>
            <p className="text-xl text-gray-600">Get up and running in just 3 simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">POS Integration</h3>
              <p className="text-gray-600">
                Connect with your existing POS system. Our team handles the technical setup with zero downtime.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Menu Setup</h3>
              <p className="text-gray-600">
                Upload your menu items, set prices, and customize the mobile ordering interface.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Go Live</h3>
              <p className="text-gray-600">
                Deploy QR codes and start accepting mobile orders. Full training and support included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Eliminate Queues?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of restaurants already using mobile scan ordering to improve operations
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/book-demo" className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold whitespace-nowrap cursor-pointer">
              Book a Demo
            </Link>
            <button className="px-8 py-4 border border-white text-white rounded-lg hover:bg-blue-700 transition-colors text-lg whitespace-nowrap cursor-pointer">
              Contact Sales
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
                <div className="hover:text-white transition-colors cursor-pointer">Book a Demo</div>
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