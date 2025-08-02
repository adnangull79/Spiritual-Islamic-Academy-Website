import React, { useState, useEffect } from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Star, 
  BookOpen, 
  Brain, 
  GraduationCap, 
  Pill, 
  Book, 
  Clock,
  Church,
  User,
  Mail,
  MessageCircle,
  Phone,
  Globe,
  Play,
  MessageSquareShare,
  Instagram,
  Facebook
} from 'lucide-react';

const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080",
    alt: "Muslim girl learning Quran online"
  },
  {
    url: "https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080",
    alt: "Muslim boy studying Quran online"
  },
  {
    url: "https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080",
    alt: "Muslim children learning Quran together"
  }
];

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-islamic-green/20 border-2 border-islamic-green rounded-lg flex items-center justify-center">
            <Church className="text-islamic-green text-xl" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-islamic-green glow-text">
              The Spiritual Islamic Academy
            </h1>
            <p className="text-xs text-islamic-gold">Excellence in Islamic Education</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            asChild
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 glow-text"
          >
            <a href="https://wa.me/923344959644" target="_blank" rel="noopener noreferrer">
              <MessageSquareShare className="w-5 h-5" />
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-pink-600 hover:bg-pink-700 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 glow-text"
          >
            <a href="https://www.instagram.com/spiritualislamicacademy/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-5 h-5" />
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 glow-text"
          >
            <a href="https://www.facebook.com/spiritualislamicacademy/" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  </nav>
);

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative z-10 min-h-screen flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <Carousel className="relative w-full h-full">
          <CarouselContent>
            {heroImages.map((image, index) => (
              <CarouselItem key={index} isActive={index === currentSlide}>
                <img 
                  src={image.url} 
                  alt={image.alt} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-islamic-blue/70"></div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-islamic-green glow-text animate-glow">
            Learn Qur'an Online
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-islamic-gold glow-text">
            Expert Islamic Education • 24/7 Flexible Schedule • Male & Female Teachers
          </p>
          <p className="text-lg md:text-xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Join thousands of students worldwide in mastering the Holy Qur'an with proper Tajweed, 
            memorization, and Islamic knowledge from the comfort of your home.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button className="bg-islamic-green hover:bg-islamic-green-light text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 glow-text shadow-lg">
              <Play className="mr-2 h-5 w-5" />
              Start Learning Today
            </Button>
            <Button 
              variant="outline" 
              className="bg-transparent border-2 border-islamic-gold text-islamic-gold hover:bg-islamic-gold hover:text-islamic-blue px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              <Phone className="mr-2 h-5 w-5" />
              Book Free Trial
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 mosque-silhouette"></div>
    </section>
  );
};

const AboutSection = () => (
  <section className="relative z-10 py-20 bg-islamic-blue-light/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h3 className="text-3xl md:text-4xl font-bold mb-6 text-islamic-green glow-text">
          <Church className="inline mr-4" />
          About Our Academy
        </h3>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8">
            At <span className="text-islamic-gold font-semibold">The Spiritual Islamic Academy</span>, 
            we offer 24/7 online Qur'an learning with expert male and female teachers. 
            Students can start from Noorani Qaida, Tajweed, Hifz, Duas, Kalmas, and more — 
            all from the comfort of home.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-islamic-green glow-text mb-2">1000+</div>
              <div className="text-islamic-gold">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-islamic-green glow-text mb-2">50+</div>
              <div className="text-islamic-gold">Expert Teachers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-islamic-green glow-text mb-2">24/7</div>
              <div className="text-islamic-gold">Available Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-islamic-green glow-text mb-2">5+</div>
              <div className="text-islamic-gold">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServicesSection = () => {
  const services = [
    {
      icon: BookOpen,
      title: "Qur'an with Tajweed",
      description: "Learn proper pronunciation and recitation of the Holy Qur'an with certified teachers who specialize in Tajweed rules and beautiful recitation."
    },
    {
      icon: Brain,
      title: "Hifz Program",
      description: "Complete Qur'an memorization program with structured lessons, regular revision schedules, and personalized guidance for every student."
    },
    {
      icon: GraduationCap,
      title: "Noorani Qaida",
      description: "Perfect foundation course for beginners to learn Arabic letters, pronunciation, and basic reading skills before starting the Qur'an."
    },
    {
      icon: Pill,
      title: "Duas and Kalimas",
      description: "Learn essential daily prayers, supplications, and the six Kalimas with proper pronunciation and understanding of their meanings."
    },
    {
      icon: Book,
      title: "Islamic Knowledge",
      description: "Comprehensive Islamic studies including Fiqh, Hadith, Islamic history, and moral teachings to build strong Islamic character."
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "24/7 availability with male and female teachers to accommodate different time zones and busy schedules worldwide."
    }
  ];

  return (
    <section className="relative z-10 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-islamic-green glow-text">
            <BookOpen className="inline mr-4" />
            Our Services
          </h3>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Comprehensive Islamic education programs designed for students of all ages and levels
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-islamic-blue-light/80 backdrop-blur-sm border border-islamic-green/20 rounded-xl p-8 transition-all duration-300 hover:border-islamic-green/50 hover:transform hover:scale-105"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="w-8 h-8 text-islamic-green" />
                </div>
                <h4 className="text-xl font-semibold mb-4 text-islamic-gold">{service.title}</h4>
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for your message! We will contact you soon insha'Allah.");
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="relative z-10 py-20 bg-islamic-blue-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-islamic-green glow-text">
              <Mail className="inline mr-4" />
              Contact Us
            </h3>
            <p className="text-lg text-gray-300">
              Ready to start your Islamic learning journey? Get in touch with us today!
            </p>
          </div>
          
          <div className="bg-islamic-blue-light/80 backdrop-blur-sm border border-islamic-green/20 rounded-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium text-islamic-gold mb-2">
                    <User className="inline w-4 h-4 mr-2" />Full Name
                  </Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-islamic-blue border border-islamic-green/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-islamic-green focus:ring-2 focus:ring-islamic-green/20 transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-islamic-gold mb-2">
                    <Mail className="inline w-4 h-4 mr-2" />Email Address
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-islamic-blue border border-islamic-green/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-islamic-green focus:ring-2 focus:ring-islamic-green/20 transition-all duration-300"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-islamic-gold mb-2">
                  <MessageCircle className="inline w-4 h-4 mr-2" />Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-islamic-blue border border-islamic-green/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-islamic-green focus:ring-2 focus:ring-islamic-green/20 transition-all duration-300 resize-none"
                  placeholder="Tell us about your learning goals and any questions you have..."
                />
              </div>
              
              <div className="text-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-islamic-green hover:bg-islamic-green-light text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 glow-text shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-12 h-12 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquareShare className="w-6 h-6 text-islamic-green" />
              </div>
              <h4 className="font-semibold text-islamic-gold mb-2">MessageSquareShare</h4>
              <p className="text-gray-300">+92 334 495 9644</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-islamic-green" />
              </div>
              <h4 className="font-semibold text-islamic-gold mb-2">Available</h4>
              <p className="text-gray-300">24/7 Support</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-islamic-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-islamic-green" />
              </div>
              <h4 className="font-semibold text-islamic-gold mb-2">Worldwide</h4>
              <p className="text-gray-300">All Time Zones</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="relative z-10 bg-islamic-blue border-t border-islamic-green/20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
            <div className="w-10 h-10 bg-islamic-green/20 border border-islamic-green rounded-lg flex items-center justify-center">
              <Church className="text-islamic-green" />
            </div>
            <h4 className="text-lg font-bold text-islamic-green">
              The Spiritual Islamic Academy
            </h4>
          </div>
          <p className="text-sm text-gray-400">
            Excellence in Islamic Education<br />
            Nurturing Hearts & Minds
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-400">
            © 2025 The Spiritual Islamic Academy.<br />
            All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center justify-center md:justify-end space-x-4">
          <Button
            asChild
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <a href="https://wa.me/923344959644" target="_blank" rel="noopener noreferrer">
              <MessageSquareShare className="w-5 h-5" />
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <a href="https://www.instagram.com/spiritualislamicacademy/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-5 h-5" />
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <a href="https://www.facebook.com/spiritualislamicacademy/" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </div>
    
    <div className="h-1 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green"></div>
  </footer>
);

const FloatingWhatsApp = () => (
  <div className="fixed bottom-6 right-6 z-30">
    <Button
      asChild
      className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 animate-pulse"
    >
      <a href="https://wa.me/923344959644" target="_blank" rel="noopener noreferrer">
        <MessageSquareShare className="w-8 h-8" />
      </a>
    </Button>
  </div>
);

export default function Home() {
  return (
    <div className="font-cairo bg-islamic-blue text-white overflow-x-hidden">
      {/* Background Islamic Pattern */}
      <div className="fixed inset-0 islamic-pattern pointer-events-none z-0"></div>
      
      {/* Floating Stars */}
      <FloatingStars />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section with Carousel */}
      <HeroCarousel />

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Floating MessageSquareShare Button */}
      <FloatingWhatsApp />
    </div>
  );
}
