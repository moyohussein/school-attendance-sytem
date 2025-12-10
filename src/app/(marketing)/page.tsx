'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Users,
  Calendar,
  BarChart3,
  Shield,
  Zap,
  ArrowRight,
  Star,
  Menu,
  X
} from 'lucide-react';
import { PRICING_PLANS, ROUTES } from '@/lib/constants';
import { useAuthStore } from '@/lib/store/auth.store';
import { useState } from 'react';

function LandingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, user, setAuth } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');
    const userParam = searchParams.get('user');

    if (token && userParam) {
      try {
        const parsedUser = JSON.parse(userParam);
        setAuth(token, parsedUser);

        // Clear URL parameters
        const newUrl = window.location.pathname;
        window.history.replaceState({}, '', newUrl);

        const roleRoutes = {
          school_owner: ROUTES.OWNER_DASHBOARD,
          teacher: ROUTES.TEACHER_DASHBOARD,
          admin: ROUTES.ADMIN_DASHBOARD,
        };

        // @ts-ignore
        // router.push(roleRoutes[parsedUser.role] || ROUTES.OWNER_DASHBOARD);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    } else if (isAuthenticated && user) {
      const roleRoutes = {
        school_owner: ROUTES.OWNER_DASHBOARD,
        teacher: ROUTES.TEACHER_DASHBOARD,
        admin: ROUTES.ADMIN_DASHBOARD,
      };
      // @ts-ignore
      router.push(roleRoutes[user.role]);
    }
  }, [isAuthenticated, user, router, searchParams, setAuth]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 overflow-x-hidden">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              AttendEase
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
              Pricing
            </a>
            <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
              FAQ
            </a>
            <div className="flex items-center gap-4 ml-4">
              <Link
                href={ROUTES.LOGIN}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                href={ROUTES.REGISTER}
                className="px-5 py-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-sm font-medium"
              >
                Get Started
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 dark:text-gray-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-gray-600 dark:text-gray-300 py-2" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#pricing" className="text-gray-600 dark:text-gray-300 py-2" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
              <a href="#faq" className="text-gray-600 dark:text-gray-300 py-2" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
              <hr className="border-gray-200 dark:border-gray-800" />
              <Link href={ROUTES.LOGIN} className="text-gray-600 dark:text-gray-300 py-2" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
              <Link href={ROUTES.REGISTER} className="bg-blue-600 text-white py-3 rounded-lg text-center font-medium" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-6">
                ✨ Reimagining School Management
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8 leading-tight tracking-tight">
                Modern Attendance <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Made Simple
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                Streamline your school's attendance tracking with powerful analytics,
                real-time insights, and effortless management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href={ROUTES.REGISTER}
                  className="px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all text-lg font-semibold flex items-center gap-2 shadow-xl shadow-blue-600/20 hover:scale-105"
                >
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="#pricing"
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full border border-gray-200 dark:border-gray-700 hover:border-blue-600 dark:hover:border-blue-500 transition-all text-lg font-semibold hover:shadow-lg"
                >
                  View Pricing
                </a>
              </div>
              <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-6">
                <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> No credit card required</span>
                <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> 14-day free trial</span>
              </p>
            </motion.div>
          </div>

          {/* Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 max-w-6xl mx-auto relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 animate-pulse"></div>
            <div className="relative rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 bg-white dark:bg-gray-800 h-8 rounded-lg max-w-md mx-auto border border-gray-200 dark:border-gray-700 flex items-center px-3 text-xs text-gray-400">
                  attendease.com/dashboard
                </div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/30">
                  <Users className="h-8 w-8 text-blue-600 mb-4" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Students</p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">1,234</p>
                  <div className="mt-4 h-2 bg-blue-200 dark:bg-blue-900/40 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 w-3/4 rounded-full"></div>
                  </div>
                </div>
                <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-100 dark:border-green-800/30">
                  <CheckCircle className="h-8 w-8 text-green-600 mb-4" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Present Today</p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">95%</p>
                  <div className="mt-4 h-2 bg-green-200 dark:bg-green-900/40 rounded-full overflow-hidden">
                    <div className="h-full bg-green-600 w-[95%] rounded-full"></div>
                  </div>
                </div>
                <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800/30">
                  <BarChart3 className="h-8 w-8 text-purple-600 mb-4" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Active Classes</p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">42</p>
                  <div className="mt-4 h-2 bg-purple-200 dark:bg-purple-900/40 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-600 w-1/2 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Powerful features designed to make attendance management effortless for everyone.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          >
            {[
              {
                icon: <Calendar className="h-6 w-6" />,
                title: 'Smart Attendance',
                description: 'Mark attendance in seconds. Works offline and syncs automatically when you reconnect.',
                color: 'bg-blue-500'
              },
              {
                icon: <Users className="h-6 w-6" />,
                title: 'Class Management',
                description: 'Organize students, assign teachers, and manage multiple classes effortlessly.',
                color: 'bg-purple-500'
              },
              {
                icon: <BarChart3 className="h-6 w-6" />,
                title: 'Advanced Analytics',
                description: 'Get insights with beautiful charts. Track trends, identify patterns, and export reports.',
                color: 'bg-green-500'
              },
              {
                icon: <Shield className="h-6 w-6" />,
                title: 'Role-Based Access',
                description: 'Secure permissions for owners, teachers, and admins. Everyone sees exactly what they need.',
                color: 'bg-red-500'
              },
              {
                icon: <Zap className="h-6 w-6" />,
                title: 'Lightning Fast',
                description: 'Built for speed. No lag, no waiting. Just smooth, responsive performance on any device.',
                color: 'bg-yellow-500'
              },
              {
                icon: <CheckCircle className="h-6 w-6" />,
                title: 'Easy Onboarding',
                description: 'Invite teachers via email. Bulk upload students. Get set up in minutes, not days.',
                color: 'bg-indigo-500'
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <div className={`text-${feature.color.replace('bg-', '')}`}>{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Choose the plan that fits your school perfectly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PRICING_PLANS.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl transition-all duration-300 ${plan.popular
                  ? 'bg-gray-900 text-white shadow-2xl scale-105 z-10 ring-4 ring-blue-500/20'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-blue-500'
                  }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current" /> Most Popular
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                  {plan.name}
                </h3>
                <div className="mb-8">
                  <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    ${plan.price}
                  </span>
                  <span className={`text-lg ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                    /{plan.period}
                  </span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className={`h-5 w-5 flex-shrink-0 ${plan.popular ? 'text-blue-400' : 'text-blue-600'}`} />
                      <span className={plan.popular ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={ROUTES.REGISTER}
                  className={`block w-full py-4 px-6 rounded-xl text-center font-bold transition-all ${plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'How does the free plan work?',
                a: 'The free plan includes up to 50 students, 3 teachers, and 5 classes. It is perfect for small schools or tuition centers getting started.',
              },
              {
                q: 'Can I upgrade or downgrade anytime?',
                a: 'Yes! You can change your plan at any time. Upgrades are instant, and downgrades take effect at the end of your current billing cycle.',
              },
              {
                q: 'Is my data secure?',
                a: 'Absolutely. We use industry-standard encryption (AES-256) and security practices to keep your data safe. We perform regular backups.',
              },
              {
                q: 'Does it work offline?',
                a: 'Yes! Teachers can mark attendance offline using our PWA-ready interface. Data syncs automatically when the device reconnects to the internet.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-500 transition-colors"
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">AttendEase</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                Modern attendance management platform designed for the future of education.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-6">Product</h4>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                <li><a href="#features" className="hover:text-blue-600 transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a></li>
                <li><a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-6">Legal</h4>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>&copy; {new Date().getFullYear()} AttendEase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function LandingPage() {
  return (
    <Suspense fallback={null}>
      <LandingPageContent />
    </Suspense>
  );
}

