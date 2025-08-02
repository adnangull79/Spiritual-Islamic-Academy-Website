import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Gift,
  MessageSquareShare,
  Instagram,
  Facebook,
  Star,
  Clock,
  CheckCircle,
  BookOpen
} from 'lucide-react';
import logoImage from '@assets/logo no bc_1754120869495.png';

const FloatingStars = () => (
  <div className="fixed inset-0 pointer-events-none z-0">
    <div className="absolute top-20 left-10 text-islamic-gold animate-float">
      <Star className="w-4 h-4 opacity-60" />
    </div>
    <div className="absolute top-40 right-20 text-islamic-green animate-float" style={{animationDelay: '1s'}}>
      <Star className="w-3 h-3 opacity-40" />
    </div>
    <div className="absolute top-60 left-1/4 text-islamic-gold animate-float" style={{animationDelay: '2s'}}>
      <Star className="w-4 h-4 opacity-50" />
    </div>
    <div className="absolute bottom-40 right-10 text-islamic-green animate-float" style={{animationDelay: '1.5s'}}>
      <Star className="w-3 h-3 opacity-60" />
    </div>
  </div>
);

const Navigation = () => (
  <nav className="relative z-20 bg-islamic-blue-light/90 backdrop-blur-md border-b border-islamic-green/20">
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
      <div className="flex justify-between items-center h-16 sm:h-18">
        <div className="flex items-center space-x-2 sm:space-x-4 flex-1 min-w-0">
          <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex items-center justify-center flex-shrink-0">
            <img src={logoImage} alt="The Spiritual Islamic Academy Logo" className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-islamic-green truncate">
              The Spiritual Islamic Academy
            </h1>
            <p className="text-xs sm:text-sm text-islamic-gold hidden sm:block">Excellence in Islamic Education</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-3 flex-shrink-0">
          <Button
            asChild
            size="sm"
            className="bg-islamic-green hover:bg-islamic-green-light text-white px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg transition-all duration-300 hover:scale-105 text-xs sm:text-sm"
          >
            <a href="/">Home</a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-islamic-gold hover:bg-islamic-gold-light text-islamic-blue px-2 sm:px-3 lg:px-4 py-1 sm:py-2 rounded-lg transition-all duration-300 hover:scale-105 text-xs sm:text-sm"
          >
            <a href="/courses">Courses</a>
          </Button>
        </div>
      </div>
    </div>
  </nav>
);

export default function FreeTrial() {
  return (
    <div className="font-cairo text-white overflow-x-hidden min-h-screen" style={{backgroundColor: 'var(--islamic-dark-blue)'}}>
      {/* Background Islamic Pattern */}
      <div className="fixed inset-0 islamic-pattern pointer-events-none z-0"></div>
      
      {/* Floating Stars */}
      <FloatingStars />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-islamic-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Gift className="w-10 h-10 text-islamic-gold" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-islamic-green">
              Book Your Free Trial
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-islamic-gold">
              Experience 3 Days of FREE Islamic Learning
            </p>
            <p className="text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Try our comprehensive Islamic education program completely free for three days. 
              No commitment required - discover the quality of our teaching and see if it's right for you.
            </p>
          </div>

          {/* Free Trial Benefits */}
          <div className="bg-islamic-blue-light/80 backdrop-blur-sm border border-islamic-green/20 rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6 text-islamic-green text-center">
              What's Included in Your 3-Day Free Trial?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-islamic-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-islamic-gold mb-1">Free Assessment</h4>
                  <p className="text-gray-300 text-sm">Evaluate your current Islamic knowledge level</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-islamic-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-islamic-gold mb-1">Sample Lessons</h4>
                  <p className="text-gray-300 text-sm">Experience our teaching methodology</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-islamic-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-islamic-gold mb-1">Teacher Matching</h4>
                  <p className="text-gray-300 text-sm">Find the perfect instructor for your needs</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-islamic-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-islamic-gold mb-1">Flexible Schedule</h4>
                  <p className="text-gray-300 text-sm">Try our 24/7 availability</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-islamic-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-islamic-gold mb-1">Course Materials</h4>
                  <p className="text-gray-300 text-sm">Access to our learning resources</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-islamic-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-islamic-gold mb-1">No Commitment</h4>
                  <p className="text-gray-300 text-sm">Absolutely free with no strings attached</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-islamic-blue-light/80 backdrop-blur-sm border border-islamic-green/20 rounded-xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-islamic-green">
                Ready to Start Your Free Trial?
              </h3>
              <p className="text-gray-300">Contact us now to book your 3-day free Islamic learning experience</p>
            </div>

            {/* WhatsApp - Top Priority */}
            <div className="mb-8">
              <div className="bg-green-600/10 border border-green-600/30 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquareShare className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-xl font-semibold mb-3 text-islamic-gold">Book via WhatsApp</h4>
                <p className="text-gray-300 mb-4">Message us to schedule your 3-day free trial immediately</p>
                <Button
                  asChild
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <a href="https://wa.me/923344959644" target="_blank" rel="noopener noreferrer">
                    <MessageSquareShare className="mr-2 h-5 w-5" />
                    Book Free Trial Now
                  </a>
                </Button>
              </div>
            </div>

            {/* Social Media - Bottom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="bg-islamic-blue-light/60 border border-islamic-green/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-pink-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Instagram className="w-6 h-6 text-pink-400" />
                  </div>
                  <h4 className="text-lg font-semibold mb-3 text-islamic-gold">Instagram</h4>
                  <p className="text-gray-300 text-sm mb-3">Follow us and send a DM</p>
                  <Button
                    asChild
                    size="sm"
                    className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <a href="https://www.instagram.com/the.spiritual.islamic.academy/" target="_blank" rel="noopener noreferrer">
                      <Instagram className="mr-2 h-4 w-4" />
                      Message on Instagram
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-islamic-blue-light/60 border border-islamic-green/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Facebook className="w-6 h-6 text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold mb-3 text-islamic-gold">Facebook</h4>
                  <p className="text-gray-300 text-sm mb-3">Connect and message us</p>
                  <Button
                    asChild
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <a href="https://www.facebook.com/profile.php?id=61577869063720" target="_blank" rel="noopener noreferrer">
                      <Facebook className="mr-2 h-4 w-4" />
                      Message on Facebook
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-8 text-center">
              <div className="bg-islamic-gold/10 border border-islamic-gold/30 rounded-xl p-4">
                <p className="text-islamic-gold font-semibold">
                  <Clock className="inline w-5 h-5 mr-2" />
                  Available 24/7 - Start your free trial anytime, anywhere in the world
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}