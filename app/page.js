'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dumbbell, Users, Trophy, Clock, MapPin, Phone, Mail } from 'lucide-react'

export default function GymLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50 border-b border-green-500/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-green-500" />
            <span className="text-2xl font-bold text-green-500">FitZone</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#hero" className="hover:text-green-500 transition">Home</a>
            <a href="#about" className="hover:text-green-500 transition">About</a>
            <a href="#training" className="hover:text-green-500 transition">Training</a>
            <a href="#coaches" className="hover:text-green-500 transition">Coaches</a>
            <a href="#contact" className="hover:text-green-500 transition">Contact</a>
          </div>
          <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold">
            Join Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5" 
            alt="Gym Hero" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Transform Your <span className="text-green-500">Body</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Achieve your fitness goals with expert trainers, state-of-the-art equipment, and personalized training programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-black font-semibold text-lg px-8 py-6">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-green-500 text-green-500 hover:bg-green-500/10 text-lg px-8 py-6">
              View Classes
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-black to-zinc-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Welcome to <span className="text-green-500">FitZone</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                For over 10 years, FitZone has been the premier fitness destination for those serious about transforming their lives. Our state-of-the-art facility combines cutting-edge equipment with expert guidance to help you achieve results you never thought possible.
              </p>
              <p className="text-gray-300 text-lg mb-8">
                Whether you're a beginner taking your first steps into fitness or an experienced athlete pushing your limits, our dedicated team is here to support your journey every step of the way.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-500 mb-2">500+</div>
                  <div className="text-gray-400">Members</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-500 mb-2">15+</div>
                  <div className="text-gray-400">Trainers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-500 mb-2">10+</div>
                  <div className="text-gray-400">Years</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f" 
                alt="Modern Gym" 
                className="rounded-lg shadow-2xl shadow-green-500/20"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-500 text-black p-6 rounded-lg">
                <Trophy className="h-12 w-12 mb-2" />
                <div className="font-bold">Award Winning</div>
                <div className="text-sm">Fitness Center</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Menu Section */}
      <section id="training" className="py-20 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-green-500">Training Programs</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choose from our diverse range of training programs designed to meet your specific fitness goals
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Strength Training */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1623428455276-c5243d302dbe" 
                  alt="Strength Training" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-500 flex items-center gap-2">
                  <Dumbbell className="h-5 w-5" />
                  Strength Training
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Build muscle mass and increase overall strength with our comprehensive weightlifting programs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    60 min sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    Personal & Group
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Cardio & Conditioning */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1548690312-e3b507d8c110" 
                  alt="Cardio Training" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-500 flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Cardio & Conditioning
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Improve endurance and cardiovascular health with high-intensity interval training
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    45 min sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    Group Classes
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Functional Training */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1573858129122-33bdb25d6950" 
                  alt="Functional Training" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-500 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Functional Training
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Enhance everyday movements and prevent injuries with functional fitness exercises
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    50 min sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    Small Groups
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* CrossFit */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/7671467/pexels-photo-7671467.jpeg" 
                  alt="CrossFit" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-500 flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  CrossFit
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Push your limits with our intense CrossFit workouts combining strength and cardio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    60 min sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    Group Classes
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Yoga & Flexibility */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/8874366/pexels-photo-8874366.jpeg" 
                  alt="Yoga" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-500 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Yoga & Flexibility
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Improve flexibility, balance, and mindfulness through yoga and stretching sessions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    60 min sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    All Levels
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Personal Training */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1550345332-09e3ac987658" 
                  alt="Personal Training" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-500 flex items-center gap-2">
                  <Dumbbell className="h-5 w-5" />
                  Personal Training
                </CardTitle>
                <CardDescription className="text-gray-400">
                  One-on-one coaching tailored to your specific goals and fitness level
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    Flexible timing
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    1-on-1 Training
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section id="coaches" className="py-20 bg-gradient-to-b from-zinc-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="text-green-500">Expert Coaches</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our certified trainers are dedicated to helping you achieve your fitness goals
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Coach 1 */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1550345332-09e3ac987658" 
                  alt="Coach Sarah" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">Sarah Johnson</h3>
                  <p className="text-green-500 font-semibold mb-2">Head Trainer</p>
                  <p className="text-gray-300 text-sm">10+ years experience in strength & conditioning</p>
                </div>
              </div>
            </Card>

            {/* Coach 2 */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5" 
                  alt="Coach Mike" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">Mike Rodriguez</h3>
                  <p className="text-green-500 font-semibold mb-2">CrossFit Specialist</p>
                  <p className="text-gray-300 text-sm">8 years experience in functional fitness</p>
                </div>
              </div>
            </Card>

            {/* Coach 3 */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/8874366/pexels-photo-8874366.jpeg" 
                  alt="Coach Emily" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">Emily Chen</h3>
                  <p className="text-green-500 font-semibold mb-2">Yoga Instructor</p>
                  <p className="text-gray-300 text-sm">12 years experience in yoga & mindfulness</p>
                </div>
              </div>
            </Card>

            {/* Coach 4 */}
            <Card className="bg-black border-green-500/20 hover:border-green-500 transition overflow-hidden group">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1548690312-e3b507d8c110" 
                  alt="Coach Alex" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">Alex Turner</h3>
                  <p className="text-green-500 font-semibold mb-2">Cardio Coach</p>
                  <p className="text-gray-300 text-sm">7 years experience in HIIT & endurance</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Address/Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Visit <span className="text-green-500">Our Gym</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Come experience FitZone for yourself. Our facility is equipped with everything you need to reach your fitness goals.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Address</h3>
                    <p className="text-gray-400">123 Fitness Avenue<br />Downtown District<br />New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/10 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <p className="text-gray-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/10 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-gray-400">info@fitzonegym.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/10 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Opening Hours</h3>
                    <p className="text-gray-400">
                      Monday - Friday: 5:00 AM - 11:00 PM<br />
                      Saturday - Sunday: 7:00 AM - 9:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-zinc-900 rounded-lg p-8 border border-green-500/20">
              <h3 className="text-2xl font-bold mb-6">Ready to Start?</h3>
              <p className="text-gray-300 mb-6">
                Join FitZone today and get your first week FREE! No commitment required.
              </p>
              <div className="space-y-4">
                <div className="bg-black p-6 rounded-lg border border-green-500/20">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Basic Membership</span>
                    <span className="text-green-500 font-bold text-xl">$49/mo</span>
                  </div>
                  <p className="text-gray-400 text-sm">Access to gym equipment & facilities</p>
                </div>
                <div className="bg-black p-6 rounded-lg border border-green-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Premium Membership</span>
                    <span className="text-green-500 font-bold text-xl">$99/mo</span>
                  </div>
                  <p className="text-gray-400 text-sm">All classes + personal training sessions</p>
                </div>
                <Button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 text-lg">
                  Get Started Today
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-green-500/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Dumbbell className="h-8 w-8 text-green-500" />
                <span className="text-2xl font-bold text-green-500">FitZone</span>
              </div>
              <p className="text-gray-400">
                Transform your body, transform your life. Join the FitZone family today.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-green-500">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-green-500 transition">About Us</a></li>
                <li><a href="#training" className="hover:text-green-500 transition">Programs</a></li>
                <li><a href="#coaches" className="hover:text-green-500 transition">Coaches</a></li>
                <li><a href="#contact" className="hover:text-green-500 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-green-500">Programs</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-500 transition">Strength Training</a></li>
                <li><a href="#" className="hover:text-green-500 transition">Cardio</a></li>
                <li><a href="#" className="hover:text-green-500 transition">CrossFit</a></li>
                <li><a href="#" className="hover:text-green-500 transition">Yoga</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-green-500">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-500 transition">Facebook</a></li>
                <li><a href="#" className="hover:text-green-500 transition">Instagram</a></li>
                <li><a href="#" className="hover:text-green-500 transition">Twitter</a></li>
                <li><a href="#" className="hover:text-green-500 transition">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-green-500/20 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FitZone Gym. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}