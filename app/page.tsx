"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Mail,
  Youtube,
  Instagram,
  Linkedin,
  MessageCircle,
  Search,
  Users,
  Clock,
  Video,
  UserCheck,
  Bot,
  Rocket,
  Play,
} from "lucide-react"

export default function Page() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeSearchExample, setActiveSearchExample] = useState(0)

  const heroRef = useRef<HTMLDivElement>(null)
  const mentorshipRef = useRef<HTMLDivElement>(null)
  const customizedRef = useRef<HTMLDivElement>(null)
  const freeContentRef = useRef<HTMLDivElement>(null)
  const socialProofRef = useRef<HTMLDivElement>(null)
  const bootcampsRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
          entry.target.classList.remove("animate-out")
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    const sections = [heroRef, mentorshipRef, customizedRef, freeContentRef, socialProofRef, bootcampsRef, footerRef]
    sections.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current)
      }
    })

    return () => observer.disconnect()
  }, [])

  // Cycle through search examples
  const searchExamples = [
    "Build an AI chatbot",
    "Create a YouTube automation",
    "Set up OpenCLAW agent",
    "Automate sales leads",
    "Build an AI website",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSearchExample((prev) => (prev + 1) % searchExamples.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const testimonials = [
    {
      text: "Maneesh from Hyderabad learned n8n automation in a single mentorship session. The step-by-step guidance was incredible!",
      author: "Maneesh",
      role: "n8n Automation Learner",
      platform: "twitter",
    },
    {
      text: "VybeSchool's Telugu explanations made AI so simple and relatable. I built my first chatbot in just one week!",
      author: "Ananya",
      role: "Class 10 Student",
      platform: "twitter",
    },
    {
      text: "The 1:1 mentorship changed everything. I got personalized guidance on building AI agents for my business.",
      author: "Rohit",
      role: "B.Tech CSE",
      platform: "threads",
    },
    {
      text: "Prompt engineering was a mystery before, but now I can talk to AI tools like a pro thanks to VybeSchool!",
      author: "Sindhu",
      role: "MBA Student",
      platform: "twitter",
    },
    {
      text: "The Voice AI Agents session helped me create a customer support bot for my family business. Amazing!",
      author: "Mahesh",
      role: "Entrepreneur",
      platform: "threads",
    },
    {
      text: "Learning in my native Telugu made AI less scary and more exciting. I now help my juniors with AI projects.",
      author: "Kiran",
      role: "Intermediate Student",
      platform: "twitter",
    },
    {
      text: "The practical projects, like integrating payment gateways and GitHub, made me feel industry-ready.",
      author: "Sravani",
      role: "MCA Student",
      platform: "threads",
    },
    {
      text: "Thanks to VybeSchool, I am now confident enough to apply AI in my college hackathons!",
      author: "Arjun",
      role: "Engineering Student",
      platform: "threads",
    },
  ]

  const bootcamps = [
    {
      title: "VIBE CODING BOOTCAMP",
      description: "Learn to build full-stack AI-powered applications from scratch using modern tools and frameworks.",
      color: "#4285F4",
      icon: <Rocket className="w-8 h-8 text-white" />,
      features: ["Full-stack AI apps", "Modern frameworks", "Deploy to production", "Portfolio projects"],
    },
    {
      title: "AI ENGINEERING BOOTCAMP",
      description: "Master AI engineering — from Python fundamentals to LLMs, RAG pipelines, and AI agent deployment.",
      color: "#FF4757",
      icon: <Bot className="w-8 h-8 text-white" />,
      features: ["Python for AI", "LLMs & Transformers", "RAG pipelines", "Agent deployment"],
    },
    {
      title: "GEN AI FILMMAKING BOOTCAMP",
      description: "Create cinematic AI-generated content — from scripts to visuals to voice using cutting-edge generative AI.",
      color: "#9B59B6",
      icon: <Video className="w-8 h-8 text-white" />,
      features: ["AI video generation", "Script writing with AI", "Voice synthesis", "Visual storytelling"],
    },
  ]


  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const getVisibleTestimonials = () => {
    const visible = []
    for (let i = 0; i < 4; i++) {
      visible.push(testimonials[(currentTestimonial + i) % testimonials.length])
    }
    return visible
  }

  return (
    <>
      <style jsx global>{`
        .scroll-section {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .scroll-section.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes typewriter {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .search-example-animate {
          animation: typewriter 0.4s ease-out forwards;
        }
      `}</style>

      <main className="min-h-screen" style={{ backgroundColor: "#FFD700" }}>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1 — HERO
        ═══════════════════════════════════════════════════════════════ */}
        <section ref={heroRef} className="scroll-section px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              {/* Left — Content */}
              <div className="order-2 md:order-1">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-loose text-black mb-4">
                  LEARN AI IN{" "}
                  <span
                    className="px-2 py-0.5 border-3 border-black shadow-[4px_4px_0_0_#000] inline-block rounded-lg"
                    style={{ backgroundColor: "#4285F4", color: "white" }}
                  >
                    TELUGU
                  </span>
                  <span className="inline-block ml-1 mr-1">,</span>
                  {" "}
                  <span
                    className="px-2 py-0.5 border-3 border-black shadow-[4px_4px_0_0_#000] inline-block rounded-lg mt-3"
                    style={{ backgroundColor: "#FF8C00", color: "white" }}
                  >
                    HINDI
                  </span>{" "}
                  &amp;{" "}
                  <span
                    className="px-2 py-0.5 border-3 border-black shadow-[4px_4px_0_0_#000] inline-block rounded-lg mt-3"
                    style={{ backgroundColor: "#2ECC71", color: "white" }}
                  >
                    ENGLISH
                  </span>
                </h1>

                <p className="text-lg md:text-xl font-bold text-black mb-8 max-w-xl leading-relaxed">
                  Learn AI tools, automation, and real-world AI skills through recordings, live classes, and 1:1 mentorship.
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {[
                    { text: "Learn AI from real builders", icon: <UserCheck className="w-5 h-5" /> },
                    { text: "Telugu recordings available", icon: <Play className="w-5 h-5" /> },
                    { text: "Live mentorship anytime", icon: <Clock className="w-5 h-5" /> },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-4 py-2 bg-white border-3 border-black shadow-[3px_3px_0_0_#000] rounded-lg font-bold text-black text-sm"
                    >
                      {item.icon}
                      {item.text}
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#learn-free"
                    className="w-full sm:w-auto px-8 py-4 text-xl font-black border-4 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all flex items-center justify-center gap-2 rounded-xl cursor-pointer"
                    style={{ backgroundColor: "#4285F4", color: "white" }}
                  >
                    START LEARNING AI →
                  </a>
                  <Link href="/hire-mentor">
                    <button
                      className="w-full sm:w-auto px-8 py-4 text-xl font-black border-4 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all flex items-center justify-center gap-2 rounded-xl cursor-pointer"
                      style={{ backgroundColor: "#000", color: "#FFD700" }}
                    >
                      HIRE A MENTOR →
                    </button>
                  </Link>
                </div>
              </div>

              {/* Right — Hero Visual */}
              <div className="order-1 md:order-2">
                <div className="relative">
                  <div
                    className="aspect-video border-4 border-black shadow-[8px_8px_0_0_#000] relative overflow-hidden rounded-xl"
                    style={{ backgroundColor: "#2C3E50" }}
                  >
                    <video
                      className="w-full h-full object-cover rounded-xl"
                      controls
                      playsInline
                      preload="metadata"
                      width="100%"
                      height="auto"
                    >
                      <source src="/WHAT IS VYBESCHOOL VIDEO.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  {/* Badge */}
                  <div
                    className="absolute -top-4 -right-4 px-4 py-2 border-4 border-black shadow-[4px_4px_0_0_#000] rounded-lg font-black text-white text-sm"
                    style={{ backgroundColor: "#FF4757" }}
                  >
                    30k+ LEARNERS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 2 — 1:1 MENTORSHIP PROGRAM
        ═══════════════════════════════════════════════════════════════ */}
        <section
          id="mentorship"
          ref={mentorshipRef}
          className="scroll-section px-4 md:px-6 py-16 md:py-24"
          style={{ backgroundColor: "white" }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2
                className="text-2xl md:text-5xl font-black px-6 py-3 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block mb-6 rounded-lg"
                style={{ backgroundColor: "#000", color: "white" }}
              >
                LEARN ANY AI TOOL WITH A MENTOR
              </h2>
              <p className="text-xl md:text-2xl font-black text-black">
                — INSTANTLY
              </p>
            </div>

            {/* 3-Step Flow */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  step: "01",
                  title: "CHOOSE WHAT YOU WANT TO LEARN",
                  description: "Build AI chatbots, automate your work, create AI videos, earn with AI, or design stunning AI art — pick your goal.",
                  color: "#4285F4",
                  icon: <Search className="w-10 h-10 text-white" />,
                },
                {
                  step: "02",
                  title: "PICK YOUR TIME SLOT",
                  description: "Select available time and confirm your session.",
                  color: "#FFD700",
                  icon: <Clock className="w-10 h-10 text-black" />,
                },
                {
                  step: "03",
                  title: "LEARN LIVE WITH A MENTOR",
                  description: "Join a live session and learn step-by-step.",
                  color: "#2ECC71",
                  icon: <Video className="w-10 h-10 text-white" />,
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  {/* Connector line for desktop */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-black z-10" />
                  )}
                  <div
                    className="p-8 border-4 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all rounded-xl h-full"
                    style={{ backgroundColor: item.color }}
                  >
                    {/* Step Number */}
                    <div
                      className="w-14 h-14 border-4 border-black shadow-[3px_3px_0_0_#000] rounded-full flex items-center justify-center mb-6"
                      style={{ backgroundColor: "white" }}
                    >
                      <span className="text-xl font-black text-black">{item.step}</span>
                    </div>
                    {/* Icon */}
                    <div className="mb-4">{item.icon}</div>
                    <h3
                      className="text-xl font-black mb-3"
                      style={{ color: item.step === "02" ? "#000" : "#fff" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-base font-bold"
                      style={{ color: item.step === "02" ? "#000" : "rgba(255,255,255,0.9)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <Link href="/hire-mentor">
                <button
                  className="px-10 py-5 text-xl font-black border-4 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all rounded-xl cursor-pointer"
                  style={{ backgroundColor: "#000", color: "#FFD700" }}
                >
                  HIRE A MENTOR →
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 3 — CUSTOMIZED AI LEARNING
        ═══════════════════════════════════════════════════════════════ */}
        <section
          id="customized-learning"
          ref={customizedRef}
          className="scroll-section px-4 md:px-6 py-16 md:py-24"
          style={{ backgroundColor: "#F8F9FA" }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2
                className="text-2xl md:text-5xl font-black px-6 py-3 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block mb-6 rounded-lg"
                style={{ backgroundColor: "#9B59B6", color: "white" }}
              >
                TELL US WHAT YOU WANT TO BUILD WITH AI
              </h2>
            </div>

            {/* Dynamic Search Bar */}
            <div className="max-w-2xl mx-auto mb-16">
              <div className="relative border-4 border-black shadow-[6px_6px_0_0_#000] rounded-xl bg-white overflow-hidden">
                <div className="flex items-center p-4 md:p-5">
                  <Search className="w-6 h-6 text-gray-400 mr-4 flex-shrink-0" />
                  <div className="flex-1">
                    <div key={activeSearchExample} className="search-example-animate text-lg md:text-xl font-bold text-gray-500">
                      {searchExamples[activeSearchExample]}
                    </div>
                  </div>
                  <button
                    className="px-4 py-2 font-black text-sm border-3 border-black shadow-[3px_3px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] transition-all rounded-lg"
                    style={{ backgroundColor: "#4285F4", color: "white" }}
                  >
                    SEARCH
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                {searchExamples.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSearchExample(i)}
                    className={`px-3 py-1 text-sm font-bold border-2 border-black rounded-lg transition-all cursor-pointer ${i === activeSearchExample
                      ? "bg-black text-white shadow-[2px_2px_0_0_#4285F4]"
                      : "bg-white text-black hover:bg-gray-100"
                      }`}
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {/* Outcome Two-Column List */}
            <div className="border-4 border-black shadow-[8px_8px_0_0_#000] rounded-2xl bg-white overflow-hidden">
              <div
                className="px-6 py-4 border-b-4 border-black"
                style={{ backgroundColor: "#FFD700" }}
              >
                <p className="text-sm font-black text-black uppercase tracking-widest">
                  WHAT YOU CAN BUILD WITH AI
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-1 pt-5 pb-6 px-6">

                {/* Left Column */}
                <ul className="space-y-1">
                  {[
                    "Turn website visitors into qualified sales leads automatically",
                    "Generate personalized cold emails for outreach campaigns",
                    "Build a tool that summarizes long research papers instantly",
                    "Create an AI assistant that organizes your meeting notes",
                    "Build a system that replies to customer FAQs automatically",
                  ].map((line, i) => (
                    <li
                      key={i}
                      className="group flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-yellow-50 transition-colors cursor-default"
                    >
                      <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-black" />
                      <span className="text-sm md:text-base font-bold text-black group-hover:text-blue-700 transition-colors leading-snug">
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Right Column */}
                <ul className="space-y-1">
                  {[
                    "Generate high-converting product descriptions for ecommerce",
                    "Build a tool that turns blogs into social media posts",
                    "Create an AI assistant that drafts business proposals",
                    "Automate lead qualification from website contact forms",
                    "Build a research agent that gathers market insights daily",
                  ].map((line, i) => (
                    <li
                      key={i}
                      className="group flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-yellow-50 transition-colors cursor-default"
                    >
                      <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-black" />
                      <span className="text-sm md:text-base font-bold text-black group-hover:text-green-700 transition-colors leading-snug">
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-6 text-center">
              <a
                href="https://wa.me/916301962520"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 text-lg font-black border-4 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] hover:-translate-y-0.5 transition-all rounded-xl cursor-pointer"
                style={{ backgroundColor: "#000", color: "#FFD700" }}
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.85L0 24l6.335-1.51A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.667-.5-5.2-1.373l-.372-.22-3.762.897.945-3.667-.242-.388A9.954 9.954 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                LET'S BUILD →
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 4 — FREE LEARNING CONTENT
        ═══════════════════════════════════════════════════════════════ */}
        <section
          id="learn-free"
          ref={freeContentRef}
          className="scroll-section px-4 md:px-6 py-16 md:py-24"
          style={{ backgroundColor: "white" }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2
                className="text-2xl md:text-5xl font-black px-6 py-3 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block mb-6 rounded-lg"
                style={{ backgroundColor: "#2ECC71", color: "white" }}
              >
                LEARN AI FOR FREE
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* YouTube Card */}
              <div className="border-4 border-black shadow-[8px_8px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] transition-all rounded-xl overflow-hidden bg-white">
                <div
                  className="p-6 flex items-center justify-center"
                  style={{ backgroundColor: "#FF0000" }}
                >
                  <Youtube className="w-16 h-16 text-white" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-black mb-3">YOUTUBE LEARNING</h3>
                  <p className="text-base font-bold text-gray-600 mb-6 leading-relaxed">
                    Watch AI tutorials, project walkthroughs, and tool breakdowns on our YouTube channel — completely free.
                  </p>
                  <a
                    href="https://www.youtube.com/@Vybeschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 text-lg font-black border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all rounded-lg cursor-pointer"
                    style={{ backgroundColor: "#FF0000", color: "white" }}
                  >
                    WATCH NOW →
                  </a>
                </div>
              </div>

              {/* Instagram Card */}
              <div className="border-4 border-black shadow-[8px_8px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] transition-all rounded-xl overflow-hidden bg-white">
                <div
                  className="p-6 flex items-center justify-center"
                  style={{ backgroundColor: "#E4405F" }}
                >
                  <Instagram className="w-16 h-16 text-white" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-black mb-3">INSTAGRAM</h3>
                  <p className="text-base font-bold text-gray-600 mb-6 leading-relaxed">
                    AI updates in Telugu 24/7. Learn AI in Telugu and apply in your life — follow @lumi.ai_ for daily content.
                  </p>
                  <a
                    href="https://www.instagram.com/lumi.ai_/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 text-lg font-black border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all rounded-lg cursor-pointer"
                    style={{ backgroundColor: "#E4405F", color: "white" }}
                  >
                    FOLLOW US →
                  </a>
                </div>
              </div>

              {/* Discord Card */}
              <div className="border-4 border-black shadow-[8px_8px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] transition-all rounded-xl overflow-hidden bg-white">
                <div
                  className="p-6 flex items-center justify-center"
                  style={{ backgroundColor: "#5865F2" }}
                >
                  <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-black mb-3">DISCORD</h3>
                  <p className="text-base font-bold text-gray-600 mb-6 leading-relaxed">
                    Join our Discord server for real-time discussions, AI project showcases, and direct access to mentors.
                  </p>
                  <a
                    href="https://discord.gg/ZrsTvPGa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 text-lg font-black border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all rounded-lg cursor-pointer"
                    style={{ backgroundColor: "#5865F2", color: "white" }}
                  >
                    JOIN DISCORD →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 5 — SOCIAL PROOF
        ═══════════════════════════════════════════════════════════════ */}
        <section
          ref={socialProofRef}
          className="scroll-section px-4 md:px-6 py-16 md:py-24"
          style={{ backgroundColor: "#FFD700" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="text-2xl md:text-5xl font-black px-6 py-3 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block mb-6 rounded-lg"
                style={{ backgroundColor: "#000", color: "#FFD700" }}
              >
                WHAT LEARNERS SAY ABOUT VYBESCHOOL
              </h2>
            </div>

            {/* Testimonial Carousel */}
            <div className="relative">
              {/* Desktop Grid */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {getVisibleTestimonials().map((testimonial, index) => (
                  <div
                    key={index}
                    className="p-6 border-4 border-black shadow-[6px_6px_0_0_#000] bg-white rounded-xl"
                  >
                    {/* Platform Icon */}
                    <div className="flex justify-between items-start mb-4">
                      <div
                        className="w-8 h-8 border-2 border-black flex items-center justify-center text-white font-black text-sm rounded"
                        style={{ backgroundColor: "#000" }}
                      >
                        {testimonial.platform === "twitter" ? "𝕏" : "T"}
                      </div>
                      {testimonial.platform === "threads" && (
                        <div
                          className="px-2 py-1 text-xs font-black border-2 border-black rounded"
                          style={{ backgroundColor: "#9B59B6", color: "white" }}
                        >
                          THREADS
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <p className="text-sm font-bold text-black mb-4 leading-relaxed">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-3 border-t-2 border-gray-200">
                      <div
                        className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center font-black text-white text-sm"
                        style={{ backgroundColor: "#4285F4" }}
                      >
                        {testimonial.author.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-black text-black">{testimonial.author}</div>
                        <div className="text-xs font-bold text-gray-600">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Horizontal Scroll */}
              <div className="md:hidden">
                <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-[85vw] max-w-sm p-6 border-4 border-black shadow-[6px_6px_0_0_#000] bg-white rounded-xl snap-center"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div
                          className="w-8 h-8 border-2 border-black flex items-center justify-center text-white font-black text-sm rounded"
                          style={{ backgroundColor: "#000" }}
                        >
                          {testimonial.platform === "twitter" ? "𝕏" : "T"}
                        </div>
                      </div>
                      <p className="text-sm font-bold text-black mb-4 leading-relaxed">
                        &ldquo;{testimonial.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 pt-3 border-t-2 border-gray-200">
                        <div
                          className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center font-black text-white text-sm"
                          style={{ backgroundColor: "#4285F4" }}
                        >
                          {testimonial.author.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-black text-black">{testimonial.author}</div>
                          <div className="text-xs font-bold text-gray-600">{testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation — Desktop Only */}
              <button
                onClick={prevTestimonial}
                className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all items-center justify-center rounded-lg"
                style={{ backgroundColor: "white" }}
              >
                <ChevronLeft className="w-6 h-6 text-black" />
              </button>
              <button
                onClick={nextTestimonial}
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all items-center justify-center rounded-lg"
                style={{ backgroundColor: "white" }}
              >
                <ChevronRight className="w-6 h-6 text-black" />
              </button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 6 — BOOTCAMPS
        ═══════════════════════════════════════════════════════════════ */}
        <section
          id="bootcamps"
          ref={bootcampsRef}
          className="scroll-section px-4 md:px-6 py-16 md:py-24"
          style={{ backgroundColor: "white" }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2
                className="text-3xl md:text-5xl font-black px-6 py-3 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block mb-6 rounded-lg"
                style={{ backgroundColor: "#FF4757", color: "white" }}
              >
                AI BOOTCAMPS
              </h2>
              <p className="text-lg md:text-xl font-black text-black">
                INTENSIVE PROGRAMS TO FAST-TRACK YOUR AI SKILLS
              </p>
            </div>

            {/* Bootcamp Cards */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {bootcamps.map((bootcamp, index) => (
                <div
                  key={index}
                  className="border-4 border-black shadow-[8px_8px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:-translate-y-1 transition-all rounded-xl overflow-hidden bg-white"
                >
                  {/* Header */}
                  <div
                    className="p-6 flex items-center gap-4"
                    style={{ backgroundColor: bootcamp.color }}
                  >
                    <div className="w-14 h-14 bg-white/20 border-3 border-white/40 rounded-xl flex items-center justify-center">
                      {bootcamp.icon}
                    </div>
                    <h3 className="text-lg font-black text-white leading-tight">{bootcamp.title}</h3>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex items-center justify-center min-h-[100px]">
                    <div
                      className="px-6 py-3 border-4 border-black shadow-[4px_4px_0_0_#000] rounded-xl font-black text-lg"
                      style={{ backgroundColor: bootcamp.color, color: "white" }}
                    >
                      COMING SOON
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div
              className="text-center p-8 md:p-12 border-4 border-black shadow-[8px_8px_0_0_#000] rounded-xl"
              style={{ backgroundColor: "#FFD700" }}
            >
              <h3 className="text-2xl md:text-3xl font-black text-black mb-3">
                NOT SURE WHICH BOOTCAMP TO CHOOSE?
              </h3>
              <p className="text-lg font-bold text-black mb-6">
                Talk to our team and we&apos;ll help you pick the right path.
              </p>
              <a
                href="https://wa.me/916301962520"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 text-xl font-black border-4 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all rounded-xl cursor-pointer"
                style={{ backgroundColor: "#25D366", color: "white" }}
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-6 h-6" />
                  TALK TO US ON WHATSAPP
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 7 — FOOTER
        ═══════════════════════════════════════════════════════════════ */}
        <footer
          id="footer"
          ref={footerRef}
          className="scroll-section px-4 md:px-6 py-16 md:py-20"
          style={{ backgroundColor: "#000" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start mb-16">
              {/* Left — Founder Images */}
              <div>
                <h3 className="text-2xl md:text-3xl font-black mb-8" style={{ color: "#FFD700" }}>
                  FOUNDED BY
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {/* Maneesh */}
                  <div className="text-center">
                    <div
                      className="border-4 shadow-[6px_6px_0_0_#FFD700] rounded-xl overflow-hidden mb-4 aspect-square"
                      style={{ borderColor: "#FFD700" }}
                    >
                      <img
                        src="/Maneesh.jpg"
                        alt="Maneesh Bommakanti"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-lg font-black" style={{ color: "#FFD700" }}>
                      MANEESH
                    </h4>
                    <p className="text-sm font-bold text-gray-400">Bommakanti</p>
                  </div>

                  {/* Anjudeep */}
                  <div className="text-center">
                    <div
                      className="border-4 shadow-[6px_6px_0_0_#FFD700] rounded-xl overflow-hidden mb-4 aspect-square"
                      style={{ borderColor: "#FFD700" }}
                    >
                      <img
                        src="/veerla-anjudeep-professional.jpg"
                        alt="Anjudeep Veerla"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-lg font-black" style={{ color: "#FFD700" }}>
                      ANJUDEEP
                    </h4>
                    <p className="text-sm font-bold text-gray-400">Veerla</p>
                  </div>
                </div>
              </div>

              {/* Right — Links & Info */}
              <div>
                <div className="grid grid-cols-2 gap-8 mb-10">
                  <div>
                    <h4 className="text-lg font-black mb-4" style={{ color: "#FFD700" }}>QUICK LINKS</h4>
                    <div className="space-y-3">
                      {[
                        { label: "About VybeSchool", href: "/#footer" },
                        { label: "Mentorship Program", href: "/#mentorship" },
                        { label: "Bootcamps", href: "/#bootcamps" },
                        { label: "Contact", href: "https://wa.me/916301962520" },
                      ].map((link, i) => (
                        <a
                          key={i}
                          href={link.href}
                          className="block text-sm font-bold text-gray-300 hover:text-white transition-colors"
                          {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-black mb-4" style={{ color: "#FFD700" }}>GET IN TOUCH</h4>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="https://wa.me/916301962520"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 border-4 border-black shadow-[4px_4px_0_0_#FFD700] hover:shadow-[2px_2px_0_0_#FFD700] transition-all flex items-center justify-center rounded-lg"
                        style={{ backgroundColor: "#25D366" }}
                      >
                        <MessageCircle className="w-5 h-5 text-white" />
                      </a>
                      <a
                        href="https://www.youtube.com/@Vybeschool"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 border-4 border-black shadow-[4px_4px_0_0_#FFD700] hover:shadow-[2px_2px_0_0_#FFD700] transition-all flex items-center justify-center rounded-lg"
                        style={{ backgroundColor: "#FF0000" }}
                      >
                        <Youtube className="w-5 h-5 text-white" />
                      </a>
                      <a
                        href="https://www.instagram.com/lumi.ai_/?hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 border-4 border-black shadow-[4px_4px_0_0_#FFD700] hover:shadow-[2px_2px_0_0_#FFD700] transition-all flex items-center justify-center rounded-lg"
                        style={{ backgroundColor: "#E4405F" }}
                      >
                        <Instagram className="w-5 h-5 text-white" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { number: "50,000+", label: "AI COMMUNITY" },
                    { number: "200+", label: "MENTORED LEARNERS" },
                    { number: "MULTIPLE", label: "AI PRODUCTS BUILT" },
                  ].map((metric, i) => (
                    <div
                      key={i}
                      className="text-center p-4 border-2 rounded-lg"
                      style={{ borderColor: "#FFD700" }}
                    >
                      <div className="text-xl md:text-2xl font-black" style={{ color: "#FFD700" }}>
                        {metric.number}
                      </div>
                      <div className="text-xs font-bold text-gray-400 mt-1">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center mt-12 pt-8 border-t-4" style={{ borderColor: "#FFD700" }}>
              <p className="text-sm md:text-base font-bold text-gray-400">
                © 2025 VybeSchool. All rights reserved. Empowering India with AI Education.
              </p>
            </div>
          </div>
        </footer>
      </main >
    </>
  )
}
