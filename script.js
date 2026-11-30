"use strict";

/* =========================================================
   TRADUCTIONS
========================================================= */

const T = (typeof translations !== "undefined" && translations) || {};

["fr", "en", "ar"].forEach(l => {
  T[l] = T[l] || {};
});

/* Textes ajoutés pour la navigation */
const extra = {
  fr: {
    navResources: "Ressources ▾",
    navReports: "Rapports d'activités",
    studentLogin: "Accéder à mon espace",
    reportsText: "Consultez les rapports officiels du CPRIT.",
    reportsLink: "Lire le rapport 2021–2025 →"
  },
  en: {
    navResources: "Resources ▾",
    navReports: "Activity Reports",
    studentLogin: "Access my space",
    reportsText: "Read CPRIT's official reports.",
    reportsLink: "Read the 2021–2025 report →"
  },
  ar: {
    navResources: "الموارد ▾",
    navReports: "تقارير الأنشطة",
    studentLogin: "الدخول إلى فضائي",
    reportsText: "اطلع على التقارير الرسمية للمركز.",
    reportsLink: "قراءة تقرير 2021–2025 ←"
  }
};

Object.keys(extra).forEach(l => Object.assign(T[l], extra[l]));

/* Sous-menus existants */
const subs = {
  fr: {
    navResources: "Ressources",
    subWelcome: "Bienvenue",
    subLatest: "Communiqué et message du DG",
    subPresentation: "Présentation",
    subTrack: "Parcours de formation",
    subSkills: "Compétences visées",
    subTrainers: "Espace formateurs",
    subStudents: "Espace futurs enseignants",
    subNewsTop: "À la une",
    subContactUs: "Nous contacter",
    subRegister: "Inscription"
  },
  en: {
    navResources: "Resources",
    subWelcome: "Welcome",
    subLatest: "Announcement and Director's message",
    subPresentation: "Overview",
    subTrack: "Training programme",
    subSkills: "Target skills",
    subTrainers: "Trainers' area",
    subStudents: "Future teachers' area",
    subNewsTop: "Highlights",
    subContactUs: "Contact us",
    subRegister: "Registration"
  },
  ar: {
    navResources: "الموارد",
    subWelcome: "مرحباً",
    subLatest: "الإعلان ورسالة المدير",
    subPresentation: "التعريف",
    subTrack: "مسار التكوين",
    subSkills: "الكفاءات المستهدفة",
    subTrainers: "فضاء المكونين",
    subStudents: "فضاء المعلمين",
    subNewsTop: "الأبرز",
    subContactUs: "اتصل بنا",
    subRegister: "التسجيل"
  }
};

Object.keys(subs).forEach(l => Object.assign(T[l], subs[l]));

/* Nouvelles rubriques institutionnelles */
const institutionalNavigation = {
  fr: {
    navHistory: "Notre histoire",
    institutionalIdentity: "Identité institutionnelle",
    vision: "Vision",
    mission: "Mission",
    coreValues: "Valeurs fondamentales",
    chronologicalSummary: "Synthèse chronologique",
    foundingActors: "Acteurs fondateurs",
    initialObjectives: "Objectifs initiaux"
  },
  en: {
    navHistory: "Our history",
    institutionalIdentity: "Institutional identity",
    vision: "Vision",
    mission: "Mission",
    coreValues: "Core values",
    chronologicalSummary: "Chronological summary",
    foundingActors: "Founding actors",
    initialObjectives: "Initial objectives"
  },
  ar: {
    navHistory: "تاريخنا",
    institutionalIdentity: "الهوية المؤسسية",
    vision: "الرؤية",
    mission: "المهمة",
    coreValues: "القيم الأساسية",
    chronologicalSummary: "ملخص زمني",
    foundingActors: "الجهات المؤسسة",
    initialObjectives: "الأهداف الأولية"
  }
};

Object.keys(institutionalNavigation).forEach(l => {
  Object.assign(T[l], institutionalNavigation[l]);
});

/* Annonce et message du Directeur général */
Object.assign(T.en, {
  contestTag: "OFFICIAL ANNOUNCEMENT",
  contestTitle: "Entrance competition launch — Thursday, 19 November 2026",
  contestText: "CPRIT announces the launch of its entrance competition on Thursday, 19 November 2026.",
  reentryTitle: "Start of the academic year:",
  reentryText: "The academic year is scheduled to begin in December 2026. Practical information will be officially communicated by CPRIT.",
  directorTag: "MESSAGE FROM THE DIRECTOR GENERAL",
  directorTitle: "A message to future candidates",
  directorMessage: "On the occasion of the competition launch on Thursday, 19 November 2026, I extend my encouragement to all candidates. This is an important step in our commitment to training future primary school teachers. CPRIT is preparing to welcome the new class in December 2026. Together, let us make quality education a national priority.",
  directorName: "Mr Youssouf Hassane Taha",
  directorRole: "Director General of CPRIT"
});

Object.assign(T.ar, {
  contestTag: "إعلان رسمي",
  contestTitle: "إطلاق مسابقة القبول — الخميس 19 نوفمبر 2026",
  contestText: "يعلن المركز عن إطلاق مسابقة القبول يوم الخميس 19 نوفمبر 2026.",
  reentryTitle: "بداية السنة الدراسية:",
  reentryText: "من المقرر أن تبدأ السنة الدراسية في ديسمبر 2026. وسيعلن المركز رسمياً عن المعلومات العملية.",
  directorTag: "رسالة المدير العام",
  directorTitle: "رسالة إلى المترشحين",
  directorMessage: "بمناسبة إطلاق المسابقة يوم الخميس 19 نوفمبر 2026، أتقدم بالتشجيع إلى جميع المترشحات والمترشحين. وتمثل هذه الخطوة تقدماً مهماً في التزامنا بتكوين معلمي التعليم الابتدائي. ويستعد المركز لاستقبال الدفعة الجديدة في ديسمبر 2026. معاً، لنجعل جودة التعليم أولوية وطنية.",
  directorName: "السيد يوسف حسن طه",
  directorRole: "المدير العام للمركز"
});

/* Actualités en images */
Object.assign(T.fr, {
  newsPhotosTitle: "Le CPRIT en actualités",
  subNewsPhotos: "Actualités en images"
});

Object.assign(T.en, {
  newsPhotosTitle: "CPRIT in the news",
  subNewsPhotos: "News in pictures"
});

Object.assign(T.ar, {
  newsPhotosTitle: "المركز في الأخبار",
  subNewsPhotos: "الأخبار بالصور"
});

/* Espaces du personnel */
Object.assign(T.fr, {
  subMail: "Messagerie du personnel",
  subAdmin: "Espace administration",
  subIT: "Espace IT"
});

Object.assign(T.en, {
  subMail: "Staff mailbox",
  subAdmin: "Administration area",
  subIT: "IT area"
});

Object.assign(T.ar, {
  subMail: "بريد الموظفين",
  subAdmin: "فضاء الإدارة",
  subIT: "فضاء تقنية المعلومات"
});

/* Dates, FAQ et liens utiles en anglais */
Object.assign(T.en, {
  subDates: "Key dates",
  subFaq: "FAQ",
  subLinks: "Useful links",
  datesLabel: "KEY DATES",
  datesTitle: "Admissions calendar",
  date1: "19 November 2026",
  date1T: "Launch of the entrance competition",
  date2: "December 2026",
  date2T: "Start of the training year",
  date2P: "Practical information will be officially announced by CPRIT.",
  faqLabel: "FAQ",
  faqTitle: "Your questions about CPRIT",
  faq1q: "Who can apply?",
  faq1a: "Holders of the baccalaureate who wish to become primary school teachers.",
  faq2q: "How long is the training?",
  faq2a: "Two years: the first focuses on languages (French, Arabic and English), the second on pedagogical and professional training.",
  faq3q: "How do I apply?",
  faq3a: "Through the registration form on this website. Each application is reviewed and approved by CPRIT.",
  faq4q: "When does the training year start?",
  faq4a: "It is scheduled for December 2026. CPRIT will officially announce the practical details.",
  faq5q: "How can I contact the Centre?",
  faq5a: "By phone or WhatsApp on 00235 66 20 97 96, by email at isescotchad@yahoo.com, or at Rue de 30M, Quartier Repo IV, N'Djamena.",
  linksLabel: "USEFUL LINKS",
  linksTitle: "Official websites",
  linksIntro: "Quick access to institutions linked to education in Chad.",
  link1Name: "Ministry of National Education and Bilingualism",
  link2Name: "Ministry of the Civil Service",
  linkVisit: "Visit the website →",
  linkSoon: "Link coming soon",
  contactRoute: "Get directions"
});

/* Dates, FAQ et liens utiles en arabe */
Object.assign(T.ar, {
  subDates: "تواريخ مهمة",
  subFaq: "أسئلة شائعة",
  subLinks: "روابط مفيدة",
  datesLabel: "تواريخ مهمة",
  datesTitle: "رزنامة القبول",
  date1: "19 نوفمبر 2026",
  date1T: "إطلاق مسابقة القبول",
  date2: "ديسمبر 2026",
  date2T: "بداية السنة التكوينية",
  date2P: "سيعلن المركز رسمياً عن المعلومات العملية.",
  faqLabel: "أسئلة شائعة",
  faqTitle: "أسئلتكم حول المركز",
  faq1q: "من يمكنه الترشح؟",
  faq1a: "الحاصلون على شهادة البكالوريا الراغبون في أن يصبحوا معلمين في المرحلة الابتدائية.",
  faq2q: "كم مدة التكوين؟",
  faq2a: "سنتان: الأولى مخصصة للغات (الفرنسية والعربية والإنجليزية) والثانية للتكوين التربوي والمهني.",
  faq3q: "كيف أسجل؟",
  faq3a: "عبر استمارة التسجيل في هذا الموقع. يخضع كل طلب للدراسة والموافقة من قبل المركز.",
  faq4q: "متى تبدأ السنة التكوينية؟",
  faq4a: "من المقرر أن تبدأ في ديسمبر 2026. وسيعلن المركز رسمياً عن التفاصيل العملية.",
  faq5q: "كيف أتصل بالمركز؟",
  faq5a: "عبر الهاتف أو واتساب على 00235 66 20 97 96، أو بالبريد الإلكتروني isescotchad@yahoo.com، أو في العنوان: شارع 30M، حي ريبو 4، نجامينا.",
  linksLabel: "روابط مفيدة",
  linksTitle: "المواقع الرسمية",
  linksIntro: "وصول سريع إلى المؤسسات المرتبطة بالتعليم في تشاد.",
  link1Name: "وزارة التربية الوطنية والثنائية اللغوية",
  link2Name: "وزارة الوظيفة العمومية",
  linkVisit: "زيارة الموقع ←",
  linkSoon: "الرابط قريباً",
  contactRoute: "الاتجاهات"
});

/* Autres traductions */
Object.assign(T.en, {
  link3Name: "Ministry of Higher Education, Scientific Research and Vocational Training",
  link4Name: "Ministry of Youth and Sports",
  postsLabel: "PUBLICATIONS",
  postsTitle: "Latest publications",
  readMore: "Read more",
  readLess: "Show less"
});

Object.assign(T.ar, {
  link3Name: "وزارة التعليم العالي والبحث العلمي والتكوين المهني",
  link4Name: "وزارة الشباب والرياضة",
  postsLabel: "المنشورات",
  postsTitle: "آخر المنشورات",
  readMore: "اقرأ المزيد",
  readLess: "عرض أقل"
});

/* Titres des pages */
const titles = {
  fr: "CPRIT | Centre pédagogique régional de l'ICESCO au Tchad",
  en: "CPRIT | ICESCO Regional Pedagogical Centre in Chad",
  ar: "CPRIT | المركز التربوي الإقليمي للإيسيسكو في تشاد"
};

/* =========================================================
   CHANGEMENT DE LANGUE
========================================================= */

function setLanguage(lang) {
  const l = T[lang] ? lang : "fr";
  const dict = T[l];

  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (el._fr === undefined) {
      el._fr = el.innerHTML;
    }

    const key = el.dataset.i18n;

    el.innerHTML = (key in dict) ? dict[key] : el._fr;
  });

  document.title = titles[l];

  const selector = document.getElementById("languageSelect");
  if (selector) selector.value = l;

  try {
    localStorage.setItem("cprit_language", l);
  } catch (e) {}
}

window.CPRITLanguage = {
  get: () => {
    try {
      return localStorage.getItem("cprit_language") || "fr";
    } catch (e) {
      return "fr";
    }
  },
  set: setLanguage
};

/* =========================================================
   INITIALISATION DU SITE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  const nav = document.getElementById("mainNav");
  const tg = document.getElementById("menuToggle");

  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* =======================================================
     MENU PRINCIPAL ET MENU MOBILE
  ======================================================= */

  if (nav && tg) {
    tg.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      tg.setAttribute("aria-expanded", String(opened));
    });
  }

  const drops = document.querySelectorAll(".dropdown");

  /* Ouverture et fermeture des menus principaux */
  drops.forEach(drop => {
    const button = drop.querySelector(":scope > .drop-btn");

    if (!button) return;

    button.addEventListener("click", event => {
      event.stopPropagation();

      const wasOpen = drop.classList.contains("open");

      drops.forEach(other => {
        other.classList.remove("open");
        other.querySelectorAll(".nested-dropdown.open").forEach(nested => {
          nested.classList.remove("open");
        });
      });

      if (!wasOpen) {
        drop.classList.add("open");
      }
    });
  });

  /* =======================================================
     SOUS-MENUS PRÉSENTATION ET NOTRE HISTOIRE
  ======================================================= */

  const nestedDrops = document.querySelectorAll(".nested-dropdown");

  nestedDrops.forEach(nested => {
    const button = nested.querySelector(":scope > .nested-btn");

    if (!button) return;

    button.setAttribute("aria-haspopup", "true");
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();

      const parentMenu = nested.closest(".drop-menu");
      const wasOpen = nested.classList.contains("open");

      /* Fermer les autres sous-menus du même menu */
      if (parentMenu) {
        parentMenu.querySelectorAll(".nested-dropdown").forEach(other => {
          other.classList.remove("open");

          const otherButton = other.querySelector(":scope > .nested-btn");
          if (otherButton) {
            otherButton.setAttribute("aria-expanded", "false");
          }
        });
      }

      /* Ouvrir le sous-menu sélectionné */
      if (!wasOpen) {
        nested.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Fermer les menus en cliquant à l'extérieur */
  document.addEventListener("click", event => {
    if (!event.target.closest(".dropdown")) {
      drops.forEach(drop => {
        drop.classList.remove("open");

        drop.querySelectorAll(".nested-dropdown").forEach(nested => {
          nested.classList.remove("open");

          const button = nested.querySelector(":scope > .nested-btn");
          if (button) button.setAttribute("aria-expanded", "false");
        });
      });
    }
  });

  /* Fermer les menus après sélection d'une page */
  if (nav) {
    nav.querySelectorAll(".drop-menu a").forEach(link => {
      link.addEventListener("click", () => {
        drops.forEach(drop => {
          drop.classList.remove("open");

          drop.querySelectorAll(".nested-dropdown").forEach(nested => {
            nested.classList.remove("open");
          });
        });

        nav.classList.remove("open");

        if (tg) tg.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =======================================================
     DIAPORAMAS AUTOMATIQUES
  ======================================================= */

  document.querySelectorAll(".slider").forEach(sl => {
    const track = sl.querySelector(".slides");
    const dots = sl.querySelector(".dots");
    const prev = sl.querySelector(".prev");
    const next = sl.querySelector(".next");

    if (!track || !dots) return;

    const n = track.children.length;
    if (!n) return;

    let i = 0;
    let timer = null;
    let x0 = null;

    const go = k => {
      i = (k + n) % n;

      track.style.transform =
        "translateX(-" + (i * 100) + "%)";

      [...dots.children].forEach((dot, j) => {
        dot.classList.toggle("on", j === i);
      });
    };

    const restart = () => {
      clearInterval(timer);
      timer = setInterval(() => go(i + 1), 3500);
    };

    for (let k = 0; k < n; k++) {
      const button = document.createElement("button");

      button.setAttribute("aria-label", "Photo " + (k + 1));

      button.addEventListener("click", () => {
        go(k);
        restart();
      });

      dots.appendChild(button);
    }

    if (prev) {
      prev.addEventListener("click", () => {
        go(i - 1);
        restart();
      });
    }

    if (next) {
      next.addEventListener("click", () => {
        go(i + 1);
        restart();
      });
    }

    sl.addEventListener("touchstart", event => {
      x0 = event.touches[0].clientX;
    }, { passive: true });

    sl.addEventListener("touchend", event => {
      if (x0 === null) return;

      const distance = event.changedTouches[0].clientX - x0;

      if (Math.abs(distance) > 40) {
        go(i + (distance < 0 ? 1 : -1));
        restart();
      }

      x0 = null;
    });

    go(0);
    restart();
  });

  /* =======================================================
     LIENS UTILES
  ======================================================= */

  const LIENS = [
    {
      key: "link1Name",
      fr: "Ministère de l'Éducation nationale et du Bilinguisme",
      url: ""
    },
    {
      key: "link2Name",
      fr: "Ministère de la Fonction publique",
      url: ""
    },
    {
      key: "link3Name",
      fr: "Ministère de l'Enseignement supérieur, de la Recherche scientifique et de la Formation professionnelle",
      url: ""
    },
    {
      key: "link4Name",
      fr: "Ministère de la Jeunesse et des Sports",
      url: ""
    }
  ];

  const lg = document.getElementById("linksGrid");

  if (lg) {
    LIENS.forEach(link => {
      const validUrl = /^https:\/\//.test(link.url);

      const card = document.createElement(validUrl ? "a" : "div");
      card.className = "card sm link-card";

      if (validUrl) {
        card.href = link.url;
        card.target = "_blank";
        card.rel = "noopener";
      }

      const title = document.createElement("h3");
      title.dataset.i18n = link.key;
      title.textContent = link.fr;

      const action = document.createElement("span");
      action.className = validUrl ? "go" : "soon";
      action.dataset.i18n = validUrl ? "linkVisit" : "linkSoon";
      action.textContent = validUrl ? "Visiter le site →" : "Lien bientôt disponible";

      card.append(title, action);
      lg.appendChild(card);
    });
  }

  /* =======================================================
     BOUTON RETOUR EN HAUT
  ======================================================= */

  const up = document.getElementById("toTop");

  if (up) {
    window.addEventListener("scroll", () => {
      up.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });

    up.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  /* =======================================================
     PUBLICATIONS DE L'ÉQUIPE IT - SUPABASE
  ======================================================= */

  const pg = document.getElementById("postsGrid");

  if (
    pg &&
    window.supabase &&
    typeof SUPABASE_URL !== "undefined" &&
    typeof SUPABASE_ANON_KEY !== "undefined"
  ) {
    try {
      const origin = new URL(SUPABASE_URL.trim()).origin;

      const cl = window.supabase.createClient(
        origin,
        SUPABASE_ANON_KEY.trim()
      );

      cl.from("site_posts")
        .select("id,title,body,image_path,created_at")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(6)
        .then(({ data }) => {

          if (!data || !data.length) return;

          const lang = document.documentElement.lang || "fr";

          data.forEach(post => {
            const card = document.createElement("article");
            card.className = "card post-card";

            if (post.image_path) {
              const image = document.createElement("img");

              image.loading = "lazy";
              image.alt = "";

              image.src =
                origin +
                "/storage/v1/object/public/site-images/" +
                encodeURIComponent(post.image_path);

              card.appendChild(image);
            }

            const date = document.createElement("span");
            date.className = "tag";
            date.textContent = new Date(post.created_at)
              .toLocaleDateString(lang === "ar" ? "ar" : lang);

            const title = document.createElement("h3");
            title.textContent = post.title;

            const body = document.createElement("p");
            body.className = "post-body";
            body.textContent = post.body;

            card.append(date, title, body);

            if (post.body.length > 220) {
              body.classList.add("clamp");

              const more = document.createElement("button");
              more.type = "button";
              more.className = "mini";
              more.dataset.i18n = "readMore";
              more.textContent = "Lire la suite";

              more.addEventListener("click", () => {
                const collapsed = body.classList.toggle("clamp");

                more.dataset.i18n = collapsed ? "readMore" : "readLess";

                const currentLanguage =
                  window.CPRITLanguage.get();

                const dictionary = T[currentLanguage] || {};

                more.textContent =
                  dictionary[more.dataset.i18n] ||
                  (collapsed ? "Lire la suite" : "Réduire");
              });

              card.appendChild(more);
            }

            pg.appendChild(card);
          });

          const postsSection = document.getElementById("posts");

          if (postsSection) postsSection.hidden = false;

          try {
            setLanguage(window.CPRITLanguage.get());
          } catch (e) {}
        })
        .catch(error => {
          console.warn("Publications :", error);
        });

    } catch (e) {
      console.warn("Publications :", e);
    }
  }

  /* =======================================================
     LANGUE
  ======================================================= */

  try {
    setLanguage(window.CPRITLanguage.get());

    const languageSelect = document.getElementById("languageSelect");

    if (languageSelect) {
      languageSelect.addEventListener("change", event => {
        setLanguage(event.target.value);
      });
    }

  } catch (err) {
    console.warn("Langue :", err);
  }

});
