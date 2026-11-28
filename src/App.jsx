import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Briefcase, GraduationCap, FileText, Award, Cpu, Mail, Phone, MapPin, Globe, Code2,
  ExternalLink, Download, CheckCircle, ChevronRight, Activity, Database, Layers, ArrowUpRight, 
  Sparkles, Sliders, RefreshCw, X, Menu, Eye, Share2, Copy, BookOpen, ShieldCheck, HeartPulse
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Interactive Survival Analysis Widget State
  const [sampleSize, setSampleSize] = useState(200);
  const [hazardRatio, setHazardRatio] = useState(0.65);
  const [medianSurvivalControl, setMedianSurvivalControl] = useState(24); // in months
  const [followupTime, setFollowupTime] = useState(60); // months

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  // Generate Kaplan-Meier Survival Data
  const survivalData = useMemo(() => {
    const points = 12;
    const data = [];
    const lambdaControl = Math.log(2) / medianSurvivalControl;
    const lambdaTreatment = lambdaControl * hazardRatio;

    for (let i = 0; i <= points; i++) {
      const month = Math.round((followupTime / points) * i);
      // S(t) = exp(-lambda * t)
      const probControl = Math.max(0, Math.exp(-lambdaControl * month));
      const probTreatment = Math.max(0, Math.exp(-lambdaTreatment * month));

      // Add slight probabilistic noise for realistic stepwise visual
      const ciLower = Math.max(0, probTreatment - 0.08 * (month / followupTime));
      const ciUpper = Math.min(1, probTreatment + 0.08 * (month / followupTime));

      data.push({
        month: `${month}m`,
        rawMonth: month,
        Control: parseFloat((probControl * 100).toFixed(1)),
        Treatment: parseFloat((probTreatment * 100).toFixed(1)),
        Treatment_CI_Lower: parseFloat((ciLower * 100).toFixed(1)),
        Treatment_CI_Upper: parseFloat((ciUpper * 100).toFixed(1)),
        AtRiskControl: Math.round(sampleSize * probControl),
        AtRiskTreatment: Math.round(sampleSize * probTreatment),
      });
    }
    return data;
  }, [sampleSize, hazardRatio, medianSurvivalControl, followupTime]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('arjunblathur@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const scrollToSection = (id) => {
    setActiveTab(id);
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* BACKGROUND GRAPHICS & AMBIENT LIGHTING */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-lg shadow-lg shadow-teal-500/20">
              AP
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white block leading-none">Arjun Palliyath</span>
              <span className="text-xs text-teal-400 font-mono tracking-wider">M.Sc. BIOSTATISTICS</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {[
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'competencies', label: 'Competencies' },
              { id: 'research', label: 'Research' },
              { id: 'simulator', label: 'Interactive KM Model' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === item.id 
                    ? 'text-teal-400 bg-slate-800/80 border border-teal-500/30' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setIsCvModalOpen(true)}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-teal-500/10 text-teal-300 border border-teal-500/30 hover:bg-teal-500/20 transition-all flex items-center gap-2 shadow-sm"
            >
              <FileText className="w-4 h-4" /> View Full CV
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden border-b border-slate-800 bg-slate-900/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-2">
            {[
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'competencies', label: 'Competencies' },
              { id: 'research', label: 'Research & Publications' },
              { id: 'simulator', label: 'KM Curve Simulator' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-teal-400"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => { setIsCvModalOpen(true); setIsMenuOpen(false); }}
                className="w-full py-2.5 rounded-lg bg-teal-500 text-slate-950 font-medium flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" /> View Full CV / Resume
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs sm:text-sm font-medium tracking-wide">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Biostatistician & Clinical Methodologist</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Translating Complex <span className="bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">Clinical Data</span> into Regulatory Insights
              </h1>
              
              <p className="text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Specializing in longitudinal modeling, survival analysis, competing risks, and multi-centric epidemiological trial analytics for pharma, CROs, and academic institutions.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => scrollToSection('experience')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-semibold hover:opacity-95 transition-all shadow-lg shadow-teal-500/25 flex items-center gap-2"
                >
                  <Briefcase className="w-5 h-5" /> View Experience
                </button>
                <button
                  onClick={() => setIsCvModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-white font-medium border border-slate-700 transition-all flex items-center gap-2"
                >
                  <Download className="w-5 h-5 text-teal-400" /> Download CV
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-6 py-3.5 rounded-xl bg-transparent hover:bg-slate-900 text-slate-300 hover:text-white font-medium border border-slate-800 transition-all"
                >
                  Contact Me
                </button>
              </div>

              {/* Quick Contact Badges */}
              <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-teal-400" /> Bengaluru, Karnataka, India
                </div>
                <div className="flex items-center gap-2 cursor-pointer hover:text-teal-300 transition-colors" onClick={handleCopyEmail}>
                  <Mail className="w-4 h-4 text-teal-400" /> arjunblathur@gmail.com
                  {copiedEmail && <span className="text-emerald-400 text-[10px] bg-emerald-950 px-1.5 py-0.5 rounded">Copied!</span>}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-teal-400" /> +91-8129871919
                </div>
              </div>
            </div>

            {/* Profile Highlight Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 p-6 md:p-8 border border-slate-700/60 shadow-2xl backdrop-blur-xl">
                <div className="absolute top-0 right-0 -mt-3 -mr-3 bg-teal-500 text-slate-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                  NIMHANS Alumnus
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-blue-600 flex items-center justify-center font-bold text-2xl text-slate-950 shadow-inner">
                    AP
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Arjun Palliyath</h3>
                    <p className="text-sm text-slate-400">M.Sc. Biostatistics (NIMHANS)</p>
                    <p className="text-xs text-teal-400 mt-0.5">Statistical Consultant & Researcher</p>
                  </div>
                </div>

                <div className="space-y-3 font-mono text-xs text-slate-300 border-t border-b border-slate-800 py-4 my-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Core Expertise:</span>
                    <span className="text-teal-300">Survival Analysis & Mixed Models</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Primary Languages:</span>
                    <span className="text-slate-200">R, SAS, Python, Stata</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Frameworks:</span>
                    <span className="text-slate-200">CDISC (SDTM/ADaM), SAPs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Research Focus:</span>
                    <span className="text-slate-200">Epidemiology & Neurology</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center pt-2">
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    <div className="text-lg font-bold text-teal-400">NIH R01</div>
                    <div className="text-[10px] text-slate-400">UCSF/NIMHANS Study</div>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    <div className="text-lg font-bold text-teal-400">ISMS 2024</div>
                    <div className="text-[10px] text-slate-400">Conference Presenter</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-20 bg-slate-900/40 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white tracking-tight">Professional Profile</h2>
              <p className="text-slate-400 mt-2 text-sm">Biostatistical expertise spanning clinical trial design, methodological governance, and manuscript development.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="text-xs font-mono text-teal-400 bg-teal-950/60 border border-teal-800/50 px-3 py-1.5 rounded-lg">
                Division of Epidemiology & Biostatistics
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/40 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-5">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Advanced Survival Analytics</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Expertise in Cox Proportional Hazards models, competing risk frameworks (Fine-Gray models), and weighted Cox approaches to handle complex hazard violations in oncology & chronic disease cohorts.
              </p>
            </div>

            <div className="bg-slate-800/40 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Longitudinal & Mixed Models</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Skilled in linear mixed-effects (LMM) and generalized linear models (GLM) for tracking neurocognitive decline, repeat measures, and multi-centric international collaborative studies (NIH R01AG080469).
              </p>
            </div>

            <div className="bg-slate-800/40 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Clinical Governance & SAPs</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Adept at formulating Statistical Analysis Plans (SAPs), enforcing theoretical CDISC standards (SDTM/ADaM), conducting clinical data cleaning, validation, and regulatory reporting for biotech & pharma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE SECTION */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-white tracking-tight">Professional Experience</h2>
            <p className="text-slate-400 mt-2 text-sm">Rigorous methodological contributions to premier research institutes and NIH-funded international trials.</p>
          </div>

          <div className="relative border-l border-slate-800 ml-4 md:ml-32 space-y-12">
            
            {/* Experience Item 1 */}
            <div className="relative pl-8 md:pl-10">
              <div className="absolute -left-3 top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-teal-400 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-teal-400"></div>
              </div>

              {/* Date Badge Desktop Floating Left */}
              <div className="md:absolute md:-left-40 md:top-1.5 md:w-32 md:text-right font-mono text-xs text-teal-400 mb-2 md:mb-0">
                May 2026 – Aug 2026
              </div>

              <div className="bg-slate-900/80 rounded-2xl p-6 md:p-8 border border-slate-800 hover:border-teal-500/30 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">Biostatistician</h3>
                    <p className="text-teal-400 font-medium text-sm">St. John's Research Institute (SJRI), Bengaluru, India</p>
                    <p className="text-slate-400 text-xs">Division of Epidemiology, Biostatistics & Population Health</p>
                  </div>
                  <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono bg-teal-500/10 text-teal-300 border border-teal-500/20">
                    Epidemiological Research
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-300 list-disc list-inside marker:text-teal-400">
                  <li>Lead statistical analysis and methodological support for multi-centric clinical and epidemiological research studies.</li>
                  <li>Formulate robust Statistical Analysis Plans (SAPs) and collaborate with multidisciplinary clinical teams from protocol design through manuscript development.</li>
                  <li>Provide high-level biostatistical consultation and training workshops for post-graduate medical students and institutional research faculty.</li>
                  <li>Perform data validation, protocol review, and complex model diagnostics for observational cohort studies.</li>
                </ul>

                <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800/80 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">SAP Development</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">R Programming</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">Epidemiology</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">Consultation</span>
                </div>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="relative pl-8 md:pl-10">
              <div className="absolute -left-3 top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-blue-400 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
              </div>

              <div className="md:absolute md:-left-40 md:top-1.5 md:w-32 md:text-right font-mono text-xs text-blue-400 mb-2 md:mb-0">
                Aug 2025 – Feb 2026
              </div>

              <div className="bg-slate-900/80 rounded-2xl p-6 md:p-8 border border-slate-800 hover:border-blue-500/30 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">Biostatistician</h3>
                    <p className="text-blue-400 font-medium text-sm">Department of Neurology, NIMHANS, India</p>
                    <p className="text-slate-400 text-xs">NIH-Funded International Partnership with UCSF (Grant R01AG080469)</p>
                  </div>
                  <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    International Neuro-Research
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-300 list-disc list-inside marker:text-blue-400">
                  <li>Conducted advanced biostatistical and longitudinal analyses in an NIH-funded international neurocognitive research program focusing on aging and neurodegenerative metrics.</li>
                  <li>Collaborated closely within a cross-functional academic partnership between NIMHANS and University of California, San Francisco (UCSF) to align analytical planning, study design, and multi-centric data validation.</li>
                  <li>Built linear mixed-effects (LME) and multivariate regression models in R and Stata for clinical research publication pipelines.</li>
                  <li>Managed raw clinical data streams, performed outlier verification, and ensured multi-site statistical consistency.</li>
                </ul>

                <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800/80 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">NIH Grant R01AG080469</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">UCSF Collaboration</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">Mixed Models (LMM)</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">Stata & R</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE COMPETENCIES & TECHNICAL SKILLS GRID */}
      <section id="competencies" className="py-20 bg-slate-900/40 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-white tracking-tight">Core Competencies & Technical Stack</h2>
            <p className="text-slate-400 mt-2 text-sm">Methodological rigor paired with modern statistical software proficiency.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Statistical Methods */}
            <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Statistical Methodology</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 font-mono">
                {[
                  'Survival Analysis & Cox Regression',
                  'Competing Risks Analysis (Fine-Gray)',
                  'Mixed Effects Models (LMM/GLMM)',
                  'Longitudinal Data Analysis',
                  'Generalized Linear Models (GLM)',
                  'Logistic & Multivariate Regression',
                  'Weighted Cox Models (PH Violations)'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programming & Software */}
            <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Programming & Tools</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'R Language', level: 'Expert (Survival, nlme, ggplot2)', val: '95%' },
                  { name: 'SAS Statistical Software', level: 'Advanced (PROC PHREG, MIXED)', val: '88%' },
                  { name: 'Stata', level: 'Advanced (Longitudinal, stset)', val: '85%' },
                  { name: 'Python', level: 'Data Science & Lifelines', val: '80%' },
                  { name: 'IBM SPSS & Tableau', level: 'Reporting & Visualization', val: '85%' },
                  { name: 'Apache Hadoop', level: 'Big Data Architecture', val: '70%' },
                ].map((skill, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-200">{skill.name}</span>
                      <span className="text-slate-400">{skill.level}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-teal-400 h-full rounded-full" style={{ width: skill.val }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Governance & CDISC */}
            <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Clinical Research & Data</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 font-mono">
                {[
                  'SAP (Statistical Analysis Plan) Dev',
                  'CDISC Standards (Theoretical SDTM/ADaM)',
                  'Clinical Data Validation & Cleaning',
                  'Protocol Design & Sample Size Calculation',
                  'Manuscript Development & Editing',
                  'Regulatory-Compliant Reporting',
                  'Multi-Centric Trial Governance'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* RESEARCH & CONFERENCE PRESENTATIONS */}
      <section id="research" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-white tracking-tight">Research & Publications</h2>
            <p className="text-slate-400 mt-2 text-sm">Academic publications, conference talks, and specialized thesis work.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Thesis Card */}
            <div className="bg-slate-900/60 rounded-2xl p-6 md:p-8 border border-slate-800 hover:border-teal-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-teal-400 mb-3">
                  <GraduationCap className="w-4 h-4" /> MASTER'S THESIS RESEARCH (2024 – 2025)
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                  Comparative Evaluation of Fine-Gray and Machine Learning Models for Colon Cancer Mortality Prediction
                </h3>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                  A comprehensive competing-risk survival analysis evaluating classical Fine-Gray subdistribution hazard models against survival machine learning algorithms to predict colon cancer mortality in the presence of non-cancer death as a competing risk.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Institution: NIMHANS, Bengaluru</span>
                <span className="text-teal-400 font-medium">Method: Competing Risk</span>
              </div>
            </div>

            {/* Conference Paper Card */}
            <div className="bg-slate-900/60 rounded-2xl p-6 md:p-8 border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-blue-400 mb-3">
                  <Award className="w-4 h-4" /> ISMS ANNUAL CONFERENCE PRESENTATION (NOV 2024)
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                  Survival Analysis of Colon Cancer Patients: A Weighted Cox Regression Model Approach
                </h3>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                  Presented original research at the 42nd Annual Conference of the Indian Society for Medical Statistics (ISMS) at Banaras Hindu University (BHU), establishing analytical methodologies to remediate non-proportional hazards using weighted Cox regression.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Venue: BHU, Varanasi, India</span>
                <span className="text-blue-400 font-medium">Focus: PH Violations</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE KAPLAN-MEIER & COX MODEL SIMULATOR WIDGET */}
      <section id="simulator" className="py-20 bg-slate-900/60 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-mono mb-3 border border-teal-500/30">
              <Sliders className="w-3.5 h-3.5" /> INTERACTIVE BIOSTATISTICAL DEMO
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Kaplan-Meier & Survival Model Simulator</h2>
            <p className="text-slate-400 mt-2 text-sm">
              Adjust sample sizes and hazard ratios to simulate treatment arm survival probabilities, confidence bounds, and sample risk tables in real time.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Controls Panel */}
            <div className="lg:col-span-4 bg-slate-950/90 rounded-2xl p-6 border border-slate-800 space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <Activity className="w-5 h-5 text-teal-400" /> Model Parameters
              </h3>

              {/* Hazard Ratio Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Hazard Ratio (HR):</span>
                  <span className="text-teal-400 font-bold">{hazardRatio}</span>
                </div>
                <input 
                  type="range" 
                  min="0.30" 
                  max="0.95" 
                  step="0.05" 
                  value={hazardRatio}
                  onChange={(e) => setHazardRatio(parseFloat(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
                <p className="text-[11px] text-slate-400">
                  {hazardRatio < 0.7 ? 'Strong treatment effect (30%+ risk reduction)' : 'Moderate treatment effect'}
                </p>
              </div>

              {/* Sample Size Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Cohort Sample Size (N):</span>
                  <span className="text-teal-400 font-bold">{sampleSize}</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="500" 
                  step="25" 
                  value={sampleSize}
                  onChange={(e) => setSampleSize(parseInt(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
              </div>

              {/* Median Survival Control */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Control Median Survival:</span>
                  <span className="text-teal-400 font-bold">{medianSurvivalControl} mos</span>
                </div>
                <input 
                  type="range" 
                  min="12" 
                  max="48" 
                  step="3" 
                  value={medianSurvivalControl}
                  onChange={(e) => setMedianSurvivalControl(parseInt(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
              </div>

              {/* Follow-up Duration */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Max Follow-up Duration:</span>
                  <span className="text-teal-400 font-bold">{followupTime} mos</span>
                </div>
                <input 
                  type="range" 
                  min="24" 
                  max="120" 
                  step="12" 
                  value={followupTime}
                  onChange={(e) => setFollowupTime(parseInt(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1.5">
                  <div className="flex justify-between">
                    <span>Est. Treatment Median:</span>
                    <span className="text-teal-300 font-bold">{(medianSurvivalControl / hazardRatio).toFixed(1)} mos</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Relative Risk Red:</span>
                    <span className="text-emerald-400 font-bold">{((1 - hazardRatio) * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart Output Panel */}
            <div className="lg:col-span-8 bg-slate-950/90 rounded-2xl p-6 border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Simulated Survival Probability S(t)</h3>
                  <p className="text-xs text-slate-400">Comparing Control vs. Novel Intervention Arm over Time</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-slate-400 inline-block"></span> Control
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-teal-400 inline-block"></span> Treatment Arm
                  </div>
                </div>
              </div>

              <div className="h-72 sm:h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={survivalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTreatment" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorControl" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} unit="%" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#fff', fontSize: '12px' }} 
                    />
                    <Area type="stepAfter" dataKey="Control" stroke="#94a3b8" strokeWidth={2} fillOpacity={1} fill="url(#colorControl)" name="Control %" />
                    <Area type="stepAfter" dataKey="Treatment" stroke="#2dd4bf" strokeWidth={2.5} fillOpacity={1} fill="url(#colorTreatment)" name="Treatment %" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* At-Risk Table Snippet */}
              <div className="mt-6 border-t border-slate-800 pt-4">
                <h4 className="text-xs font-mono text-slate-400 mb-2 uppercase">Numbers at Risk (Sample):</h4>
                <div className="grid grid-cols-7 gap-1 text-[11px] font-mono text-center">
                  <div className="text-slate-500 text-left">Time:</div>
                  {survivalData.filter((_, i) => i % 2 === 0).map((d, i) => (
                    <div key={i} className="text-slate-400">{d.month}</div>
                  ))}
                  <div className="text-slate-400 text-left">Control:</div>
                  {survivalData.filter((_, i) => i % 2 === 0).map((d, i) => (
                    <div key={i} className="text-slate-300">{d.AtRiskControl}</div>
                  ))}
                  <div className="text-teal-400 text-left">Treat:</div>
                  {survivalData.filter((_, i) => i % 2 === 0).map((d, i) => (
                    <div key={i} className="text-teal-300">{d.AtRiskTreatment}</div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* EDUCATION & DEGREES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-white tracking-tight">Academic Foundations</h2>
            <p className="text-slate-400 mt-2 text-sm">Degrees and certifications shaping biostatistical expertise.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4 font-bold">
                M.Sc.
              </div>
              <h3 className="text-lg font-bold text-white">Master of Science in Biostatistics</h3>
              <p className="text-teal-400 text-sm">NIMHANS, Bengaluru, India</p>
              <p className="text-slate-400 text-xs font-mono mt-1">2023 – 2025</p>
              <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                National Institute of Mental Health and Neurosciences. Specialized in longitudinal models, competing risks, and observational epidemiology.
              </p>
            </div>

            <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 font-bold">
                PgD
              </div>
              <h3 className="text-lg font-bold text-white">Diploma in Big Data Analytics & Data Science</h3>
              <p className="text-blue-400 text-sm">NACTET, Kerala, India</p>
              <p className="text-slate-400 text-xs font-mono mt-1">2022 – 2023</p>
              <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                National Council for Technology and Training. Hands-on computational pipelines in Hadoop, Python, and statistical computing.
              </p>
            </div>

            <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 font-bold">
                B.Sc.
              </div>
              <h3 className="text-lg font-bold text-white">Bachelor of Science in Statistics</h3>
              <p className="text-cyan-400 text-sm">Kannur University, Kerala, India</p>
              <p className="text-slate-400 text-xs font-mono mt-1">2019 – 2022</p>
              <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                Core grounding in probability theory, distribution theory, sampling techniques, and statistical inference.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-slate-900/40 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-mono border border-teal-500/30">
                <Mail className="w-3.5 h-3.5" /> GET IN TOUCH
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">Let's Collaborate on Statistical Design & Analytics</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Whether you need biostatistical consultation for observational studies, SAP formulation, CDISC mapping guidance, or statistical analysis for manuscript publication, feel free to reach out.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Email Address</div>
                    <div className="text-sm font-semibold text-white select-all">arjunblathur@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phone Number</div>
                    <div className="text-sm font-semibold text-white">+91-8129871919</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="text-sm font-semibold text-white">Bangalore, Karnataka, India</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-950/80 rounded-2xl p-6 md:p-8 border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-6">Send a Direct Message</h3>

              {contactSubmitted ? (
                <div className="p-8 text-center space-y-4 bg-teal-950/30 border border-teal-800/50 rounded-xl">
                  <CheckCircle className="w-12 h-12 text-teal-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-sm text-slate-300">Thank you for getting in touch. Arjun will reply to your query shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Jane Doe"
                        className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Email *</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jane.doe@clinic.org"
                        className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Subject / Research Area</label>
                    <input 
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Biostatistical Consultation / SAP Request"
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Message *</label>
                    <textarea 
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Brief description of your study, dataset, or consultation requirements..."
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-slate-950 font-semibold hover:opacity-95 transition-all shadow-lg shadow-teal-500/20"
                  >
                    Submit Consultation Inquiry
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-slate-950 border-t border-slate-900 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            © {new Date().getFullYear()} Arjun Palliyath. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-slate-400">Biostatistics & Epidemiological Analytics</span>
          </div>
        </div>
      </footer>

      {/* CV MODAL */}
      {isCvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative shadow-2xl">
            <button 
              onClick={() => setIsCvModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-6 mb-6">
              <h2 className="text-2xl font-bold text-white">Curriculum Vitae</h2>
              <p className="text-xs text-teal-400 font-mono mt-1">ARJUN PALLIYATH • BIOSTATISTICIAN</p>
            </div>

            {/* Resume Content View */}
            <div className="space-y-6 text-sm text-slate-300 font-sans">
              <div>
                <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-1 mb-2 text-teal-400">Professional Summary</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Biostatistician with expertise in survival analysis, longitudinal modeling, mixed-effects frameworks, and multivariate clinical data analysis. Proven track record in statistical programming, managing epidemiological datasets, and providing methodological governance for observational studies and international multi-centric clinical research projects. Proficient in translating raw data into regulatory-compliant insights optimized for pharmaceutical, CRO, and biotech pipelines.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-1 mb-2 text-teal-400">Education</h3>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-white">M.Sc. in Biostatistics</span> — NIMHANS, Bengaluru (2023 – 2025)
                  </div>
                  <div>
                    <span className="font-semibold text-white">Diploma in Big Data Analytics & Data Sciences</span> — NACTET, Kerala (2022 – 2023)
                  </div>
                  <div>
                    <span className="font-semibold text-white">B.Sc. in Statistics</span> — Kannur University, Kerala (2019 – 2022)
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-1 mb-2 text-teal-400">Professional Experience</h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="font-semibold text-white">Biostatistician — St. John's Research Institute (May 2026 – Aug 2026)</div>
                    <p className="text-slate-400">Division of Epidemiology, Biostatistics & Population Health. Formulated SAPs, supported epidemiological clinical trials.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Biostatistician — NIMHANS / UCSF NIH R01 Project (Aug 2025 – Feb 2026)</div>
                    <p className="text-slate-400">Dept. of Neurology. Advanced mixed-effects & longitudinal neuro-research models.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-1 mb-2 text-teal-400">Core Technical Skills</h3>
                <p className="text-xs text-slate-300">
                  <strong className="text-white">Software:</strong> R, SAS, Python, Stata, IBM SPSS, Tableau, Apache Hadoop.<br/>
                  <strong className="text-white">Methods:</strong> Survival Analysis, Cox Regression, Competing Risks, Fine-Gray Models, Mixed Effects Models, GLM, Multivariate Analysis, CDISC SDTM/ADaM theory.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap justify-between items-center gap-4">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-teal-400" /> Print / Save PDF
              </button>
              <button
                onClick={() => setIsCvModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-teal-500 text-slate-950 text-xs font-semibold hover:bg-teal-400"
              >
                Close Modal
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
