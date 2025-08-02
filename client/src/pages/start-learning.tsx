import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  MessageSquareShare,
  Instagram,
  Facebook,
  Star,
  Clock,
  Users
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

export default function StartLearning() {
  return (
    <div className="font-cairo text-white overflow-x-hidden min-h-screen" style={{backgroundColor: 'var(--islamic-dark-green)'}}>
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-islamic-green">
              Start Your Islamic Learning Journey
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-islamic-gold">
              Begin your path to comprehensive Islamic knowledge today
            </p>
            <p className="text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed">
              At The Spiritual Islamic Academy, we provide expert Islamic education with qualified male and female teachers. 
              Learn Qur'an with proper Tajweed, Islamic knowledge, Fiqh, and much more from the comfort of your home.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-islamic-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-islamic-gold">Comprehensive Curriculum</h3>
              <p className="text-gray-300">From Noorani Qaida to advanced Islamic studies</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-islamic-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-islamic-gold">Expert Teachers</h3>
              <p className="text-gray-300">Qualified male and female instructors</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-islamic-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-islamic-gold">24/7 Flexible</h3>
              <p className="text-gray-300">Study at your own pace and schedule</p>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-islamic-blue-light/80 backdrop-blur-sm border border-islamic-green/20 rounded-xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-islamic-green">
                Ready to Begin?
              </h3>
              <p className="text-gray-300">Contact us to start your Islamic learning journey today</p>
            </div>

            {/* WhatsApp - Top Priority */}
            <div className="mb-8">
              <div className="bg-green-600/10 border border-green-600/30 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquareShare className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-xl font-semibold mb-3 text-islamic-gold">Contact us on WhatsApp</h4>
                <p className="text-gray-300 mb-4">Get instant responses and personalized guidance</p>
                <Button
                  asChild
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <a href="https://wa.me/923344959644" target="_blank" rel="noopener noreferrer">
                    <MessageSquareShare className="mr-2 h-5 w-5" />
                    Message Us on WhatsApp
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
                  <Button
                    asChild
                    size="sm"
                    className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <a href="https://www.instagram.com/the.spiritual.islamic.academy/" target="_blank" rel="noopener noreferrer">
                      <Instagram className="mr-2 h-4 w-4" />
                      Follow Us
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
                  <Button
                    asChild
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <a href="https://www.facebook.com/profile.php?id=61577869063720" target="_blank" rel="noopener noreferrer">
                      <Facebook className="mr-2 h-4 w-4" />
                      Connect
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}