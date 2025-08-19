'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function CompanyPage() {
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    avgQueueMinutes: '',
    posStations: '',
    laborCostPerHour: '',
    notes: ''
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.company) {
      alert('Please fill in all required fields');
      return;
    }
    setTimeout(() => setIsSubmitted(true), 800);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-3xl text-green-600"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Thank you for reaching out!</h1>
          <p className="text-gray-600 mb-8">
            We have received your message. Our team will follow up within 1 business day with next steps.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/book-demo"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Demo
            </Link>
            <Link
              href="/"
              className="inline-block px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              Back to Home
            </Link>
          </div>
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
                <span className="text-2xl font-['Pacifico'] text-gray-800">Smart Fork</span>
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
                <Link href="/company" className="text-blue-600 whitespace-nowrap cursor-pointer">Company</Link>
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
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Company</h1>
          <p className="text-xl text-gray-600">
            Mission, vision, and compliance—plus a direct line to our team.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                Turn great recipes into well-run restaurants—through data.
              </p>
              <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-blue-900">
                <p className="font-medium">We help every restaurant run lean and stable.</p>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3"><i className="ri-sparkling-line text-blue-600 mt-1"></i><span>Lean staffing with consistent guest experience.</span></li>
                <li className="flex items-start gap-3"><i className="ri-bar-chart-2-line text-blue-600 mt-1"></i><span>Operations guided by POS-native intelligence.</span></li>
                <li className="flex items-start gap-3"><i className="ri-store-2-line text-blue-600 mt-1"></i><span>Seamless cross-store and central kitchen coordination.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">About Smart Fork</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Smart Fork builds a practical operations platform for modern restaurants. We streamline
                guest flow at the counter, reduce front-of-house labor without hurting experience, and
                coordinate replenishment from central kitchens to every store. Our product is POS-native—
                it learns directly from your transaction and prep data to recommend the next best action.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3"><i className="ri-mental-health-line text-blue-600 mt-1"></i><span>Practical: deployable in days, with measurable ROI in weeks.</span></li>
                <li className="flex items-start gap-3"><i className="ri-cpu-line text-blue-600 mt-1"></i><span>Intelligent: demand-aware staffing, prep, and pickup orchestration.</span></li>
                <li className="flex items-start gap-3"><i className="ri-tools-line text-blue-600 mt-1"></i><span>Integrated: works with your current POS and China-market hardware.</span></li>
              </ul>
            </div>
            <div>
              <div className="w-full h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <i className="ri-restaurant-line text-6xl text-blue-600 mb-4"></i>
                  <p className="text-blue-800 font-medium">Modern restaurant counter with POS dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Principles that shape how we build, ship, and support operators.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
              <i className="ri-speed-up-line text-2xl text-blue-600"></i>
              <h3 className="mt-3 font-semibold text-gray-900">Speed to Value</h3>
              <p className="text-gray-600 mt-2">Launch fast, show lift, then deepen automation.</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
              <i className="ri-focus-2-line text-2xl text-blue-600"></i>
              <h3 className="mt-3 font-semibold text-gray-900">Operator First</h3>
              <p className="text-gray-600 mt-2">Built with store managers and crew workflows in mind.</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
              <i className="ri-database-2-line text-2xl text-blue-600"></i>
              <h3 className="mt-3 font-semibold text-gray-900">Data, not Gut</h3>
              <p className="text-gray-600 mt-2">Decisions grounded in POS and prep signals, not anecdotes.</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
              <i className="ri-hand-heart-line text-2xl text-blue-600"></i>
              <h3 className="mt-3 font-semibold text-gray-900">Be Reliable</h3>
              <p className="text-gray-600 mt-2">If it's mission-critical at lunch rush, it must always work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">In the Field</h2>
            <p className="text-gray-600">Scenes from pilots and lab setups.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                <div className="text-center">
                  <i className="ri-qr-code-line text-4xl text-green-600 mb-2"></i>
                  <p className="text-green-800 font-medium">Mobile scan ordering</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Counter Operations</h3>
                <p className="text-gray-600 text-sm">Streamlined guest flow with self-service ordering</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <div className="text-center">
                  <i className="ri-bar-chart-2-line text-4xl text-blue-600 mb-2"></i>
                  <p className="text-blue-800 font-medium">Operations dashboard</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Staffing Insights</h3>
                <p className="text-gray-600 text-sm">Real-time analytics and labor optimization</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
                <div className="text-center">
                  <i className="ri-store-2-line text-4xl text-purple-600 mb-2"></i>
                  <p className="text-purple-800 font-medium">Central kitchen</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Supply Chain</h3>
                <p className="text-gray-600 text-sm">Coordinated prep and logistics management</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Compliance & Trust</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">We build for reliability and compliance from day one.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <i className="ri-shield-keyhole-line text-2xl text-blue-600"></i>
                <h3 className="text-xl font-semibold text-gray-900">Privacy</h3>
              </div>
              <p className="text-gray-600">We follow data minimization and purpose limitation. Data is encrypted in transit and at rest.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <i className="ri-bank-card-line text-2xl text-blue-600"></i>
                <h3 className="text-xl font-semibold text-gray-900">PCI</h3>
              </div>
              <p className="text-gray-600">We integrate with PCI-DSS compliant payment partners and never store raw card data on our servers.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <i className="ri-cloud-line text-2xl text-blue-600"></i>
                <h3 className="text-xl font-semibold text-gray-900">Availability</h3>
              </div>
              <p className="text-gray-600">Target uptime SLA of 99.9% with multi-region cloud infrastructure and proactive monitoring.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Jane"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="jane@company.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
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

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your company name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Owner / GM / Ops"
                      />
                    </div>
                  </div>

                  {/* ROI-related fields */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Avg. Queue Time (min)</label>
                      <input
                        type="number"
                        name="avgQueueMinutes"
                        value={formData.avgQueueMinutes}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 12"
                        min={0}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">POS Stations</label>
                      <input
                        type="number"
                        name="posStations"
                        value={formData.posStations}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 2"
                        min={0}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Labor Cost ($/hr)</label>
                      <input
                        type="number"
                        name="laborCostPerHour"
                        value={formData.laborCostPerHour}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 18"
                        min={0}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder="Share context: peak hours, menu type, hardware needs..."
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Submit
                    </button>
                    <Link
                      href="/book-demo"
                      className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book a Demo
                    </Link>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <aside>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Smart Fork</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3"><i className="ri-qr-code-line text-blue-600 mt-1"></i><span>Mobile Scan ordering for front-of-house speed</span></li>
                  <li className="flex items-start gap-3"><i className="ri-pie-chart-2-line text-blue-600 mt-1"></i><span>Right-Work-like labor & scheduling insights</span></li>
                  <li className="flex items-start gap-3"><i className="ri-links-line text-blue-600 mt-1"></i><span>Central Kitchen sync and China hardware integrations</span></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-semibold text-gray-900">Ready to see it live?</h4>
              <p className="text-gray-600">Schedule a 30-minute walkthrough tailored to your store.</p>
            </div>
            <Link href="/book-demo" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">Book a Demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
} 