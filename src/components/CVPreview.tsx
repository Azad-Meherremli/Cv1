import { ForwardedRef, forwardRef } from 'react';
import { 
  Mail, Phone, MapPin, Globe, Github, Linkedin, 
  ExternalLink, Calendar, Award, CheckSquare, Sparkles 
} from 'lucide-react';
import { CVData } from '../types/cv';

interface CVPreviewProps {
  cvData: CVData;
}

const CVPreview = forwardRef(({ cvData }: CVPreviewProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { personalInfo, workExperience, education, skills, projects, languages, certificates = [], interests = '', theme } = cvData;
  const { accentColor, fontFamily, layoutStyle } = theme;

  // Fallbacks to avoid blank elements
  const name = personalInfo.fullName || 'Azad Məhərrəmli';
  const title = personalInfo.title || 'Senior Full-Stack Developer';
  const email = personalInfo.email || 'azad@meherremli.dev';
  const phone = personalInfo.phone || '+994 (55) 123 45 67';
  const location = personalInfo.location || 'Bakı, Azərbaycan';
  const website = personalInfo.website || 'azadmeherremli.dev';
  const github = personalInfo.github || 'github.com/azadmeherremli';
  const linkedin = personalInfo.linkedin || 'linkedin.com/in/azadmeherremli';
  const summary = personalInfo.summary || 'Yüksək səviyyəli proqram təminatı hazırlanması sahəsində 6 ildən çox təcrübəyə malik, miqyaslana bilən veb arxitekturaları, bulud texnologiyaları və yüksək performanslı mikroservislər üzrə ixtisaslaşmış Senior Full-Stack Developer. İnnovativ sənaye həlləri yaratmağa və komanda idarəçiliyinə sadiqəm.';

  // Map font class
  const getFontClass = () => {
    switch (fontFamily) {
      case 'font-serif': return 'font-serif';
      case 'font-display': return 'font-display';
      case 'font-sans':
      default: return 'font-sans';
    }
  };

  // Convert level to Azerbaijani text for ATS parsing-compatibility
  const getLevelText = (level: number) => {
    switch (level) {
      case 5: return 'Mükəmməl (Expert)';
      case 4: return 'Yaxşı (Advanced)';
      case 3: return 'Orta (Intermediate)';
      case 2: return 'Başlanğıc (Novice)';
      case 1:
      default: return 'İbtidai (Beginner)';
    }
  };

  // Helper for rendering skills stars
  const renderSkillStars = (level: number) => {
    return (
      <div className="flex gap-1 items-center mt-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <div 
            key={star} 
            className={`w-1.5 h-1.5 rounded-full ${
              star <= level ? 'opacity-100' : 'opacity-25'
            }`}
            style={{ backgroundColor: star <= level ? accentColor : '#94a3b8' }}
          />
        ))}
      </div>
    );
  };

  // INNER SECTION RENDERERS
  const renderCertificates = () => {
    const certs = certificates || [];
    if (certs.length === 0) return null;

    return (
      <div className="space-y-3">
        {certs.map((cert) => (
          <div key={cert.id} className="relative pl-1">
            <div className="flex justify-between items-baseline gap-2 flex-wrap">
              <h4 className="font-bold text-slate-800 text-sm leading-tight">
                {cert.name || 'Sertifikat adı'}
              </h4>
              <span className="text-[11px] font-mono font-medium text-slate-500 whitespace-nowrap bg-slate-100 border border-slate-200/60 rounded px-1.5 py-0.5">
                {cert.date || 'Tarix'}
              </span>
            </div>
            <div className="text-[11.5px] text-slate-650 font-medium text-slate-600 mt-0.5">
              <span style={{ color: accentColor }}>{cert.issuer || 'Verən Qurum'}</span>
              {cert.link && (
                <span className="text-slate-400 font-normal ml-2 break-all text-[10.5px]">
                  — {cert.link}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderInterests = () => {
    if (!interests) return null;
    return (
      <p className="text-[11.5px] text-slate-600 leading-relaxed pl-1 whitespace-pre-wrap">
        {interests}
      </p>
    );
  };

  // INNER SECTION RENDERERS
  const renderWorkExperience = () => {
    if (workExperience.length === 0) {
      return (
        <div className="text-slate-400 text-xs italic">
          Hələ ki heç bir iş təcrübəsi qeyd edilməyib. Sol paneldən əlavə edə bilərsiniz.
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {workExperience.map((work) => (
          <div key={work.id} className="relative pl-1">
            <div className="flex justify-between items-baseline gap-2 flex-wrap">
              <h4 className="font-bold text-slate-800 text-sm leading-tight">
                {work.position || 'Mövqe / Vəzifə'}
              </h4>
              <span className="text-[11px] font-mono font-medium text-slate-500 whitespace-nowrap bg-slate-100 border border-slate-200/60 rounded px-1.5 py-0.5">
                {work.startDate || 'Başlama'} — {work.current ? 'Hazırda' : (work.endDate || 'Bitmə')}
              </span>
            </div>
            
            <div className="flex justify-between items-center text-[12px] font-semibold text-slate-600 mt-0.5">
              <span style={{ color: accentColor }}>{work.company || 'Şirkət adı'}</span>
              {work.location && <span className="text-slate-400 font-normal">{work.location}</span>}
            </div>

            {work.description && (
              <ul className="mt-2 space-y-1">
                {work.description.split('\n').filter(p => p.trim()).map((p, i) => (
                  <li key={i} className="text-[11.5px] text-slate-600 flex items-start gap-1.5 leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: accentColor }}></span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderEducation = () => {
    if (education.length === 0) {
      return null;
    }

    return (
      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="relative pl-1">
            <div className="flex justify-between items-baseline gap-2 flex-wrap">
              <h4 className="font-bold text-slate-800 text-sm leading-tight">
                {edu.degree || 'Dərəcə'} — {edu.fieldOfStudy || 'İxtisas'}
              </h4>
              <span className="text-[11px] font-mono font-medium text-slate-500 whitespace-nowrap bg-slate-100 border border-slate-200/60 rounded px-1.5 py-0.5">
                {edu.startDate || 'Giriş'} — {edu.current ? 'Hazırda' : (edu.endDate || 'Məzun')}
              </span>
            </div>

            <div className="flex justify-between items-center text-[12px] font-semibold text-slate-600 mt-0.5">
              <span style={{ color: accentColor }}>{edu.school || 'Müəssisə'}</span>
              {edu.location && <span className="text-slate-400 font-normal">{edu.location}</span>}
            </div>

            {edu.description && (
              <p className="mt-1.5 text-[11.5px] text-slate-500 leading-relaxed pl-2.5 border-l border-slate-200">
                {edu.description}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderProjects = () => {
    if (projects.length === 0) return null;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((proj) => (
          <div key={proj.id} className="p-3 bg-slate-50/50 rounded-lg border border-slate-150/80 hover:border-slate-200 transition-all">
            <div className="flex items-center justify-between gap-1">
              <h4 className="font-bold text-slate-800 text-[12.5px] truncate">
                {proj.name || 'Layihə adı'}
              </h4>
              {proj.link && (
                <a 
                  href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {proj.description && (
              <p className="text-[11px] text-slate-550 leading-relaxed mt-1 text-slate-600">
                {proj.description}
              </p>
            )}

            {proj.technologies && (
              <div className="flex flex-wrap gap-1 mt-2">
                {proj.technologies.split(',').map((tech, i) => (
                  <span 
                    key={i} 
                    className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200/80"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderSkills = (collapsed = false) => {
    if (skills.length === 0) return null;

    if (collapsed) {
      // Return a standard inline badge category block
      const categories = Array.from(new Set(skills.map(s => s.category || 'Texniki')));
      return (
        <div className="space-y-3">
          {categories.map(cat => (
            <div key={cat} className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">{cat}</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.filter(s => (s.category || 'Texniki') === cat).map(s => (
                  <span 
                    key={s.id} 
                    className="text-[10.5px] px-2.5 py-1 rounded bg-slate-50 border border-slate-150 text-slate-700 hover:bg-slate-100 transition-all font-medium inline-block"
                  >
                    {s.name || 'Yeni Bacarıq'}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Modern structured list with stars
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2.5">
        {skills.map((skill) => (
          <div key={skill.id} className="flex flex-col">
            <span className="text-[11.5px] font-semibold text-slate-700 truncate">{skill.name || 'Yeni Bacarıq'}</span>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono text-slate-400">{skill.category || 'Texniki'}</span>
              {renderSkillStars(skill.level)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderLanguages = () => {
    if (languages.length === 0) return null;

    return (
      <div className="space-y-2">
        {languages.map((lang) => (
          <div key={lang.id} className="flex justify-between items-center text-[11.5px]">
            <span className="font-semibold text-slate-700">{lang.name || 'Xarici Dil'}</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-mono text-[10px] uppercase font-bold">
              {lang.level}
            </span>
          </div>
        ))}
      </div>
    );
  };



  // -------------------------------------------------------------
  // LAYOUT 1: SIDEBAR LAYOUT
  // -------------------------------------------------------------
  if (layoutStyle === 'sidebar') {
    return (
      <div 
        id="cv-document-sheet"
        ref={ref}
        className={`bg-white text-slate-800 ${getFontClass()} w-[210mm] min-h-[297mm] p-0 flex a4-paper-shadow relative overflow-hidden select-text text-left`}
      >
        {/* Left Side Column */}
        <div className="w-[30%] bg-slate-900 text-slate-300 p-6 flex flex-col justify-between border-r border-slate-800">
          
          <div className="space-y-6">
            
            {/* Avatar Profile */}
            {personalInfo.avatarUrl && (
              <div className="flex justify-center mb-4">
                <img 
                  src={personalInfo.avatarUrl} 
                  alt={name} 
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover border-2 shadow-inner"
                  style={{ borderColor: accentColor }}
                />
              </div>
            )}

            {/* Logo initials if no avatar */}
            {!personalInfo.avatarUrl && (
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-lg tracking-wider mb-2"
                style={{ backgroundColor: accentColor }}
              >
                {name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
            )}

            {/* Name / Contact Header inside sidebar */}
            <div>
              <h2 className="text-lg font-extrabold text-white leading-normal tracking-tight">
                {name}
              </h2>
              <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider" style={{ color: accentColor }}>
                {title}
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                ƏLAQƏ SAHƏSİ
              </h3>
              
              <div className="space-y-2.5 text-[11px] text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{location}</span>
                </div>
                {website && (
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{website}</span>
                  </div>
                )}
                {github && (
                  <div className="flex items-center gap-2">
                    <Github className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{github}</span>
                  </div>
                )}
                {linkedin && (
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{linkedin}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            {skills.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <h3 className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  BACARIQLAR
                </h3>
                {renderSkills(true)}
              </div>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <h3 className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  XARİCİ DİLLƏR
                </h3>
                {renderLanguages()}
              </div>
            )}

            {interests && (
              <div className="space-y-3 pt-4 border-t border-slate-800 text-slate-300">
                <h3 className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  MARAQLAR & HOBBİLƏR
                </h3>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans pr-1">
                  {interests}
                </p>
              </div>
            )}
            
          </div>

          <div className="text-[9px] text-slate-500 font-mono text-center">
            Rəqəmsal imzalı CV varavəsi
          </div>
        </div>

        {/* Right Main Column */}
        <div className="w-[70%] p-8 flex flex-col justify-between bg-white text-slate-850">
          <div className="space-y-6">
            
            {/* Professional Summary */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                PEŞƏKAR XÜLASƏ
              </h3>
              <p className="text-[11.5px] leading-relaxed text-slate-600 text-justify">
                {summary}
              </p>
            </div>

            {/* Work Experience */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                <span className="w-1.5 h-3" style={{ backgroundColor: accentColor }}></span>
                <h3 className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">
                  İŞ TƏCRÜBƏSİ
                </h3>
              </div>
              {renderWorkExperience()}
            </div>

            {/* Education */}
            {education.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1.5 h-3" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">
                    TƏHSİL TARİXÇƏSİ
                  </h3>
                </div>
                {renderEducation()}
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1.5 h-3" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">
                    FƏRDİ LAYİHƏLƏR
                  </h3>
                </div>
                {renderProjects()}
              </div>
            )}

            {/* Certificates */}
            {certificates.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1.5 h-3" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">
                    SERTİFİKATLAR VƏ NAİLİYYƏTLƏR
                  </h3>
                </div>
                {renderCertificates()}
              </div>
            )}

          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // LAYOUT: ZƏRİF MİNİMALİST (MINIMALIST)
  // -------------------------------------------------------------
  if (layoutStyle === 'minimalist') {
    return (
      <div 
        id="cv-document-sheet"
        ref={ref}
        className={`bg-white text-slate-800 ${getFontClass()} w-[210mm] min-h-[297mm] p-[12mm] flex flex-col justify-between a4-paper-shadow relative overflow-hidden select-text text-left`}
      >
        <div className="space-y-6">
          
          {/* Centered Ultra-Clean Editorial Header */}
          <div className="text-center pb-5 border-b border-slate-100 max-w-xl mx-auto space-y-2">
            {personalInfo.avatarUrl && (
              <div className="flex justify-center mb-2">
                <img 
                  src={personalInfo.avatarUrl} 
                  alt={name} 
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            )}
            <h2 className="text-2xl font-light text-slate-900 tracking-tight leading-none uppercase">
              {name.split(' ').map((n, i) => i === name.split(' ').length - 1 ? <span key={i} className="font-bold">{n}</span> : n + ' ')}
            </h2>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-slate-500">
              {title}
            </p>
            
            {/* Horizontal line list of contacts with bullet separators */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] text-slate-500 pt-1">
              <span>{email}</span>
              <span className="text-slate-350">•</span>
              <span>{phone}</span>
              <span className="text-slate-350">•</span>
              <span>{location}</span>
              {website && (
                <>
                  <span className="text-slate-350">•</span>
                  <span className="font-mono">{website}</span>
                </>
              )}
            </div>
          </div>

          {/* Professional Narrative Summary */}
          <div className="space-y-1 px-4 text-center">
            <p className="text-[11.5px] text-slate-650 leading-relaxed italic text-center max-w-2xl mx-auto">
              "{summary}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-10 gap-6 pt-2">
            {/* Left Main Pane (Work experience & Education) */}
            <div className="md:col-span-7 space-y-5">
              
              {/* Work Experience */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-bold tracking-[0.25em] text-slate-900 uppercase">
                  İŞ TƏCRÜBƏSİ
                </h3>
                <div className="space-y-4">
                  {workExperience.map((work) => (
                    <div key={work.id} className="space-y-1">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-semibold text-slate-900 text-[12.5px]">
                          {work.position} <span className="font-light text-slate-400">@</span> <span className="font-medium text-slate-800">{work.company}</span>
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                          {work.startDate} — {work.current ? 'Hazırda' : work.endDate}
                        </span>
                      </div>
                      {work.description && (
                        <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line text-justify">
                          {work.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              {education.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-[10px] font-bold tracking-[0.25em] text-slate-900 uppercase">
                    TƏHSİL TARİXÇƏSİ
                  </h3>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-semibold text-slate-900 text-[12px]">
                            {edu.degree} — {edu.fieldOfStudy}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400">
                            {edu.startDate} — {edu.current ? 'Hazırda' : edu.endDate}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {edu.school}{edu.location && `, ${edu.location}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Pane (Skills, Languages, Certificates, Interests) */}
            <div className="md:col-span-3 space-y-5 border-l border-slate-100 pl-4">
              
              {/* Skills badges */}
              {skills.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] text-slate-900 uppercase">
                    BACARIQLAR
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span 
                        key={skill.id} 
                        className="text-[10px] px-2 py-0.5 rounded border border-slate-200 text-slate-600 bg-slate-50/50"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Foreign Languages */}
              {languages.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] text-slate-900 uppercase">
                    DİLLƏR
                  </h3>
                  <div className="space-y-1.5">
                    {languages.map((lang) => (
                      <div key={lang.id} className="flex justify-between text-[11px]">
                        <span className="font-medium text-slate-700">{lang.name}</span>
                        <span className="text-slate-450 font-mono text-[9px] uppercase">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects List minimal */}
              {projects.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] text-slate-900 uppercase">
                    LAYİHƏLƏR
                  </h3>
                  <div className="space-y-2">
                    {projects.slice(0, 3).map((proj) => (
                      <div key={proj.id} className="text-[11px]">
                        <span className="font-semibold text-slate-800 focus:outline-none">{proj.name}</span>
                        <p className="text-[10px] text-slate-500 leading-tight mt-0.5 max-h-12 overflow-hidden truncate">
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certificates */}
              {certificates.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] text-slate-900 uppercase">
                    SERTİFİKATLAR
                  </h3>
                  <ul className="text-[10.5px] text-slate-600 space-y-1">
                    {certificates.map((cert) => (
                      <li key={cert.id} className="truncate">
                        🏆 {cert.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

        </div>

        <div className="text-[8.5px] text-slate-400 font-mono text-center border-t border-slate-100 pt-3.5 mt-8">
          Hər bir element zərif və minimalist dizayn standartlarına uyğun quraşdırılmışdır.
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // LAYOUT: YARADICI LAYOUT (CREATIVE STYLE)
  // -------------------------------------------------------------
  if (layoutStyle === 'creative') {
    return (
      <div 
        id="cv-document-sheet"
        ref={ref}
        className={`bg-white text-slate-800 ${getFontClass()} w-[210mm] min-h-[297mm] p-0 flex flex-col justify-between a4-paper-shadow relative overflow-hidden select-text text-left`}
      >
        <div>
          {/* Creative Top Banner with Offset Block */}
          <div className="p-8 text-white relative overflow-hidden flex justify-between items-center bg-radial from-slate-900 to-indigo-950 border-b-4" style={{ borderColor: accentColor }}>
            <div className="space-y-2 max-w-[70%] z-10">
              <h2 className="text-3xl font-black tracking-tight leading-none uppercase drop-shadow-sm">
                {name}
              </h2>
              <p className="text-xs font-mono font-bold tracking-widest text-slate-300 uppercase">
                🚀 {title}
              </p>
              <p className="text-[11px] text-slate-250 leading-relaxed text-justify opacity-90">
                {summary}
              </p>
            </div>

            {/* Avatar block with offset colorful border */}
            <div className="z-10 shrink-0">
              {personalInfo.avatarUrl ? (
                <div className="relative">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-75 blur-sm"></div>
                  <img 
                    src={personalInfo.avatarUrl} 
                    alt={name} 
                    referrerPolicy="no-referrer"
                    className="relative w-24 h-24 rounded-2xl object-cover border-2 border-white shadow-xl"
                  />
                </div>
              ) : (
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-white text-xl tracking-wider shadow-inner"
                  style={{ backgroundColor: accentColor }}
                >
                  {name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            
            {/* Subtle graphic layout pattern inside header */}
            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 transform skew-x-12 pointer-events-none"></div>
          </div>

          <div className="p-8 pt-6 grid grid-cols-1 md:grid-cols-12 gap-7">
            {/* Left section: Skills, languages and other colorful bits */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Contact info card block */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200/60 pb-1.5 mb-1.5" style={{ color: accentColor }}>
                  ƏLAQƏ MƏLUMATLARI
                </h3>
                <div className="space-y-2 text-[11px] text-slate-600 font-medium">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{location}</span>
                  </div>
                  {website && (
                    <div className="flex items-center gap-2 text-slate-500 font-mono">
                      <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{website}</span>
                    </div>
                  )}
                  <div className="flex gap-2 pt-1.5 border-t border-slate-200/40 text-[10px] text-slate-450 font-mono">
                    {github && <span className="bg-slate-100 px-1.5 py-0.5 rounded">{github}</span>}
                    {linkedin && <span className="bg-slate-100 px-1.5 py-0.5 rounded">{linkedin}</span>}
                  </div>
                </div>
              </div>

              {/* Skills as creative gradient bar widgets */}
              {skills.length > 0 && (
                <div className="space-y-3.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 pb-1.5 border-b border-slate-100" style={{ color: accentColor }}>
                    PEŞƏKAR BACARIQLAR
                  </h3>
                  <div className="space-y-2.5">
                    {skills.slice(0, 8).map((skill) => (
                      <div key={skill.id} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-semibold text-slate-700">{skill.name}</span>
                          <span className="text-[9.5px] font-mono text-slate-400">{getLevelText(skill.level)}</span>
                        </div>
                        {/* Progress Bar with primary offset */}
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-500"
                            style={{ 
                              width: `${(skill.level / 5) * 100}%`,
                              backgroundColor: accentColor
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Languages as visual circles or cards */}
              {languages.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 pb-1.5 border-b border-slate-100" style={{ color: accentColor }}>
                    DİL BİLİKLƏRİ
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.map((lang) => (
                      <div key={lang.id} className="p-2 rounded-xl bg-orange-100/10 border border-slate-150 text-center space-y-0.5">
                        <span className="font-bold text-slate-800 text-[11px] block">{lang.name}</span>
                        <span className="text-[9px] font-mono text-slate-450 uppercase block">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right section: Experience and academic history */}
            <div className="md:col-span-8 space-y-6">
              
              {/* Experiences with high layout accent */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="p-1 rounded-lg text-white font-bold text-xs" style={{ backgroundColor: accentColor }}>💼</span>
                  <h3 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                    İŞ TƏCRÜBƏMİZ
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {workExperience.map((work) => (
                    <div key={work.id} className="p-3.5 rounded-2xl bg-white hover:bg-slate-50/50 border border-slate-150/80 transition-all shadow-sm">
                      <div className="flex justify-between items-start gap-2 flex-wrap">
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-[13px]">
                            {work.position} 
                          </h4>
                          <span className="text-xs font-bold" style={{ color: accentColor }}>
                            {work.company}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-semibold bg-slate-100 border text-slate-600 rounded-full px-2 py-0.5">
                          {work.startDate} — {work.current ? 'Hazırda' : work.endDate}
                        </span>
                      </div>
                      
                      {work.description && (
                        <p className="mt-2 text-[11px] text-slate-600 leading-relaxed text-justify whitespace-pre-line border-l-2 pl-2.5 py-0.5 border-slate-200">
                          {work.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Academic section with offset */}
              {education.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                    <span className="p-1 rounded-lg text-white font-bold text-xs" style={{ backgroundColor: accentColor }}>🎓</span>
                    <h3 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                      TƏHSİL VƏ DƏRƏCƏLƏR
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="relative pl-3.5 border-l-2 py-0.5" style={{ borderColor: accentColor }}>
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="font-bold text-slate-950 text-[12.5px]">
                            {edu.degree} — {edu.fieldOfStudy}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-500 font-medium">
                            {edu.startDate} — {edu.endDate}
                          </span>
                        </div>
                        <p className="text-[11.5px] font-semibold text-slate-600 mt-0.5">
                          {edu.school}{edu.location && ` (${edu.location})`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects List bento cards */}
              {projects.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                    <span className="p-1 rounded-lg text-white font-bold text-xs" style={{ backgroundColor: accentColor }}>🛠️</span>
                    <h3 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                      XÜSUSİ FƏALİYYƏTLƏR
                    </h3>
                  </div>
                  {renderProjects()}
                </div>
              )}

            </div>
          </div>
        </div>

        <div className="p-4 text-[9px] text-slate-400 font-mono text-center border-t border-slate-100 bg-slate-50">
          Xüsusi olaraq Yaradıcı və Rəqəmsal sahələr üçün hazırlanmışdır.
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // LAYOUT: XRONOLOJİ TİMBLİNE (TIMELINE LAYOUT)
  // -------------------------------------------------------------
  if (layoutStyle === 'timeline') {
    return (
      <div 
        id="cv-document-sheet"
        ref={ref}
        className={`bg-white text-slate-800 ${getFontClass()} w-[210mm] min-h-[297mm] p-[10mm] flex flex-col justify-between a4-paper-shadow relative overflow-hidden select-text text-left`}
      >
        <div className="space-y-6">
          
          {/* Header */}
          <div className="flex items-start justify-between gap-6 pb-6 border-b border-dashed border-slate-200">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase leading-none">
                {name}
              </h2>
              <p className="text-xs font-mono font-bold uppercase tracking-widest mt-1.5" style={{ color: accentColor }}>
                ⏰ {title}
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed text-justify mt-2 max-w-xl">
                {summary}
              </p>
            </div>
            {personalInfo.avatarUrl && (
              <img 
                src={personalInfo.avatarUrl} 
                alt={name} 
                className="w-18 h-18 rounded-full object-cover border-2 p-0.5"
                style={{ borderColor: accentColor }}
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Timeline Left: 8 columns */}
            <div className="md:col-span-8 space-y-6 relative">
              
              {/* Running timeline vertical line */}
              <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-150"></div>

              {/* TIMELINE SECTION: WORK EXPERIENCE */}
              <div className="space-y-4 relative">
                <div className="flex items-center gap-3 pl-7">
                  <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 flex items-center justify-center" style={{ borderColor: accentColor }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }}></div>
                  </div>
                  <h3 className="text-xs font-bold tracking-[0.2em] text-slate-800 uppercase">
                    İŞ XRONOLOGİYASI
                  </h3>
                </div>

                <div className="space-y-4 pl-7">
                  {workExperience.map((work) => (
                    <div key={work.id} className="relative group">
                      {/* Left Dot marker on timeline */}
                      <div className="absolute -left-[24px] top-1.5 w-2 h-2 rounded-full bg-slate-300 group-hover:bg-indigo-500 transition-colors"></div>
                      
                      <div className="space-y-1">
                        <div className="flex justify-between items-baseline flex-wrap gap-1">
                          <h4 className="font-bold text-slate-900 text-[12.5px]">
                            {work.position} — <span style={{ color: accentColor }}>{work.company}</span>
                          </h4>
                          <span className="text-[10px] font-mono font-medium text-slate-500">
                            {work.startDate} — {work.current ? 'Hazırda' : work.endDate}
                          </span>
                        </div>
                        {work.description && (
                          <p className="text-[11px] text-slate-600 leading-relaxed text-justify">
                            {work.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TIMELINE SECTION: EDUCATION */}
              {education.length > 0 && (
                <div className="space-y-4 relative pt-3">
                  <div className="flex items-center gap-3 pl-7">
                    <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 flex items-center justify-center" style={{ borderColor: accentColor }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }}></div>
                    </div>
                    <h3 className="text-xs font-bold tracking-[0.2em] text-slate-800 uppercase">
                      TƏHSİL XRONOLOGİYASI
                    </h3>
                  </div>

                  <div className="space-y-4 pl-7">
                    {education.map((edu) => (
                      <div key={edu.id} className="relative group">
                        {/* Left dot */}
                        <div className="absolute -left-[24px] top-1.5 w-2 h-2 rounded-full bg-slate-300"></div>
                        
                        <div className="space-y-0.5">
                          <div className="flex justify-between items-baseline flex-wrap gap-1">
                            <h4 className="font-bold text-slate-900 text-[12px]">
                              {edu.degree} — {edu.fieldOfStudy}
                            </h4>
                            <span className="text-[10px] font-mono text-slate-400">
                              {edu.startDate} — {edu.endDate}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 font-medium" style={{ color: accentColor }}>{edu.school}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Sidebar Right: 4 columns */}
            <div className="md:col-span-4 space-y-5">
              
              {/* Centered Contacts strip */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                <h3 className="text-[10px] font-bold tracking-widest text-slate-450 uppercase">ƏLAQƏ</h3>
                <ul className="space-y-1.5 text-[11px] text-slate-600 font-medium">
                  <li className="truncate">📧 {email}</li>
                  <li>📞 {phone}</li>
                  <li>📍 {location}</li>
                  {website && <li className="truncate">🌐 {website}</li>}
                </ul>
              </div>

              {/* Skills list nested */}
              {skills.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase">MƏHARƏT SİYAHISI</h3>
                  <div className="space-y-2">
                    {skills.slice(0, 7).map((s) => (
                      <div key={s.id} className="space-y-0.5">
                        <div className="flex justify-between text-[10.5px]">
                          <span className="font-semibold text-slate-700">{s.name}</span>
                          <span className="text-[9.5px] text-slate-400">{getLevelText(s.level)}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ backgroundColor: accentColor, width: `${(s.level / 5) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Languages inline */}
              {languages.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase">XARİCİ DİLLƏR</h3>
                  <ul className="space-y-1 text-[11px] text-slate-650">
                    {languages.map((l) => (
                      <li key={l.id} className="flex justify-between">
                        <span>{l.name}</span>
                        <strong className="font-mono text-[9px] uppercase">{l.level}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Minimal Projects */}
              {projects.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase">LAYİHƏLƏR</h3>
                  <ul className="space-y-1.5 text-[11px] text-slate-650">
                    {projects.slice(0, 3).map((p) => (
                      <li key={p.id}>
                        <span className="font-bold text-slate-800">{p.name}</span>
                        <span className="text-[9.5px] block text-slate-500 leading-tight truncate">{p.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>

        </div>

        <div className="text-[9px] text-slate-400 font-mono text-center border-t border-slate-100 pt-3 mt-8">
          Bu tarixçə sənədi xronoloji axım əsasında vizuallaşdırılmışdır.
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // LAYOUT 2: CLASSIC LAYOUT
  // -------------------------------------------------------------
  if (layoutStyle === 'classic') {
    return (
      <div 
        id="cv-document-sheet"
        ref={ref}
        className={`bg-white text-slate-850 ${getFontClass()} w-[210mm] min-h-[297mm] p-10 flex flex-col justify-between a4-paper-shadow relative overflow-hidden select-text text-left`}
      >
        <div className="space-y-6">
          
          {/* Centered Symmetrical Header */}
          <div className="text-center space-y-2 pb-4 border-b border-slate-200">
            {personalInfo.avatarUrl && (
              <div className="flex justify-center mb-1">
                <img 
                  src={personalInfo.avatarUrl} 
                  alt={name} 
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-cover border shadow-sm"
                  style={{ borderColor: accentColor }}
                />
              </div>
            )}
            
            <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">
              {name}
            </h2>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: accentColor }}>
              {title}
            </p>

            {/* Inline contact strip */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500 pt-1.5">
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-400" /> {email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-400" /> {phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" /> {location}
              </span>
              {website && <span className="font-medium text-slate-600">{website}</span>}
            </div>
            
            {/* Secondary links */}
            <div className="flex justify-center gap-3 text-[10px] text-slate-400 font-mono">
              {github && <span>github: {github}</span>}
              {linkedin && <span>linkedin: {linkedin}</span>}
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase" style={{ color: accentColor }}>
              PEŞƏKAR XÜLASƏ
            </h3>
            <p className="text-[11.5px] leading-relaxed text-slate-600">
              {summary}
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
              İŞ TƏCRÜBƏSİ
            </h3>
            {renderWorkExperience()}
          </div>

          {/* Education */}
          {education.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
                TƏHSİL TARİXÇƏSİ
              </h3>
              {renderEducation()}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
                FƏRDİ LAYİHƏLƏR
              </h3>
              {renderProjects()}
            </div>
          )}

          {/* Skills (Render normal structured mode in classic view) */}
          {skills.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
                PEŞƏKAR BACARIQLAR
              </h3>
              {renderSkills(false)}
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div className="space-y-2 mt-4">
              <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
                DİL BİLİKLƏRİ
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-1">
                {languages.map((lang) => (
                  <div key={lang.id} className="text-center p-2 rounded bg-slate-50 border border-slate-150 text-[11.5px]">
                    <div className="font-bold text-slate-800">{lang.name}</div>
                    <div className="text-[10px] text-slate-500 font-medium mt-0.5">{lang.level}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          {certificates.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
                SERTİFİKATLAR VƏ NAİLİYYƏTLƏR
              </h3>
              {renderCertificates()}
            </div>
          )}

          {/* Interests */}
          {interests && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase border-b-2 pb-1" style={{ color: accentColor, borderColor: `${accentColor}1d` }}>
                MARAQLAR VƏ HOBBİLƏR
              </h3>
              {renderInterests()}
            </div>
          )}

        </div>

        <div className="text-[9.5px] text-slate-450 font-mono text-center border-t border-slate-100 pt-3 mt-6">
          Bu CV rəqəmsal müraciət üçün yaradılmışdır. Hər hüququ qorunur.
        </div>
      </div>
    );
  }


  // -------------------------------------------------------------
  // LAYOUT 3: MODERN LAYOUT (DEFAULT)
  // -------------------------------------------------------------
  return (
    <div 
      id="cv-document-sheet"
      ref={ref}
      className={`bg-white text-slate-850 ${getFontClass()} w-[210mm] min-h-[297mm] p-[10mm] flex flex-col justify-between a4-paper-shadow relative overflow-hidden select-text text-left`}
    >
      <div className="space-y-6">
        
        {/* Modern Asymmetrical Header layout */}
        <div className="flex items-start justify-between gap-6 pb-6 border-b border-slate-100 flex-wrap md:flex-nowrap">
          <div className="space-y-2.5 max-w-[70%]">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {name}
            </h2>
            <p className="text-xs md:text-sm font-semibold tracking-wider font-mono uppercase" style={{ color: accentColor }}>
              {title}
            </p>
            <p className="text-[11.5px] text-slate-550 text-slate-600 leading-relaxed text-justify">
              {summary}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 text-[11px] text-right font-medium text-slate-600 min-w-[200px]">
            {personalInfo.avatarUrl ? (
              <img 
                src={personalInfo.avatarUrl} 
                alt={name} 
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-xl object-cover border shadow-sm mb-1"
                style={{ borderColor: accentColor }}
              />
            ) : (
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-md tracking-wider mb-2 self-end"
                style={{ backgroundColor: accentColor }}
              >
                {name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="flex items-center gap-1.5 justify-end">
              <span className="truncate">{email}</span>
              <Mail className="w-3 h-3 text-slate-400 shrink-0" />
            </div>
            <div className="flex items-center gap-1.5 justify-end">
              <span>{phone}</span>
              <Phone className="w-3 h-3 text-slate-400 shrink-0" />
            </div>
            <div className="flex items-center gap-1.5 justify-end">
              <span>{location}</span>
              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            </div>
            {website && (
              <div className="flex items-center gap-1.5 justify-end text-neutral-500 font-mono text-[10px]">
                <span>{website}</span>
                <Globe className="w-3 h-3 text-slate-400 shrink-0" />
              </div>
            )}
            <div className="flex gap-2 text-[10px] text-slate-400 font-mono mt-1 justify-end">
              {github && <span>github: {github}</span>}
              {linkedin && <span>linkedin: {linkedin}</span>}
            </div>
          </div>
        </div>

        {/* Work Experience */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
            <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
            <h3 className="text-xs font-mono font-bold tracking-widest text-slate-550 uppercase">
              İŞ TƏCRÜBƏSİ
            </h3>
          </div>
          {renderWorkExperience()}
        </div>

        {/* Education */}
        {education.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
              <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
              <h3 className="text-xs font-mono font-bold tracking-widest text-slate-550 uppercase">
                TƏHSİL TARİXÇƏSİ
              </h3>
            </div>
            {renderEducation()}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
              <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
              <h3 className="text-xs font-mono font-bold tracking-widest text-slate-550 uppercase">
                XÜSUSİ LAYİHƏLƏR
              </h3>
            </div>
            {renderProjects()}
          </div>
        )}

        {/* Two Equal Columns for Skills and Languages to optimize A4 height spacing */}
        {(skills.length > 0 || languages.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Skills */}
            {skills.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-550 uppercase">
                    MƏHARƏT SİYAHISI
                  </h3>
                </div>
                {renderSkills(false)}
              </div>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-550 uppercase">
                    XARİCİ DİLLƏR
                  </h3>
                </div>
                {renderLanguages()}
              </div>
            )}

          </div>
        )}

        {/* Certificates & Interests */}
        {(certificates.length > 0 || interests) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {certificates.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-550 uppercase">
                    SERTİFİKATLAR VƏ NAİLİYYƏTLƏR
                  </h3>
                </div>
                {renderCertificates()}
              </div>
            )}

            {interests && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b pb-1.5 border-slate-100">
                  <span className="w-1 h-3.5 rounded" style={{ backgroundColor: accentColor }}></span>
                  <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-550 uppercase">
                    MARAQLAR VƏ HOBBİLƏR
                  </h3>
                </div>
                {renderInterests()}
              </div>
            )}
          </div>
        )}

      </div>

      <div className="text-[9.5px] text-slate-400 font-mono text-center border-t border-slate-100 pt-3 mt-4">
        Zəriflik və Sadəliyin Harmoniyası — Bu sənəd CV Generator tərəfindən yaradılmışdır.
      </div>
    </div>
  );
});

CVPreview.displayName = 'CVPreview';

export default CVPreview;
