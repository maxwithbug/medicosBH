"use client"

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LazyLoadImage as Image } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { motion } from "framer-motion";

import {
  MapPin,
  Clock,
  Ambulance,
  User,
  FileText,
  Activity,
  ChevronRight,
  ArrowRight,
  Menu,
  LogOut,
} from "lucide-react";

import { Button } from "./components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";


export default function LandingPage() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Check if user is logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem("auth_token")
    setIsLoggedIn(!!token)

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogin = () => {
    // Simulate login
    localStorage.setItem("auth_token", "sample_token")
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    // Clear auth token
    localStorage.removeItem("auth_token")
    setIsLoggedIn(false)
  }

  const handleDashboardClick = () => {
    navigate("/dashboard")
  }

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header/Navigation */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-sm dark:bg-slate-950/90" : "bg-transparent"
        }`}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-600 rounded-lg blur opacity-60 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative rounded-lg bg-white dark:bg-slate-950 p-1.5">
                <Ambulance className="h-5 w-5 text-primary" />
              </div>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
              MediAssist
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link to="#features" className="text-sm font-medium hover:text-primary transition-colors relative group">
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link to="#about" className="text-sm font-medium hover:text-primary transition-colors relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link to="#contact" className="text-sm font-medium hover:text-primary transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      <AvatarImage src="/placeholder.svg?height=40&width=40&text=JD" alt="User" />
                      <AvatarFallback className="bg-primary/10 text-primary">JD</AvatarFallback>
                    </Avatar>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-950"></span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleDashboardClick} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Medical History</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <Ambulance className="mr-2 h-4 w-4" />
                    <span>My Bookings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-500 focus:text-red-500">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full px-4 hover:bg-primary/10 hover:text-primary"
                  onClick={handleLogin}
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  className="rounded-full px-4 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-md shadow-primary/20"
                  onClick={handleLogin}
                >
                  Sign Up
                </Button>
              </>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="rounded-lg bg-primary p-1.5">
                      <Ambulance className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                      MediAssist
                    </span>
                  </div>

                  <nav className="flex flex-col gap-4">
                    <SheetClose asChild>
                      <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted">
                        Home
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link to="#features" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted">
                        Features
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link to="#about" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted">
                        About
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link to="#contact" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted">
                        Contact
                      </Link>
                    </SheetClose>
                  </nav>

                  <div className="mt-auto pt-6 border-t">
                    {isLoggedIn ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 px-4">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src="/placeholder.svg?height=40&width=40&text=JD" alt="User" />
                            <AvatarFallback>JD</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">John Doe</p>
                            <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                          </div>
                        </div>
                        <SheetClose asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start gap-2"
                            onClick={handleDashboardClick}
                          >
                            <User className="h-4 w-4" />
                            Dashboard
                          </Button>
                        </SheetClose>
                        <Button
                          variant="outline"
                          className="w-full justify-start gap-2 text-red-500"
                          onClick={handleLogout}
                        >
                          <LogOut className="h-4 w-4" />
                          Log Out
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        <SheetClose asChild>
                          <Button variant="outline" className="w-full" onClick={handleLogin}>
                            Login
                          </Button>
                        </SheetClose>
                        <SheetClose asChild>
                          <Button className="w-full bg-gradient-to-r from-primary to-blue-600" onClick={handleLogin}>
                            Sign Up
                          </Button>
                        </SheetClose>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          {/* Background elements */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-[40%] -right-[60%] h-[800px] w-[800px] rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute -bottom-[40%] -left-[60%] h-[800px] w-[800px] rounded-full bg-blue-500/10 blur-3xl"></div>
            <div className="absolute top-1/4 left-1/3 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl animate-pulse"></div>
          </div>

          <div className="container px-4 md:px-6">
            <motion.div
              className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div className="flex flex-col gap-6" variants={fadeIn}>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                  </span>
                  Revolutionizing Emergency Response
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  <span className="block">Smart Ambulance</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                    Booking System
                  </span>
                </h1>
                <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
                  Fast, reliable emergency medical services at your fingertips. Track ambulances in real-time and access
                  your medical history instantly.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="rounded-full px-8 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg shadow-primary/20 group"
                    onClick={isLoggedIn ? handleDashboardClick : handleLogin}
                  >
                    {isLoggedIn ? "Go to Dashboard" : "Get Started"}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 border-primary text-primary hover:bg-primary/10"
                  >
                    Watch Demo
                  </Button>
                </div>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-10 w-10 rounded-full border-2 border-background bg-muted overflow-hidden transition-transform hover:scale-110 hover:z-10"
                      >
                        <Image
                          src={`/placeholder.svg?height=40&width=40&text=${i}`}
                          alt={`User ${i}`}
                          width={40}
                          height={40}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">2,500+</span> users already trust us
                  </div>
                </div>
              </motion.div>
              <motion.div className="relative" variants={fadeIn}>
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary to-blue-600 opacity-30 blur-xl"></div>
                <div className="relative rounded-2xl border bg-background/80 backdrop-blur-sm p-2 shadow-xl">
                  <Image
                    src="/placeholder.svg?height=600&width=600&text=App+Interface"
                    width={600}
                    height={600}
                    alt="App Interface"
                    className="w-full rounded-xl object-cover"
                  />
                  <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-4 shadow-lg dark:bg-slate-900 animate-bounce-slow">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                        <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Average Response Time</p>
                        <p className="text-2xl font-bold">8.2 min</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-6 -left-6 rounded-2xl bg-white p-4 shadow-lg dark:bg-slate-900 animate-pulse">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                        <MapPin className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Nearest Hospital</p>
                        <p className="text-xs text-muted-foreground">1.2 miles away</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y bg-white/50 backdrop-blur-sm dark:bg-slate-950/50 dark:border-slate-800">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">2500+</div>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">150+</div>
                <p className="text-sm text-muted-foreground">Ambulances</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">8.2 min</div>
                <p className="text-sm text-muted-foreground">Avg. Response Time</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center mb-12 md:mb-20">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight lg:text-5xl mb-4">
                Everything you need for <span className="text-primary">medical emergencies</span>
              </h2>
              <p className="max-w-[800px] text-muted-foreground md:text-xl/relaxed">
                Our platform provides comprehensive tools for users, medical professionals, and administrators to ensure
                quick and efficient emergency response.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="group relative overflow-hidden rounded-2xl border bg-background/80 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 dark:border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-600/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20"></div>

                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">User Access</h3>
                  <p className="mb-4 text-muted-foreground">
                    View medical history, find nearby hospitals, and book ambulances with just a few clicks.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>Medical history access</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>Hospital finder</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>One-click ambulance booking</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="group relative overflow-hidden rounded-2xl border bg-background/80 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 dark:border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-600/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20"></div>

                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Admin Controls</h3>
                  <p className="mb-4 text-muted-foreground">
                    Manage users, assign ambulances, and generate comprehensive reports for better service.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>User management</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>Ambulance assignment</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>Analytics dashboard</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="group relative overflow-hidden rounded-2xl border bg-background/80 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 dark:border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-600/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20"></div>

                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Real-Time Tracking</h3>
                  <p className="mb-4 text-muted-foreground">
                    SOS alerts, emergency dispatch, and live ambulance tracking for critical situations.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>GPS tracking</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>ETA calculations</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      <span>Emergency SOS button</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3D App Preview Section */}
        <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/20"></div>
          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center text-center mb-12 md:mb-20">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
                Interactive Experience
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight lg:text-5xl mb-4">
                Experience our <span className="text-primary">cutting-edge app</span>
              </h2>
              <p className="max-w-[800px] text-muted-foreground md:text-xl/relaxed">
                Our intuitive interface makes emergency response faster and more efficient than ever before.
              </p>
            </div>

            <div className="relative mx-auto max-w-5xl perspective">
              <div className="relative w-full aspect-[16/9] rounded-2xl bg-gradient-to-r from-primary/20 to-blue-600/20 p-1 shadow-2xl rotate-x-12 rotate-y-6 transform-gpu">
                <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/20 bg-black">
                  <Image
                    src="/placeholder.svg?height=1080&width=1920&text=App+Interface+Demo"
                    width={1920}
                    height={1080}
                    alt="App Interface Demo"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating UI Elements */}
                <div className="absolute top-[20%] -right-16 w-64 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-4 shadow-lg border border-white/20 dark:border-slate-800/50 rotate-y-12 transform-gpu">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Ambulance className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Ambulance Dispatched</p>
                      <p className="text-xs text-muted-foreground">ETA: 8 minutes</p>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-primary rounded-full animate-pulse"></div>
                  </div>
                </div>

                <div className="absolute top-[50%] -left-16 w-64 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-4 shadow-lg border border-white/20 dark:border-slate-800/50 -rotate-y-12 transform-gpu">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                      <MapPin className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium">Hospital Selected</p>
                      <p className="text-xs text-muted-foreground">City General Hospital</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Distance:</span>
                    <span className="font-medium">1.2 miles</span>
                  </div>
                </div>
              </div>

              {/* Control buttons */}
              <div className="mt-12 flex justify-center gap-4">
                <Button variant="outline" className="rounded-full">
                  <ArrowRight className="mr-2 h-4 w-4" /> Take a Tour
                </Button>
                <Button className="rounded-full bg-gradient-to-r from-primary to-blue-600">Try Demo</Button>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center mb-12 md:mb-20">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
                Simple Process
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight lg:text-5xl mb-4">
                How it <span className="text-primary">works</span>
              </h2>
              <p className="max-w-[800px] text-muted-foreground md:text-xl/relaxed">
                Our platform makes emergency response simple and efficient with just a few steps.
              </p>
            </div>

            <div className="relative">
              {/* Connection line */}
              <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/5 md:block hidden"></div>

              <div className="grid gap-12 md:gap-24">
                {/* Step 1 */}
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1">
                    <div className="relative flex flex-col items-center md:items-end">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg mb-4 relative z-10">
                        1
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Request Assistance</h3>
                      <p className="text-muted-foreground text-center md:text-right">
                        Open the app and request emergency assistance with a single tap. Choose between emergency or
                        scheduled services.
                      </p>
                    </div>
                  </div>
                  <div className="order-1 md:order-2 flex justify-center">
                    <div className="relative">
                      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary to-blue-600 opacity-30 blur"></div>
                      <div className="relative rounded-2xl border bg-background p-1 shadow-xl">
                        <Image
                          src="/placeholder.svg?height=300&width=300&text=Request+Screen"
                          width={300}
                          height={300}
                          alt="Request Screen"
                          className="w-full rounded-xl object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary to-blue-600 opacity-30 blur"></div>
                      <div className="relative rounded-2xl border bg-background p-1 shadow-xl">
                        <Image
                          src="/placeholder.svg?height=300&width=300&text=Tracking+Screen"
                          width={300}
                          height={300}
                          alt="Tracking Screen"
                          className="w-full rounded-xl object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="relative flex flex-col items-center md:items-start">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg mb-4 relative z-10">
                        2
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Track in Real-Time</h3>
                      <p className="text-muted-foreground text-center md:text-left">
                        Watch as the nearest ambulance is dispatched to your location. Track its movement in real-time
                        with accurate ETA.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1">
                    <div className="relative flex flex-col items-center md:items-end">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg mb-4 relative z-10">
                        3
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Receive Care</h3>
                      <p className="text-muted-foreground text-center md:text-right">
                        Medical professionals arrive with your medical history already accessed, providing faster and
                        more personalized care.
                      </p>
                    </div>
                  </div>
                  <div className="order-1 md:order-2 flex justify-center">
                    <div className="relative">
                      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary to-blue-600 opacity-30 blur"></div>
                      <div className="relative rounded-2xl border bg-background p-1 shadow-xl">
                        <Image
                          src="/placeholder.svg?height=300&width=300&text=Care+Screen"
                          width={300}
                          height={300}
                          alt="Care Screen"
                          className="w-full rounded-xl object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-blue-600 px-6 py-12 md:px-12 md:py-24">
              <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px] opacity-10"></div>
              <div className="relative flex flex-col items-center text-center">
                <h2 className="text-3xl font-bold tracking-tighter text-white md:text-4xl/tight lg:text-5xl mb-4">
                  Ready to experience better emergency care?
                </h2>
                <p className="max-w-[800px] text-white/80 md:text-xl/relaxed mb-8">
                  Join thousands of users who rely on our platform for their medical emergency needs. Sign up today and
                  be prepared for tomorrow.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="rounded-full px-8 bg-white text-primary hover:bg-white/90"
                    onClick={isLoggedIn ? handleDashboardClick : handleLogin}
                  >
                    {isLoggedIn ? "Go to Dashboard" : "Get Started"} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 border-white text-white hover:bg-white/10"
                  >
                    Contact Sales
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/50 backdrop-blur-sm dark:bg-slate-950/50 dark:border-slate-800">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="rounded-lg bg-primary p-1.5">
                  <Ambulance className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                  MediAssist
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Fast, reliable emergency medical services at your fingertips.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    HIPAA Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 dark:border-slate-800">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} MediAssist. All rights reserved.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                  Terms
                </a>
                <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                  Privacy
                </a>
                <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

