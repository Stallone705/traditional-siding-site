import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import { Phone, Menu, X, ChevronDown, MapPin, Clock, Shield, Award, Users, CheckCircle, Grid, Filter } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

const PHONE = '270-405-3852';
const PHONE_LINK = 'tel:2704053852';

// Uploaded Images
const UPLOADED_IMAGES = {
  img1: 'https://customer-assets.emergentagent.com/job_modern-facades-1/artifacts/zlhs4qf0_IMG_1527.jpeg',
  img2: 'https://customer-assets.emergentagent.com/job_modern-facades-1/artifacts/3e51pfsz_IMG_1333.jpeg',
  img3: 'https://customer-assets.emergentagent.com/job_modern-facades-1/artifacts/2iazdgu5_IMG_1620.jpeg',
  img4: 'https://customer-assets.emergentagent.com/job_modern-facades-1/artifacts/7nwr77mp_IMG_1595.jpeg',
  img5: 'https://customer-assets.emergentagent.com/job_modern-facades-1/artifacts/g82evya4_IMG_1599.jpeg'
};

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
                        <li><Link to="/services/hardie-board" className="text-white hover:text-gold transition-colors text-sm">Hardie Board</Link></li>
                        <li><Link to="/services/vinyl" className="text-white hover:text-gold transition-colors text-sm">Vinyl</Link></li>
                        <li><Link to="/services/lp-smartside" className="text-white hover:text-gold transition-colors text-sm">LP SmartSide</Link></li>
                        <li><Link to="/services/metal" className="text-white hover:text-gold transition-colors text-sm">Metal</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-gold font-semibold mb-3">By Style</h3>
                      <ul className="space-y-2">
                        <li><Link to="/services/board-batten" className="text-white hover:text-gold transition-colors text-sm">Board & Batten</Link></li>
                        <li><Link to="/services/dutch-lap" className="text-white hover:text-gold transition-colors text-sm">Dutch Lap</Link></li>
                        <li><Link to="/services/straight-lap" className="text-white hover:text-gold transition-colors text-sm">Straight Lap</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/gallery" className="text-white hover:text-gold transition-colors">Gallery</Link>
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
            backgroundImage: `linear-gradient(rgba(26, 26, 26, 0.6), rgba(26, 26, 26, 0.4)), url('${UPLOADED_IMAGES.img1}')`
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
            {/* Material Cards - Using neutral placeholders until real images */}
            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gold text-sm">Photo coming soon</span>
                </div>
                <CardTitle className="text-gold">Hardie Board</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Fiber cement siding that combines beauty with exceptional durability and fire resistance.</p>
                <Link to="/services/hardie-board">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gold text-sm">Photo coming soon</span>
                </div>
                <CardTitle className="text-gold">Vinyl Siding</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Low-maintenance, cost-effective solution with excellent weather resistance and color retention.</p>
                <Link to="/services/vinyl">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gold text-sm">Photo coming soon</span>
                </div>
                <CardTitle className="text-gold">LP SmartSide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Engineered wood siding with advanced treatments for superior protection and authentic wood look.</p>
                <Link to="/services/lp-smartside">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105">
              <CardHeader>
                <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gold text-sm">Photo coming soon</span>
                </div>
                <CardTitle className="text-gold">Metal Siding</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Modern, sleek option with exceptional longevity and contemporary architectural appeal.</p>
                <Link to="/services/metal">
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

      {/* 3D Visualizer Section */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gold mb-4">Design Your Siding</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Try colors and styles in our 3D Visualizer
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-charcoal-light border border-gold/20 rounded-2xl overflow-hidden">
              <iframe
                src="/api/visualizer/proxy"
                width="100%"
                height="600"
                className="border-0"
                title="3D Siding Visualizer"
              />
            </div>
            <p className="text-center text-gray-400 text-sm mt-4">
              If the visualizer doesn't load, please call <a href={PHONE_LINK} className="text-gold hover:text-gold/80">{PHONE}</a> to discuss your project.
            </p>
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

// Services Landing Page Component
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/services/hardie-board">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gold mb-4">Hardie Board</h3>
                  <p className="text-gray-300 mb-4">Fiber cement siding combining beauty with superior durability and fire resistance.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/services/vinyl">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gold mb-4">Vinyl Siding</h3>
                  <p className="text-gray-300 mb-4">Cost-effective solution with excellent weather resistance and color retention.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/services/lp-smartside">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gold mb-4">LP SmartSide</h3>
                  <p className="text-gray-300 mb-4">Engineered wood siding with advanced treatments and authentic wood appearance.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/services/metal">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gold mb-4">Metal Siding</h3>
                  <p className="text-gray-300 mb-4">Modern, sleek option with exceptional longevity and contemporary appeal.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* By Style Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gold mb-12 text-center">By Style</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/services/board-batten">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-xl font-bold text-gold mb-4">Board & Batten</h3>
                  <p className="text-gray-300 mb-4">Vertical siding style creating strong architectural lines and visual height.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/services/dutch-lap">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-xl font-bold text-gold mb-4">Dutch Lap</h3>
                  <p className="text-gray-300 mb-4">Classic horizontal style with distinctive shadow lines adding depth and character.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/services/straight-lap">
              <Card className="bg-charcoal-light border-gold/20 hover:border-gold/40 transition-all hover:transform hover:scale-105 h-full">
                <CardContent className="p-8 text-center">
                  <div className="h-32 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-gold">Photo coming soon</span>
                  </div>
                  <h3 className="text-xl font-bold text-gold mb-4">Straight Lap</h3>
                  <p className="text-gray-300 mb-4">Clean, horizontal lines creating timeless, sophisticated appearance.</p>
                  <Button className="bg-gold hover:bg-gold/90 text-charcoal font-bold">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center">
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

// Generic Service Page Component
const ServicePage = ({ title, type, description, benefits, images = [] }) => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center text-center text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(26, 26, 26, 0.7), rgba(26, 26, 26, 0.5)), url('${images[0] || UPLOADED_IMAGES.img1}')`
          }}
        ></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gold">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            {description}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        {/* Benefits Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gold mb-12 text-center">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-charcoal-light border-gold/20">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-6 h-6 text-charcoal" />
                  </div>
                  <h3 className="text-lg font-semibold text-gold mb-2">{benefit.title}</h3>
                  <p className="text-gray-300">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Image Gallery Strip */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gold mb-12 text-center">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {images.length > 0 ? (
              images.map((image, index) => (
                <div key={index} className="h-64 bg-cover bg-center rounded-lg border border-gold/20" style={{backgroundImage: `url('${image}')`}}></div>
              ))
            ) : (
              [...Array(3)].map((_, index) => (
                <div key={index} className="h-64 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center">
                  <span className="text-gold">Photo coming soon</span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <div className="bg-gold/10 border border-gold/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gold mb-4">Ready for Your {title} Project?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Get your free on-site consultation and professional installation quote today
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

// Individual Service Pages
const HardieBoardPage = () => (
  <ServicePage
    title="Hardie Board"
    type="material"
    description="Premium fiber cement siding combining beauty with exceptional durability and fire resistance"
    benefits={[
      { title: "Fire Resistant", description: "Superior fire protection for your home and family safety" },
      { title: "30-Year Warranty", description: "Comprehensive manufacturer warranty coverage" },
      { title: "Low Maintenance", description: "Minimal upkeep required compared to other materials" },
      { title: "Weather Resistant", description: "Withstands extreme weather conditions and temperature changes" },
      { title: "Pest Proof", description: "Resistant to insects, rot, and other common siding problems" },
      { title: "Color Retention", description: "Maintains appearance and color for decades" }
    ]}
    images={[UPLOADED_IMAGES.img2, UPLOADED_IMAGES.img3]}
  />
);

const VinylPage = () => (
  <ServicePage
    title="Vinyl Siding"
    type="material"
    description="Cost-effective solution with excellent weather resistance and color retention"
    benefits={[
      { title: "Excellent Value", description: "Outstanding durability and appearance at an affordable price point" },
      { title: "Fade Resistant", description: "Advanced color technology maintains vibrant appearance" },
      { title: "Energy Efficient", description: "Insulated options available for improved home efficiency" },
      { title: "Easy Maintenance", description: "Simple cleaning with soap and water keeps it looking new" },
      { title: "Weather Durable", description: "Engineered to withstand harsh weather conditions" },
      { title: "Variety of Styles", description: "Available in numerous colors and textures" }
    ]}
    images={[UPLOADED_IMAGES.img4]}
  />
);

const LPSmartSidePage = () => (
  <ServicePage
    title="LP SmartSide"
    type="material"
    description="Engineered wood siding with advanced treatments for superior protection and authentic wood appearance"
    benefits={[
      { title: "Authentic Wood Look", description: "Real wood grain texture and natural appearance" },
      { title: "Advanced Protection", description: "Engineered treatments for moisture and pest resistance" },
      { title: "5/50 Warranty", description: "5-year limited warranty against manufacturing defects" },
      { title: "Paintable", description: "Can be painted or stained to match your design vision" },
      { title: "Sustainable", description: "Made from renewable wood resources with responsible forestry" },
      { title: "Versatile Styles", description: "Available in multiple profiles and textures" }
    ]}
    images={[UPLOADED_IMAGES.img5]}
  />
);

const MetalPage = () => (
  <ServicePage
    title="Metal Siding"
    type="material"
    description="Modern, sleek option with exceptional longevity and contemporary architectural appeal"
    benefits={[
      { title: "Exceptional Longevity", description: "Decades of performance with minimal maintenance required" },
      { title: "Modern Appeal", description: "Contemporary architectural style for forward-thinking designs" },
      { title: "Fire Resistant", description: "Superior fire protection and safety performance" },
      { title: "Eco-Friendly", description: "Recyclable material with sustainable manufacturing" },
      { title: "Low Maintenance", description: "Minimal upkeep required over the product lifetime" },
      { title: "Weather Durable", description: "Excellent performance in all weather conditions" }
    ]}
    images={[]}
  />
);

const BoardBattenPage = () => (
  <ServicePage
    title="Board & Batten"
    type="style"
    description="Vertical siding style creating strong architectural lines and adding visual height to your home"
    benefits={[
      { title: "Vertical Emphasis", description: "Creates the illusion of height and strong architectural lines" },
      { title: "Traditional Appeal", description: "Classic farmhouse and rustic architectural style" },
      { title: "Material Versatile", description: "Works beautifully with all siding material types" },
      { title: "Visual Interest", description: "Adds texture and dimension to your home's exterior" },
      { title: "Timeless Style", description: "Classic design that never goes out of fashion" },
      { title: "Architectural Accent", description: "Perfect for accent walls and design highlights" }
    ]}
    images={[]}
  />
);

const DutchLapPage = () => (
  <ServicePage
    title="Dutch Lap"
    type="style"
    description="Classic horizontal style with distinctive shadow lines adding depth and character to your home"
    benefits={[
      { title: "Distinctive Shadow Lines", description: "Creates beautiful depth and visual interest" },
      { title: "Classic American Style", description: "Traditional profile used in American architecture" },
      { title: "Enhanced Curb Appeal", description: "Adds sophisticated character to any home style" },
      { title: "Light Play", description: "Shadow lines create dynamic appearance throughout the day" },
      { title: "Versatile Design", description: "Complements both traditional and contemporary homes" },
      { title: "Professional Installation", description: "Requires expert installation for optimal appearance" }
    ]}
    images={[]}
  />
);

const StraightLapPage = () => (
  <ServicePage
    title="Straight Lap"
    type="style"
    description="Clean, horizontal lines creating a timeless, sophisticated appearance suitable for any architectural style"
    benefits={[
      { title: "Clean Lines", description: "Sophisticated, uncluttered appearance for modern appeal" },
      { title: "Timeless Appeal", description: "Classic style that works with any architectural design" },
      { title: "Suits Any Architecture", description: "Complements traditional, contemporary, and transitional homes" },
      { title: "Professional Appearance", description: "Clean, finished look that enhances property value" },
      { title: "Easy Installation", description: "Straightforward installation process for quality results" },
      { title: "Maintenance Friendly", description: "Simple profile makes cleaning and maintenance easier" }
    ]}
    images={[]}
  />
);

// Gallery Page Component with Masonry Layout
const Gallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);
  
  const galleryImages = [
    UPLOADED_IMAGES.img1,
    UPLOADED_IMAGES.img2,
    UPLOADED_IMAGES.img3,
    UPLOADED_IMAGES.img4,
    UPLOADED_IMAGES.img5
  ];

  return (
    <div className="min-h-screen pt-16 bg-charcoal text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold mb-4">Project Gallery</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our portfolio of premium siding installations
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

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="break-inside-avoid">
              <img
                src={image}
                alt={`Project ${index + 1}`}
                className="w-full rounded-lg cursor-pointer hover:opacity-80 transition-opacity border border-gold/20"
                onClick={() => setLightboxImage(image)}
              />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxImage && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            onClick={() => setLightboxImage(null)}
          >
            <img
              src={lightboxImage}
              alt="Gallery Image"
              className="max-w-full max-h-full object-contain"
            />
            <button
              className="absolute top-4 right-4 text-white text-2xl hover:text-gold"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16">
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

// About Page Component (Updated with uploaded image)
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
        <div className="h-96 bg-cover bg-center rounded-lg border border-gold/20" style={{backgroundImage: `url('${UPLOADED_IMAGES.img2}')`}}></div>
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
          <Route path="/services/hardie-board" element={<HardieBoardPage />} />
          <Route path="/services/vinyl" element={<VinylPage />} />
          <Route path="/services/lp-smartside" element={<LPSmartSidePage />} />
          <Route path="/services/metal" element={<MetalPage />} />
          <Route path="/services/board-batten" element={<BoardBattenPage />} />
          <Route path="/services/dutch-lap" element={<DutchLapPage />} />
          <Route path="/services/straight-lap" element={<StraightLapPage />} />
          <Route path="/gallery" element={<Gallery />} />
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