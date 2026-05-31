import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, Sparkles, Globe, 
  FolderGit2, Sliders, Plus, Trash2, Calendar, 
  ChevronDown, ChevronUp, Link, Mail, Phone, 
  MapPin, Github, Linkedin, RefreshCw, Eye, Award, Heart, CheckCircle2,
  Upload, X, Image
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CVData, WorkExperience, Education, Skill, Project, Language, CVTheme, Certificate } from '../types/cv';
import { TEMPLATE_DATA_ENTRIES } from '../data/templates';

interface FormSectionProps {
  cvData: CVData;
  updateCVData: (updater: (prev: CVData) => CVData) => void;
  resetToTemplate: (presetKey: string) => void;
  clearAll: () => void;
}

export default function FormSection({ cvData, updateCVData, resetToTemplate, clearAll }: FormSectionProps) {
  // Simple state to see which accordion/tab is open
  const [activeTab, setActiveTab] = useState<string>('personal');

  const tabs = [
    { id: 'personal', name: 'Şəxsi Məlumatlar', icon: User },
    { id: 'work', name: 'İş Təcrübəsi', icon: Briefcase },
    { id: 'education', name: 'Təhsil', icon: GraduationCap },
    { id: 'skills', name: 'Bacarıqlar', icon: Sparkles },
    { id: 'projects', name: 'Layihələr', icon: FolderGit2 },
    { id: 'languages', name: 'Xarici Dillər', icon: Globe },
    { id: 'certificates', name: 'Sertifikatlar', icon: Award },
    { id: 'interests', name: 'Maraqlar & Həvəslər', icon: Heart },
    { id: 'theme', name: 'Dizayn & Stil', icon: Sliders },
  ];

  // Accent Colors for Theme
  const accentColors = [
    { name: 'Göy/Mavi', value: '#1e40af', bg: 'bg-[#1e40af]' },
    { name: 'Zümrüd Yaşılı', value: '#065f46', bg: 'bg-[#065f46]' },
    { name: 'Bənövşəyi', value: '#5b21b6', bg: 'bg-[#5b21b6]' },
    { name: 'Kömür Qara', value: '#1e293b', bg: 'bg-[#1e293b]' },
    { name: 'Tünd Yaqut', value: '#9f1239', bg: 'bg-[#9f1239]' },
    { name: 'Qızılı Bürünc', value: '#854d0e', bg: 'bg-[#854d0e]' },
  ];

  // Helper to update personal info
  const handlePersonalChange = (key: keyof typeof cvData.personalInfo, value: string) => {
    updateCVData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [key]: value
      }
    }));
  };

  // Image upload and processing states
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Zəhmət olmasa, düzgün şəkil formatı seçin (PNG, JPG, s.).');
      return;
    }
    // Limit to 2MB to keep it safe and avoid rendering lag
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Şəkil ölçüsü çox böyükdür (maksimum 2 MB).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        handlePersonalChange('avatarUrl', event.target.result as string);
      }
    };
    reader.onerror = () => {
      setUploadError('Faylı oxuyarkən xəta baş verdi.');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Work Experience helpers
  const addeWorkExperience = () => {
    const newWork: WorkExperience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      description: ''
    };
    updateCVData((prev) => ({
      ...prev,
      workExperience: [...prev.workExperience, newWork]
    }));
  };

  const updateWorkExperience = (id: string, key: keyof WorkExperience, value: any) => {
    updateCVData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [key]: value };
          if (key === 'current' && value === true) {
            updated.endDate = '';
          }
          return updated;
        }
        return item;
      })
    }));
  };

  const removeWorkExperience = (id: string) => {
    updateCVData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.filter((item) => item.id !== id)
    }));
  };

  // Education helpers
  const addEducation = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      description: ''
    };
    updateCVData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const updateEducation = (id: string, key: keyof Education, value: any) => {
    updateCVData((prev) => ({
      ...prev,
      education: prev.education.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [key]: value };
          if (key === 'current' && value === true) {
            updated.endDate = '';
          }
          return updated;
        }
        return item;
      })
    }));
  };

  const removeEducation = (id: string) => {
    updateCVData((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id)
    }));
  };

  // Skill helpers
  const addSkill = () => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name: '',
      level: 4,
      category: 'Texniki'
    };
    updateCVData((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const updateSkill = (id: string, key: keyof Skill, value: any) => {
    updateCVData((prev) => ({
      ...prev,
      skills: prev.skills.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
  };

  const removeSkill = (id: string) => {
    updateCVData((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item.id !== id)
    }));
  };

  // Project helpers
  const addProject = () => {
    const newProj: Project = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      technologies: '',
      link: ''
    };
    updateCVData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));
  };

  const updateProject = (id: string, key: keyof Project, value: any) => {
    updateCVData((prev) => ({
      ...prev,
      projects: prev.projects.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
  };

  const removeProject = (id: string) => {
    updateCVData((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id)
    }));
  };

  // Language helpers
  const addLanguage = () => {
    const newLang: Language = {
      id: crypto.randomUUID(),
      name: '',
      level: 'B2 (Yaxşı)'
    };
    updateCVData((prev) => ({
      ...prev,
      languages: [...prev.languages, newLang]
    }));
  };

  const updateLanguage = (id: string, key: keyof Language, value: any) => {
    updateCVData((prev) => ({
      ...prev,
      languages: prev.languages.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
  };

  const removeLanguage = (id: string) => {
    updateCVData((prev) => ({
      ...prev,
      languages: prev.languages.filter((item) => item.id !== id)
    }));
  };

  // Certificates helpers
  const addCertificate = () => {
    const newCert: Certificate = {
      id: crypto.randomUUID(),
      name: '',
      issuer: '',
      date: '',
      link: ''
    };
    updateCVData((prev) => ({
      ...prev,
      certificates: [...(prev.certificates || []), newCert]
    }));
  };

  const updateCertificate = (id: string, key: keyof Certificate, value: string) => {
    updateCVData((prev) => ({
      ...prev,
      certificates: (prev.certificates || []).map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
  };

  const removeCertificate = (id: string) => {
    updateCVData((prev) => ({
      ...prev,
      certificates: (prev.certificates || []).filter((item) => item.id !== id)
    }));
  };

  // Interests helper
  const handleInterestsChange = (value: string) => {
    updateCVData((prev) => ({
      ...prev,
      interests: value
    }));
  };

  // Theme configuration
  const handleThemeChange = (key: keyof CVTheme, value: any) => {
    updateCVData((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        [key]: value
      }
    }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/40 rounded-2xl border border-white/5 backdrop-blur-md overflow-hidden text-slate-100 elegant-dark-glow transition-all duration-300">
      
      {/* Upper Control Bar */}
      <div className="p-4 bg-slate-950/40 border-b border-white/5 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs font-mono text-slate-400 tracking-wider">REDAKTOR APELİ</span>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <div className="relative flex items-center">
            <select
              id="template-preset-select"
              onChange={(e) => resetToTemplate(e.target.value)}
              className="appearance-none bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg pl-8 pr-7 py-1.5 text-xs font-medium hover:bg-indigo-500/20 hover:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all duration-200 cursor-pointer"
              title="Hazır peşə şablonu seçin"
              defaultValue=""
            >
              <option value="" disabled className="bg-slate-950 text-slate-400">Nümunə Şablon Seçin...</option>
              {Object.entries(TEMPLATE_DATA_ENTRIES).map(([key, entry]) => (
                <option key={key} value={key} className="bg-slate-900 text-slate-200">
                  {entry.label}
                </option>
              ))}
            </select>
            <div className="absolute left-2.5 pointer-events-none text-indigo-400">
              <RefreshCw className="w-3.5 h-3.5" />
            </div>
            <div className="absolute right-2 pointer-events-none text-indigo-400">
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>
          
          <button 
            id="btn-clear-all"
            onClick={clearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 hover:text-white transition-all duration-200 cursor-pointer"
            title="Bütün sahələri təmizlə"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Təmizlə
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isOpen = activeTab === tab.id;

          return (
            <div 
              key={tab.id} 
              id={`section-${tab.id}`}
              className={`rounded-xl border transition-all duration-300 ${
                isOpen 
                  ? 'bg-slate-950/40 border-indigo-500/30 shadow-lg shadow-indigo-505/5' 
                  : 'bg-slate-900/30 border-slate-800/85 hover:border-slate-700/50'
              }`}
            >
              {/* Heading Tab */}
              <button
                id={`accordion-btn-${tab.id}`}
                onClick={() => setActiveTab(isOpen ? '' : tab.id)}
                className="w-full flex items-center justify-between p-4 cursor-pointer text-left focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg transition-all ${
                    isOpen ? 'bg-indigo-500/15 text-indigo-400' : 'bg-slate-800/60 text-slate-400'
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-200 text-sm md:text-base leading-none">
                      {tab.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {tab.id === 'personal' && 'Əlaqə və baş xülasə məlumatları'}
                      {tab.id === 'work' && `${cvData.workExperience.length} iş yeri əlavə edilib`}
                      {tab.id === 'education' && `${cvData.education.length} təhsil müəssisəsi`}
                      {tab.id === 'skills' && `${cvData.skills.length} bacarıq təyin edilib`}
                      {tab.id === 'projects' && `${cvData.projects.length} layihə əlavə edilib`}
                      {tab.id === 'languages' && `${cvData.languages.length} dil müəyyən edilib`}
                      {tab.id === 'certificates' && `${(cvData.certificates || []).length} sertifikat daxil edilib`}
                      {tab.id === 'interests' && `${cvData.interests ? 'Həvəslər qeyd edilib' : 'Maraq və hobbi daxil edin'}`}
                      {tab.id === 'theme' && 'A4 dizayn tənzimləmələri'}
                    </p>
                  </div>
                </div>
                <div>
                  {isOpen ? (
                    <ChevronDown className="w-5 h-5 text-indigo-400" />
                  ) : (
                    <ChevronUp className="w-5 h-5 text-slate-500 rotate-180" />
                  )}
                </div>
              </button>

              {/* Accordion Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden border-t border-slate-850/50"
                  >
                    <div className="p-4 md:p-5 space-y-4 font-sans text-slate-300">
                      
                      {/* PERSONAL INFO SECTION */}
                      {tab.id === 'personal' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="col-span-1 md:col-span-2 space-y-3">
                            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">Profil Şəkli (Avatar)</label>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-900/30 p-4 rounded-xl border border-slate-800">
                              {/* Left box: Upload Area */}
                              <div className="md:col-span-2">
                                <input
                                  type="file"
                                  id="avatar-file-upload"
                                  accept="image/*"
                                  onChange={handleImageFileChange}
                                  className="hidden"
                                />
                                
                                <label
                                  htmlFor="avatar-file-upload"
                                  onDragOver={handleDragOver}
                                  onDragLeave={handleDragLeave}
                                  onDrop={handleDrop}
                                  className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-300 select-none ${
                                    isDragging
                                      ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/5'
                                      : 'border-slate-800 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-950/70'
                                  }`}
                                >
                                  <div className="p-2.5 rounded-full bg-slate-900 text-indigo-400 mb-2 border border-slate-800">
                                    <Upload className="w-5 h-5" />
                                  </div>
                                  <p className="text-xs font-medium text-slate-300">
                                    Şəkli bura sürüşdürün və ya klikləyərək seçin
                                  </p>
                                  <p className="text-[10px] text-slate-500 mt-1">
                                    Dəstəklənir: PNG, JPG, JPEG • Maks: 2MB
                                  </p>
                                </label>
                              </div>

                              {/* Right box: Preview & Control */}
                              <div className="flex flex-col items-center justify-center p-2">
                                {cvData.personalInfo.avatarUrl ? (
                                  <div className="relative group flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-indigo-500 shadow-md">
                                      <img
                                        src={cvData.personalInfo.avatarUrl}
                                        alt="Profil önbaxış"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handlePersonalChange('avatarUrl', '')}
                                      className="mt-2.5 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium rounded-lg border border-red-500/20 transition-all cursor-pointer"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                      Şəkli sil
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex flex-col items-center text-slate-500">
                                    <div className="w-20 h-20 rounded-full border-2 border-slate-800 bg-slate-950/50 flex items-center justify-center text-slate-650 mb-1.5">
                                      <Image className="w-7 h-7" />
                                    </div>
                                    <span className="text-[11px] text-slate-500">Şəkil seçilməyib</span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Error notification if file violates limits */}
                            {uploadError && (
                              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping"></span>
                                <span>{uploadError}</span>
                              </div>
                            )}

                            {/* Optional Text URL Input for completeness */}
                            <div className="pt-1.5">
                              <details className="group">
                                <summary className="text-[10.5px] font-mono text-slate-500 cursor-pointer hover:text-slate-400 select-none list-none uppercase tracking-wider flex items-center gap-1.5">
                                  <span className="text-slate-600 inline-block transition-transform group-open:rotate-90">▶</span>
                                  Veb saytdan birbaşa şəkil URL-i yerləşdirmək istəyirsiniz?
                                </summary>
                                <div className="mt-2 bg-slate-950/60 p-3 rounded-lg border border-slate-800/65 space-y-1.5">
                                  <label className="block text-[10px] text-slate-500">Birbaşa Şəkil Linki (URL)</label>
                                  <input
                                    type="text"
                                    value={cvData.personalInfo.avatarUrl || ''}
                                    onChange={(e) => handlePersonalChange('avatarUrl', e.target.value)}
                                    placeholder="Məsələn: https://images.unsplash.com/photo-..."
                                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-xs"
                                  />
                                  <p className="text-[10px] text-slate-500">
                                    Şəklin internetdəki birbaşa https:// linkini daxil edə bilərsiniz.
                                  </p>
                                </div>
                              </details>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Ad və Soyad</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.fullName}
                              onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                              placeholder="Məs: Azad Məhərrəmli"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Vəzifə / Başlıq</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.title}
                              onChange={(e) => handlePersonalChange('title', e.target.value)}
                              placeholder="Məs: Senior Full-Stack Developer"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">E-poçt ünvanı</label>
                            <input
                              type="email"
                              value={cvData.personalInfo.email}
                              onChange={(e) => handlePersonalChange('email', e.target.value)}
                              placeholder="Məs: azad@gmail.com"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Telefon nömrəsi</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.phone}
                              onChange={(e) => handlePersonalChange('phone', e.target.value)}
                              placeholder="Məs: +994 (55) 123 45 67"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Yaşayış Məkanı (Şəhər, Ölkə)</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.location}
                              onChange={(e) => handlePersonalChange('location', e.target.value)}
                              placeholder="Məs: Bakı, Azərbaycan"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Veb sayt / Portfoli</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.website}
                              onChange={(e) => handlePersonalChange('website', e.target.value)}
                              placeholder="Məs: azadmeherremli.dev"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">GitHub Linki</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.github}
                              onChange={(e) => handlePersonalChange('github', e.target.value)}
                              placeholder="Məs: github.com/azad12"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">LinkedIn Linki</label>
                            <input
                              type="text"
                              value={cvData.personalInfo.linkedin}
                              onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                              placeholder="Məs: linkedin.com/in/azadmeherremli"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                          </div>

                          <div className="col-span-1 md:col-span-2">
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Peşəkar Xülasə (Summary / Haqqında)</label>
                            <textarea
                              value={cvData.personalInfo.summary}
                              onChange={(e) => handlePersonalChange('summary', e.target.value)}
                              placeholder="Haqqınızda qısa, lakonik və təsirli bir xülasə yazın..."
                              rows={4}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm resize-y"
                            />
                          </div>
                        </div>
                      )}

                      {/* WORK EXPERIENCE SECTION */}
                      {tab.id === 'work' && (
                        <div className="space-y-6">
                          <AnimatePresence initial={false}>
                            {cvData.workExperience.map((work, index) => (
                              <motion.div
                                key={work.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 relative group"
                              >
                                <button
                                  type="button"
                                  onClick={() => removeWorkExperience(work.id)}
                                  className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                                  title="İş yerini sil"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                                
                                <span className="absolute top-4 left-4 text-xs font-mono text-slate-600">
                                  #{index + 1}
                                </span>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Müəssisə / Şirkət</label>
                                    <input
                                      type="text"
                                      value={work.company}
                                      onChange={(e) => updateWorkExperience(work.id, 'company', e.target.value)}
                                      placeholder="Məs: Google LLC"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Vəzifə dərəcəniz</label>
                                    <input
                                      type="text"
                                      value={work.position}
                                      onChange={(e) => updateWorkExperience(work.id, 'position', e.target.value)}
                                      placeholder="Məs: Senior Software Engineer"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Başlama tarixi</label>
                                    <input
                                      type="text"
                                      value={work.startDate}
                                      onChange={(e) => updateWorkExperience(work.id, 'startDate', e.target.value)}
                                      placeholder="Məs: İyun 2022"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Bitmə tarixi</label>
                                    <input
                                      type="text"
                                      value={work.endDate}
                                      onChange={(e) => updateWorkExperience(work.id, 'endDate', e.target.value)}
                                      placeholder="Məs: Davam edir və ya Yanvar 2026"
                                      disabled={work.current}
                                      className={`w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm ${
                                        work.current ? 'opacity-40 select-none' : ''
                                      }`}
                                    />
                                  </div>

                                  <div className="col-span-1 md:col-span-2 flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      id={`work-current-${work.id}`}
                                      checked={work.current}
                                      onChange={(e) => updateWorkExperience(work.id, 'current', e.target.checked)}
                                      className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-0 cursor-pointer"
                                    />
                                    <label htmlFor={`work-current-${work.id}`} className="text-xs text-slate-400 cursor-pointer select-none">
                                      Hazırda bu vəzifədə fəaliyyət göstərirəm
                                    </label>
                                  </div>

                                  <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Məkan (Məsələn, Bakı, Remote)</label>
                                    <input
                                      type="text"
                                      value={work.location}
                                      onChange={(e) => updateWorkExperience(work.id, 'location', e.target.value)}
                                      placeholder="Məs: Bakı, Remote və ya Dublin, İrlandiya"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Fəaliyyət və Öhdəliklər (Hər abzas bir bənd kimi görünür)</label>
                                    <textarea
                                      value={work.description}
                                      onChange={(e) => updateWorkExperience(work.id, 'description', e.target.value)}
                                      placeholder="Görülən işləri və nailiyyətləri yazın..."
                                      rows={3}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm resize-y"
                                    />
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={addeWorkExperience}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-800 text-sm font-medium text-indigo-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/30 transition-all cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            İş Yeri Əlavə Et
                          </button>
                        </div>
                      )}

                      {/* EDUCATION SECTION */}
                      {tab.id === 'education' && (
                        <div className="space-y-6">
                          <AnimatePresence initial={false}>
                            {cvData.education.map((edu, index) => (
                              <motion.div
                                key={edu.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 relative group"
                              >
                                <button
                                  type="button"
                                  onClick={() => removeEducation(edu.id)}
                                  className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                                  title="Təhsili sil"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                                
                                <span className="absolute top-4 left-4 text-xs font-mono text-slate-600">
                                  #{index + 1}
                                </span>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Məktəb / Universitet</label>
                                    <input
                                      type="text"
                                      value={edu.school}
                                      onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                      placeholder="Məs: ADA Universiteti"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Dərəcə / Kvalifikasiya</label>
                                    <input
                                      type="text"
                                      value={edu.degree}
                                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                      placeholder="Məs: Bakalavr"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">İxtisas / Sahə</label>
                                    <input
                                      type="text"
                                      value={edu.fieldOfStudy}
                                      onChange={(e) => updateEducation(edu.id, 'fieldOfStudy', e.target.value)}
                                      placeholder="Məs: Kompüter Elmləri (Computer Science)"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Başlama ili</label>
                                    <input
                                      type="text"
                                      value={edu.startDate}
                                      onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                                      placeholder="Məs: Sentyabr 2018"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Bitmə ili</label>
                                    <input
                                      type="text"
                                      value={edu.endDate}
                                      onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                                      placeholder="Məs: İyun 2022"
                                      disabled={edu.current}
                                      className={`w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm ${
                                        edu.current ? 'opacity-40 select-none' : ''
                                      }`}
                                    />
                                  </div>

                                  <div className="col-span-1 md:col-span-2 flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      id={`edu-current-${edu.id}`}
                                      checked={edu.current}
                                      onChange={(e) => updateEducation(edu.id, 'current', e.target.checked)}
                                      className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-0 cursor-pointer"
                                    />
                                    <label htmlFor={`edu-current-${edu.id}`} className="text-xs text-slate-400 cursor-pointer select-none">
                                      Hazırda bu müəssisədə təhsilimi davam etdirirəm
                                    </label>
                                  </div>

                                  <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Əlavə məlumat və ya Nailiyyət (İstəyə bağlı)</label>
                                    <textarea
                                      value={edu.description}
                                      onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                                      placeholder="Məs: GPA: 3.8/4.0, müxtəlif layihələr və s."
                                      rows={2}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm resize-y"
                                    />
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={addEducation}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-800 text-sm font-medium text-indigo-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/30 transition-all cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            Təhsil Müəssisəsi Əlavə Et
                          </button>
                        </div>
                      )}

                      {/* SKILLS SECTION */}
                      {tab.id === 'skills' && (
                        <div className="space-y-4">
                          <AnimatePresence initial={false}>
                            {cvData.skills.map((skill) => (
                              <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800 items-center"
                              >
                                <div className="md:col-span-4">
                                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Bacarıq adı</label>
                                  <input
                                    type="text"
                                    value={skill.name}
                                    onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                                    placeholder="HTML/CSS, React, Scrum..."
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                                  />
                                </div>

                                <div className="md:col-span-3">
                                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Kateqoriya</label>
                                  <select
                                    value={skill.category}
                                    onChange={(e) => updateSkill(skill.id, 'category', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 text-sm focus:outline-none focus:border-indigo-500 cursor-pointer"
                                  >
                                    <option value="Texniki">Texniki</option>
                                    <option value="Dizayn">Dizayn</option>
                                    <option value="İdarəetmə">İdarəetmə</option>
                                    <option value="Fərdi">Soft / Fərdi</option>
                                    <option value="Digər">Digər</option>
                                  </select>
                                </div>

                                <div className="md:col-span-3 flex flex-col justify-center">
                                  <div className="flex justify-between items-center mb-1">
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase">Səviyyə</label>
                                    <span className="text-[11px] font-mono text-indigo-400 font-semibold">{skill.level} / 5</span>
                                  </div>
                                  <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    step="1"
                                    value={skill.level}
                                    onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                                    className="w-full excel-range accent-indigo-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                                  />
                                </div>

                                <div className="md:col-span-2 flex justify-end pt-2 md:pt-0">
                                  <button
                                    type="button"
                                    onClick={() => removeSkill(skill.id)}
                                    className="p-1.5 md:p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                                    title="Bacarığı sil"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={addSkill}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-800 text-sm font-medium text-indigo-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/30 transition-all cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            Yeni Bacarıq Əlavə Et
                          </button>
                        </div>
                      )}

                      {/* PROJECTS SECTION */}
                      {tab.id === 'projects' && (
                        <div className="space-y-6">
                          <AnimatePresence initial={false}>
                            {cvData.projects.map((proj, index) => (
                              <motion.div
                                key={proj.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 relative group"
                              >
                                <button
                                  type="button"
                                  onClick={() => removeProject(proj.id)}
                                  className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                                  title="Layihəni sil"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                                
                                <span className="absolute top-4 left-4 text-xs font-mono text-slate-600">
                                  #{index + 1}
                                </span>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Layihə adı</label>
                                    <input
                                      type="text"
                                      value={proj.name}
                                      onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                                      placeholder="Məs: SaaS CRM Dashboard"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Layihə Linki (İstəyə bağlı)</label>
                                    <input
                                      type="text"
                                      value={proj.link}
                                      onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                                      placeholder="Məs: projectname.com və ya github..."
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">İstifadə olunan texnologiyalar</label>
                                    <input
                                      type="text"
                                      value={proj.technologies}
                                      onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                                      placeholder="Məs: React, TypeScript, Tailwind CSS, Node.js"
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
                                    />
                                  </div>

                                  <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5 font-sans">Layihə haqqında qısa izah</label>
                                    <textarea
                                      value={proj.description}
                                      onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                                      placeholder="Layihənin əsas məqsədini və qazandığı uğurları qeyd edin..."
                                      rows={2}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm resize-y"
                                    />
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={addProject}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-800 text-sm font-medium text-indigo-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/30 transition-all cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            Yeni Layihə Əlavə Et
                          </button>
                        </div>
                      )}

                      {/* LANGUAGES SECTION */}
                      {tab.id === 'languages' && (
                        <div className="space-y-4">
                          <AnimatePresence initial={false}>
                            {cvData.languages.map((lang) => (
                              <motion.div
                                key={lang.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex gap-4 bg-slate-900/50 p-3 rounded-xl border border-slate-800 items-center justify-between"
                              >
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Xarici Dil</label>
                                    <input
                                      type="text"
                                      value={lang.name}
                                      onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                                      placeholder="Məsələn: İngilis dili, Rus dili..."
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Səviyyə</label>
                                    <select
                                      value={lang.level}
                                      onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300 text-sm focus:outline-none focus:border-indigo-500 cursor-pointer"
                                    >
                                      <option value="Ana dili">Ana dili</option>
                                      <option value="Sərbəst (C2)">Sərbəst (C2)</option>
                                      <option value="Professional (C1)">Professional (C1)</option>
                                      <option value="Yaxşı (B2)">Yaxşı (B2)</option>
                                      <option value="Orta (B1)">Orta (B1)</option>
                                      <option value="Məhdud (A2)">Məhdud (A2)</option>
                                      <option value="İbtidai (A1)">İbtidai (A1)</option>
                                    </select>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeLanguage(lang.id)}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer shrink-0 mt-4 md:mt-2"
                                  title="Dili sil"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </motion.div>
                            ))}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={addLanguage}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-800 text-sm font-medium text-indigo-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/30 transition-all cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            Yeni Dil Əlavə Et
                          </button>
                        </div>
                      )}

                      {/* CERTIFICATES SECTION */}
                      {tab.id === 'certificates' && (
                        <div className="space-y-4">
                          <AnimatePresence initial={false}>
                            {(cvData.certificates || []).map((cert) => (
                              <motion.div
                                key={cert.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 space-y-3 relative group"
                              >
                                <div className="absolute right-3 top-3">
                                  <button
                                    type="button"
                                    onClick={() => removeCertificate(cert.id)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                                    title="Sertifikatı sil"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pr-8">
                                  <div>
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Sertifikat / Nailiyyət</label>
                                    <input
                                      type="text"
                                      value={cert.name}
                                      onChange={(e) => updateCertificate(cert.id, 'name', e.target.value)}
                                      placeholder="Məsələn: AWS Solutions Architect, IELTS..."
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Verən Qurum (Issuer)</label>
                                    <input
                                      type="text"
                                      value={cert.issuer}
                                      onChange={(e) => updateCertificate(cert.id, 'issuer', e.target.value)}
                                      placeholder="Məsələn: Amazon Web Services, Cambridge..."
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Əldə Edilən Tarix</label>
                                    <input
                                      type="text"
                                      value={cert.date}
                                      onChange={(e) => updateCertificate(cert.id, 'date', e.target.value)}
                                      placeholder="Məsələn: Mart 2024..."
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Sertifikat Linki (Opsional)</label>
                                    <input
                                      type="text"
                                      value={cert.link || ''}
                                      onChange={(e) => updateCertificate(cert.id, 'link', e.target.value)}
                                      placeholder="Məsələn: credly.com/..."
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={addCertificate}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-800 text-sm font-medium text-indigo-400 hover:text-white hover:border-slate-700 hover:bg-slate-900/30 transition-all cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            Yeni Sertifikat Əlavə Et
                          </button>
                        </div>
                      )}

                      {/* INTERESTS SECTION */}
                      {tab.id === 'interests' && (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-mono text-slate-400 uppercase mb-2">Maraqlar və Hobbilər (Vergüllə ayrılmış)</label>
                            <textarea
                              value={cvData.interests || ''}
                              onChange={(e) => handleInterestsChange(e.target.value)}
                              placeholder="Məsələn: Süni intellekt, Açıq mənbəli layihələr, İctimai çıxışlar, Şahmat, Astronomiya..."
                              rows={4}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 resize-none font-sans leading-relaxed"
                            />
                            <p className="text-[11px] text-slate-500 mt-1.5">
                              Maraq və hobbilərinizi daxil etmək CV-nizin fərdi keyfiyyətlərini göstərir və müsahibələrdə xoş mövzu yaradır.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* THEME & STYLING SECTION */}
                      {tab.id === 'theme' && (
                        <div className="space-y-6">
                          
                          {/* Accent Colors */}
                          <div>
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Əsas Vurğu Rəngi (Theme Color)</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                              {accentColors.map((color) => {
                                const isSelected = cvData.theme.accentColor === color.value;
                                return (
                                  <button
                                    key={color.value}
                                    type="button"
                                    onClick={() => handleThemeChange('accentColor', color.value)}
                                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-medium cursor-pointer transition-all ${
                                      isSelected
                                        ? 'bg-indigo-500/10 text-white border-indigo-400'
                                        : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                    }`}
                                  >
                                    <div className={`w-3.5 h-3.5 rounded-full ${color.bg}`} />
                                    {color.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Typography font Styles */}
                          <div>
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 font-sans">Tipoqrafiya Tərzi (Font Style)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                              <button
                                type="button"
                                onClick={() => handleThemeChange('fontFamily', 'font-sans')}
                                className={`flex flex-col items-start p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                                  cvData.theme.fontFamily === 'font-sans'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-sans font-bold text-sm">Inter (Sans)</span>
                                <span className="text-[10px] text-slate-500 mt-1">Modern və minimalist rəqəmsal tipoqrafiya</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('fontFamily', 'font-serif')}
                                className={`flex flex-col items-start p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                                  cvData.theme.fontFamily === 'font-serif'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-serif font-bold text-sm text-slate-200">Playfair (Serif)</span>
                                <span className="text-[10px] text-slate-500 mt-1 font-sans">Editorial, zərif və klassik xidmətli dizayn</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('fontFamily', 'font-display')}
                                className={`flex flex-col items-start p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                                  cvData.theme.fontFamily === 'font-display'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-display font-black text-sm text-slate-200">Plus Jakarta</span>
                                <span className="text-[10px] text-slate-500 mt-1">Brend və iddialı texnoloji startup stili</span>
                              </button>
                            </div>
                          </div>

                          {/* Layout Styles */}
                          <div>
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Vərəqin Strukturu (Layout Coğrafiyası)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                              <button
                                type="button"
                                onClick={() => handleThemeChange('layoutStyle', 'modern')}
                                className={`flex flex-col items-start p-3 rounded-xl border text-xs cursor-pointer text-left transition-all ${
                                  cvData.theme.layoutStyle === 'modern'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-semibold text-sm text-slate-200">Asimmetrik Modern</span>
                                <span className="text-[10px] text-slate-550 mt-1">Sərbəst, asimmetrik başlıqlı innovativ dizayn</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('layoutStyle', 'sidebar')}
                                className={`flex flex-col items-start p-3 rounded-xl border text-xs cursor-pointer text-left transition-all ${
                                  cvData.theme.layoutStyle === 'sidebar'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-semibold text-sm text-slate-200">İki Sütunlu (Sidebar)</span>
                                <span className="text-[10px] text-slate-550 mt-1">Sol tünd ensiz rəngli sütun, sağda əsas məlumatlar</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('layoutStyle', 'classic')}
                                className={`flex flex-col items-start p-3 rounded-xl border text-xs cursor-pointer text-left transition-all ${
                                  cvData.theme.layoutStyle === 'classic'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-semibold text-sm text-slate-200">Klassik Korporativ</span>
                                <span className="text-[10px] text-slate-550 mt-1">Ənənəvi mərkəzləşmiş formal akademik nizam</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('layoutStyle', 'minimalist')}
                                className={`flex flex-col items-start p-3 rounded-xl border text-xs cursor-pointer text-left transition-all ${
                                  cvData.theme.layoutStyle === 'minimalist'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-semibold text-sm text-slate-200">Zərif Minimalist</span>
                                <span className="text-[10px] text-slate-550 mt-1">Uzaq məsafəli boşluqlar, incə tipoqrafika və sadəlik</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('layoutStyle', 'creative')}
                                className={`flex flex-col items-start p-3 rounded-xl border text-xs cursor-pointer text-left transition-all ${
                                  cvData.theme.layoutStyle === 'creative'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-semibold text-sm text-slate-200">Yaradıcı (Creative)</span>
                                <span className="text-[10px] text-slate-550 mt-1">Rəngli yuxarı banner, naxışlı bloklar və fərq yaradan stil</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleThemeChange('layoutStyle', 'timeline')}
                                className={`flex flex-col items-start p-3 rounded-xl border text-xs cursor-pointer text-left transition-all ${
                                  cvData.theme.layoutStyle === 'timeline'
                                    ? 'bg-indigo-500/10 text-white border-indigo-400'
                                    : 'bg-slate-950/40 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                              >
                                <span className="font-semibold text-sm text-slate-200">Xronoloji Timeline</span>
                                <span className="text-[10px] text-slate-550 mt-1">İncə şaquli xətt üzərində düzülmüş tarixlər və vizual nizam</span>
                              </button>
                            </div>
                          </div>


                        </div>
                      )}

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
