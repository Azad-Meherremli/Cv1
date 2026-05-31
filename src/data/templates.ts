import { CVData } from '../types/cv';

export const TEMPLATE_DATA_ENTRIES: { [key: string]: { label: string; data: CVData } } = {
  software_engineer: {
    label: "Şablon 1 (Senior Software Engineer)",
    data: {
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
        accentColor: "#1e40af",
        fontFamily: "font-sans",
        layoutStyle: "modern"
      }
    }
  },
  chef: {
    label: "Şablon 2 (Professional Şef)",
    data: {
      personalInfo: {
        fullName: "Berrin Eda Sezener",
        title: "Mətbəx Şefi & Qastronom",
        email: "berrineda.sezener@example.com",
        phone: "+994 (555) 555-55-55",
        location: "Kürükçü Bulvarı, No:89, İstanbul",
        website: "chefberrin.com",
        github: "",
        linkedin: "linkedin.com/in/berrinedasezener",
        summary: "10 ildən artıq kulinariya təcrübəsinə malik peşəkar bir şef olaraq, bacarıqlarımı və biliklərimi tətbiq edə biləcəyim baş şef vəzifəsi axtarıram. Yemək hazırlamaqdan, mətbəxdə çalışmaqdan və müştərilərə xüsusi zövq verməkdən zövq alıram. Anadolu Universitetindən qastronomiya üzrə dərəcəyə sahibəm. Mətbəx komandanıza böyük töhfə verəcəyimə inanıram.",
        avatarUrl: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "Su Balık Restoranı, Fatih",
          position: "Baş Şef",
          startDate: "Fevral 2015",
          endDate: "Hazırda",
          current: true,
          location: "İstanbul, Türkiyə",
          description: "İsti-soyuq bölməsinə nəzarət, balıq və dəniz məhsulları menyularının hazırlanması.\nİzqara Balıqlar, İsti Yeməklər və Xüsusi Desertlər üzrə ixtisaslaşma."
        },
        {
          id: "w2",
          company: "Radis Oteli, Şişli",
          position: "Aşpaz",
          startDate: "Eylül 2009",
          endDate: "Kasım 2012",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Mətbəxin idarə edilməsi, isti yeməklər və xüsusi məzələrin hazırlanması."
        },
        {
          id: "w3",
          company: "Radis Oteli, Şişli",
          position: "Aşpaz Köməkçisi",
          startDate: "İyul 2008",
          endDate: "Eylül 2009",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Xammalın və inqrediyentlərin hazırlanması, sanitar-gigiyena normalarına tam nəzarət."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Anadolu Universiteti",
          degree: "Önlisans dərəcəsi",
          fieldOfStudy: "Aşpazlıq Proqramı (Açıqöyrətim)",
          startDate: "Sentyabr 2006",
          endDate: "Avqust 2008",
          current: false,
          location: "Eskişehir, Türkiyə",
          description: "Qastronomiya sahəsində mətbəx dərsləri, servis, idarəetmə və insan münasibətləri."
        },
        {
          id: "e2",
          school: "Etiler Peşə və Texniki Anadolu Liseyi",
          degree: "Lisey",
          fieldOfStudy: "Qastronomiya və Qidalanma",
          startDate: "Sentyabr 2000",
          endDate: "İyul 2004",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Mətbəx standartları üzrə ilkin orta ixtisas təhsili."
        }
      ],
      skills: [
        { id: "s1", name: "Təmizlik və Gigiyena", level: 5, category: "Mətbəx Nəzarəti" },
        { id: "s2", name: "Sağlamlıq və Təhlükəsizlik", level: 5, category: "Mətbəx Nəzarəti" },
        { id: "s3", name: "Sürət və Çeviklik", level: 5, category: "İdarəetmə" },
        { id: "s4", name: "Dəniz Məhsulları", level: 5, category: "Kulinariya" },
        { id: "s5", name: "İsti Mətbəx", level: 5, category: "Kulinariya" },
        { id: "s6", name: "Milli və Regional Təamlar", level: 5, category: "Kulinariya" },
        { id: "s7", name: "Süfrə Tərtibatı və Təqdimat", level: 4, category: "Kulinariya" }
      ],
      projects: [
        {
          id: "p1",
          name: "Eksklüziv Dəniz Menyu Lahiyəsi",
          description: "Müştəri məmnuniyyətini və təkrar ziyarətləri 35% artıran unikal 'Su Balık' dəniz məhsulları menyu konsepti.",
          technologies: "HACCP, Menyu Mühəndisliyi",
          link: ""
        }
      ],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "İşgüzar (B2)" }
      ],
      certificates: [
        { id: "c1", name: "Culinary Arts Certificate", issuer: "Copper Mountain College, Joshua Tree, USA", date: "Avqust 2013" }
      ],
      interests: "Milli yemək mədəniyyətləri, Şirniyyat sənəti, Üzvi əkinçilik",
      theme: {
        accentColor: "#2e9ca6",
        fontFamily: "font-serif",
        layoutStyle: "sidebar"
      }
    }
  },
  lawyer: {
    label: "Şablon 3 (Hüquqşünas / Vəkil)",
    data: {
      personalInfo: {
        fullName: "Orkun Yetiş",
        title: "Korporativ Vəkil & Hüquq Məsləhətçisi",
        email: "orkunyetis@example.com",
        phone: "+994 (555) 555-55-55",
        location: "Bodrum, Muğla, Türkiyə",
        website: "orkunyetishukuk.com",
        github: "",
        linkedin: "linkedin.com/in/orkunyetis",
        summary: "Hüquqi məsələləri analiz edə bilən, analizyönümlü və təcrübəli bir vəkil olaraq, mülki və ticarət hüququ sahələrində 6 ildən çox səmərəli fəaliyyət imkanlarına malikəm. Birləşmə və satınalmalar (M&A), vergi hüququ, beynəlxalq sazişlər və korporativ idarəetmə üzrə böyük praktiki biliklərimi tətbiq edə biləcəyim yeni bir rol axtarıram.",
        avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "Hakan Boz Hukuk Bürosu",
          position: "Müqavilələr üzrə Baş Vəkil",
          startDate: "Yanvar 2015",
          endDate: "Hazırda",
          current: true,
          location: "Bodrum, Türkiyə",
          description: "Şirkətlərin hüquqi təhlükəsizliyinin təmini, müqavilələrin layihələndirilməsi, mübahisələrin məhkəməyədək həlli və iddia sənədlərinin hazırlanması."
        },
        {
          id: "w2",
          company: "Suya & Partners Hukuk Bürosu",
          position: "Stajyer Vəkil",
          startDate: "Kasım 2013",
          endDate: "Aralık 2014",
          current: false,
          location: "Bodrum, Türkiyə",
          description: "Müştərilərə hüquqi məsləhət göstərmək, rəsmi sənədləri yoxlamaq, şirkətlər hüququ daxilində hüquqi risklərin azaldılmasını təmin etmək."
        }
      ],
      education: [
        {
          id: "e1",
          school: "City, University of London",
          degree: "Master of Laws (LLM) Postgraduate",
          fieldOfStudy: "Commercial Law (Biznes Hüququ)",
          startDate: "Eylül 2012",
          endDate: "Temmuz 2013",
          current: false,
          location: "London, Birləşmiş Krallıq",
          description: "İxtisaslaşma: International Trade, Arbitration Law"
        },
        {
          id: "e2",
          school: "Galatasaray Üniversitesi",
          degree: "Bakalavr",
          fieldOfStudy: "Hukuk Lisans Programı",
          startDate: "Ekim 2007",
          endDate: "Haziran 2011",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Zorunlu dərslərə ek olaraq Rəqabət Hüququ, Qiymətli Kağızlar Hüququ, İntellektual Mülkiyyət Hüququ kursları."
        }
      ],
      skills: [
        { id: "s1", name: "Müqavilə Hüququ", level: 5, category: "Hüquq" },
        { id: "s2", name: "Məhkəmə Təmsilçiliyi", level: 5, category: "Hüquq" },
        { id: "s3", name: "Korporativ Hüquq", level: 5, category: "Hüquq" },
        { id: "s4", name: "Birləşmələr və Satınalmalar (M&A)", level: 4, category: "Hüquq" },
        { id: "s5", name: "Maliyyə və Vergi Təhlili", level: 4, category: "Hüquq" },
        { id: "s6", name: "Təhlil və Mübahisələrin Həlli", level: 5, category: "İdarəetmə" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Professional (C2)" }
      ],
      certificates: [
        { id: "c1", name: "Data: Law, Policy and Regulation", issuer: "London School of Economics", date: "Temmuz 2021" },
        { id: "c2", name: "Kripto Paralar ve Blockchain Hukuku Semineri", issuer: "Istanbul Institute", date: "Haziran 2020" }
      ],
      interests: "Yelkənçilik, Tarixi kitablar, İqtisadi fəlsəfə",
      theme: {
        accentColor: "#0f3460",
        fontFamily: "font-sans",
        layoutStyle: "sidebar"
      }
    }
  },
  accountant: {
    label: "Şablon 4 (Baş Mühasib / Maliyyəçi)",
    data: {
      personalInfo: {
        fullName: "Sevil Yeşil",
        title: "Baş Mühasib & Maliyyə Eksperti",
        email: "sevilyesil@example.com",
        phone: "+994 (555) 555-55-55",
        location: "1605918 Bursa, Türkiyə",
        website: "",
        github: "",
        linkedin: "linkedin.com/in/sevilyesil",
        summary: "Maliyyə uçotu, vergi bəyannamələrinin verilməsi və xərclərin idarə edilməsi sahəsində 8 ildən çox peşəkar təcrübə. Müasir mühasibat proqramları (1C, SAP vs.) və vergi qanunvericiliyinə dərindən bələd olmaqla şirkətlərin vergi risklərini minimuma endirirəm.",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "Chaudfontaine Mimarlık",
          position: "Muhasebe Müdürü (Mühasibat Müdiri)",
          startDate: "Kasım 2017",
          endDate: "Hazırda",
          current: true,
          location: "Bursa, Türkiyə",
          description: "Şirkətin 8 nəfərdən ibarət mühasibat və maliyyə komandasının idarə edilməsi.\nAylıq və illik maliyyə hesabatlarının, gəlir-çıxış balanslarının analizi."
        },
        {
          id: "w2",
          company: "Bilgi Teknolojileri Tic.Ltd.Şti.",
          position: "Muhasebe Elemanı (Mühasib)",
          startDate: "Temmuz 2012",
          endDate: "Ekim 2017",
          current: false,
          location: "Bursa, Türkiyə",
          description: "Mühasibat sənədlərinin qeydiyyata alınması və rəsmiləşdirilməsi.\nKadr heyətinin maaşlarının idarə edilməsi və vergi bəyannamələrinin hazırlanması."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Bursa Uludağ Üniversitesi",
          degree: "Önlisans dərəcəsi",
          fieldOfStudy: "Muhasebe ve Vergi Uygulamaları Programı",
          startDate: "Eylül 2010",
          endDate: "Temmuz 2012",
          current: false,
          location: "Bursa, Türkiyə",
          description: "Ümumi mühasibatlıq, vergi qanunvericiliyi, sənədləşmə və mühasibat proqramları."
        },
        {
          id: "e2",
          school: "Bursa-Osmangazi Anadolu Liseyi",
          degree: "Lisey",
          fieldOfStudy: "Riyaziyyat",
          startDate: "Eylül 2006",
          endDate: "Temmuz 2010",
          current: false,
          location: "Bursa, Türkiyə",
          description: "Riyaziyyat və statistika yönümlü orta təhsil."
        }
      ],
      skills: [
        { id: "s1", name: "Microsoft Office (Excel/Word)", level: 5, category: "Proqramlar" },
        { id: "s2", name: "1C / SAP / Logo Mühasibat", level: 5, category: "Proqramlar" },
        { id: "s3", name: "Riyazi Analiz və Statistika", level: 5, category: "Analiz" },
        { id: "s4", name: "Vergilər və Hüquqi Öhdəliklər", level: 5, category: "Qanunvericilik" },
        { id: "s5", name: "Korporativ Maliyyə Hesabatları", level: 5, category: "Analiz" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Orta (B1)" }
      ],
      certificates: [
        { id: "c1", name: "Sərbəst Mühasib Sertifikatı (SMMM)", issuer: "TÜRMOB", date: "Aralık 2015" }
      ],
      interests: "Maliyyə bazarları, Makroiqtisadiyyat, Kitab oxumaq",
      theme: {
        accentColor: "#2b5c8f",
        fontFamily: "font-sans",
        layoutStyle: "classic"
      }
    }
  },
  content_writer: {
    label: "Şablon 5 (Kontent Redaktoru)",
    data: {
      personalInfo: {
        fullName: "Uğur Yılmaz",
        title: "Dilçi & Kontent Yaradıcısı",
        email: "uguryilmaz@example.com",
        phone: "+994 (555) 555-55-55",
        location: "İstanbul, Türkiyə",
        website: "ugurbocek.com",
        github: "",
        linkedin: "linkedin.com/in/uguryilmaz",
        summary: "Boğaziçi Universiteti Qərb Dilləri və Ədəbiyyatı son kurs tələbəsi. Rəqəmsal media və xəbər sahəsində maraqlı, yaradıcı mətnlərin yazılması, SEO uyğun kontentlərin hazırlanması və tərcümə sahəsində 2 ildən çox səmərəli təcrübəyə malikəm.",
        avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "BEST Medya, İstanbul",
          position: "Yarı Zamanlı Stajyer İçerik Editörü",
          startDate: "Nisan 2020",
          endDate: "Kasım 2021",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Rəqəmsal texnologiyalar sahəsində xəbər araşdırmaları və redaktəsi.\nSEO uyğun kontent istehsalı, ingiliscə mənbələrdən tərcümələr."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Boğaziçi Üniversitesi",
          degree: "Bakalavr (Davam edir)",
          fieldOfStudy: "İngiliz Dili ve Edebiyatı",
          startDate: "Eylül 2018",
          endDate: "Haziran 2022",
          current: true,
          location: "İstanbul, Türkiyə",
          description: "GPA: 3.75 / 4.00. Akademik araşdırma metodları və mətn tədqiqi dərsləri."
        },
        {
          id: "e2",
          school: "Kabataş Erkek Lisesi",
          degree: "Lisey",
          fieldOfStudy: "Humanitar fənlər",
          startDate: "Eylül 2013",
          endDate: "Haziran 2017",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Sinf birinciliyi məzuniyyəti."
        }
      ],
      skills: [
        { id: "s1", name: "İmla və Dil Qaydalarına Hakimiyyət", level: 5, category: "Yazarlıq" },
        { id: "s2", name: "Kreativ Yazarlıq", level: 5, category: "Yazarlıq" },
        { id: "s3", name: "SEO və Bloq Yazısı", level: 5, category: "Yazarlıq" },
        { id: "s4", name: "Yüksək Motivasiya", level: 5, category: "Fərdi" },
        { id: "s5", name: "Detallara Önəm Vermə", level: 4, category: "Fərdi" },
        { id: "s6", name: "Müəlliflik və Tərcümə", level: 5, category: "Yazarlıq" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Mükəmməl (C1)" },
        { id: "l3", name: "Alman dili", level: "Yaxşı (B2)" }
      ],
      certificates: [
        { id: "c1", name: "SEO Uzmanlığı Sertifikası", issuer: "Lütfi Kırdar Akademi", date: "2021" },
        { id: "c2", name: "Rəqəmsal Yazarlıq Sertifikatı", issuer: "İstanbul Institute", date: "2020" }
      ],
      interests: "Yaradıcı esse yazıları, Fotoqrafiya, Səyahət bloqu, Gitara çalmaq",
      theme: {
        accentColor: "#991b1b",
        fontFamily: "font-display",
        layoutStyle: "creative"
      }
    }
  },
  nurse: {
    label: "Şablon 6 (Tibb bacısı)",
    data: {
      personalInfo: {
        fullName: "Esin Akyol",
        title: "Baş Tibb Bacısı / Reanimasiya Tibb İşçisi",
        email: "esinakyol@example.com",
        phone: "+994 (555) 555-55-55",
        location: "Şişli, İstanbul, Türkiyə",
        website: "",
        github: "",
        linkedin: "linkedin.com/in/esinakyol",
        summary: "Qadın sağlamlığı, mama-ginekologiya və reanimasiya sahələrində 8 illik geniş təcrübəyə malik professional tibb bacısı. Gərgin iş qrafikində soyuqqanlı qərarvermə bacarığına qədər hər bir xəstənin qayğısına böyük sevgi və peşəkarlıqla yanaşıram.",
        avatarUrl: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "İstanbul Cerrahi Hastanesi",
          position: "Kadın Doğum Hemşiresi (Ginekologiya Tibb Bacısı)",
          startDate: "Mayıs 2019",
          endDate: "Hazırda",
          current: true,
          location: "İstanbul, Türkiyə",
          description: "Hamilə xanımlara yardım, doğuşönü və doğuşsonrası profilaktik baxışın təmini.\nYeni doğulmuş körpələrin ilk tibbi testi və reanimasiya nəzarəti."
        },
        {
          id: "w2",
          company: "İstanbul Cerrahi Hastanesi",
          position: "Acil Servis Hemşiresi (Təcili Tibbi Yardım)",
          startDate: "Aralık 2016",
          endDate: "Nisan 2019",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "İlk tibbi yardım, qan təzyiqi stabilləşdirilməsi, damar yolu açılması, kardioqramma (EKQ) və digər təcili parametrlərin yoxlanılması."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Bahçeşehir Üniversitesi",
          degree: "Bakalavr dərəcəsi",
          fieldOfStudy: "Hemşirelik (Türkçe) - Tibb bacısı işi",
          startDate: "Eylül 2012",
          endDate: "Temmuz 2016",
          current: false,
          location: "İstanbul, Türkiyə",
          description: "Klinik reabilitasiya dərsləri, əməliyyat otağı yardımı və assistentlik təhsili."
        },
        {
          id: "e2",
          school: "Hamidiye Etfal Mesleki ve Teknik Anadolu Lisesi",
          degree: "Lisey",
          fieldOfStudy: "Sağlık Hizmetleri Alanı",
          startDate: "Eylül 2006",
          endDate: "Temmuz 2010",
          current: false,
          location: "Şişli, İstanbul, Türkiyə",
          description: ""
        }
      ],
      skills: [
        { id: "s1", name: "Damar Yolu Açılması", level: 5, category: "Klinik" },
        { id: "s2", name: "Xəstələrlə Humanist Ünsiyyət", level: 5, category: "Ünsiyyət" },
        { id: "s3", name: "Təcili Tibbi Protokollar", level: 5, category: "Klinik" },
        { id: "s4", name: "İlk Tibbi Yardım", level: 5, category: "Klinik" },
        { id: "s5", name: "Kompüter və Tibbi Avadanlıqlar", level: 5, category: "Texniki" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Yaxşı (B2)" }
      ],
      certificates: [
        { id: "c1", name: "Reanimasiya Tibbi Təlim Sertifikatı", issuer: "Kızılay", date: "2018" }
      ],
      interests: "Tibbi biologiya, Yoqa, Musiqi terapiyası",
      theme: {
        accentColor: "#0284c7",
        fontFamily: "font-sans",
        layoutStyle: "sidebar"
      }
    }
  },
  teacher: {
    label: "Şablon 7 (İbtidai Sinif Müəllimi)",
    data: {
      personalInfo: {
        fullName: "Sena Kaya",
        title: "İbtidai Sinif Müəllimi",
        email: "senakaya@example.com",
        phone: "+994 (555) 555-55-55",
        location: "Ankara, Türkiyə",
        website: "",
        github: "",
        linkedin: "linkedin.com/in/senakaya",
        summary: "Ankara Universitetindən məzun olaraq 4 ildən artıq ibtidai sinif şagirdlərinə dil, riyaziyyat və həyat bilgisi dərslərini keçirəm. Uşaqların fərdi bacarıqlarını aşkar etmək, onlara sevgi və dözümlülüklə yanaşaraq mükəmməl tədris mühiti hazırlayıram.",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "Osmangazi İlköğretim Okulu",
          position: "Sınıf Öğretmeni (İbtidai Sinif Müəllimi)",
          startDate: "Eylül 2020",
          endDate: "Hazırda",
          current: true,
          location: "İstanbul, Türkiyə",
          description: "4-cü sinif şagirdlərinə riyaziyyat, ədəbiyyat və təbiət elmləri dərslərinin verilməsi.\nHəftəlik və sınaq imtahanlarının hazırlanması və valideyn-məktəb komitələrinin təşkili."
        },
        {
          id: "w2",
          company: "Ahmet Haşim İlkokulu",
          position: "Öğretmen Yardımcısı (Asistent)",
          startDate: "Eylül 2018",
          endDate: "Temmuz 2020",
          current: false,
          location: "Ankara, Türkiyə",
          description: "Şərq dilləri dərslərində asistentlik, fərdi dərslərin planlaşdırılması."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Ankara Üniversitesi",
          degree: "Bakalavr dərəcəsi",
          fieldOfStudy: "Sınıf Öğretmenliği Lisans Programı",
          startDate: "Eylül 2014",
          endDate: "Temmuz 2018",
          current: false,
          location: "Ankara, Türkiyə",
          description: ""
        }
      ],
      skills: [
        { id: "s1", name: "Öyrətim və Pedaqogika Kabiliyyəti", level: 5, category: "Peşəkar" },
        { id: "s2", name: "Müasir Təhsil Metodologiyaları", level: 5, category: "Peşəkar" },
        { id: "s3", name: "Uşaqlarla Effektiv Ünsiyyət", level: 5, category: "Ünsiyyət" },
        { id: "s4", name: "Mədəniyyətlərarası Həssaslıq", level: 4, category: "Səriştə" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Orta-üstü (B2)" },
        { id: "l3", name: "Fransız dili", level: "İlkin (A2)" }
      ],
      certificates: [
        { id: "c1", name: "Kooperatif Yöneticiliği Sertifikası", issuer: "Ankara Üniversitesi", date: "Nisan 2018" }
      ],
      interests: "Uşaq psixologiyası, Nağıl terapiyası, Piano fəaliyyətləri",
      theme: {
        accentColor: "#15803d",
        fontFamily: "font-sans",
        layoutStyle: "modern"
      }
    }
  },
  secretary: {
    label: "Şablon 8 (Tıbbi Sekreter)",
    data: {
      personalInfo: {
        fullName: "Elif Akın",
        title: "Təcrübəli Tibb Sekreteri",
        email: "elifakin@example.com",
        phone: "+994 (555) 555-55-55",
        location: "35198 Eskişehir, Türkiyə",
        website: "",
        github: "",
        linkedin: "linkedin.com/in/elifakin",
        summary: "Səhiyyə müəssisələrində xəstə qəbulu, məlumat bazasının idarə edilməsi və həkim iş qrafikinin optimallaşdırılması sahəsində 6 ildən çox təcrübə. Tibbi sənədləşmə üzrə peşəkar biliklərə malikəm.",
        avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "Uzm. Dr. Bilgün Karaca Polikliniği",
          position: "Tıbbi Sekreter (Tibb Sekreteri)",
          startDate: "Mayıs 2019",
          endDate: "Hazırda",
          current: true,
          location: "Eskişehir, Türkiyə",
          description: "Müayinə vaxtlarının planlaşdırılması, xəstə tarixçələrinin 'Probel' proqramına daxil edilməsi.\nTelefon və e-poçt vasitəsilə müraciətlərin peşəkar cavablandırılması."
        },
        {
          id: "w2",
          company: "Özel Su Hastanesi",
          position: "Hasta Kayıt Kabul Görevlisi (Qeydiyyatçı)",
          startDate: "Eylül 2016",
          endDate: "Nisan 2019",
          current: false,
          location: "Eskişehir, Türkiyə",
          description: "Təcili və planlı gələn xəstələrin rəsmi sənədləşməsinin düzgün tərtibi, tibbi sığorta sorğuları."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Anadolu Üniversitesi",
          degree: "Önlisans dərəcəsi",
          fieldOfStudy: "Tıbbi Dokümantasyon ve Sekreterlik",
          startDate: "Eylül 2014",
          endDate: "Temmuz 2016",
          current: false,
          location: "Eskişehir, Türkiyə",
          description: ""
        },
        {
          id: "e2",
          school: "Atatürk Lisesi",
          degree: "Orta təhsil",
          fieldOfStudy: "Ümumi",
          startDate: "Eylül 2010",
          endDate: "Temmuz 2014",
          current: false,
          location: "Eskişehir, Türkiyə",
          description: ""
        }
      ],
      skills: [
        { id: "s1", name: "MS Office Programları", level: 5, category: "Texniki" },
        { id: "s2", name: "Probel Yazılım / Tibb Proqramları", level: 5, category: "Texniki" },
        { id: "s3", name: "Tibbi Sənədləşmə və Protokollar", level: 5, category: "Texniki" },
        { id: "s4", name: "Komandada İşləmək və Dəqiqlik", level: 5, category: "Səriştə" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Orta (B1)" }
      ],
      certificates: [],
      interests: "Xəstaxana menecmenti, Kitab oxumaq, Gönüllü yardım cəmiyyətləri",
      theme: {
        accentColor: "#be123c",
        fontFamily: "font-sans",
        layoutStyle: "sidebar"
      }
    }
  },
  engineer: {
    label: "Şablon 9 (Kompüter Mühəndisi)",
    data: {
      personalInfo: {
        fullName: "Ahmet Timur",
        title: "Kompüter Mühəndisi / Sistem Arxitekti",
        email: "ahmettimur@example.com",
        phone: "+994 (555) 555-55-55",
        location: "İzmir, Türkiyə",
        website: "ahmettimur.dev",
        github: "github.com/ahmettimur",
        linkedin: "linkedin.com/in/ahmettimur",
        summary: "Professional back-end development və bulud infrastrukturu sahələrində 5 ildən artıq təcrübəyə malik kompüter mühəndisi. Python, C++, SQL, NodeJS, həmçinin süni intellekt və maşın öyrənməsi tətbiqləri üzrə geniş təcrübə.",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
      },
      workExperience: [
        {
          id: "w1",
          company: "Bilgi Teknolojileri Tic.Ltd.Şti.",
          position: "PHP Yazılım Uzmanı",
          startDate: "Temmuz 2020",
          endDate: "Hazırda",
          current: true,
          location: "İzmir, Türkiyə",
          description: "PHP əsaslı veb tətbiqlərin təhlükəsizlik və performans optimallaşdırılması.\nYenidən istifadə edilə bilən API modullarının yazılması və daxili mikromühit strukturu."
        },
        {
          id: "w2",
          company: "Linktenal Elektronik Hizmetler A.Ş.",
          position: "Junior Back-End Developer",
          startDate: "Aralık 2017",
          endDate: "Ağustos 2020",
          current: false,
          location: "İzmir, Türkiyə",
          description: "Əməliyyatların məlumat bazası ilə inteqrasiyası, front-end redaktorları ilə sıx əməkdaşlıq."
        }
      ],
      education: [
        {
          id: "e1",
          school: "Orta Doğu Teknik Üniversitesi (ODTÜ)",
          degree: "Bakalavr dərəcəsi",
          fieldOfStudy: "Bilgisayar Mühendisliği (Kompüter Mühəndisliyi)",
          startDate: "Eylül 2013",
          endDate: "Temmuz 2017",
          current: false,
          location: "Ankara, Türkiyə",
          description: "GPA: 3.81 / 4.00"
        },
        {
          id: "e2",
          school: "İzmir Fen Lisesi",
          degree: "Lisey",
          fieldOfStudy: "Riyaziyyat və Fizika",
          startDate: "Eylül 2009",
          endDate: "Haziran 2013",
          current: false,
          location: "İzmir, Türkiyə",
          description: "GPA: 3.90 / 4.00"
        }
      ],
      skills: [
        { id: "s1", name: "Python, C++, SQL, PHP, Node.js", level: 5, category: "Texniki" },
        { id: "s2", name: "Süni İntellekt & Maşın Öyrənməsi", level: 5, category: "Texniki" },
        { id: "s3", name: "Bulud Arxitekturası və Server Nəzarəti", level: 5, category: "Texniki" },
        { id: "s4", name: "Kreativ Problem Həlli", level: 5, category: "Fərdi" },
        { id: "s5", name: "Komanda ilə İşləmək", level: 4, category: "Fərdi" }
      ],
      projects: [],
      languages: [
        { id: "l1", name: "Türk dili", level: "Ana dili" },
        { id: "l2", name: "İngilis dili", level: "Mükəmməl (C1)" }
      ],
      certificates: [
        { id: "c1", name: "Yüksək Lisans Belgesi (Mobil Tətbiqlər)", issuer: "Cambrian College (Kanada)", date: "Kasım 2020" }
      ],
      interests: "Maşın öyrənməsi modelləri, Şahmat turnirləri, Açıq mənbəli robotika",
      theme: {
        accentColor: "#3b82f6",
        fontFamily: "font-sans",
        layoutStyle: "timeline"
      }
    }
  }
};
