import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ClipboardCheck, FileText, Users, Bell, Mail, Phone, ExternalLink,
  GraduationCap, MapPin, Menu, X, ShieldCheck, Briefcase, Layers, Lock, Archive, TrendingUp,
  AlertTriangle, UserCheck, CheckCircle, Clock, Building2, CheckSquare, Globe, Laptop, Star, Award, Network, PieChart, BarChart, ClipboardList, MonitorPlay, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiRequest } from '../utils/api.js';

const HomePage = () => {
  const navigate = useNavigate();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [activeRole, setActiveRole] = useState('student');
  const [activeMode, setActiveMode] = useState('onsite');
  const [activePhase, setActivePhase] = useState('registration');
  const [activeSlide, setActiveSlide] = useState(0);

  const slideCaptions = [
    "DIMS Overview – A digital platform replacing manual internship coordination",
    "Student Dashboard – Track tasks, deadlines & reports in real time",
    "Internship Registration – Multi-pathway approval workflow",
    "Faculty Assignment – Smart cap of 5 students per supervisor",
    "Task Management – Site supervisors assign and track progress",
    "Weekly Log Submission – Automated accountability loop",
    "Evaluation Engine – Weighted scoring: 40/40/20 model",
    "Freelance Mode – Fiverr/Upwork integration with verified gigs",
    "Notice Board – System-wide announcements and alerts",
    "Placement Approval – University and site supervisor sign-off",
    "HOD Dashboard – Macro-level monitoring and oversight",
    "Report Generation – Auto-generated marksheets and summaries",
    "Email Centre – Automated credential and notification dispatch",
    "Historical Archives – Restricted data vault for past cycles",
    "System Reset – Clean cycle turnover for the next cohort"
  ];

  const phasesData = [
    {
      id: 'registration',
      title: 'Registration & Setup',
      icon: <ShieldCheck className="w-6 h-6" />,
      content: (
        <div className="space-y-8">
          <div>
            <h4 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">Registration & System Setup</h4>
            <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">Admin triggers the cycle, unlocking the portal and dispatching automated credentials to stakeholders via the Email Centre.</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-600">
              <AlertTriangle className="w-24 h-24 sm:w-32 sm:h-32" />
            </div>
            <div className="flex gap-4 relative z-10">
              <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-amber-900 mb-2 text-sm sm:text-base">System Constraint: Strict Eligibility Gateway</h5>
                <p className="text-xs sm:text-sm text-amber-800 font-medium leading-relaxed">Academic merit is locked to institutional records. Students with a <span className="font-black bg-amber-200/50 px-1 rounded">GPA Greater than 2.0</span> are automatically flagged as ineligible and barred from system entry.</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-blue-200 transition-colors">
              <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-blue-600 mb-3"><Lock className="w-5 h-5" /></div>
              <h6 className="font-bold text-gray-900 text-sm">Mandatory Gate</h6>
              <p className="text-xs text-gray-500 mt-1">Institutional registration must be completed before accessing the cycle.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-emerald-200 transition-colors">
              <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-emerald-600 mb-3"><Bell className="w-5 h-5" /></div>
              <h6 className="font-bold text-gray-900 text-sm">Global Utilities</h6>
              <p className="text-xs text-gray-500 mt-1">Notice board deploys system-wide pop-up alerts during this phase.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'placement',
      title: 'Placement & Approvals',
      icon: <Briefcase className="w-6 h-6" />,
      content: (
        <div className="space-y-8">
          <div>
            <h4 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">Placement Pathways</h4>
            <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">Students select their internship pathway while the system manages strict faculty distribution limits.</p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 sm:p-6 shadow-sm">
            <h5 className="font-bold text-blue-900 mb-4 flex items-center gap-2"><Layers className="w-5 h-5" /> Distinct Pathways</h5>
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm border border-blue-50 hover:border-blue-200 transition-all">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-black flex-shrink-0 text-sm">1</div>
                <div>
                  <h6 className="font-bold text-gray-900 text-sm">University-Assigned</h6>
                  <p className="text-xs text-gray-500 mt-1">Direct pathway proceeding straight to University Final Approval without manual constraints.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm border border-blue-50 hover:border-emerald-200 transition-all">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-black flex-shrink-0 text-sm">2</div>
                <div>
                  <h6 className="font-bold text-gray-900 text-sm">Self-Secured <span className="font-medium text-gray-400">(Remote/On-site/Hybrid/Freelance)</span></h6>
                  <p className="text-xs text-gray-500 mt-1"><span className="text-amber-600 font-bold">Manual Entry Constraint:</span> Company details and Site Supervisor info (Email/Phone) must be input before proceeding to approval.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 sm:p-6 border border-gray-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h6 className="font-bold text-gray-900 text-sm mb-1">Faculty Assignment Logic</h6>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">System strictly caps faculty assignments at a <span className="font-black text-indigo-600 bg-indigo-100/50 px-1 rounded">maximum of 5 students</span> per supervisor. Supervisors accept/reject before Office validation.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'execution',
      title: 'Execution & Evaluation',
      icon: <CheckSquare className="w-6 h-6" />,
      content: (
        <div className="space-y-8">
          <div>
            <h4 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">The Accountability Loop</h4>
            <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">A continuous tri-party cycle tracking practical performance and academic merit dynamically.</p>
          </div>

          <div className="relative py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white border-2 border-indigo-100 rounded-xl p-5 text-center shadow-sm hover:shadow-md hover:border-indigo-300 transition-all group">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-100 transition-colors"><Building2 className="w-6 h-6" /></div>
                <h6 className="font-black text-gray-900 text-sm mb-2">Site Supervisor</h6>
                <p className="text-xs text-gray-500 leading-relaxed">Assigns practical tasks (individual/bulk) and sets formal deadlines.</p>
              </div>

              <div className="bg-white border-2 border-emerald-100 rounded-xl p-5 text-center shadow-sm hover:shadow-md hover:border-emerald-300 transition-all group">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-100 transition-colors"><Users className="w-6 h-6" /></div>
                <h6 className="font-black text-gray-900 text-sm mb-2">Student</h6>
                <p className="text-xs text-gray-500 leading-relaxed">Executes tasks, tracks deadlines, and submits work via portal.</p>
              </div>

              <div className="bg-white border-2 border-amber-100 rounded-xl p-5 text-center shadow-sm hover:shadow-md hover:border-amber-300 transition-all group">
                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-100 transition-colors"><GraduationCap className="w-6 h-6" /></div>
                <h6 className="font-black text-gray-900 text-sm mb-2">Faculty Supervisor</h6>
                <p className="text-xs text-gray-500 leading-relaxed">Dual-review process. Reviews submissions and grades performance independently.</p>
              </div>
            </div>

            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-indigo-200 via-emerald-200 to-amber-200 -z-10 translate-y-[-1rem]"></div>
          </div>

          <div className="bg-primary/5 rounded-xl p-5 border border-primary/10 flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary shadow-sm flex-shrink-0">
              <ArrowRight className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-primary/80 font-bold leading-relaxed">
              This loop ensures constant engagement, replacing scattered communications with a centralized, auditable academic record.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'finalisation',
      title: 'Finalisation & Certs',
      icon: <TrendingUp className="w-6 h-6" />,
      content: (
        <div className="space-y-8">
          <div>
            <h4 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">The Evaluation Engine</h4>
            <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">Automated calculation and dynamic generation of final academic performance records.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4 bg-gray-50 rounded-2xl p-5 sm:p-6 border border-gray-200">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center flex-1">
              <h6 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Site Marks</h6>
              <div className="text-3xl font-black text-gray-900 mb-3">/10</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-white bg-indigo-600 py-1.5 px-3 rounded-md w-full block">50% Weight</div>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                <span className="text-gray-400 font-black text-xl">+</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center flex-1">
              <h6 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Faculty Marks</h6>
              <div className="text-3xl font-black text-gray-900 mb-3">/10</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-white bg-amber-600 py-1.5 px-3 rounded-md w-full block">50% Weight</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden shadow-lg shadow-emerald-900/20">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
            <h5 className="text-white font-black text-lg sm:text-xl mb-3 relative z-10">Automated Final Assignment Score</h5>
            <p className="text-xs sm:text-sm text-emerald-50 font-medium relative z-10 leading-relaxed max-w-lg mx-auto">
              System dynamically generates complete marksheets detailing student info, registration numbers, and precise scores.
              <span className="block mt-2 font-bold text-white">Inputs are permanently locked. HOD unlocks macro-level monitoring.</span>
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'closure',
      title: 'Archiving & Closure',
      icon: <Archive className="w-6 h-6" />,
      content: (
        <div className="space-y-8">
          <div>
            <h4 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">Archiving & System Reset</h4>
            <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">Securing historical data safely and prepping the ecosystem for the next registration cohort.</p>
          </div>

          <div className="grid gap-4 sm:gap-5">
            <div className="flex gap-4 p-5 sm:p-6 bg-white border border-gray-100 hover:border-blue-200 rounded-xl shadow-sm items-start transition-colors">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0"><CheckCircle className="w-6 h-6" /></div>
              <div>
                <h6 className="font-bold text-gray-900 text-sm sm:text-base mb-1">Cycle Conclusion</h6>
                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">The entire internship cycle is officially concluded and moved to secure historical archives.</p>
              </div>
            </div>

            <div className="flex gap-4 p-5 sm:p-6 bg-white border border-gray-100 hover:border-rose-200 rounded-xl shadow-sm items-start transition-colors">
              <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center flex-shrink-0"><Lock className="w-6 h-6" /></div>
              <div>
                <h6 className="font-bold text-gray-900 text-sm sm:text-base mb-1">Restricted Access Data Vault</h6>
                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">Historical data (full cycle breakdowns, student records, performance data) is strictly restricted to the Internship Office and HOD.</p>
              </div>
            </div>

            <div className="flex gap-4 p-5 sm:p-6 bg-white border border-gray-100 hover:border-indigo-200 rounded-xl shadow-sm items-start transition-colors">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0"><Clock className="w-6 h-6" /></div>
              <div>
                <h6 className="font-bold text-gray-900 text-sm sm:text-base mb-1">System Reset</h6>
                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">The active portal is cleared of temporary state and prepped for the next incoming cohort registration.</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const rolesData = [
    {
      id: 'student',
      title: 'Student Intern',
      icon: <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: 'sky',
      details: [
        "Must have completed 4 semesters and maintain CGPA ≥ 2.0.",
        "Demonstrate professionalism, punctuality, and accountability.",
        "Submit weekly logs, a 3500-word Final Report, and a reflective summary.",
        "Must not enroll in other courses if taking summer internship."
      ]
    },
    {
      id: 'site',
      title: 'Site Supervisor',
      icon: <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: 'sky',
      details: [
        "Introduces intern to organizational culture and project requirements.",
        "Allocates tasks and supervises day-to-day performance.",
        "Submits two performance evaluations (mid-term and final).",
        "Holds 40% weightage in the final evaluation."
      ]
    },
    {
      id: 'faculty',
      title: 'Faculty Supervisor',
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: 'sky',
      details: [
        "Assigned by Internship Office to monitor academic progress.",
        "Reviews all reports and evaluations submitted by the intern.",
        "Acts as a liaison between host organization and university.",
        "Holds 40% weightage in the final evaluation."
      ]
    },
    {
      id: 'office',
      title: 'Internship Office',
      icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: 'sky',
      details: [
        "Establishes MoUs and arranges placement opportunities.",
        "Maintains a complete database of all student records and reports.",
        "Assigns supervisory roles and organizes expos/meetups.",
        "Holds 20% weightage in final evaluation (Proposal, Logs, Final Report)."
      ]
    }
  ];

  const journeySteps = [
    { num: "1", title: "Consent", desc: "Submit interest mid-preceding semester." },
    { num: "2", title: "Registration", desc: "Formal enrollment in the course." },
    { num: "3", title: "Approval", desc: "Placement & mode validation." },
    { num: "4", title: "TOR", desc: "Submit Design Statement in Week 1." },
    { num: "5", title: "Engagement", desc: "6-8 weeks of practical work." },
    { num: "6", title: "Reporting", desc: "Weekly logs & 3500-word Final Report." },
    { num: "7", title: "Evaluation", desc: "Final 40/40/20 weighted assessment." }
  ];

  useEffect(() => {
    const fetchPublicNotices = async () => {
      try {
        const data = await apiRequest('/notices/public', { silent: true });
        setNotices(data || []);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => fetchPublicNotices());
    } else {
      setTimeout(fetchPublicNotices, 0);
    }
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);

    const element = document.getElementById(id);
    if (element) {
      const offset = 88;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-lightbg font-poppins selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[72px] lg:h-20 flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer min-w-0"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img
              src="/cuilogo.png"
              alt="University Logo"
              className="h-10 sm:h-11 lg:h-12 w-auto flex-shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base lg:text-lg font-black text-primary leading-tight truncate">
                CUI Abbottabad
              </h1>
              <p className="text-[9px] sm:text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] sm:tracking-widest leading-tight">
                Internship Portal
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-sm font-bold text-gray-600 hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-bold text-gray-600 hover:text-primary transition-colors"
            >
              About Program
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="text-sm font-bold text-gray-600 hover:text-primary transition-colors"
            >
              Guidelines/Process
            </button>
            <button
              onClick={() => scrollToSection('announcements')}
              className="text-sm font-bold text-gray-600 hover:text-primary transition-colors"
            >
              Announcements
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-bold text-gray-600 hover:text-primary transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => navigate('/login')}
              className="hidden sm:flex bg-primary text-white px-4 md:px-5 lg:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black hover:bg-blue-800 transition-all hover:shadow-lg hover:shadow-primary/25 active:scale-95 items-center gap-2 whitespace-nowrap"
            >
              Portal Login
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="lg:hidden w-11 h-11 rounded-xl border border-blue-100 bg-white text-primary flex items-center justify-center hover:bg-blue-50 transition-all"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-[420px] border-t border-blue-100' : 'max-h-0'
            }`}
        >
          <div className="px-4 sm:px-6 py-4 bg-white">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full text-left px-3 py-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="w-full text-left px-3 py-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors"
              >
                About Program
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="w-full text-left px-3 py-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors"
              >
                Guidelines/Process
              </button>
              <button
                onClick={() => scrollToSection('announcements')}
                className="w-full text-left px-3 py-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors"
              >
                Announcements
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full text-left px-3 py-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors"
              >
                Contact
              </button>

              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate('/login');
                }}
                className="sm:hidden mt-2 w-full bg-primary text-white px-4 py-3 rounded-xl text-sm font-black hover:bg-blue-800 transition-all flex items-center justify-center gap-2"
              >
                Portal Login
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 md:pb-28 lg:pb-36 overflow-hidden min-h-[80vh] lg:min-h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <picture>
            <source srcSet="/cuimage.webp" type="image/webp" />
            <img
              src="/cuimage.png"
              alt="Aerial view of COMSATS University Islamabad Abbottabad Campus"
              width={1920}
              height={1080}
              fetchpriority="high"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover opacity-20 scale-105"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#fafafa] via-transparent to-[#fafafa]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full">
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] sm:text-xs font-black uppercase tracking-[0.18em] sm:tracking-widest animate-bounce-slow text-center">
              <GraduationCap className="w-4 h-4 flex-shrink-0" />
              Bridging Education & Industry
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 mb-6 sm:mb-8 leading-[1.08] tracking-tight px-1">
            Professionalizing Your <br />
            <span className="text-[#1e3a8a] italic">Internship Experience</span>
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base lg:text-lg text-gray-500 mb-8 sm:mb-10 lg:mb-12 leading-relaxed px-2">
            Welcome to COMSATS University Islamabad, Abbottabad Campus's Digital Internship
            Management System (DIMS). Elevating industry standards through structured academic
            oversight and professional guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-stretch sm:items-center max-w-2xl mx-auto">
            <a
              href="/login"
              onClick={(e) => {
                e.preventDefault();
                navigate('/login');
              }}
              className="w-full sm:w-auto px-6 sm:px-8 lg:px-12 py-4 sm:py-4 lg:py-5 bg-[#1e3a8a] text-white text-base sm:text-lg font-black rounded-2xl hover:bg-blue-900 transition-all shadow-2xl shadow-blue-900/20 flex items-center justify-center gap-3 group decoration-0"
            >
              Access Portal
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="w-full sm:w-auto px-6 sm:px-8 lg:px-12 py-4 sm:py-4 lg:py-5 bg-white text-gray-700 text-base sm:text-lg font-black rounded-2xl hover:bg-gray-50 transition-all border border-gray-200 shadow-sm flex items-center justify-center decoration-0 text-center"
            >
              Learn More About Program
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 lg:py-24 bg-white border-y border-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-xs sm:text-sm font-black text-blue-500 uppercase tracking-[0.22em] sm:tracking-[0.3em] mb-4">
                The Program Purpose
              </h2>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 mb-5 sm:mb-6 leading-tight">
                Empowering Students Through Real-World Engagement
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
                The University Internship Program is a cornerstone of our academic curriculum,
                designed to provide students with critical hands-on experience. We believe that
                professional growth occurs at the intersection of academic theory and industrial
                practice.
              </p>

              <div className="space-y-6 sm:space-y-8">
                {[
                  {
                    title: 'Industry Connections',
                    desc: 'Forging paths between top-tier organizations and talented students.',
                  },
                  {
                    title: 'Skill Development',
                    desc: 'Focused mentorship to bridge the gap between classroom and workplace.',
                  },
                  {
                    title: 'Academic Oversight',
                    desc: 'Rigorous evaluation and guidance from experienced faculty supervisors.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 sm:gap-5 items-start">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#1e3a8a] animate-pulse"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base sm:text-lg">{item.title}</h4>
                      <p className="text-sm sm:text-[15px] text-gray-500 mt-1 font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-lightbg rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 relative">
              <div className="absolute -top-4 -right-4 w-20 sm:w-24 h-20 sm:h-24 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 sm:w-32 h-24 sm:h-32 bg-blue-400/10 rounded-full blur-3xl"></div>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4 relative z-10">
                <div className="bg-white p-6 sm:p-7 lg:p-8 rounded-3xl shadow-sm border border-blue-50 transform hover:-translate-y-2 transition-all min-h-[180px] flex flex-col justify-center">
                  <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-500 mb-5 sm:mb-6" />
                  <h4 className="text-2xl sm:text-3xl font-black text-primary mb-1">400+</h4>
                  <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Active Interns
                  </p>
                </div>

                <div className="bg-white p-6 sm:p-7 lg:p-8 rounded-3xl shadow-sm border border-blue-50 sm:mt-8 transform hover:-translate-y-2 transition-all min-h-[180px] flex flex-col justify-center">
                  <Users className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-500 mb-5 sm:mb-6" />
                  <h4 className="text-2xl sm:text-3xl font-black text-emerald-600 mb-1">150+</h4>
                  <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Partner Firms
                  </p>
                </div>

                <div className="bg-white p-6 sm:p-7 lg:p-8 rounded-3xl shadow-sm border border-blue-50 transform hover:-translate-y-2 transition-all min-h-[180px] flex flex-col justify-center">
                  <FileText className="w-7 h-7 sm:w-8 sm:h-8 text-amber-500 mb-5 sm:mb-6" />
                  <h4 className="text-2xl sm:text-3xl font-black text-amber-600 mb-1">100%</h4>
                  <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Digital Reports
                  </p>
                </div>

                <div className="bg-white p-6 sm:p-7 lg:p-8 rounded-3xl shadow-sm border border-blue-50 sm:mt-8 transform hover:-translate-y-2 transition-all min-h-[180px] flex flex-col justify-center">
                  <ClipboardCheck className="w-7 h-7 sm:w-8 sm:h-8 text-rose-500 mb-5 sm:mb-6" />
                  <h4 className="text-2xl sm:text-3xl font-black text-rose-600 mb-1">Top</h4>
                  <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Accreditations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guidelines & Handbook Section */}
      <section id="process" className="py-20 sm:py-24 lg:py-32 bg-[#fafbfc] border-y border-blue-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-50/50 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">


          {/* PPTX Slides: Horizontal Scrolling Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="text-center mb-10">
              <h2 className="text-xs sm:text-sm font-black text-blue-500 uppercase tracking-[0.22em] sm:tracking-[0.3em] mb-3">
                System Walkthrough
              </h2>
              <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
                See the <span className="text-primary italic">Portal in Action</span>
              </h3>
              <p className="text-gray-500 font-medium text-sm max-w-xl mx-auto">
                Explore each screen of our Digital Internship Management System — swipe or click the arrows to navigate.
              </p>
            </div>

            {/* Main slide viewer */}
            <div className="relative bg-white rounded-[2rem] shadow-2xl shadow-blue-900/10 border border-blue-50 overflow-hidden">
              {/* Slide badge */}
              <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                {activeSlide + 1} / 15
              </div>

              {/* Prev button */}
              <button
                onClick={() => setActiveSlide(s => Math.max(0, s - 1))}
                disabled={activeSlide === 0}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-gray-700 hover:bg-white hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous slide"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>

              {/* Next button */}
              <button
                onClick={() => setActiveSlide(s => Math.min(14, s + 1))}
                disabled={activeSlide === 14}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-gray-700 hover:bg-white hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next slide"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>

              {/* Slide Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="w-full"
                >
                  <img
                    src={`/slides/image${activeSlide + 1}.png`}
                    alt={`Slide ${activeSlide + 1}`}
                    className="w-full h-auto object-contain max-h-[520px]"
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Caption bar */}
              <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-blue-100">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeSlide}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="text-sm font-semibold text-gray-700 text-center"
                  >
                    {slideCaptions[activeSlide]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Thumbnail strip */}
            <div className="mt-5 overflow-x-auto pb-3 -mx-2 px-2">
              <div className="flex gap-3 w-max mx-auto">
                {Array.from({ length: 15 }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={`flex-shrink-0 w-[120px] sm:w-[140px] rounded-xl overflow-hidden border-2 transition-all duration-200 shadow-sm ${activeSlide === i
                        ? 'border-primary scale-105 shadow-lg shadow-primary/20'
                        : 'border-transparent opacity-60 hover:opacity-90 hover:border-blue-200'
                      }`}
                  >
                    <img
                      src={`/slides/image${i + 1}.png`}
                      alt={`Thumb ${i + 1}`}
                      className="w-full h-auto object-cover"
                      draggable={false}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-24"></div>

          <div className="text-center mb-16 sm:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs sm:text-sm font-black text-blue-500 uppercase tracking-[0.22em] sm:tracking-[0.3em] mb-4">
                Official Handbook Guidelines
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
                Understanding the <span className="text-primary italic">Process</span>
              </h3>
              <p className="max-w-3xl mx-auto text-sm sm:text-base text-gray-500 font-medium leading-relaxed px-4">
                A structured, credit-bearing academic component integrating learning with practical industry experience. Here is everything you need to know about navigating the internship lifecycle.
              </p>
            </motion.div>
          </div>

          {/* 1. Quick Glance: Eligibility & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-xl shadow-blue-900/5 border border-blue-50 hover:border-blue-200 transition-all flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-gray-900 mb-2">Duration</h4>
              <p className="text-gray-500 text-sm font-medium">6–8 continuous weeks amounting to <span className="font-black text-gray-900">3 Credit Hours</span>. Registration coincides with semester limits.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-xl shadow-emerald-900/5 border border-emerald-50 hover:border-emerald-200 transition-all flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-gray-900 mb-2">Eligibility</h4>
              <p className="text-gray-500 text-sm font-medium">Successfully completed at least 4 semesters with a minimum <span className="font-black text-gray-900">CGPA of 2.0</span>.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-xl shadow-amber-900/5 border border-amber-50 hover:border-amber-200 transition-all flex flex-col items-center text-center group md:col-span-2 lg:col-span-1"
            >
              <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MonitorPlay className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-gray-900 mb-2">Technical Focus</h4>
              <p className="text-gray-500 text-sm font-medium">Strictly computing-focused. <span className="text-rose-500 font-bold">Non-technical jobs</span> (e.g., content writing, data entry) are completely prohibited.</p>
            </motion.div>
          </div>

          {/* 2. Internship Modes */}
          <div className="mb-24">
            <h3 className="text-2xl sm:text-3xl font-black text-center mb-10">Approved Internship Modes</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Standard Modes */}
              <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col gap-4 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Building2 className="w-6 h-6" /></div>
                  <h4 className="text-xl font-black">On-Site</h4>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">A traditional, location-based internship where the student is required to be physically present at the premises of the host organization.</p>
              </div>

              <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col gap-4 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Laptop className="w-6 h-6" /></div>
                  <h4 className="text-xl font-black">Virtual</h4>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">Students work remotely coordinated through digital platforms, allowing flexibility while maintaining professional engagement.</p>
              </div>

              {/* Freelancing Special Card */}
              <div className="bg-[#0e1726] text-white rounded-[2rem] p-6 sm:p-8 border border-gray-800 shadow-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1dbf73]/10 to-transparent"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#1dbf73]/20 text-[#1dbf73] rounded-xl"><Globe className="w-6 h-6" /></div>
                    <h4 className="text-xl font-black">Freelancing (Fiverr/Upwork)</h4>
                  </div>
                  <p className="text-sm text-gray-400 mb-6 font-medium">Students may complete internships through verified freelance technical gigs, provided they meet strict metrics:</p>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-sm font-bold items-center"><CheckCircle className="w-4 h-4 text-[#1dbf73]" /> Earn a min. of <span className="text-[#1dbf73]">$500</span> or 2 gigs.</li>
                    <li className="flex gap-3 text-sm font-bold items-center"><CheckCircle className="w-4 h-4 text-[#1dbf73]" /> Maintain a <span className="text-[#1dbf73]">4.0/5.0</span> average rating.</li>
                    <li className="flex gap-3 text-sm font-bold items-center"><CheckCircle className="w-4 h-4 text-[#1dbf73]" /> Completely personalized profile.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 3. The 4 Key Roles (Interactive Tabs) */}
          <div className="mb-24">
            <div className="text-center mb-10">
              <h3 className="text-2xl sm:text-3xl font-black mb-4">The Supervisory Framework</h3>
              <p className="text-gray-500 font-medium max-w-2xl mx-auto text-sm sm:text-base">Each intern is supported by a structured framework to ensure effective academic guidance and professional development.</p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-2xl shadow-blue-900/5 border border-blue-50">
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
                {rolesData.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setActiveRole(role.id)}
                    className={`relative px-5 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeRole === role.id ? 'text-white' : 'text-gray-500 hover:bg-gray-50'
                      }`}
                  >
                    {activeRole === role.id && (
                      <motion.div
                        layoutId="roleTab"
                        className={`absolute inset-0 rounded-xl bg-sky-400`}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {role.icon} {role.title}
                    </span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-4xl mx-auto"
                >
                  {rolesData.map(role => role.id === activeRole && (
                    <div key={role.id} className="grid sm:grid-cols-2 gap-6">
                      {role.details.map((detail, idx) => (
                        <div key={idx} className={`p-5 rounded-2xl bg-sky-50/50 border border-sky-100 flex gap-4 items-start shadow-sm`}>
                          <div className={`mt-1 text-sky-500`}><CheckSquare className="w-5 h-5" /></div>
                          <p className="text-sm font-medium text-gray-700 leading-relaxed">{detail}</p>
                        </div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 4. The 7-Step Journey */}
          <div className="mb-24">
            <h3 className="text-2xl sm:text-3xl font-black text-center mb-16">The 7-Step Process Timeline</h3>
            <div className="relative max-w-4xl mx-auto">
              {/* Center vertical line - only visible on md+ */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-100 via-blue-300 to-blue-100 -ml-[1px]"></div>
              {/* Mobile left line */}
              <div className="md:hidden absolute left-[27px] top-0 bottom-0 w-[2px] bg-blue-100"></div>

              <div className="space-y-10">
                {journeySteps.map((step, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.05 }}
                      className="relative flex items-center gap-0"
                    >
                      {/* Mobile layout - all items left-aligned */}
                      <div className="flex md:hidden items-center gap-4 w-full">
                        <div className="w-14 h-14 flex-shrink-0 bg-white rounded-full border-4 border-blue-100 shadow-lg flex items-center justify-center text-primary font-black text-xl hover:border-primary hover:scale-110 transition-all">
                          {step.num}
                        </div>
                        <div className="flex-1 bg-white p-5 rounded-2xl shadow-xl shadow-blue-900/5 border border-blue-50 hover:border-blue-200 transition-all group">
                          <h4 className="text-lg font-black text-gray-900 mb-1 group-hover:text-primary transition-colors">{step.title}</h4>
                          <p className="text-sm font-medium text-gray-500 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>

                      {/* Desktop 3-column layout */}
                      <div className="hidden md:flex items-center w-full">
                        {/* LEFT half */}
                        <div className="w-1/2 flex justify-end pr-6">
                          {isLeft ? (
                            <div className="bg-white p-5 rounded-2xl shadow-xl shadow-blue-900/5 border border-blue-50 hover:border-blue-200 hover:shadow-2xl transition-all w-full text-right group">
                              <h4 className="text-lg font-black text-gray-900 mb-1 group-hover:text-primary transition-colors">{step.title}</h4>
                              <p className="text-sm font-medium text-gray-500 leading-relaxed">{step.desc}</p>
                            </div>
                          ) : (
                            <div className="w-full" />
                          )}
                        </div>

                        {/* Center bubble - real flex child, equal spacing guaranteed */}
                        <div className="flex-shrink-0 w-14 h-14 bg-white rounded-full border-4 border-blue-100 shadow-lg flex items-center justify-center text-primary font-black text-xl hover:border-primary hover:scale-110 transition-all z-10">
                          {step.num}
                        </div>

                        {/* RIGHT half */}
                        <div className="w-1/2 flex justify-start pl-6">
                          {!isLeft ? (
                            <div className="bg-white p-5 rounded-2xl shadow-xl shadow-blue-900/5 border border-blue-50 hover:border-blue-200 hover:shadow-2xl transition-all w-full group">
                              <h4 className="text-lg font-black text-gray-900 mb-1 group-hover:text-primary transition-colors">{step.title}</h4>
                              <p className="text-sm font-medium text-gray-500 leading-relaxed">{step.desc}</p>
                            </div>
                          ) : (
                            <div className="w-full" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>


          {/* 5. The Evaluation Breakdown */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-center mb-10">Evaluation & Assessment Weightage</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Standard */}
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-blue-50 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6"><PieChart className="w-8 h-8" /></div>
                <h4 className="text-xl font-black mb-6">On-Site / Virtual</h4>
                <div className="w-full space-y-4">
                  <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                    <span className="font-bold text-gray-700">Site Supervisor</span>
                    <span className="font-black text-indigo-600 bg-indigo-100 px-3 py-1 rounded-lg">50%</span>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                    <span className="font-bold text-gray-700">Faculty Supervisor</span>
                    <span className="font-black text-amber-600 bg-amber-100 px-3 py-1 rounded-lg">50%</span>
                  </div>
                </div>
              </div>

              {/* Freelance */}
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-blue-50 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6"><BarChart className="w-8 h-8" /></div>
                <h4 className="text-xl font-black mb-6">Freelance Based</h4>
                <div className="w-full space-y-4 mt-auto">
                  <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                    <span className="font-bold text-gray-700">Faculty Supervisor</span>
                    <span className="font-black text-amber-600 bg-amber-100 px-3 py-1 rounded-lg">100%</span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-xl opacity-0">
                    <span className="font-bold text-center w-full">Full Evaluation Control</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 max-w-3xl mx-auto bg-rose-50 border border-rose-100 rounded-2xl p-6 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              <AlertTriangle className="w-6 h-6 text-rose-500" />
              <p className="text-sm font-bold text-rose-800">
                A minimum of <span className="text-rose-600 text-base">60 marks</span> is required to pass the internship component.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Announcements */}
      <section
        id="announcements"
        className="py-16 sm:py-20 lg:py-24 bg-gray-900 text-white selection:bg-white/20 selection:text-white overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[100px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 sm:mb-14 lg:mb-16 gap-5 sm:gap-6">
            <div className="max-w-xl">
              <h2 className="text-xs sm:text-sm font-black text-blue-400 uppercase tracking-[0.22em] sm:tracking-[0.3em] mb-4">
                Latest Updates
              </h2>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight">
                University Announcements <br /> & Program News
              </h3>
            </div>
            <button className="w-full md:w-auto text-sm font-black bg-white/10 hover:bg-white/20 px-5 sm:px-6 py-3 rounded-full transition-all flex items-center justify-center gap-2">
              View All News <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="h-64 rounded-3xl bg-white/5 animate-pulse"></div>
              ))
            ) : notices.length > 0 ? (
              notices.map((notice, i) => (
                <div
                  key={i}
                  className="bg-white/5 border border-white/10 p-6 sm:p-7 lg:p-8 rounded-[1.75rem] sm:rounded-[2rem] hover:bg-white/10 transition-all group h-full"
                >
                  <div className="flex items-center gap-3 mb-5 sm:mb-6 text-blue-400">
                    <Bell className="w-4 h-4 flex-shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {new Date(notice.createdAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold mb-4 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {notice.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 sm:mb-8 line-clamp-3">
                    {notice.content}
                  </p>
                  <button
                    className="flex items-center gap-2 text-sm font-bold text-white group-hover:gap-4 transition-all focus:outline-none focus:underline"
                    aria-label={`Read full notice: ${notice.title}`}
                  >
                    Read Full Notice <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center mx-auto w-full">
                <p className="text-gray-400 font-bold">No active announcements at this moment.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row">
            <div className="p-6 sm:p-10 lg:p-16 xl:p-20 lg:w-3/5">
              <h2 className="text-xs sm:text-sm font-black text-blue-300 uppercase tracking-[0.22em] sm:tracking-[0.3em] mb-4">
                Contact Us
              </h2>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-8 sm:mb-10 lg:mb-12 leading-tight">
                Need Assistance? <br /> We're here to help.
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-white font-bold mb-1">Email Us</h5>
                    <p className="text-blue-200 text-sm break-all sm:break-normal">
                      csinternshipoffice@cuiatd.edu.pk
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h5 className="text-white font-bold mb-1">Call Us</h5>
                    <p className="text-blue-200 text-sm">+92-323-4520282</p>
                  </div>
                </div>

                <div className="flex gap-4 sm:col-span-2 items-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h5 className="text-white font-bold mb-1">Our Location</h5>
                    <p className="text-blue-200 text-sm leading-relaxed">
                      Room: S414 S-Block
                      COMSATS University Islamabad, Abbottabad - Dhamtour Campus
                      Dhamtour Road, Abbottabad
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/5 relative min-h-[320px] sm:min-h-[360px] lg:min-h-[400px]">
              <div className="absolute inset-0 bg-blue-800/50 backdrop-blur-3xl p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl w-full max-w-md mx-auto">
                  <h4 className="text-gray-900 font-black text-lg sm:text-xl mb-2 text-center">
                    Internship Office
                  </h4>
                  <p className="text-gray-500 text-sm text-center mb-6 sm:mb-8 font-medium italic leading-relaxed">
                    Monday - Friday: 08:30 AM - 04:30 PM
                  </p>

                  <div className="space-y-4">
                    <a
                      href="mailto:csinternshipoffice@cuiatd.edu.pk"
                      className="w-full py-4 bg-primary text-white font-black rounded-xl hover:bg-blue-800 transition-all flex items-center justify-center gap-2"
                    >
                      Submit Query <ArrowRight className="w-4 h-4" />
                    </a>
                    <button className="w-full py-3.5 sm:py-4 bg-gray-50 text-gray-700 font-black rounded-xl hover:bg-gray-100 transition-all text-sm sm:text-base">
                      <a
                        href="https://www.cuiatd.edu.pk/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Official Website
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 sm:py-12 border-t border-gray-100" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 sm:gap-8 text-center lg:text-left">
            <div className="flex items-center gap-3 opacity-50">
              <img
                src="/cuilogo.png"
                alt="COMSATS University Islamabad Logo"
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto grayscale"
              />
              <div className="text-[15px] font-black text-gray-400 tracking-widest">
                CUI Internship System
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 text-sm font-bold text-gray-400">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Accessibility
              </a>
            </div>

            <div className="text-sm font-bold text-gray-300">
              © 2026 CUI Abbottabad - Department of Computer Science. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes bounce-slow {
              0%, 100% { transform: translateY(-5px); }
              50% { transform: translateY(0); }
            }

            .animate-bounce-slow {
              animation: bounce-slow 3s infinite ease-in-out;
            }

            .font-poppins {
              font-family: 'Poppins', sans-serif;
            }

            html, body {
              overflow-x: hidden;
            }

            @media (max-width: 375px) {
              .xs\\:grid-cols-2 {
                grid-template-columns: 1fr;
              }
            }

            @media (min-width: 376px) {
              .xs\\:grid-cols-2 {
                grid-template-columns: repeat(2, minmax(0, 1fr));
              }
            }
          `,
        }}
      />
    </div>
  );
};

export default HomePage;