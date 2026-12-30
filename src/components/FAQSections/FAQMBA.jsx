"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// ================== STAFF DATA ==================
const staffData = [
  {
    sn: 1,
    id: "",
    name: "Dr. Prashant Sunil Borde",
    designation: "Associate Professor, HOD MBA",
    department: "MBA",
    qualification: "B.Sc, B.Tech, PGDHRM, MA, MPM, Ph.D",
    doj: "17/08/2026",
    dob: "23/07/1980",
    image: "/programs/MBA/prashant_borde.webp",
  },
  {
    sn: 2,
    id: "1521",
    name: "Dr. Archana Ravindra Salve",
    designation: "Professor, Dean ED Cell, NBA Coordinator",
    department: "MBA",
    qualification: "BAMS MBA NET Ph.D",
    doj: "30/01/2017",
    dob: "13/09/1976",
    image: "/programs/MBA/archana.webp",
  },
  {
    sn: 3,
    id: "987",
    name: "Dr. Priyanka Amol Pawar",
    designation: "Associate Professor Dean (L&D)",
    department: "MBA",
    qualification: "B.Sc MBA Ph.D",
    doj: "17/09/2012",
    dob: "22/09/1986",
    image: "/faculty/final_Icem_branding/mba/Dr. Priyanka Pawar.webp",
  },
  {
    sn: 4,
    id: "3087",
    name: "Dr. Pravin Namdeo Thorat",
    designation: "Assistant Professor",
    department: "MBA",
    qualification: "BE MBA NET SET Ph.D",
    doj: "01/07/2024",
    dob: "23/08/1982",
    image: "/faculty/final_Icem_branding/mba/Dr. Pravin Thorat.webp",
  },
  {
    sn: 5,
    id: "3090",
    name: "Mrs. Aditee Hrishikesh Huparikar",
    designation: "Assistant Professor",
    department: "MBA",
    qualification: "M.Com MBA",
    doj: "01/07/2024",
    dob: "05/07/1985",
    image: "/faculty/final_Icem_branding/mba/Mrs. Adittee Huparikar.webp",
  },
  {
    sn: 6,
    id: "3093",
    name: "Dr. Priyanka Shirish Shinde",
    designation: "Assistant Professor & TPO",
    department: "MBA",
    qualification: "Ph.D MBA M.Phil",
    doj: "01/07/2024",
    dob: "14/05/1986",
    image: "/faculty/final_Icem_branding/mba/Dr. Priyanka Shinde.webp",
  },
  {
    sn: 7,
    id: "3120",
    name: "Dr. Anita Surve",
    designation: "Assistant Professor",
    department: "MBA",
    qualification: "MBA, Ph.D",
    doj: "28/07/2026",
    dob: "",
    image: "/programs/MBA/anita_salve.webp",
  },
  {
    sn: 8,
    id: "1680",
    name: "Dr. Deepa Nitin Jamnik",
    designation: "Assistant Professor, Dean (Events & Branding)",
    department: "BBA",
    qualification: "Ph.D BBA MBA NET",
    doj: "01/07/2024",
    dob: "18/05/1984",
    image: "/faculty/final_Icem_branding/mba/deepajamnik.webp",
  },
  {
    sn: 9,
    id: "0244",
    name: "Mrs. Sonali Shashank Pradhan",
    designation: "Academic Coordinator",
    department: "IMBA",
    qualification: "BA, MBA - HR",
    doj: "20/07/2007",
    dob: "23/08/1973",
    image: "/programs/IBCAMBA/sonail_pradhan.webp",
  },
  {
    sn: 10,
    id: "3154",
    name: "Mrs. Dipali Rahul Nimbalkar",
    designation: "Assistant Professor",
    department: "BBA",
    qualification: "B.Sc MBA",
    doj: "06/01/2025",
    dob: "06/09/1987",
    image: "/faculty/final_Icem_branding/mba/dipalinimbalkar.webp",
  },
  {
    sn: 11,
    id: "3293",
    name: "Prof. Vaibhav Wasankar",
    designation: "Assistant Professor",
    department: "IMBA",
    qualification: "B.Tech, MBA (MKT), Dual MBA (OP)",
    doj: "10/03/2026",
    dob: "07/12/1995",
    image: "/programs/IBCAMBA/vaibhav.webp",
  },
  {
    sn: 12,
    id: "",
    name: "",
    designation: "Sr . Clerk & Academic Coordinator",
    department: "MBA",
    qualification: "",
    doj: "",
    dob: "",
    image: "/programs/MBA/sr_clerk_academic_coordinator.webp",
  },
];

// ================== SYLLABUS DATA ==================
const syllabusList = [
  {
    id: "mba-syllabus-course-structure-2026-pattern-final",
    label: "MBA Syllabus and Course Structure 2026 Pattern - Semester I to IV (Final)",
    pdf: "/programs/MBA/mba_syllabus_course_structure_2026_pattern_final.pdf",
  },
  {
    id: "mba-course-structure-2026-pattern-signed",
    label: "MBA Course Structure 2026 Pattern - Semester I to IV (Signed)",
    pdf: "/programs/MBA/mba_course_structure_2026_pattern_signed.pdf",
  },
  {
    id: "mba-rules-exam-26-27",
    label: "MBA Rules & Exam Guidelines (A.Y. 2026-27)",
    pdf: "/programs/MBA/MBA RULES &  EXAM Guidelines _26-27.pdf",
  },
  {
    id: "fy-mba-structure-26-27",
    label: "FY MBA Course Structure Sem I & II (A.Y. 2026-27)",
    pdf: "/programs/MBA/FY MBA Structure SEM-I & II 2026-27 (3) (1).xlsx",
  },
  {
    id: "sy-mba-structure-26-27",
    label: "SY MBA Course Structure Sem III & IV (A.Y. 2026-27)",
    pdf: "/programs/MBA/SY MBA Structure SEM-III & IV 2026-27.xlsx",
  },
  {
    id: "fy-mba-syllabus-26-27",
    label: "FY MBA Detailed Syllabus (A.Y. 2026-27)",
    pdf: "/programs/MBA/first_year_mba_syllabus_26-27.pdf",
  },
  {
    id: "sy-mba-syllabus-26-27",
    label: "SY MBA Detailed Syllabus (A.Y. 2026-27)",
    pdf: "/programs/MBA/second_year_mba_syllabus_26-27.pdf",
  },
  {
    id: "mba-syllabus-scan",
    label: "MBA Syllabus Structure",
    pdf: "/pdfs/MBA Syllabus structure scan_001.pdf",
  },
  {
    id: "nep-syllabus",
    label: "NEP Syllabus (Sem I-IV)",
    pdf: "/pdfs/NEP Syllabus  Sem-I II III IV  MBA 24-26.pdf",
  },
];

// ================== FACULTY IMAGES ==================
const facultyImages = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `/images/faculty-${(i % 4) + 1}.jpg`,
  alt: `Faculty Member ${i + 1}`,
}));

// ================== MAIN COMPONENT ==================
export default function FAQMBA() {
  const [active, setActive] = useState("About Us");
  const [activePreviewId, setActivePreviewId] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (
        hash === "pedagogy" ||
        hash === "innovative-pedagogy" ||
        hash.includes("pedagogy")
      ) {
        setActive("Innovative Pedagogy by Faculty Members – MBA Course");
      } else if (hash === "fee-structure") {
        setActive("FRA - Fee Structure");
      }
    }
  }, []);

  const sectionContent = {
    "About Us": {
      type: "accordion",
      content: {
        "About the Department": [
          "Indira College of Engineering and Management (ICEM), Pune is committed to its pursuit of excellence by focusing on holistic development, thereby nurturing well-rounded and competent individuals – the proud Indiraites. At the heart of the ICEM MBA philosophy lies a steadfast conviction to evolve as one of India’s best business schools in the field of management education, dedicated to shaping a better and more progressive future for generations to come",
          "It is well recognized that sustained economic growth is driven by skilled managers and visionary leaders who can provide the strategic impetus for development across all sectors. This vision is being realized through the remarkable advancement of business management education in India. The impact of this transformation has extended across diverse segments of academia and industry, fostering an environment where knowledge, innovation, and leadership converge to build a stronger nation.",
        ],
        // Vision: [
        //   "To be an internationally-recognized leader in global business education, scholarly excellence, and collaborative community engagement."
        // ],
        // Mission: [
        //   "To serve our diverse student and alumni population, our multicultural business community, and the global community of scholars by advancing business knowledge and sharing expertise.",
        //   "We prepare our students to succeed as responsible global citizens in a dynamic, technology-driven business climate -creating a growing legacy for our alumni. · We serve the business community through professional education, collaboration, and research – strengtheningregional and local industries while providing qualified graduates who can tackle the demands of today's complex business environment",
        //   "We conduct innovative research -- nurturing our faculty& intellectual growth and developing the talents of future scholars."
        // ],
      },
    },
    // ================= NEW SECTIONS FOR IMCA =================

    "Vision, Mission, PEOs, POs & PSOs": {
      type: "syllabus",
      content: [
        {
          id: "mba-vision",
          label: "01 MBA - Vision",
          pdf: "/programs/MBA/mba_vision.pdf",
        },
        {
          id: "mba-mission",
          label: "02 MBA - Mission",
          pdf: "/programs/MBA/mba_mission.pdf",
        },
        {
          id: "mba-peos",
          label: "03 MBA - Program Educational Objectives (PEOs)",
          pdf: "/programs/MBA/mba_peos.pdf",
        },
        {
          id: "mba-pos",
          label: "04 MBA - Program Outcomes (POs)",
          pdf: "/programs/MBA/mba_pos.pdf",
        },
        {
          id: "mba-psos",
          label: "05 MBA - Program Specific Outcomes (PSOs)",
          pdf: "/programs/MBA/mba_psos.pdf",
        },
      ],
    },

    "FRA - Fee Structure": {
      type: "syllabus",
      content: [
        {
          id: "fra-fee-structure-26-27",
          label: "FRA Fee Structure (A.Y. 2026-27)",
          pdf: "/fees/fra_fees_2026-27.pdf",
        },
        {
          id: "fee-structure",
          label: "Fee Structure (2025–26)",
          pdf: "/programs/Computer/Feestructure2526.pdf",
        },
        {
          id: "fee-fra",
          label: "FRA Document",
          pdf: "/programs/Computer/NewFRA.pdf",
        },
      ],
    },

    "Admission Procedure": {
      type: "syllabus",
      content: [
        {
          id: "admission",
          label: "Institute Level /ACAP Admission Round Procedure",
          pdf: "/pdfs/AdmissionProcedure.pdf",
        },
      ],
    },

    "Sanctioned Intake": {
      type: "table",
      content: [
        {
          program: "MBA",
          intake: "120 Seats",
          duration: "2 Years",
          type: "Full Time",
        },
        {
          program: "MBA (Working Professionals)",
          intake: "30 Seats",
          duration: "2 Years",
          type: "Flexible / Part Time",
        },
      ],
    },

    "Strategic Plan 2024-2028": {
      type: "syllabus",
      content: [
        {
          id: "icem-strategic-plan-2024-2028",
          label: "ICEM Strategic Plan 2024-2028",
          pdf: "/programs/MBA/icem_strategic_plan_2024_2028.pdf",
        },
      ],
    },

    "Faculty Development Details": {
      type: "syllabus",
      content: [
        {
          id: "faculty-development-details",
          label: "Faculty Development Program Details",
          pdf: "/programs/MBA/faculty_development_program_details.pdf",
        },
      ],
    },

    "MBA Faculty Details": {
      type: "syllabus",
      content: [
        {
          id: "mba-faculty-details",
          label: "MBA Faculty Details",
          pdf: "/programs/MBA/mba_faculty_details_001.pdf",
        },
      ],
    },

    "Teaching Cases": {
      type: "syllabus",
      content: [
        {
          id: "teaching-cases",
          label: "Teaching Cases Details",
          pdf: "/programs/MBA/teaching_cases.pdf",
        },
        {
          id: "teaching-cases-book-published-isbn",
          label: "Teaching Cases Book Published with ISBN No.",
          pdf: "/programs/MBA/teaching_cases_book_published_isbn.pdf",
        },
      ],
    },

    "Innovative Pedagogy by Faculty Members – MBA Course": {
      type: "syllabus",
      content: [
        {
          id: "innovative-pedagogy-mba",
          label: "Innovative Pedagogy by Faculty Members – MBA Course",
          pdf: "/programs/MBA/innovative_pedagogy_by_faculty_members_mba_course.pdf",
        },
      ],
    },

    // "Eligibility Criteria": {
    //   type: "text",
    //   content: `Coming Soon`,
    // },

    "Eligibility Criteria": {
      type: "accordion",
      content: {
        "Eligibility Criteria for Admission to First Year Engineering 2024-25":
          [
            "For details about First Year Engineering Admission and Eligibility Criteria, refer https://cetcell.mahacet.org/",
          ],
        "Maharashtra State Candidature Candidates": [
          "The Candidate should be an Indian National.",
          "Passed HSC or its equivalent examination with Physics and Mathematics as compulsory subjects along with one of the Chemistry or Biotechnology or Biology or Technical Vocational subject or Computer Science or Information Technology or Informatics Practices or Agriculture or Engineering Graphics or Business Studies and obtained at least 45 % marks (at least 40 % marks, in case of Backward Class categories, Economically Weaker Section and Persons with Disability category candidates belonging to Maharashtra State), in the above subjects taken together; and the Candidate should have appeared in all the subjects in CET and should obtain non zero score in CET conducted by the Competent Authority.",
          "Or",
          "Passed Diploma in Engineering and Technology and obtained at least 45 % marks (at least 40 % marks, in case of Backward Class categories, Economically Weaker Section and Persons with Disability category candidates belonging to Maharashtra State).",
        ],
        "All India Candidature Candidates, Union Territory of Jammu and Kashmir and Union Territory of Ladakh Migrant Candidature Candidates":
          [
            "The Candidate should be an Indian National.",
            "Passed HSC or its equivalent examination with Physics and Mathematics as compulsory subjects along with one of the Chemistry or Biotechnology or Biology or Technical Vocational subject or Computer Science or Information Technology or Informatics Practices or Agriculture or Engineering Graphics or Business Studies and obtained at least 45 % marks (at least 40 % marks, in case of Backward Class categories, Economically Weaker Section and Persons with Disability category candidates belonging to Maharashtra State) in the above subjects taken together; and should obtain non zero positive score in JEE (Main) B.E./B.Tech or the candidate should have appeared in all the subjects in CET and should obtain non zero score in CET conducted by the Competent Authority. However, preference shall be given to the candidate obtaining non zero positive score in JEE (Main) B.E./B.Tech over the candidates who obtained non zero score in CET.",
            "Or",
            "Passed Diploma in Engineering and Technology and obtained at least 45 % marks (at least 40 % marks, in case of Backward Class categories, Economically Weaker Section and Persons with Disability category candidates belonging to Maharashtra State).",
          ],
        "NRI / OCI / PIO, Children of Indian workers in the Gulf countries and Foreign National Candidature Candidates":
          [
            "The candidate should have passed the HSC or its equivalent examination with Physics and Mathematics as compulsory subjects along with one of the Chemistry or Biotechnology or Biology or Technical Vocational subject or Computer Science or Information Technology or Informatics Practices or Agriculture or Engineering Graphics or Business Studies, and obtained at least 45 % marks in the above subjects taken together.",
          ],
        "Additional Information": [
          "Any other criterion declared from time to time by the appropriate authority as defined under the Act.",
        ],
        // "Information Technology Eligibility": [
        //   "Eligibility for admission to the Integrated MCA program requires candidates to have passed 10+2 from any recognized board with Mathematics or Statistics.Admission is based on merit and institutional selection guidelines. No entrance exam required.",
        // ],
      },
    },

    // Faculty: {
    //   type: "gallery",
    //   content: facultyImages,
    //   title: "Faculty Members",
    // },

    "Syllabus & Course Structure": {
      type: "syllabus",
      content: syllabusList,
    },
    "Course Outcome SPPU Syllabus": {
      type: "syllabus",
      content: [
        {
          id: "mba-course-outcomes-sppu-2019-2022",
          label: "MBA Course Outcomes - All Courses Sem I to IV (SPPU 2019 Pattern, Revised 2022)",
          pdf: "/programs/MBA/mba_course_outcomes_sppu_syllabus.pdf",
        },
      ],
    },
    "Course Outcome Autonomy 2024 Pattern": {
      type: "syllabus",
      content: [
        {
          id: "mba-course-outcomes-2024-pattern",
          label: "MBA Course Outcomes - 2024 Pattern (Batch 2024-26 and 2025-27)",
          pdf: "/programs/MBA/mba_course_outcomes_2024_pattern.pdf",
        },
      ],
    },
    "Course Outcome Autonomy 2026 Pattern": {
      type: "syllabus",
      content: [
        {
          id: "mba-course-outcomes-2026-pattern",
          label: "MBA Course Outcomes - 2026 Pattern (Batch 2026-28 onwards)",
          pdf: "/programs/MBA/mba_course_outcomes_2026_pattern.pdf",
        },
      ],
    },
    "Policies": {
      type: "syllabus",
      content: [
        {
          id: "icem-research-development-policy-2026",
          label: "ICEM Research and Development Policy 2026 (w.e.f. 01-04-2026)",
          pdf: "/programs/MBA/icem_research_and_development_policy_2026.pdf",
        },
        {
          id: "icem-research-incentive-scheme-2022",
          label: "ICEM Research Incentive Scheme (w.e.f. 01-01-2022)",
          pdf: "/programs/MBA/icem_research_incentive_scheme_2022.pdf",
        },
        {
          id: "it-info-security-governance-policy-2026",
          label: "IT and Information Security Governance Policy 2026",
          pdf: "/programs/MBA/it_and_information_security_governance_policy_2026.pdf",
        },
        {
          id: "icem-policy-manual",
          label: "ICEM Policy Manual",
          pdf: "/programs/MBA/icem_policy_manual.pdf",
        },
      ],
    },
    "MBA Department Organogram": {
      type: "syllabus",
      content: [
        {
          id: "mba-department-organogram",
          label: "MBA Department Organogram",
          pdf: "/programs/MBA/mba_department_organogram.pdf",
        },
      ],
    },
    "Delegation of Administrative and Decision-Making Powers - MBA Department": {
      type: "syllabus",
      content: [
        {
          id: "icem-delegation-of-powers",
          label: "Delegation of Administrative and Decision-Making Powers - MBA Department",
          pdf: "/programs/MBA/icem_delegation_of_powers.pdf",
        },
      ],
    },
    "MBA Placement Record": {
      type: "syllabus",
      content: [
        {
          id: "mba-placement-record-2021-25",
          label: "MBA Placement Record",
          pdf: "/programs/MBA/mba_placement_record_2021_25.pdf",
        },
      ],
    },
    "Academic Council": {
      type: "syllabus",
      content: [
        {
          id: "constitution-academic-council-2026-27",
          label: "Constitution of Academic Council 2026-27 (Signed Copy)",
          pdf: "/programs/MBA/constitution_academic_council_2026_27.pdf",
        },
      ],
    },
    "Governing Body Council Committee": {
      type: "syllabus",
      content: [
        {
          id: "constitution-governing-body-2025-27",
          label: "Constitution of Governing Body 2025-26 and 2026-27 (Signed Copy)",
          pdf: "/programs/MBA/constitution_governing_body_2025_27.pdf",
        },
      ],
    },
    "MBA Department Academic Calendars": {
      type: "syllabus",
      content: [
        {
          id: "mba-academic-calendar-2023-24-sem-1-3",
          label: "MBA Academic Calendar AY 2023-24 - Sem I and III",
          pdf: "/programs/MBA/mba_academic_calendar_2023_24_sem_1_3.pdf",
        },
        {
          id: "mba-academic-calendar-2023-24-sem-2-4",
          label: "MBA Academic Calendar AY 2023-24 - Sem II and IV",
          pdf: "/programs/MBA/mba_academic_calendar_2023_24_sem_2_4.pdf",
        },
        {
          id: "mba-academic-calendar-2024-25-sem-1-3",
          label: "MBA Academic Calendar AY 2024-25 - Sem I and III",
          pdf: "/programs/MBA/mba_academic_calendar_2024_25_sem_1_3.pdf",
        },
        {
          id: "mba-academic-calendar-2024-25-sem-2-4",
          label: "MBA Academic Calendar AY 2024-25 - Sem II and IV",
          pdf: "/programs/MBA/mba_academic_calendar_2024_25_sem_2_4.pdf",
        },
        {
          id: "mba-academic-calendar-2025-26",
          label: "MBA Academic Calendar AY 2025-26 (Sept 2025 - May 2026)",
          pdf: "/programs/MBA/mba_academic_calendar_2025_26.pdf",
        },
        {
          id: "mba-academic-calendar-2026-27-sem-3",
          label: "MBA Academic Calendar AY 2026-27 - Sem III",
          pdf: "/programs/MBA/mba_academic_calendar_2026_27_sem_3.pdf",
        },
      ],
    },
    "MBA Department DAAC Committee": {
      type: "syllabus",
      content: [
        {
          id: "mba-daac-committee-2022-23",
          label: "MBA Department - DAAC Committee Members - AY 2022-23",
          pdf: "/programs/MBA/mba_daac_committee_2022_23.pdf",
        },
        {
          id: "mba-daac-committee-2023-24",
          label: "MBA Department - DAAC Committee Members - AY 2023-24",
          pdf: "/programs/MBA/mba_daac_committee_2023_24.pdf",
        },
        {
          id: "mba-daac-committee-2024-25",
          label: "MBA Department - DAAC Committee Members - AY 2024-25",
          pdf: "/programs/MBA/mba_daac_committee_2024_25.pdf",
        },
        {
          id: "mba-daac-committee-2025-26",
          label: "MBA Department - DAAC Committee Members - AY 2025-26",
          pdf: "/programs/MBA/mba_daac_committee_2025_26.pdf",
        },
        {
          id: "mba-daac-committee-2026-27",
          label: "MBA Department - DAAC Committee Members - AY 2026-27",
          pdf: "/programs/MBA/mba_daac_committee_2026_27.pdf",
        },
      ],
    },
    "MBA Department BoS Committee": {
      type: "syllabus",
      content: [
        {
          id: "mba-bos-committee-2024-25",
          label: "MBA Department - BoS Committee Members - AY 2024-25",
          pdf: "/programs/MBA/mba_bos_committee_2024_25.pdf",
        },
        {
          id: "mba-bos-committee-2025-26",
          label: "MBA Department - BoS Committee Members - AY 2025-26",
          pdf: "/programs/MBA/mba_bos_committee_2025_26.pdf",
        },
        {
          id: "mba-bos-committee-2026-27",
          label: "MBA Department - BoS Committee Members - AY 2026-27",
          pdf: "/programs/MBA/mba_bos_committee_2026_27.pdf",
        },
      ],
    },
    "MBA Department - ICT Tools in Teaching": {
      type: "syllabus",
      content: [
        {
          id: "mba-ict-tools-2023-24-qrm-sem2",
          label: "AY 2023-24 - Qualitative Research Methods (QRM, 210) - Sem II",
          pdf: "/programs/MBA/mba_ict_tools_2023_24_qrm_sem2.pdf",
        },
        {
          id: "mba-ict-tools-2024-25-cthrm-sem4",
          label: "AY 2024-25 - Current Trends and Cases in HRM (CTHRM, 404 HR) - Sem IV",
          pdf: "/programs/MBA/mba_ict_tools_2024_25_cthrm_sem4.pdf",
        },
        {
          id: "mba-ict-tools-2024-25-snvm-sem1",
          label: "AY 2024-25 - Start Up and New Venture Management (SNVM, GC-06) - Sem I",
          pdf: "/programs/MBA/mba_ict_tools_2024_25_snvm_sem1.pdf",
        },
        {
          id: "mba-ict-tools-2025-26-tatm-sem3",
          label: "AY 2025-26 - Talent Acquisition and Talent Management (TATM, SE-HR-06) - Sem III",
          pdf: "/programs/MBA/mba_ict_tools_2025_26_tatm_sem3.pdf",
        },
        {
          id: "mba-ict-tools-2026-27-snvm-sem1",
          label: "AY 2026-27 - Start Up and New Venture Management (SNVM, GC-06) - Sem I",
          pdf: "/programs/MBA/mba_ict_tools_2026_27_snvm_sem1.pdf",
        },
        {
          id: "mba-ict-tools-2026-27-tatm-sem1",
          label: "AY 2026-27 - Talent Acquisition and Talent Management (TATM, SE-HR-06) - Sem I",
          pdf: "/programs/MBA/mba_ict_tools_2026_27_tatm_sem1.pdf",
        },
      ],
    },
    "MoUs with Industry": {
      type: "syllabus",
      content: [
        {
          id: "mba-mous-2022-23",
          label: "MoUs with Industry - 2022-23",
          pdf: "/programs/MBA/mba_mous_with_industry_2022_23.pdf",
        },
        {
          id: "mba-mous-2023-24",
          label: "MoUs with Industry - 2023-24",
          pdf: "/programs/MBA/mba_mous_with_industry_2023_24.pdf",
        },
        {
          id: "mba-mous-2024",
          label: "MoUs with Industry - 2024 (Signed)",
          pdf: "/programs/MBA/mba_mous_with_industry_2024.pdf",
        },
        {
          id: "mba-mous-2025",
          label: "MoUs with Industry - 2025 (Signed)",
          pdf: "/programs/MBA/mba_mous_with_industry_2025.pdf",
        },
        {
          id: "mba-mous-2026",
          label: "MoUs with Industry - 2026 (Signed)",
          pdf: "/programs/MBA/mba_mous_with_industry_2026.pdf",
        },
      ],
    },
    "CO PO PSO Attainment Summary 2024-26 Batch": {
      type: "syllabus",
      content: [
        {
          id: "mba-co-po-pso-attainment-2024-26",
          label: "CO PO PSO Attainment Summary - MBA Batch 2024-26 (Signed)",
          pdf: "/programs/MBA/mba_co_po_pso_attainment_2024_26.pdf",
        },
      ],
    },
    "Alumni Connect": {
      type: "syllabus",
      content: [
        {
          id: "mba-alumni-connect-2021-27",
          label: "MBA Department - Alumni Details and Alumni Interaction (AY 2021-22 to 2026-27)",
          pdf: "/programs/MBA/mba_alumni_connect_2021_27.pdf",
        },
      ],
    },
    "Faculty Research, FDPs, Patents and Books": {
      type: "syllabus",
      content: [
        {
          id: "mba-faculty-research-fdps-patents-books",
          label: "MBA Department - Faculty Research Publications, Patents, Books, Chapters and FDPs (Year-wise)",
          pdf: "/programs/MBA/mba_faculty_research_fdps_patents_books.pdf",
        },
      ],
    },
    "Student Achievements, Internships, Live Projects and ED Cell": {
      type: "syllabus",
      content: [
        {
          id: "mba-student-achievements-internships-ed-cell",
          label: "MBA Department - Student Achievements, Internships, Live Projects and ED Cell Activities (Year-wise)",
          pdf: "/programs/MBA/mba_student_achievements_internships_ed_cell.pdf",
        },
      ],
    },
    Newsletter: {
      type: "syllabus",
      content: [
        {
          id: "mba-newsletter-2018-19-mar",
          label: "MBA Newsletter 2018-19 (March 2019) - Campus Drone Issue 03",
          pdf: "/programs/MBA/mba_newsletter_2018_19_mar.pdf",
        },
        {
          id: "mba-newsletter-2022-23-oct-feb",
          label: "MBA Newsletter 2022-23 (Oct 2022-Feb 2023) - The Campus Chronicle Vol I",
          pdf: "/programs/MBA/mba_newsletter_2022_23_oct_feb.pdf",
        },
        {
          id: "mba-newsletter-2025-26-sep-oct",
          label: "MBA Newsletter 2025-26 (Sept-Oct 2025) - The Campus Chronicle",
          pdf: "/programs/MBA/mba_newsletter_2025_26_sep_oct.pdf",
        },
        {
          id: "mba-newsletter-2025-26-nov-feb",
          label: "MBA Newsletter 2025-26 (Nov 2025-Feb 2026) - Campus Chronicles",
          pdf: "/programs/MBA/mba_newsletter_2025_26_nov_feb.pdf",
        },
        {
          id: "mba-newsletter-2026-jul-dec",
          label: "MBA Newsletter - The Campus Chronicle (July-December 2026)",
          pdf: "/programs/MBA/mba_newsletter_2026_jul_dec.pdf",
        },
      ],
    },
    Staff: {
      type: "staff",
      content: staffData,
    },
  };

  const tabs = Object.keys(sectionContent);

  // Render content by type
  const renderContent = (data) => {
    switch (data.type) {
      case "accordion":
        return (
          <div className="space-y-3 md:space-y-4">
            {Object.entries(data.content).map(([title, items]) => (
              <div key={title} className="border border-gray-200 rounded-lg">
                <details className="group">
                  <summary className="flex justify-between items-center p-3 md:p-4 cursor-pointer bg-gray-50 hover:bg-gray-100 rounded-lg">
                    <h4 className="font-semibold text-secondary text-lg">
                      {title}
                    </h4>
                    <span className="transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>

                  <div className="p-3 md:p-4 pt-2 space-y-2">
                    {items.map((item, i) =>
                      typeof item === "object" && item.pdf ? (
                        <a
                          key={i}
                          href={item.pdf}
                          target="_blank"
                          className="text-secondary underline font-medium hover:text-secondary/80"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <p key={i} className="text-gray-700">
                          {item}
                        </p>
                      ),
                    )}
                  </div>
                </details>
              </div>
            ))}
          </div>
        );
      case "text":
        return (
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            {data.content}
          </div>
        );
      case "notice":
        return <p className="text-gray-600 text-lg">{data.content}</p>;
      case "table":
        return (
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-2 md:p-3 border-b font-semibold">Program</th>
                  <th className="p-2 md:p-3 border-b font-semibold">Intake</th>
                  <th className="p-2 md:p-3 border-b font-semibold">
                    Duration
                  </th>
                  <th className="p-2 md:p-3 border-b font-semibold">Type</th>
                </tr>
              </thead>

              <tbody>
                {data.content.map((row, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 md:p-3">{row.program}</td>
                    <td className="p-2 md:p-3">{row.intake}</td>
                    <td className="p-2 md:p-3">{row.duration}</td>
                    <td className="p-2 md:p-3">{row.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "syllabus":
        return (
          <div className="space-y-3 md:space-y-4">
            {data.content.map((item) => {
              const isExcelOrDoc =
                item.pdf.endsWith(".xlsx") ||
                item.pdf.endsWith(".xls") ||
                item.pdf.endsWith(".docx") ||
                item.pdf.endsWith(".doc");
              const isPdf = item.pdf.endsWith(".pdf");
              const isPreviewOpen =
                activePreviewId === item.id ||
                (active === "Innovative Pedagogy by Faculty Members – MBA Course" &&
                  activePreviewId !== "closed");

              return (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-lg p-3 md:p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h5 className="font-semibold text-gray-800 flex-1">
                      {item.label}
                    </h5>
                    <div className="flex flex-nowrap shrink-0 gap-2">
                      {isPdf && (
                        <button
                          onClick={() => {
                            if (isPreviewOpen) {
                              setActivePreviewId("closed");
                            } else {
                              setActivePreviewId(item.id);
                            }
                          }}
                          className="px-4 py-2 bg-secondary text-white rounded-md text-sm hover:bg-secondary/90 transition-colors whitespace-nowrap"
                        >
                          {isPreviewOpen ? "Close Preview" : "View"}
                        </button>
                      )}
                      <a
                        href={item.pdf}
                        download
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md text-sm hover:bg-gray-300 transition-colors font-medium whitespace-nowrap"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                  {isPdf && isPreviewOpen && (
                    <div className="mt-4 border-t pt-4">
                      <iframe
                        src={item.pdf}
                        className="w-full h-[700px] border rounded-lg"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );

      case "entcLabs":
        return (
          <div>
            <h4 className="font-semibold text-secondary text-lg mb-3 md:mb-4">
              Department Laboratories
            </h4>

            <div className="overflow-x-auto border border-gray-300 rounded-lg">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="border p-2 md:p-3">Sr. No.</th>
                    <th className="border p-2 md:p-3">Lab No.</th>
                    <th className="border p-2 md:p-3">Lab Name</th>
                    <th className="border p-2 md:p-3">Total PCs</th>
                    <th className="border p-2 md:p-3">Configuration</th>
                    <th className="border p-2 md:p-3">Software Installed</th>
                  </tr>
                </thead>

                <tbody>
                  {data.content.map((lab, index) => (
                    <tr key={index} className="border-b align-top">
                      <td className="border p-2 md:p-3">{lab.srNo}</td>
                      <td className="border p-2 md:p-3">{lab.labNo}</td>
                      <td className="border p-2 md:p-3">{lab.labName}</td>
                      <td className="border p-2 md:p-3">{lab.totalPCs}</td>
                      <td className="border p-2 md:p-3 whitespace-pre-line">
                        {lab.configuration}
                      </td>
                      <td className="border p-2 md:p-3 whitespace-pre-line">
                        {lab.software}
                      </td>
                    </tr>
                  ))}

                  {/* Total PCs Row */}
                  <tr className="font-semibold bg-gray-50">
                    <td className="border p-2 md:p-3" colSpan={3}>
                      Total PCs
                    </td>
                    <td className="border p-2 md:p-3">75</td>
                    <td className="border p-2 md:p-3" colSpan={2}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      // ========== UPDATED MECHANICAL LAB TABLE (2 COLUMNS) ==========

      default:
        return null;
      case "staff":
        const StaffPhoto = ({ src, alt }) => {
          const [currentSrc, setCurrentSrc] = useState(
            src || "/faculty/newFaculty/placeholder.avif",
          );
          const [hasError, setHasError] = useState(false);

          return hasError ? (
            <div className="w-32 h-40 flex items-center justify-center rounded-lg mb-4 bg-gray-100 shadow-sm border border-gray-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-full h-full p-2 text-gray-300"
                aria-hidden="true"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
                <path d="M18.36 16.46a7 7 0 00-12.72 0c-.35.58.1 1.28.77 1.28h11.38c.66 0 1.12-.7.57-1.28z" />
              </svg>
            </div>
          ) : (
            <div className="w-32 h-40 overflow-hidden rounded-lg mb-4 bg-gray-100 shadow-sm border border-gray-100">
              <Image
                src={currentSrc}
                alt={alt}
                width={128}
                height={160}
                className="w-full h-full object-cover object-top"
                onError={() => {
                  setHasError(true);
                }}
              />
            </div>
          );
        };

        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 px-4">
            {data.content.map((staff, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="bg-white rounded-xl shadow-md border border-gray-200 flex flex-col items-center text-center p-5 hover:shadow-lg transition-all duration-300"
              >
                <StaffPhoto src={staff.image} alt={staff.name} />

                <div className="w-full flex-1 flex flex-col">
                  <h4 className="font-bold text-gray-900 mb-1 leading-snug">
                    {staff.name}
                  </h4>
                  <p className="text-blue-700 font-semibold text-xs mb-4 uppercase tracking-wider">
                    {staff.designation}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-100 space-y-2 text-left">
                    <div className="text-[11px]">
                      <span className="text-gray-400 font-bold uppercase mr-1">
                        ID NO:
                      </span>
                      <span className="text-gray-700 font-medium font-mono">
                        {staff.id}
                      </span>
                    </div>
                    <div className="text-[11px]">
                      <span className="text-gray-400 font-bold uppercase mr-1">
                        Qualification:
                      </span>
                      <span className="text-gray-700 font-medium">
                        {staff.qualification}
                      </span>
                    </div>
                    <div className="text-[11px]">
                      <span className="text-gray-400 font-bold uppercase mr-1">
                        Joining Date:
                      </span>
                      <span className="text-gray-700 font-medium font-mono">
                        {staff.doj}
                      </span>
                    </div>
                    <div className="text-[11px]">
                      <span className="text-gray-400 font-bold uppercase mr-1">
                        Birth Date:
                      </span>
                      <span className="text-gray-700 font-medium font-mono">
                        {staff.dob}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        );
    }
  };

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white text-black py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 md:mb-12">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            Department of MBA
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Empowering future innovators with cutting-edge education and
            research in business administration and management
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* LEFT MENU */}
          <nav className="lg:col-span-1 bg-white rounded-xl shadow-sm p-4 md:p-6 space-y-1 md:space-y-2 sticky top-24 self-start border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-3 md:mb-4 text-lg">
              Quick Links
            </h3>

            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActive(tab);
                  setActivePreviewId(null);

                  if (window.innerWidth < 1024) {
                    setTimeout(() => {
                      const el = document.getElementById("right-content");
                      if (el) {
                        const yOffset = -160; // 🔥 adjust this if needed (navbar height)
                        const y =
                          el.getBoundingClientRect().top +
                          window.pageYOffset +
                          yOffset;

                        window.scrollTo({ top: y, behavior: "smooth" });
                      }
                    }, 50);
                  }
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                  active === tab
                    ? "bg-secondary text-white shadow-md"
                    : "hover:bg-gray-50 text-gray-700 hover:text-secondary hover:border-l-4 hover:border-secondary"
                }`}
              >
                <span className="font-medium">{tab}</span>
              </button>
            ))}
          </nav>

          {/* RIGHT CONTENT */}
          <div
            id="right-content"
            className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 md:p-8 border border-gray-100"
          >
            <div className="mb-4 md:mb-6 pb-4 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-secondary">{active}</h3>
            </div>

            <div className="content-area">
              {renderContent(sectionContent[active])}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
