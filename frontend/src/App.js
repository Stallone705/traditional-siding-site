import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import { Phone, Menu, X, ChevronDown, Star, MapPin, Clock, Shield, Award, Users, CheckCircle } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

const PHONE = '270-405-3852';
const PHONE_LINK = 'tel:2704053852';

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-charcoal border-b border-gold/20 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 bg-charcoal rounded-sm"></div>
            </div>
            <div className="hidden sm:block">
              <div className="text-gold font-bold text-lg">Traditional Siding</div>
              <div className="text-tan text-xs">Style Meets Strength</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-gold transition-colors">Home</Link>
            
            {/* Services Mega Menu */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="text-white hover:text-gold transition-colors flex items-center">
                Services <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              {isServicesOpen && (
                <div className="absolute top-full left-0 w-96 bg-charcoal border border-gold/20 rounded-lg shadow-xl p-6 mt-2">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-gold font-semibold mb-3">By Material</h3>
                      <ul className="space-y-2">
                        <li><Link to="/services#hardie-board" className="text-white hover:text-gold transition-colors text-sm">Hardie Board</Link></li>
                        <li><Link to="/services#vinyl" className="text-white hover:text-gold transition-colors text-sm">Vinyl</Link></li>
                        <li><Link to="/services#smartside" className="text-white hover:text-gold transition-colors text-sm">LP SmartSide</Link></li>
                        <li><Link to="/services#metal" className="text-white hover:text-gold transition-colors text-sm">Metal</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-gold font-semibold mb-3">By Style</h3>
                      <ul className="space-y-2">
                        <li><Link to="/services#board-batten" className="text-white hover:text-gold transition-colors text-sm">Board & Batten</Link></li>
                        <li><Link to="/services#dutch-lap" className="text-white hover:text-gold transition-colors text-sm">Dutch Lap</Link></li>
                        <li><Link to="/services#straight-lap" className="text-white hover:text-gold transition-colors text-sm">Straight Lap</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/gallery" className="text-white hover:text-gold transition-colors">Gallery</Link>
            <Link to="/reviews" className="text-white hover:text-gold transition-colors">Reviews</Link>
            <Link to="/about" className="text-white hover:text-gold transition-colors">About</Link>
            <Link to="/faq" className="text-white hover:text-gold transition-colors">FAQ</Link>
            <Link to="/service-areas" className="text-white hover:text-gold transition-colors">Service Areas</Link>
          </nav>

          {/* Call Button */}
          <a href={PHONE_LINK} className="hidden sm:block">
            <Button className="bg-gold hover:bg-gold/90 text-charcoal font-semibold">
              <Phone className="w-4 h-4 mr-2" />
              Call {PHONE}
            </Button>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gold/20 py-4">
            <nav className="space-y-4">
              <Link to="/" className="block text-white hover:text-gold transition-colors">Home</Link>
              <Link to="/services" className="block text-white hover:text-gold transition-colors">Services</Link>
              <Link to="/gallery" className="block text-white hover:text-gold transition-colors">Gallery</Link>
              <Link to="/reviews" className="block text-white hover:text-gold transition-colors">Reviews</Link>
              <Link to="/about" className="block text-white hover:text-gold transition-colors">About</Link>
              <Link to="/faq" className="block text-white hover:text-gold transition-colors">FAQ</Link>
              <Link to="/service-areas" className="block text-white hover:text-gold transition-colors">Service Areas</Link>
              <a href={PHONE_LINK} className="block">
                <Button className="w-full bg-gold hover:bg-gold/90 text-charcoal font-semibold">
                  <Phone className="w-4 h-4 mr-2" />
                  Call {PHONE}
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-charcoal-dark border-t border-gold/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gold rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-charcoal rounded-sm"></div>
              </div>
              <div>
                <div className="text-gold font-bold text-xl">Traditional Siding LLC</div>
                <div className="text-tan text-sm">Style Meets Strength</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">Premium siding installation with expert craftsmanship. Quality materials, professional installation, built to last.</p>
            <a href={PHONE_LINK} className="text-gold text-2xl font-bold hover:text-gold/80 transition-colors">
              {PHONE}
            </a>
            <p className="text-tan text-sm mt-2">Call for a free on-site quote</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-300 hover:text-gold transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/reviews" className="text-gray-300 hover:text-gold transition-colors">Reviews</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-gold transition-colors">About</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Materials</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Hardie Board</span></li>
              <li><span className="text-gray-300">Vinyl Siding</span></li>
              <li><span className="text-gray-300">LP SmartSide</span></li>
              <li><span className="text-gray-300">Metal Siding</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 Traditional Siding LLC. All rights reserved. Made in USA.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Licensed & Insured</span>
              <span className="text-gold">•</span>
              <span className="text-gray-400 text-sm">Warranty Supported</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Home Page Component
const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(26, 26, 26, 0.6), rgba(26, 26, 26, 0.4)), url('https://images.unsplash.com/photo-1721149122657-7b5440f39160?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxob21lJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzU1MTkyMzYzfDA&ixlib=rb-4.1.0&q=85')`
          }}
        ></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gold">
            Style Meets Strength
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Premium siding, expert installation, built to last. Experience the perfect blend of beauty and durability.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-lg px-8 py-4">
                <Phone className="w-5 h-5 mr-2" />
                Call {PHONE}
              </Button>
            </a>
            <a href="#gallery">
              <Button size="lg" variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal font-bold text-lg px-8 py-4">
                See Our Work
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gold mb-4">Premium Siding Services</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Expert installation of the finest siding materials with unmatched craftsmanship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Material Cards */}
            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <CardTitle className="text-gold">Hardie Board</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Fiber cement siding that combines beauty with exceptional durability and fire resistance.</p>
                <Link to="/services#hardie-board">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <CardTitle className="text-gold">Vinyl Siding</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Low-maintenance, cost-effective solution with excellent weather resistance and color retention.</p>
                <Link to="/services#vinyl">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <CardTitle className="text-gold">LP SmartSide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Engineered wood siding with advanced treatments for superior protection and authentic wood look.</p>
                <Link to="/services#smartside">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <CardTitle className="text-gold">Metal Siding</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Modern, sleek option with exceptional longevity and contemporary architectural appeal.</p>
                <Link to="/services#metal">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-charcoal-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gold mb-4">Why Choose Traditional Siding</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Six decades of combined experience delivering excellence on every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-charcoal" />
              </div>
              <h3 className="text-xl font-semibold text-gold mb-3">Master Craftsmanship</h3>
              <p className="text-gray-300">Precision installation with attention to every detail, ensuring perfect results that last.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-charcoal" />
              </div>
              <h3 className="text-xl font-semibold text-gold mb-3">Warranty Support</h3>
              <p className="text-gray-300">Comprehensive warranties backed by manufacturers and our commitment to quality.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-charcoal" />
              </div>
              <h3 className="text-xl font-semibold text-gold mb-3">Clean Job Sites</h3>
              <p className="text-gray-300">Respect for your property with thorough cleanup and professional work practices.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-charcoal" />
              </div>
              <h3 className="text-xl font-semibold text-gold mb-3">On-Time Delivery</h3>
              <p className="text-gray-300">Reliable scheduling and timely completion of every project, as promised.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-charcoal" />
              </div>
              <h3 className="text-xl font-semibold text-gold mb-3">Licensed & Insured</h3>
              <p className="text-gray-300">Fully compliant with all regulations and comprehensive insurance protection.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-charcoal" />
              </div>
              <h3 className="text-xl font-semibold text-gold mb-3">Local Expertise</h3>
              <p className="text-gray-300">Deep understanding of local climate and building requirements for optimal results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="gallery" className="py-20 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gold mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              See the transformational power of premium siding installation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxob21lJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzU1MTkyMzYzfDA&ixlib=rb-4.1.0&q=85')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-gold font-semibold mb-2">Board & Batten Excellence</h3>
                <p className="text-gray-300 text-sm mb-2">Nashville, TN</p>
                <p className="text-gray-400 text-sm">LP SmartSide installation with precision craftsmanship</p>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1628624747186-a941c476b7ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxob21lJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzU1MTkyMzYzfDA&ixlib=rb-4.1.0&q=85')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-gold font-semibold mb-2">Modern Elegance</h3>
                <p className="text-gray-300 text-sm mb-2">Bowling Green, KY</p>
                <p className="text-gray-400 text-sm">Hardie Board fiber cement siding transformation</p>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZXxlbnwwfHx8fDE3NTUxOTIzNjl8MA&ixlib=rb-4.1.0&q=85')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-gold font-semibold mb-2">Contemporary Style</h3>
                <p className="text-gray-300 text-sm mb-2">Louisville, KY</p>
                <p className="text-gray-400 text-sm">Premium vinyl siding with architectural accents</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/gallery">
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                View Full Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-charcoal-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Trusted by homeowners throughout Kentucky for exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-charcoal-light border-gold/20">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"Exceptional workmanship and attention to detail. Our Hardie Board siding looks incredible and the installation was flawless."</p>
                <div className="text-gold font-semibold">Sarah M.</div>
                <div className="text-gray-400 text-sm">Lexington, KY</div>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"Professional team, clean work site, and finished on time. The LP SmartSide transformation exceeded our expectations."</p>
                <div className="text-gold font-semibold">Mike D.</div>
                <div className="text-gray-400 text-sm">Owensboro, KY</div>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"Outstanding quality and service. The board and batten style looks amazing and has dramatically improved our home's curb appeal."</p>
                <div className="text-gold font-semibold">Jennifer L.</div>
                <div className="text-gray-400 text-sm">Paducah, KY</div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/reviews">
              <Button size="lg" variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal font-bold">
                Read More Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gold">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-charcoal mb-4">Ready for Your Siding Transformation?</h2>
          <p className="text-xl text-charcoal-light mb-8 max-w-2xl mx-auto">
            Get your free on-site quote today and discover the Traditional Siding difference
          </p>
          <a href={PHONE_LINK}>
            <Button size="lg" className="bg-charcoal hover:bg-charcoal/90 text-gold font-bold text-xl px-12 py-6">
              <Phone className="w-6 h-6 mr-3" />
              Call {PHONE} Now
            </Button>
          </a>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-charcoal border-t border-gold/20 sm:hidden">
        <a href={PHONE_LINK} className="block">
          <Button className="w-full bg-gold hover:bg-gold/90 text-charcoal font-bold">
            <Phone className="w-4 h-4 mr-2" />
            Call {PHONE}
          </Button>
        </a>
      </div>
    </div>
  );
};

// Services Page Component
const Services = () => {
  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold mb-4">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Expert installation of premium siding materials with styles to match any architectural vision
          </p>
        </div>

        {/* By Material Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gold mb-12 text-center">By Material</h2>
          
          <div id="hardie-board" className="mb-16">
            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-80 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1503594384566-461fe158e797?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc1NTE5MjQzMXww&ixlib=rb-4.1.0&q=85')`}}></div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gold mb-4">Hardie Board (Fiber Cement)</h3>
                  <p className="text-gray-300 mb-6">The gold standard in siding materials, combining the authentic look of wood with superior durability and fire resistance.</p>
                  <ul className="text-gray-300 space-y-2 mb-6">
                    <li>• Fire-resistant and pest-proof</li>
                    <li>• 30-year warranty protection</li>
                    <li>• Low maintenance requirements</li>
                    <li>• Superior weather resistance</li>
                  </ul>
                  <a href={PHONE_LINK}>
                    <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                      <Phone className="w-4 h-4 mr-2" />
                      Call {PHONE}
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div id="vinyl" className="mb-16">
            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="lg:order-2 h-80 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1676591492880-1b82ec5c330b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxzaWRpbmclMjBtYXRlcmlhbHN8ZW58MHx8fHwxNzU1MTkyNDAyfDA&ixlib=rb-4.1.0&q=85')`}}></div>
                <div className="lg:order-1 p-8">
                  <h3 className="text-2xl font-bold text-gold mb-4">Vinyl Siding</h3>
                  <p className="text-gray-300 mb-6">Cost-effective solution that doesn't compromise on quality, offering excellent weather resistance and color retention.</p>
                  <ul className="text-gray-300 space-y-2 mb-6">
                    <li>• Excellent value and durability</li>
                    <li>• Fade-resistant color technology</li>
                    <li>• Energy-efficient options available</li>
                    <li>• Minimal maintenance required</li>
                  </ul>
                  <a href={PHONE_LINK}>
                    <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                      <Phone className="w-4 h-4 mr-2" />
                      Call {PHONE}
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div id="smartside" className="mb-16">
            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-80 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1591411844637-3ea008cd96de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxob21lJTIwc2lkaW5nfGVufDB8fHx8MTc1NTE5MjQzN3ww&ixlib=rb-4.1.0&q=85')`}}></div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gold mb-4">LP SmartSide</h3>
                  <p className="text-gray-300 mb-6">Engineered wood siding with advanced treatments that provide superior protection while maintaining authentic wood appearance.</p>
                  <ul className="text-gray-300 space-y-2 mb-6">
                    <li>• Authentic wood grain texture</li>
                    <li>• Advanced moisture protection</li>
                    <li>• 5/50 year limited warranty</li>
                    <li>• Paintable and stainable</li>
                  </ul>
                  <a href={PHONE_LINK}>
                    <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                      <Phone className="w-4 h-4 mr-2" />
                      Call {PHONE}
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div id="metal" className="mb-16">
            <Card className="bg-charcoal-light border-gold/20 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="lg:order-2 h-80 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBob3VzZXxlbnwwfHx8fDE3NTUxOTIzNjl8MA&ixlib=rb-4.1.0&q=85')`}}></div>
                <div className="lg:order-1 p-8">
                  <h3 className="text-2xl font-bold text-gold mb-4">Metal Siding</h3>
                  <p className="text-gray-300 mb-6">Modern, sleek option that offers exceptional longevity and contemporary architectural appeal for forward-thinking designs.</p>
                  <ul className="text-gray-300 space-y-2 mb-6">
                    <li>• Exceptional durability and longevity</li>
                    <li>• Modern architectural appeal</li>
                    <li>• Fire-resistant and eco-friendly</li>
                    <li>• Low maintenance requirements</li>
                  </ul>
                  <a href={PHONE_LINK}>
                    <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                      <Phone className="w-4 h-4 mr-2" />
                      Call {PHONE}
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* By Style Section */}
        <section>
          <h2 className="text-3xl font-bold text-gold mb-12 text-center">By Style</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card id="board-batten" className="bg-charcoal-light border-gold/20">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc1NTE5MjQzMXww&ixlib=rb-4.1.0&q=85')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gold mb-3">Board & Batten</h3>
                <p className="text-gray-300 mb-4">Vertical siding style that creates strong architectural lines and adds visual height to your home.</p>
                <ul className="text-gray-300 text-sm space-y-1 mb-4">
                  <li>• Creates vertical emphasis</li>
                  <li>• Traditional farmhouse appeal</li>
                  <li>• Works with all material types</li>
                </ul>
                <a href={PHONE_LINK}>
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {PHONE}
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card id="dutch-lap" className="bg-charcoal-light border-gold/20">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwyfHxob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc1NTE5MjQzMXww&ixlib=rb-4.1.0&q=85')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gold mb-3">Dutch Lap</h3>
                <p className="text-gray-300 mb-4">Classic horizontal style with distinctive shadow lines that add depth and character to your home's exterior.</p>
                <ul className="text-gray-300 text-sm space-y-1 mb-4">
                  <li>• Distinctive shadow lines</li>
                  <li>• Classic American style</li>
                  <li>• Enhanced curb appeal</li>
                </ul>
                <a href={PHONE_LINK}>
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {PHONE}
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card id="straight-lap" className="bg-charcoal-light border-gold/20">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1628624747186-a941c476b7ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc1NTE5MjQzMXww&ixlib=rb-4.1.0&q=85')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gold mb-3">Straight Lap</h3>
                <p className="text-gray-300 mb-4">Clean, horizontal lines that create a timeless, sophisticated appearance suitable for any architectural style.</p>
                <ul className="text-gray-300 text-sm space-y-1 mb-4">
                  <li>• Clean, sophisticated lines</li>
                  <li>• Timeless appeal</li>
                  <li>• Suits any architecture</li>
                </ul>
                <a href={PHONE_LINK}>
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {PHONE}
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-20 text-center">
          <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Get your free on-site consultation and discover which siding solution is perfect for your home
            </p>
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-xl px-12 py-6">
                <Phone className="w-6 h-6 mr-3" />
                Call {PHONE} Now
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

// Gallery Page Component
const Gallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: "Board & Batten Excellence",
      location: "Nashville, TN",
      material: "LP SmartSide",
      style: "Board & Batten",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxob21lJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzU1MTkyMzYzfDA&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 2,
      title: "Modern Elegance",
      location: "Bowling Green, KY",
      material: "Hardie Board",
      style: "Straight Lap",
      image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxob21lJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzU1MTkyMzYzfDA&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 3,
      title: "Contemporary Style",
      location: "Louisville, KY",
      material: "Vinyl",
      style: "Dutch Lap",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZXxlbnwwfHx8fDE3NTUxOTIzNjl8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 4,
      title: "Classic Charm",
      location: "Lexington, KY",
      material: "Hardie Board",
      style: "Board & Batten",
      image: "https://images.unsplash.com/photo-1503594384566-461fe158e797?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc1NTE5MjQzMXww&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 5,
      title: "Traditional Beauty",
      location: "Owensboro, KY",
      material: "LP SmartSide",
      style: "Straight Lap",
      image: "https://images.unsplash.com/photo-1591411844637-3ea008cd96de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxob21lJTIwc2lkaW5nfGVufDB8fHx8MTc1NTE5MjQzN3ww&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 6,
      title: "Modern Sophistication",
      location: "Paducah, KY",
      material: "Metal",
      style: "Straight Lap",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBob3VzZXxlbnwwfHx8fDE3NTUxOTIzNjl8MA&ixlib=rb-4.1.0&q=85"
    }
  ];

  const filteredProjects = selectedFilter === 'all' 
    ? projects 
    : projects.filter(project => 
        project.material.toLowerCase().includes(selectedFilter.toLowerCase()) ||
        project.style.toLowerCase().includes(selectedFilter.toLowerCase())
      );

  return (
    <div className="min-h-screen pt-16 bg-charcoal text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold mb-4">Project Gallery</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our portfolio of premium siding installations across Kentucky
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-12">
          <Tabs value={selectedFilter} onValueChange={setSelectedFilter} className="w-full">
            <TabsList className="grid w-full grid-cols-6 bg-charcoal-light">
              <TabsTrigger value="all" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal">All</TabsTrigger>
              <TabsTrigger value="hardie" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal">Hardie Board</TabsTrigger>
              <TabsTrigger value="vinyl" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal">Vinyl</TabsTrigger>
              <TabsTrigger value="smartside" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal">LP SmartSide</TabsTrigger>
              <TabsTrigger value="metal" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal">Metal</TabsTrigger>
              <TabsTrigger value="board" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal">Board & Batten</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="bg-charcoal-light border-gold/20 overflow-hidden hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url('${project.image}')`}}></div>
              <CardContent className="p-6">
                <h3 className="text-gold font-semibold text-lg mb-2">{project.title}</h3>
                <div className="flex items-center text-gray-400 text-sm mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {project.location}
                </div>
                <div className="text-gray-300 text-sm mb-1">Material: {project.material}</div>
                <div className="text-gray-300 text-sm mb-4">Style: {project.style}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gold mb-4">Ready for Your Project?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Get your free on-site consultation and join our portfolio of satisfied customers
            </p>
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-xl px-12 py-6">
                <Phone className="w-6 h-6 mr-3" />
                Call {PHONE} Now
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reviews Page Component
const Reviews = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      location: "Lexington, KY",
      rating: 5,
      service: "Hardie Board Installation",
      review: "Exceptional workmanship and attention to detail. Our Hardie Board siding looks incredible and the installation was flawless. The team was professional, courteous, and cleaned up beautifully each day."
    },
    {
      id: 2,
      name: "Mike D.",
      location: "Owensboro, KY",
      rating: 5,
      service: "LP SmartSide Installation",
      review: "Professional team, clean work site, and finished on time. The LP SmartSide transformation exceeded our expectations. Great communication throughout the entire process."
    },
    {
      id: 3,
      name: "Jennifer L.",
      location: "Paducah, KY",
      rating: 5,
      service: "Board & Batten Style",
      review: "Outstanding quality and service. The board and batten style looks amazing and has dramatically improved our home's curb appeal. Highly recommend Traditional Siding!"
    },
    {
      id: 4,
      name: "Robert K.",
      location: "Bowling Green, KY",
      rating: 5,
      service: "Vinyl Siding Replacement",
      review: "From quote to completion, everything was handled professionally. Our new vinyl siding looks fantastic and the warranty gives us peace of mind. Worth every penny."
    },
    {
      id: 5,
      name: "Lisa T.",
      location: "Louisville, KY",
      rating: 5,
      service: "Complete Exterior Renovation",
      review: "Traditional Siding transformed our entire home exterior. The craftsmanship is top-notch and the team went above and beyond our expectations. Five stars!"
    },
    {
      id: 6,
      name: "David W.",
      location: "Hopkinsville, KY",
      rating: 5,
      service: "Metal Siding Installation",
      review: "Modern look we wanted with the quality we needed. The metal siding installation was precise and the final result exceeded our architectural vision."
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-charcoal text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold mb-4">Customer Reviews</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            See what our satisfied customers have to say about Traditional Siding
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-charcoal-light border-gold/20">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">"{testimonial.review}"</p>
                <div className="border-t border-gold/20 pt-4">
                  <div className="text-gold font-semibold text-lg">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {testimonial.location}
                  </div>
                  <div className="text-tan text-sm mt-1">{testimonial.service}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gold mb-4">Join Our Satisfied Customers</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Experience the Traditional Siding difference - premium materials, expert installation, exceptional service
            </p>
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-xl px-12 py-6">
                <Phone className="w-6 h-6 mr-3" />
                Call {PHONE} for Your Quote
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// About Page Component
const About = () => (
  <div className="min-h-screen pt-16 bg-charcoal text-white">
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gold mb-4">About Traditional Siding</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Where Style Meets Strength - Your trusted partner in premium siding solutions
        </p>
      </div>

      {/* Company Story */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-3xl font-bold text-gold mb-6">Our Story</h2>
          <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            Traditional Siding LLC was founded on the belief that every home deserves the perfect blend of beauty and protection. We specialize in premium siding installation with an unwavering commitment to craftsmanship, quality materials, and exceptional customer service.
          </p>
          <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            Our team brings decades of combined experience in the siding industry, working exclusively with top-tier materials from trusted manufacturers like James Hardie, LP Building Solutions, and leading vinyl and metal siding producers.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Every project we undertake reflects our core values: precision, integrity, and the pursuit of excellence. From initial consultation to final cleanup, we treat your home with the respect and care we'd give our own.
          </p>
        </div>
        <div className="h-96 bg-cover bg-center rounded-lg" style={{backgroundImage: `url('https://images.unsplash.com/photo-1628624747186-a941c476b7ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxob21lJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzU1MTkyMzYzfDA&ixlib=rb-4.1.0&q=85')`}}></div>
      </div>

      {/* Values */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-gold mb-12 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-charcoal" />
            </div>
            <h3 className="text-xl font-semibold text-gold mb-3">Excellence</h3>
            <p className="text-gray-300">We strive for perfection in every detail, from material selection to final installation.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-charcoal" />
            </div>
            <h3 className="text-xl font-semibold text-gold mb-3">Integrity</h3>
            <p className="text-gray-300">Honest communication, fair pricing, and reliable service you can count on.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-charcoal" />
            </div>
            <h3 className="text-xl font-semibold text-gold mb-3">Service</h3>
            <p className="text-gray-300">Your satisfaction is our priority, from first contact through warranty support.</p>
          </div>
        </div>
      </div>

      {/* Service Area */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-gold mb-8 text-center">Serving Kentucky with Pride</h2>
        <div className="bg-charcoal-light border border-gold/20 rounded-2xl p-8">
          <p className="text-gray-300 text-lg text-center mb-6">
            We're proud to serve homeowners throughout Kentucky, bringing premium siding solutions to communities across the Commonwealth.
          </p>
          <div className="text-center">
            <span className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-lg mr-2 mb-2">Louisville</span>
            <span className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-lg mr-2 mb-2">Lexington</span>
            <span className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-lg mr-2 mb-2">Bowling Green</span>
            <span className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-lg mr-2 mb-2">Owensboro</span>
            <span className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-lg mr-2 mb-2">Paducah</span>
            <span className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-lg mr-2 mb-2">Hopkinsville</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gold mb-4">Ready to Work Together?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your siding project and how we can bring your vision to life
          </p>
          <a href={PHONE_LINK}>
            <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-xl px-12 py-6">
              <Phone className="w-6 h-6 mr-3" />
              Call {PHONE} Today
            </Button>
          </a>
        </div>
      </div>
    </div>
  </div>
);

// FAQ Page Component
const FAQ = () => {
  const faqs = [
    {
      question: "How long does a typical siding installation take?",
      answer: "Most residential siding projects take 3-7 days depending on the size of your home and complexity of the design. Weather conditions can affect timing, but we'll keep you informed throughout the process."
    },
    {
      question: "What warranties do you offer?",
      answer: "We provide comprehensive warranty coverage including manufacturer warranties (up to 30 years for Hardie Board) plus our own workmanship guarantee. All warranty details will be clearly outlined in your contract."
    },
    {
      question: "Do you handle insurance claims?",
      answer: "Yes, we work with insurance companies regularly for storm damage and other covered events. We can help document damage and work directly with your adjuster to ensure proper coverage."
    },
    {
      question: "What's the difference between Hardie Board and vinyl siding?",
      answer: "Hardie Board (fiber cement) offers superior durability, fire resistance, and longevity but requires occasional painting. Vinyl is more cost-effective, never needs painting, but may not last as long in extreme weather."
    },
    {
      question: "How do I maintain my new siding?",
      answer: "Maintenance varies by material. Vinyl requires occasional cleaning with soap and water. Hardie Board may need repainting every 10-15 years. LP SmartSide is similar to Hardie Board. We provide detailed maintenance guides for each material."
    },
    {
      question: "Can you install siding in winter?",
      answer: "Yes, we install siding year-round when weather permits. We monitor conditions carefully and will reschedule if temperatures or weather conditions aren't suitable for proper installation."
    },
    {
      question: "Do you provide free estimates?",
      answer: "Absolutely! We provide free, detailed on-site estimates. During the consultation, we'll assess your home, discuss material options, and provide a comprehensive quote with no obligation."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Yes, Traditional Siding LLC is fully licensed, bonded, and insured. We carry comprehensive liability insurance and workers' compensation coverage for your protection and peace of mind."
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-charcoal text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get answers to common questions about our siding services and installation process
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto mb-12">
          {faqs.map((faq, index) => (
            <Card key={index} className="bg-charcoal-light border-gold/20 mb-4">
              <CardContent className="p-6">
                <h3 className="text-gold font-semibold text-lg mb-3">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                <div className="mt-4 pt-4 border-t border-gold/20">
                  <a href={PHONE_LINK} className="text-gold hover:text-gold/80 transition-colors">
                    Call {PHONE} for more details →
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gold mb-4">Still Have Questions?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Our experienced team is ready to answer any questions about your siding project
            </p>
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-xl px-12 py-6">
                <Phone className="w-6 h-6 mr-3" />
                Call {PHONE} Now
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Service Areas Page Component
const ServiceAreas = () => {
  const serviceAreas = [
    { city: "Louisville", description: "Metro Louisville and surrounding Jefferson County" },
    { city: "Lexington", description: "Lexington-Fayette County and surrounding areas" },
    { city: "Bowling Green", description: "Warren County and south-central Kentucky" },
    { city: "Owensboro", description: "Daviess County and western Kentucky region" },
    { city: "Paducah", description: "McCracken County and western Kentucky" },
    { city: "Hopkinsville", description: "Christian County and surrounding areas" },
    { city: "Elizabethtown", description: "Hardin County and central Kentucky" },
    { city: "Henderson", description: "Henderson County and Ohio River region" }
  ];

  return (
    <div className="min-h-screen pt-16 bg-charcoal text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold mb-4">Service Areas</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Proudly serving homeowners throughout Kentucky with premium siding installation
          </p>
        </div>

        {/* Service Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {serviceAreas.map((area, index) => (
            <Card key={index} className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-charcoal" />
                </div>
                <h3 className="text-xl font-bold text-gold mb-2">{area.city}</h3>
                <p className="text-gray-300 mb-4">{area.description}</p>
                <a href={PHONE_LINK}>
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {PHONE}
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Commitment */}
        <div className="mb-12">
          <Card className="bg-charcoal-light border-gold/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gold mb-6 text-center">Our Service Commitment</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-charcoal" />
                  </div>
                  <h3 className="text-lg font-semibold text-gold mb-2">Timely Service</h3>
                  <p className="text-gray-300">We respect your time and provide reliable scheduling within our service areas.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-charcoal" />
                  </div>
                  <h3 className="text-lg font-semibold text-gold mb-2">Local Expertise</h3>
                  <p className="text-gray-300">Deep understanding of Kentucky climate and local building requirements.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-charcoal" />
                  </div>
                  <h3 className="text-lg font-semibold text-gold mb-2">Full Coverage</h3>
                  <p className="text-gray-300">Licensed, insured, and committed to quality workmanship in every community we serve.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Contact us today for your free on-site consultation anywhere in our Kentucky service area
            </p>
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-charcoal font-bold text-xl px-12 py-6">
                <Phone className="w-6 h-6 mr-3" />
                Call {PHONE} for Free Quote
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <div className="App bg-charcoal min-h-screen">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;