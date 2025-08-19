'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BookDemoPage() {
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    restaurantType: '',
    locations: '',
    currentPOS: '',
    challenges: '',
    demoType: 'virtual',
    preferredDate: '',
    preferredTime: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Form validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.company) {
      alert('Please fill in all required fields');
      return;
    }

    // Simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-3xl text-green-600"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Demo Booked Successfully!</h1>
          <p className="text-gray-600 mb-8">
            Our sales team will contact you within 24 hours to schedule your personalized demo.
          </p>
          <Link 
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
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
                      className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer mr-1"
                    >
                      Solutions
                    </Link>
                    <button
                      onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                      className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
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
                  EN / 中
                </button>

                {isLanguageOpen && (
                  <div className="absolute top-full right-0 mt-1 w-20 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <div className="p-1">
                      <button className="block w-full text-left px-2 py-1 text-blue-600 hover:bg-gray-50 rounded cursor-pointer">EN</button>
                      <button className="block w-full text-left px-2 py-1 text-gray-700 hover:bg-gray-50 rounded cursor-pointer">中</button>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/book-demo" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Book Demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Book Your Personalized Demo
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover how Smart Fork can transform your restaurant operations. Our experts will show you solutions tailored to your business needs.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <i className="ri-time-line text-blue-600"></i>
              <span>30-minute demo</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-user-line text-blue-600"></i>
              <span>Dedicated solution expert</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-gift-line text-blue-600"></i>
              <span>Free consultation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Booking Information</h2>

                <form id="book-demo-form" onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="example@company.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  {/* Business Information */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company/Restaurant Name *
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your company or restaurant name"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Restaurant Type
                      </label>
                      <select
                        name="restaurantType"
                        value={formData.restaurantType}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select restaurant type</option>
                        <option value="fast-casual">Fast Casual</option>
                        <option value="quick-service">Quick Service Restaurant</option>
                        <option value="fine-dining">Fine Dining</option>
                        <option value="cafe">Cafe</option>
                        <option value="bakery">Bakery</option>
                        <option value="chain">Restaurant Chain</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Number of Locations
                      </label>
                      <select
                        name="locations"
                        value={formData.locations}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select number of locations</option>
                        <option value="1">1 location</option>
                        <option value="2-5">2-5 locations</option>
                        <option value="6-10">6-10 locations</option>
                        <option value="11-25">11-25 locations</option>
                        <option value="25+">25+ locations</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current POS System
                    </label>
                    <input
                      type="text"
                      name="currentPOS"
                      value={formData.currentPOS}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Square, Toast, Clover, etc."
                    />
                  </div>

                  {/* Demo Preferences */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Demo Format
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="flex items-center space-x-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="demoType"
                          value="virtual"
                          checked={formData.demoType === 'virtual'}
                          onChange={handleInputChange}
                          className="text-blue-600"
                        />
                        <div>
                          <div className="font-medium text-gray-900">Virtual Demo</div>
                          <div className="text-sm text-gray-500">Via video conference</div>
                        </div>
                      </label>
                      <label className="flex items-center space-x-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="demoType"
                          value="onsite"
                          checked={formData.demoType === 'onsite'}
                          onChange={handleInputChange}
                          className="text-blue-600"
                        />
                        <div>
                          <div className="font-medium text-gray-900">On-site Demo</div>
                          <div className="text-sm text-gray-500">Expert visits your location</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Time
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select time slot</option>
                        <option value="9:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What features would you like to focus on or what operational challenges are you looking to solve?
                    </label>
                    <textarea
                      name="challenges"
                      value={formData.challenges}
                      onChange={handleInputChange}
                      rows={4}
                      maxLength={500}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Long wait times, labor cost control, multi-location inventory management, etc..."
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {formData.challenges.length}/500 characters
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={3}
                      maxLength={500}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Any other information or special requirements..."
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {formData.notes.length}/500 characters
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg whitespace-nowrap cursor-pointer"
                  >
                    Book Demo Now
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Demo Content */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What's Included</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <i className="ri-smartphone-line text-blue-600 text-lg mt-1"></i>
                    <div>
                      <div className="font-medium text-gray-900">Mobile Scan Ordering</div>
                      <div className="text-sm text-gray-600">QR code ordering walkthrough</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-dashboard-line text-blue-600 text-lg mt-1"></i>
                    <div>
                      <div className="font-medium text-gray-900">Real-time Dashboard</div>
                      <div className="text-sm text-gray-600">Data analytics & insights</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-team-line text-blue-600 text-lg mt-1"></i>
                    <div>
                      <div className="font-medium text-gray-900">Labor Optimization</div>
                      <div className="text-sm text-gray-600">Smart scheduling & cost control</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <i className="ri-restaurant-line text-blue-600 text-lg mt-1"></i>
                    <div>
                      <div className="font-medium text-gray-900">Central Kitchen Sync</div>
                      <div className="text-sm text-gray-600">Multi-location inventory management</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <i className="ri-phone-line text-gray-600"></i>
                    <div>
                      <div className="font-medium text-gray-900">Phone</div>
                      <div className="text-sm text-gray-600">1-800-SMART-FORK</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-mail-line text-gray-600"></i>
                    <div>
                      <div className="font-medium text-gray-900">Email</div>
                      <div className="text-sm text-gray-600">demo@smartfork.com</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-chat-3-line text-gray-600"></i>
                    <div>
                      <div className="font-medium text-gray-900">Live Chat</div>
                      <div className="text-sm text-gray-600">Available 9AM-6PM EST</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Testimonial */}
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Feedback</h3>
                <blockquote className="text-gray-600 italic mb-4">
                  "The Smart Fork demo showed us the incredible potential of restaurant digitization. After implementation, our operational efficiency increased by 40%."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%20restaurant%20manager%20headshot%2C%20business%20portrait%2C%20confident%20food%20service%20industry%20executive%2C%20modern%20professional%20photography%2C%20clean%20background&width=40&height=40&seq=manager-testimonial&orientation=squarish"
                    alt="Customer avatar"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Sarah Johnson</div>
                    <div className="text-sm text-gray-600">Operations Manager, Fresh Bites</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Smart Fork Demo</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our demo doesn't just showcase features – it delivers tailored solutions for your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="ri-user-star-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Expert Consultation</h3>
              <p className="text-gray-600">
                Seasoned restaurant industry experts provide one-on-one service, deeply understanding your business needs and challenges
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="ri-settings-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Customized Demo</h3>
              <p className="text-gray-600">
                Based on your restaurant type and scale, we showcase the most relevant features and solutions
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="ri-rocket-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Immediate Impact</h3>
              <p className="text-gray-600">
                Live demonstration of actual workflows, giving you an intuitive feel for the efficiency gains Smart Fork delivers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Common questions about our demo process</p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How long does the demo take?</h3>
              <p className="text-gray-600">
                A standard demo takes approximately 30 minutes, including product introduction, feature demonstration, and Q&A session. For deeper dives into specific features, we can extend to 45-60 minutes.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Is there a fee for the demo?</h3>
              <p className="text-gray-600">
                Absolutely free! We provide complimentary product demonstrations and consultation services to help you understand how Smart Fork can improve your restaurant operations.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I test the actual functionality during the demo?</h3>
              <p className="text-gray-600">
                Yes! We provide access to our Demo Lab where you can hands-on experience QR code ordering, POS integration, data analytics, and other core features.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What follow-up services are provided after the demo?</h3>
              <p className="text-gray-600">
                After the demo, we'll provide a detailed solution proposal, ROI analysis report, and a personalized implementation plan with pricing information.
              </p>
            </div>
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
                Transforming restaurant operations with intelligent technology solutions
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
                <div><Link href="/customers" className="hover:text-white transition-colors cursor-pointer">Customer Stories</Link></div>
                <div><Link href="/pricing" className="hover:text-white transition-colors cursor-pointer">Pricing</Link></div>
                <div><Link href="/resources" className="hover:text-white transition-colors cursor-pointer">Resources</Link></div>
                <div><Link href="/company" className="hover:text-white transition-colors cursor-pointer">About Us</Link></div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div><Link href="/contact" className="hover:text-white transition-colors cursor-pointer">Contact Us</Link></div>
                <div><Link href="/book-demo" className="hover:text-white transition-colors cursor-pointer">Book Demo</Link></div>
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
