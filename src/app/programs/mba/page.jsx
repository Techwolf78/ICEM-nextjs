"use client";

import React, { useState, useRef } from "react";
import {
  FiEye,
  FiFlag,
  FiUsers,
  FiGlobe,
  FiBriefcase,
  FiBook,
  FiTarget,
  FiAward,
  FiTrendingUp,
  FiExternalLink,
} from "react-icons/fi";
import FAQMBA from "@/components/FAQSections/FAQMBA";
import Image from "next/image";
import RecruitersSection from "@/components/home/RecruiterSection";
import CTASection from "@/components/home/CTASection";
import ApplyForm from "@/components/home/ApplyForm";
import EnquireNowProgramModal from "@/components/EnquireNowProgramModal";

export default function MBA() {
  const [activeTab, setActiveTab] = useState("admissions");
  const faqRef = useRef(null);
  const [specialization, setSpecialization] = useState("marketing");
  const [isModalOpen, setIsModalOpen] = useState(false); // Added missing state

  const scrollToFAQ = () => {
    faqRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Brochure Download
  const handleBrochureDownload = () => {
    const link = document.createElement("a");
    link.href = "/brochures/ICEM_Admission_Brochure_2026-27.pdf";
    link.download = "ICEM_Admission_Brochure_2026-27.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Array of MBA highlight images
  // const mbaHighlightImages = [
  //   "/programs/MBA/MBA1.jpg",
  //   "/programs/MBA/MBA2.jpg",
  //   "/programs/MBA/MBA3.jpg"
  // ];

  const imageSets = {
    marketing: [
      "/programs/MBA/MBA1.webp",
      "/programs/MBA/MBA2.webp",
      "/programs/MBA/MBA3.webp",
    ],
    finance: [
      "/programs/MBA/MBAFM1.webp",
      "/programs/MBA/MBAFM2.webp",
      "/programs/MBA/MBAFM3.webp",
    ],
    hr: [
      "/programs/MBA/MBAHR1.webp",
      "/programs/MBA/MBAHR2.webp",
      "/programs/MBA/MBAHR3.webp",
    ],
    operations: [
      "/programs/MBA/MBAOS1.webp",
      "/programs/MBA/MBAOS2.webp",
      "/programs/MBA/MBAOS3.webp",
    ],
  };

  const mbaHighlightImages = imageSets[specialization];

  // ==============================
  // MBA SPECIALIZATION CONTENT
  // ==============================
  const mbaData = {
    marketing: {
      title: "MBA in Marketing Management",
      subHeadline: "Crafting Brands and Driving Market Growth",
      overview:
        "This specialization delves into consumer behaviour, digital marketing strategies, brand management, and integrated marketing communications. It equips students with the skills to analyse markets, build powerful brands, and design data-driven campaigns that deliver measurable business results.",
      structure: [
        "Marketing Management & Consumer Behaviour",
        "Digital Marketing & Social Media Strategy",
        "Brand Management & Integrated Marketing Communications",
        "Sales & Distribution Management",
        "Strategic Marketing & Marketing Analytics",
      ],
      highlights: [
        {
          title: "Strategic Marketing Expertise",
          text: "Develop a profound understanding of market dynamics, consumer insights, and competitive strategy to make informed, impactful marketing decisions.",
        },
        {
          title: "Digital-First Approach",
          text: "Gain hands-on experience with the latest digital marketing tools and analytics platforms, preparing you for the evolving landscape of online consumer engagement.",
        },
        {
          title: "Industry Interface",
          text: "Learn from industry experts and work on live projects with leading brands, bridging the gap between theory and practical marketing challenges.",
        },
      ],
      careers: [
        "Brand Manager",
        "Digital Marketing Manager",
        "Market Research Analyst",
        "Sales Manager",
        "Product Manager",
        "Media Planner",
        "CRM Manager",
        "Head of Marketing",
      ],
    },

    finance: {
      title: "MBA in Financial Management",
      subHeadline: "Mastering the Art and Science of Value Creation",
      overview:
        "This specialization provides an in-depth understanding of corporate finance, investment analysis, financial markets, and risk management. It prepares students to make strategic financial decisions and navigate the global financial ecosystem.",
      structure: [
        "Corporate Finance & Financial Statement Analysis",
        "Investment Analysis & Portfolio Management",
        "Financial Markets & Institutions",
        "International Finance & Risk Management",
        "Mergers, Acquisitions & Corporate Valuation",
      ],
      highlights: [
        {
          title: "Analytical Rigor",
          text: "Build quantitative and analytical skills essential for modelling, valuation, and investment decision-making.",
        },
        {
          title: "Market-Ready Skills",
          text: "Gain practical exposure using financial databases, tools, and simulations.",
        },
        {
          title: "Strategic Perspective",
          text: "Understand the strategic role of finance in budgeting, governance, and corporate decision-making.",
        },
      ],
      careers: [
        "Financial Analyst",
        "Investment Banker",
        "Equity Research Analyst",
        "Risk Manager",
        "Corporate Finance Manager",
        "Wealth Manager",
        "Credit Analyst",
        "Chief Financial Officer",
      ],
    },

    hr: {
      title: "MBA in Human Resources Management",
      subHeadline: "Developing Talent, Building Organizational Culture",
      overview:
        "This specialization focuses on strategic HR, talent hiring, organizational behaviour, performance management, and employee development. It prepares future HR leaders.",
      structure: [
        "Talent Management & Acquisition",
        "Organizational Behaviour & Development",
        "Performance Management Systems & Compensation",
        "Employment Laws & Labor Relations",
        "HR Analytics & Strategic HRM",
      ],
      highlights: [
        {
          title: "Strategic HR Partnering",
          text: "Align HR strategies with business goals for talent-driven growth.",
        },
        {
          title: "People Analytics",
          text: "Use data for evidence-based decisions in hiring, retention, and performance.",
        },
        {
          title: "Leadership in Change Management",
          text: "Develop the ability to drive organizational transformation and employee engagement.",
        },
      ],
      careers: [
        "HR Business Partner",
        "Talent Acquisition Manager",
        "L&D Manager",
        "Compensation & Benefits Manager",
        "OD Consultant",
        "HR Analytics Specialist",
        "Employee Relations Manager",
        "Chief Human Resources Officer",
      ],
    },

    operations: {
      title: "MBA in Operations & Supply Chain Management",
      subHeadline: "Optimizing Systems for Efficiency and Excellence",
      overview:
        "This specialization covers supply chain dynamics, logistics, operations management, and project planning. It prepares students to manage large-scale systems efficiently.",
      structure: [
        "Operations Strategy & Supply Chain Management",
        "Logistics & Transportation Management",
        "Project Management & Quality Control",
        "Procurement & Sourcing Strategies",
        "Analytics for Operations & Decision Modelling",
      ],
      highlights: [
        {
          title: "End-to-End Supply Chain View",
          text: "Understand sourcing, production, logistics, distribution, and last-mile operations.",
        },
        {
          title: "Quantitative Problem-Solving",
          text: "Learn forecasting, optimization, and ERP tools for real-world problem solving.",
        },
        {
          title: "Global Perspective",
          text: "Explore international logistics, trade regulations, and risk mitigation strategies.",
        },
      ],
      careers: [
        "Supply Chain Analyst",
        "Operations Manager",
        "Logistics Manager",
        "Procurement Manager",
        "Project Manager",
        "Process Improvement Consultant",
        "Demand Planner",
        "Head of Supply Chain",
      ],
    },
  };

  const s = mbaData[specialization];

  return (
    <div className="w-full bg-white text-white">
      {/* =======================
          HERO SECTION
      ======================= */}
      <div
        className="relative w-full overflow-hidden 
  h-[55vh] md:h-[70vh] lg:h-[75vh] flex items-center"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/programs/MBA1.webp"
            alt="Artificial Intelligence Program"
            fill
            className="
        object-cover 
        object-center 
        md:object-[60%]     /* fixes cropping on small desktop */
        scale-100 
        md:scale-105 
        lg:scale-110 
        opacity-90
      "
            priority
          />
        </div>

        {/* Dark Gradient Overlay */}
        <div
          className="
      absolute inset-0 
      bg-gradient-to-r 
      from-black/85 
      via-black/60 
      to-transparent 
      md:via-black/50 
      lg:via-black/40 
      z-10
    "
        />

        {/* Content Wrapper */}
        <div className="relative max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-20 z-20">
          <div className="max-w-2xl md:max-w-xl lg:max-w-3xl text-white">
            {/* Heading */}
            <h2
              className="
          text-xl sm:text-2xl md:text-3xl lg:text-4xl
          font-bold leading-tight md:leading-snug
        "
            >
              2-Year Master of Business Administration (MBA) Programme
            </h2>

            {/* Description */}
            <p
              className="
          mt-3 sm:mt-4 
          text-white/80 
          leading-relaxed
          max-w-xl md:max-w-md lg:max-w-xl
          text-xs sm:text-sm md:text-base text-justify
        "
            >
              This rigorous programme is designed to develop strategic thinkers
              and future business leaders. It combines core management
              principles with deep specialization, fostering analytical prowess,
              leadership qualities, and an ethical mindset to drive
              organizational success in a complex global economy.
            </p>

            {/* Buttons - FIXED */}
            <div className="flex  sm:flex-row gap-3 sm:gap-4 mt-6 ">
              <button
                onClick={toggleModal}
                className="
          bg-[#003c84] text-white px-4 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold
          text-xs sm:text-base md:text-lg
          w-full sm:w-auto
          transition-all duration-300
          hover:bg-[#43CBD0] hover:text-white
          border-2 border-transparent hover:border-secondary
          active:scale-95
          hover:transform hover:-translate-y-1
        "
              >
                Enquire Now
              </button>

              <button
                onClick={handleBrochureDownload}
                className="
          bg-[#003c84] text-white px-4 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold
          text-xs sm:text-base md:text-lg
          w-full sm:w-auto
          transition-all duration-300
          hover:bg-[#43CBD0] hover:text-white
          border-2 border-transparent hover:border-secondary
          active:scale-95
          hover:transform hover:-translate-y-1
        "
              >
                Download Brochure
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Fade Mask */}
        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* =======================
          WHITE INFO SECTION
      ======================= */}
      <div className="w-full bg-[#f8f8f8] text-black py-4 md:py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-6">
          <div>
            <h4 className="font-semibold text-lg mb-2">🕓 Course Duration</h4>
            <p className="text-gray-700">The MBA Programme lasts 2 years.</p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">💼 Internship</h4>
            <p className="text-gray-700">
              Internships with leading organizations across industries.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">🏫 Placements</h4>
            <p className="text-gray-700">
              Excellent placement record with top companies nationwide.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">🎓 Eligibility</h4>
            <p
              onClick={scrollToFAQ}
              className="cursor-pointer hover:text-blue-600 hover:underline"
            >
              Click here to see eligibility.
            </p>
          </div>
        </div>
      </div>

      {/* =======================
          VISION, MISSION, PEOs, POs & PSOs SECTION
      ======================= */}
      <div className="w-full bg-white py-10 md:py-16 text-black">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary">
              Vision, Mission, PEOs, POs &amp; PSOs
            </h2>
            <p className="text-gray-500 mt-2 max-w-2xl mx-auto text-sm md:text-base">
              Department of MBA — Indira College of Engineering and Management
            </p>
          </div>

          {/* 1. Vision Card */}
          <div className="relative bg-gradient-to-br from-[#003c84] to-[#0a5cbf] text-white rounded-2xl shadow-xl p-8 md:p-12 mb-10 overflow-hidden">
            {/* Decorative circle */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-5">
              <div className="flex items-start gap-5">
                <div className="hidden md:flex items-center justify-center w-14 h-14 flex-shrink-0 rounded-full bg-white/20">
                  <FiEye className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-wide uppercase text-white/95">
                    Our Vision
                  </h3>
                  <p className="text-white/90 leading-relaxed text-sm md:text-base">
                    To sustain excellence in management education by nurturing
                    competent, socially responsible, and visionary business
                    leaders through a holistic approach to academic, professional,
                    and personal development.
                  </p>
                </div>
              </div>
              <a
                href="/programs/MBA/mba_vision.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                View PDF <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 2. Mission Cards */}
          <div className="mb-12">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-secondary flex items-center gap-3">
                <span className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-secondary/10">
                  <FiFlag className="w-5 h-5 text-secondary" />
                </span>
                Our Mission
              </h3>
              <a
                href="/programs/MBA/mba_mission.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-secondary/10 hover:bg-secondary hover:text-white text-secondary text-xs font-semibold whitespace-nowrap transition-colors"
              >
                View PDF <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  code: "M1",
                  icon: <FiUsers className="w-5 h-5" />,
                  label: "Community & Knowledge",
                  text: "To serve our diverse student and alumni population, our multicultural business community, and the global community of scholars by advancing business knowledge and sharing expertise.",
                },
                {
                  code: "M2",
                  icon: <FiGlobe className="w-5 h-5" />,
                  label: "Global Citizenship",
                  text: "To prepare our students to succeed as responsible global citizens in a dynamic, technology-driven business climate — creating a growing legacy for our alumni.",
                },
                {
                  code: "M3",
                  icon: <FiBriefcase className="w-5 h-5" />,
                  label: "Industry Partnership",
                  text: "To serve the business community through professional education, collaboration, and research – strengthening regional and local industries while providing qualified graduates who can tackle the demands of today's complex business environment.",
                },
                {
                  code: "M4",
                  icon: <FiBook className="w-5 h-5" />,
                  label: "Research & Innovation",
                  text: "To conduct innovative research — nurturing our faculty's intellectual growth and developing the talents of future scholars.",
                },
              ].map((m) => (
                <div
                  key={m.code}
                  className="flex gap-4 bg-white border border-gray-200 border-l-4 border-l-secondary rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  {/* Icon badge */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-2">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                      {m.icon}
                    </div>
                    <span className="text-xs font-bold text-secondary/70 tracking-widest">
                      {m.code}
                    </span>
                  </div>
                  {/* Text */}
                  <div>
                    <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">
                      {m.label}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {m.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Program Educational Objectives (PEOs) */}
          <div className="mb-12">
            <div className="relative bg-gradient-to-r from-[#1b6e80] to-[#278da4] text-white rounded-2xl shadow-lg p-5 md:p-6 mb-5 flex flex-wrap items-center justify-between gap-3 overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20">
                  <FiTarget className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold tracking-wide">
                  Program Educational Objectives (PEOs)
                </h3>
              </div>
              <a
                href="/programs/MBA/mba_peos.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                View PDF <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  code: "PEO1",
                  text: "To equip the students with requisite knowledge, skills & right attitude necessary to provide effective leadership in a global environment.",
                },
                {
                  code: "PEO2",
                  text: "To develop sound knowledge of the entrepreneurial process and inculcate creativity and innovation among students.",
                },
                {
                  code: "PEO3",
                  text: "To make sustained efforts for holistic development of the students and thereby empower them and able to face the challenges posed by changing ways the industries function.",
                },
                {
                  code: "PEO4",
                  text: "To encourage lifelong learning, research orientation, and professional development for sustained career growth in a dynamic global business environment.",
                },
              ].map((peo) => (
                <div
                  key={peo.code}
                  className="flex gap-4 bg-[#278da4]/[0.06] border border-[#278da4]/25 border-l-4 border-l-[#278da4] rounded-xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="flex-shrink-0 inline-flex items-center justify-center h-9 px-3 rounded-lg bg-[#278da4] text-white text-xs font-bold tracking-wider">
                    {peo.code}
                  </span>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {peo.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Program Outcomes (POs) */}
          <div className="mb-12">
            <div className="relative bg-gradient-to-r from-[#003c84] to-[#278da4] text-white rounded-2xl shadow-lg p-5 md:p-6 mb-5 flex flex-wrap items-center justify-between gap-3 overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20">
                  <FiAward className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold tracking-wide">
                  Program Outcomes (POs)
                </h3>
              </div>
              <a
                href="/programs/MBA/mba_pos.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                View PDF <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  code: "PO1",
                  text: "Apply knowledge of management theories and practices to solve business problems.",
                },
                {
                  code: "PO2",
                  text: "Foster analytical and critical thinking abilities for data-based decision making.",
                },
                {
                  code: "PO3",
                  text: "Ability to develop value based leadership ability.",
                },
                {
                  code: "PO4",
                  text: "Ability to understand, analyze and communicate global, economic, legal, and ethical aspects of business.",
                },
                {
                  code: "PO5",
                  text: "Ability to lead themselves and others in the achievement of organizational goals, contributing effectively to a team environment.",
                },
              ].map((po) => (
                <div
                  key={po.code}
                  className="bg-white border border-[#003c84]/20 border-t-4 border-t-[#003c84] rounded-xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col gap-3"
                >
                  <span className="self-start inline-flex items-center justify-center h-8 px-3 rounded-full bg-[#003c84]/10 text-[#003c84] text-xs font-bold tracking-wider">
                    {po.code}
                  </span>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {po.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Program Specific Outcomes (PSOs) */}
          <div>
            <div className="relative bg-gradient-to-r from-[#278da4] to-[#003c84] text-white rounded-2xl shadow-lg p-5 md:p-6 mb-5 flex flex-wrap items-center justify-between gap-3 overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20">
                  <FiTrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold tracking-wide">
                  Program Specific Outcomes (PSOs)
                </h3>
              </div>
              <a
                href="/programs/MBA/mba_psos.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                View PDF <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  code: "PSO1",
                  text: "Develop entrepreneurial capabilities and industry readiness by applying managerial knowledge, innovation, and practical business skills to solve real-world organizational problems.",
                },
                {
                  code: "PSO2",
                  text: "Demonstrate research-oriented analytical and critical thinking for evidence-based decision making.",
                },
              ].map((pso) => (
                <div
                  key={pso.code}
                  className="flex gap-4 bg-[#003c84]/[0.05] border border-[#003c84]/20 border-l-4 border-l-[#003c84] rounded-xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="flex-shrink-0 inline-flex items-center justify-center h-9 px-3 rounded-lg bg-[#003c84] text-white text-xs font-bold tracking-wider">
                    {pso.code}
                  </span>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {pso.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =======================
          MBA SPECIALIZATION TABS
      ======================= */}
      <div className="w-full bg-white py-1 md:py-6">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-secondary text-center mb-2 md:mb-8 md:hidden">
            MBA Specializations
          </h2>
          <div className="flex justify-center gap-2 overflow-x-auto md:flex-wrap md:justify-center md:gap-4">
            {[
              ["marketing", "Marketing", "Marketing Management"],
              ["finance", "Finance", "Financial Management"],
              ["hr", "HR", "Human Resources Management"],
              [
                "operations",
                "Operations",
                "Operations & Supply Chain Management",
              ],
            ].map(([key, shortLabel, fullLabel]) => (
              <button
                key={key}
                onClick={() => setSpecialization(key)}
                aria-pressed={specialization === key}
                className={`flex-shrink-0 px-3 py-1.5 md:px-6 md:py-4 rounded-full md:rounded-lg font-medium text-xs md:text-base transition-all duration-200 focus:outline-none  focus:ring-offset-2 ${
                  specialization === key
                    ? "bg-secondary text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 hover:border-secondary"
                }`}
              >
                <span className="md:hidden">{shortLabel}</span>
                <span className="hidden md:inline">{fullLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* =======================
          STRUCTURE + FORM
      ======================= */}
      <div className="w-full bg-white py-4 md:py-8 text-black">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-12">
          {/* LEFT */}
          <div className="bg-white shadow-md border border-gray-200 p-3 md:p-8 rounded-lg">
            <h2 className="text-xl md:text-3xl font-bold text-secondary mb-4 leading-snug">
              {s.title}
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed text-base">
              {s.overview}
            </p>

            <h3 className="text-xl font-semibold text-secondary mb-4">
              Programme Structure
            </h3>

            <ul className="space-y-2 text-gray-800">
              {s.structure.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-secondary mr-3 mt-0.5">•</span>
                  <span className="text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT */}
          <div
            id="programme-structure"
            className="bg-white shadow-xl rounded-xl p-1 md:p-8 text-secondary"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-center leading-snug">
              Enquire Now
            </h2>
            <ApplyForm />
          </div>
        </div>
      </div>

      {/* =======================
          PROGRAM HIGHLIGHTS
      ======================= */}
      <div className="w-full bg-[#f7f7f7] py-8 md:py-16 text-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-10">
            Programme Highlights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {s.highlights.map((h, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
              >
                <div className="w-full h-40 relative">
                  <Image
                    src={mbaHighlightImages[i] || "/placeholder/program.jpg"}
                    alt={h.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6 text-left">
                  <h3 className="text-lg font-semibold text-secondary mb-2">
                    {h.title}
                  </h3>
                  <p className="text-gray-700 text-sm">{h.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =======================
          CAREER OPPORTUNITIES
      ======================= */}
      <div className="w-full bg-white py-8 md:py-16 text-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-secondary mb-4">
              Career Opportunities
            </h2>
            <p className="text-gray-700 mb-6">
              This specialization opens pathways to impactful roles:
            </p>

            <ul className="space-y-2 text-gray-800">
              {s.careers.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-secondary mr-2">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full md:w-auto">
            <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] relative rounded-lg overflow-hidden">
              <Image
                src="/programs/9.webp"
                alt="Career Opportunities"
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              />
            </div>
          </div>
        </div>
      </div>

      <RecruitersSection />
      <CTASection />

      <div ref={faqRef}>
        <FAQMBA />
      </div>

      <EnquireNowProgramModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
