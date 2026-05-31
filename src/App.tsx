/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { 
  Download, Edit3, Eye, FileText, CheckCircle2, 
  Sparkles, Layers, Sliders, ArrowUpRight, HelpCircle
} from 'lucide-react';
// @ts-ignore
import html2pdf from 'html2pdf.js';
import FormSection from './components/FormSection';
import CVPreview from './components/CVPreview';
import { CVData } from './types/cv';
import { TEMPLATE_DATA_ENTRIES } from './data/templates';

// Pre-defined expert prefilled data to make the initial rendering gorgeous
const TEMPLATE_DATA: CVData = {
  personalInfo: {
    fullName: "Fərid Əliyev",
    title: "Senior Software Engineer",
    email: "farid@aliyev.dev",
    phone: "+994 (50) 987 65 43",
    location: "Bakı, Azərbaycan",
    website: "faridaliyev.dev",
    github: "github.com/faridaliyev",
    linkedin: "linkedin.com/in/faridaliyev",
    summary: "Rəqəmsal sahədə 6 ildən çox təcrübəyə malik, miqyaslana bilən backend arxitekturaları, bulud sistemləri və yüksək performanslı interfeyslər üzrə ixtisaslaşmış Senior Software Engineer. React/Next.js, Node.js və bulud əsaslı mikroservis strukturları ilə premium dərəcəli istifadəçi təcrübəsinə malik SaaS panellərinin memarı.",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
  },
  workExperience: [
    {
      id: "w1",
      company: "TechSolutions Global",
      position: "Lead Full-Stack Developer",
      startDate: "Yanvar 2023",
      endDate: "Davam edir",
      current: true,
      location: "Bakı (Remote)",
      description: "Biznes müştəriləri üçün genişlənə bilən rəqəmsal ödəniş modullarının hazırlanmasını idarə etmişəm.\nNext.js və Express əsaslı mikroservis strukturu quraraq cavab müddətini 150ms-ə qədər azaltmışam.\n5 nəfərdən ibarət mühəndis komandasına texnoloji rəhbərlik və Agile standartların tətbiqi."
    },
    {
      id: "w2",
      company: "CyberNet Systems",
      position: "Senior Front-End Engineer",
      startDate: "Sentyabr 2020",
      endDate: "Dekabr 2022",
      current: false,
      location: "Bakı, Azərbaycan",
      description: "Figma dizayn layihələrini piksel-uyğun şəkildə yüksək performanslı React koduna çevirmişəm.\nUniversalyarımçı təkrar istifadə olunan UI komponentlər toplusu (Dizayn Sistemi) hazırlamışam.\nDövlət elektron arxiv portalının əlçatanlıq (WCAG 2.1) reytinqini AA səviyyəsinə yüksəltmişəm."
    }
  ],
  education: [
    {
      id: "e1",
      school: "Bakı Dövlət Universiteti",
      degree: "Bakalavr",
      fieldOfStudy: "Kompüter Elmləri",
      startDate: "Sentyabr 2016",
      endDate: "İyun 2020",
      current: false,
      location: "Bakı, Azərbaycan",
      description: "GPA: 3.82/4.0. Diplom işi mövzusu: 'Cloud-based Machine Learning Models Orchestration'."
    }
  ],
  skills: [
    { id: "s1", name: "React / Next.js", level: 5, category: "Texniki" },
    { id: "s2", name: "Node.js / Express", level: 5, category: "Texniki" },
    { id: "s3", name: "TypeScript", level: 5, category: "Texniki" },
    { id: "s4", name: "Tailwind CSS", level: 5, category: "Dizayn" },
    { id: "s5", name: "Figma (UI/UX)", level: 4, category: "Dizayn" },
    { id: "s6", name: "Docker / AWS", level: 4, category: "Texniki" },
    { id: "s7", name: "Agile / Scrum", level: 5, category: "İdarəetmə" },
    { id: "s8", name: "Problem Həlli", level: 5, category: "Fərdi" }
  ],
  projects: [
    {
      id: "p1",
      name: "SaaS Broker CRM Panel",
      description: "Real vaxt rejimində maliyyə aktivlərini, daxili tranzaksiyaları və müştəri sorğularını idarə edən idarəetmə paneli.",
      technologies: "React, Express, Chart.js, Tailwind v4",
      link: "crm-broker.dev"
    },
    {
      id: "p2",
      name: "Fast-Commerce Gateway",
      description: "Saniyədə 3000-dən çox ödəniş sorğusunu yüksək əminliklə icra edə bilən yüksək performanslı e-ticarət backend qovşağı.",
      technologies: "Fastify, Redis, Node.js, Prisma",
      link: "github.com/faridaliyev/commerce"
    }
  ],
  languages: [
    { id: "l1", name: "Azərbaycan dili", level: "Ana dili" },
    { id: "l2", name: "İngilis dili", level: "Professional (C1)" },
    { id: "l3", name: "Türk dili", level: "Sərbəst (C2)" }
  ],
  certificates: [
    { id: "c1", name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services (AWS)", date: "Mart 2024" },
    { id: "c2", name: "Professional Scrum Master (PSM I)", issuer: "Scrum.org", date: "Noyabr 2023" }
  ],
  interests: "Süni intellekt, Açıq mənbəli layihələr, İctimai çıxışlar, Şahmat",
  theme: {
    accentColor: "#1e40af", // Default to Göy/Mavi
    fontFamily: "font-sans",
    layoutStyle: "modern"
  }
};

const EMPTY_DATA: CVData = {
  personalInfo: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    github: "",
    linkedin: "",
    summary: ""
  },
  workExperience: [],
  education: [],
  skills: [],
  projects: [],
  languages: [],
  certificates: [],
  interests: "",
  theme: {
    accentColor: "#1e293b", // Kömür Qara
    fontFamily: "font-sans",
    layoutStyle: "modern"
  }
};

export default function App() {
  const [cvData, setCvData] = useState<CVData>(EMPTY_DATA);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  
  // Tab toggle state for mobile view ('edit' vs 'preview')
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const cvPreviewRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        // Estimate the inner padding of the wrapper based on viewport breakpoints (32px, 48px, 64px)
        const padding = window.innerWidth >= 1024 ? 64 : (window.innerWidth >= 768 ? 48 : 32);
        const availableWidth = Math.max(200, width - padding);
        const computedScale = Math.min(1, availableWidth / 794);
        setScale(computedScale);
      }
    };

    updateScale();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateScale();
      });
      resizeObserver.observe(containerRef.current);
    }

    // Stabilize measurement over window resize Events too
    window.addEventListener('resize', updateScale);

    // Initial delayed tick to handle potential layout adjustments as panel loads
    const timer = setTimeout(updateScale, 150);

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener('resize', updateScale);
      clearTimeout(timer);
    };
  }, [mobileView, cvData.theme.layoutStyle]); // Re-compute scale when layout styles change

  // Helper to trigger deep updates safely
  const updateCVData = (updater: (prev: CVData) => CVData) => {
    setCvData(prev => updater(prev));
  };

  // Action: Reset form to template
  const resetToTemplate = (presetKey: string = 'software_engineer') => {
    const selectedTemplate = TEMPLATE_DATA_ENTRIES[presetKey]?.data || TEMPLATE_DATA;
    setCvData(selectedTemplate);
  };

  // Action: Clear all
  const clearAll = () => {
    setCvData(EMPTY_DATA);
  };

  // PDF Export logic with html2pdf.js with precompiled compatibility conversion for oklch colors
  const handleExportPDF = async () => {
    if (isExporting) return;
    setIsExporting(true);

    const element = document.getElementById('cv-document-sheet');
    if (!element) {
      setIsExporting(false);
      return;
    }

    // Helper functions to convert oklch colors to rgb/rgba mathematically
    const parseAndConvertOklch = (colorStr: string): string => {
      try {
        if (!colorStr || typeof colorStr !== 'string') return colorStr;
        const match = colorStr.match(/oklch\s*\(([^)]+)\)/i);
        if (!match) return colorStr;

        const inner = match[1].trim();
        // Normalize commas or slashes to spaces
        const parts = inner.replace(/,/g, ' ').replace(/\//g, ' ').split(/\s+/).filter(Boolean);
        if (parts.length < 3) return colorStr;

        // 1. Lightness (L) - usually [0, 1] or [0%, 100%]
        let lVal = parts[0];
        let L = 0;
        if (lVal.endsWith('%')) {
          L = parseFloat(lVal) / 100;
        } else {
          L = parseFloat(lVal);
        }

        // 2. Chroma (C) - usually [0, 0.4]
        let C = parseFloat(parts[1]);

        // 3. Hue (H) - [0, 360]
        let hVal = parts[2];
        let H = 0;
        if (hVal.endsWith('deg')) {
          H = parseFloat(hVal);
        } else if (hVal.endsWith('rad')) {
          H = parseFloat(hVal) * (180 / Math.PI);
        } else if (hVal.endsWith('turn')) {
          H = parseFloat(hVal) * 360;
        } else {
          H = parseFloat(hVal);
        }

        // 4. Alpha (A) - optional
        let alpha: number | null = null;
        if (parts[3] !== undefined) {
          let aVal = parts[3];
          if (aVal.endsWith('%')) {
            alpha = parseFloat(aVal) / 100;
          } else {
            alpha = parseFloat(aVal);
          }
        }

        // Standard OKLCH to sRGB math:
        const ok_a = C * Math.cos(H * Math.PI / 180);
        const ok_b = C * Math.sin(H * Math.PI / 180);

        // OKLAB to LMS
        const l_ = L + 0.3963377774 * ok_a + 0.2158037573 * ok_b;
        const m_ = L - 0.1055613458 * ok_a - 0.0638541728 * ok_b;
        const s_ = L - 0.0894841775 * ok_a - 1.2914855480 * ok_b;

        const l_3 = l_ * l_ * l_;
        const m_3 = m_ * m_ * m_;
        const s_3 = s_ * s_ * s_;

        // LMS to Linear RGB
        const r_lum = +4.0767416621 * l_3 - 3.3077115913 * m_3 + 0.2309699292 * s_3;
        const g_lum = -1.2684380046 * l_3 + 2.6097574011 * m_3 - 0.3413193965 * s_3;
        const b_lum = -0.0041960863 * l_3 - 0.7034186147 * m_3 + 1.7076147010 * s_3;

        // Gamma correction to sRGB
        const toSRGB = (c: number) => {
          return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
        };

        const r = Math.round(Math.max(0, Math.min(1, toSRGB(r_lum))) * 255);
        const g = Math.round(Math.max(0, Math.min(1, toSRGB(g_lum))) * 255);
        const b = Math.round(Math.max(0, Math.min(1, toSRGB(b_lum))) * 255);

        if (alpha !== null) {
          return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        return `rgb(${r}, ${g}, ${b})`;
      } catch (e) {
        return colorStr;
      }
    };

    const resolveAllColorsInString = (input: string): string => {
      if (!input || typeof input !== 'string' || !input.includes('oklch')) {
        return input;
      }
      return input.replace(/oklch\s*\([^)]+\)/gi, (match) => {
        return parseAndConvertOklch(match);
      });
    };

    // Find all style elements on the page, store their original textContent
    const styleElements = Array.from(document.querySelectorAll('style'));
    const originalStyles = styleElements.map(el => el.textContent || '');

    // Temporarily replace oklch colors inside all style sheets to avoid html2canvas parser crash
    styleElements.forEach((el) => {
      const text = el.textContent;
      if (text && text.includes('oklch')) {
        el.textContent = resolveAllColorsInString(text);
      }
    });

    // Deep clone the document sheet so we can manipulate it without affecting the live UI
    const clone = element.cloneNode(true) as HTMLElement;
    
    // We traverse both the original node hierarchy and cloned node hierarchy in parallel.
    // This allows us to safely retrieve the computed styles of elements currently active in the DOM,
    // convert any modern color profiles (like oklch) to standard RGB/Hex format, and write them
    // as inline styles on the cloned items to bypass html2canvas parser crashes.
    const originalElements = [element, ...Array.from(element.querySelectorAll('*'))] as HTMLElement[];
    const clonedElements = [clone, ...Array.from(clone.querySelectorAll('*'))] as HTMLElement[];

    const PROPERTIES_TO_CONVERT = [
      'color',
      'background',
      'backgroundColor',
      'backgroundImage',
      'borderColor',
      'borderTopColor',
      'borderBottomColor',
      'borderLeftColor',
      'borderRightColor',
      'boxShadow',
      'fill',
      'stroke',
      'outlineColor',
      'border'
    ];

    for (let i = 0; i < originalElements.length; i++) {
      const orig = originalElements[i];
      const item = clonedElements[i] as HTMLElement;
      if (!orig || !item) continue;
      
      try {
        const computed = window.getComputedStyle(orig);
        PROPERTIES_TO_CONVERT.forEach((prop) => {
          const val = (computed as any)[prop];
          if (val && typeof val === 'string' && val.includes('oklch')) {
            const resolved = resolveAllColorsInString(val);
            item.style[prop as any] = resolved;
          }
        });
      } catch (e) {
        // Safe fallback
      }
    }

    // Configure exact printing configurations for high quality A4 PDF
    const opt = {
      margin: 0,
      filename: `${cvData.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_CV.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { 
        scale: 2, // High resolution scale factor
        useCORS: true, 
        logging: false,
        letterRendering: true
      },
      jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    try {
      // Dynamic import to handle common js conversion and bundler compatibility under Vite
      const html2pdfModule = await import('html2pdf.js');
      const exporter = html2pdfModule.default || html2pdfModule;
      
      // Pass the fully preprocessed clone with resolved colors to the exporter
      await (exporter as any)().from(clone).set(opt).save();
      // Show success toast briefly
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      console.error('PDF çıxarışında xəta baş verdi:', err);
    } finally {
      // Restore original stylesheet styles
      styleElements.forEach((el, index) => {
        el.textContent = originalStyles[index];
      });
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen elegant-mesh-bg text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
      
      {/* Premium Stripe-like Navigation Header */}
      <header className="sticky top-0 z-40 bg-slate-950/60 backdrop-blur-md border-b border-white/5 px-4 py-3.5 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-indigo-400 flex items-center justify-center shadow-md shadow-indigo-500/10">
            <FileText className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm md:text-base font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                CV Generator
              </h1>
              <span className="text-[9px] font-bold font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-505/20 uppercase tracking-widest">
                PREMIUM
              </span>
            </div>
          </div>
        </div>

        {/* Action button inside header */}
        <div className="flex items-center gap-3">
          <button
            id="btn-main-download-pdf"
            onClick={handleExportPDF}
            disabled={isExporting}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 relative overflow-hidden cursor-pointer ${
              isExporting 
                ? 'bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 font-medium'
            }`}
          >
            {isExporting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Formatlaşdırılır...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>PDF Yüklə</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Container Grid / Mobile switch tabs */}
      <main className="flex-1 flex flex-col md:grid md:grid-cols-2 p-4 md:p-6 lg:p-8 gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto w-full h-[calc(100vh-69px)] overflow-hidden">
        
        {/* VIEW SELECTOR FOR MOBILE ONLY */}
        <div className="flex md:hidden bg-slate-900/60 border border-slate-800 p-1 rounded-xl items-center gap-1 shrink-0 mb-2">
          <button
            onClick={() => setMobileView('edit')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              mobileView === 'edit'
                ? 'bg-indigo-500/10 text-white border border-indigo-500/25'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Redaktə Et
          </button>
          <button
            onClick={() => setMobileView('preview')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              mobileView === 'preview'
                ? 'bg-indigo-500/10 text-white border border-indigo-500/25'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live Preview {cvData.theme.layoutStyle === 'sidebar' && '(Sidebar)'}
          </button>
        </div>

        {/* LEFT COLUMN: CONTROL CENTER FORM PANEL */}
        <div className={`flex flex-col h-full overflow-hidden ${mobileView === 'edit' ? 'block' : 'hidden md:block'}`}>
          <FormSection 
            cvData={cvData} 
            updateCVData={updateCVData}
            resetToTemplate={resetToTemplate}
            clearAll={clearAll}
          />
        </div>

        {/* RIGHT COLUMN: IMMERSIVE DESK PREVIEW */}
        <div 
          ref={containerRef}
          className={`flex-1 overflow-auto rounded-2xl bg-slate-900/20 border border-slate-800/50 p-4 md:p-6 lg:p-8 flex flex-col items-center justify-start relative scroll-smooth ${
            mobileView === 'preview' ? 'block' : 'hidden md:block'
          }`}
        >
          <div className="w-full flex justify-center py-2 overflow-hidden">
            <div 
              style={{
                width: `${210 * scale}mm`,
                height: `${297 * scale}mm`,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                overflow: 'hidden',
                transition: 'width 0.2s, height 0.2s'
              }}
            >
              <div 
                className="origin-top shrink-0 animate-fade-in"
                style={{ 
                  transform: `scale(${scale})`,
                  transformOrigin: 'top center',
                  width: '210mm',
                  height: '297mm'
                }}
              >
                <CVPreview 
                  cvData={cvData} 
                  ref={cvPreviewRef} 
                />
              </div>
            </div>
          </div>
          
          {/* Back to Top / Help box at the bottom */}
          <div className="text-center text-slate-500 text-[11px] mt-6 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" />
            Çıxarış zamanı kənarların kəsilməməsi üçün A4 standarlarına tam riayət edilib.
          </div>
        </div>

      </main>

      {/* Floating Action Button for Mobile PDF generation */}
      <div className="md:hidden fixed bottom-6 right-6 z-30">
        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 text-white disabled:bg-slate-800"
          title="PDF formatında saxlayın"
        >
          {isExporting ? (
            <svg className="animate-spin h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <Download className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* SUCCESS TOAST WITH FLOATING EFFECT */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-800 text-slate-100 px-5 py-3 rounded-2xl flex items-center gap-3 shadow-2xl transition-all duration-300 transform ${
        showToast ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      }`}>
        <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <h4 className="text-xs font-bold font-sans leading-none">CV Yüklənir</h4>
          <p className="text-[10px] text-slate-450 mt-1">Uğurlu çıxarış! Fayl cihazınıza endirilir.</p>
        </div>
      </div>

    </div>
  );
}
