/* All copy for the site, in Egyptian Arabic and English.
   Nothing here is a real number, price or testimonial: this is a design demo. */

window.SITE = {
  ar: {
    dir: "rtl",
    htmlLang: "ar",
    switchLabel: "EN",
    switchAria: "تحويل الموقع للإنجليزي",

    nav: {
      brand: "يوسف رضا",
      links: [
        { href: "#tracks", label: "المسارات" },
        { href: "#courses", label: "الكورسات" },
        { href: "#quiz", label: "اختبار مجاني" },
        { href: "#about", label: "عني" },
        { href: "#faq", label: "للأهل" },
        { href: "#booking", label: "الحجز" }
      ],
      cta: "احجز حصة",
      theme: "تبديل المظهر"
    },

    hero: {
      eyebrow: "مدرّس برمجة · مهندس برمجيات · مطوّر تطبيقات",
      title: "البرمجة من <em>أول سطر كود</em> لحد ما تبني حاجة بنفسك.",
      sub: "أنا يوسف رضا، بدرّس البرمجة للصف الأول والثاني الثانوي، ومهندس برمجيات ومطوّر تطبيقات موبايل. خريج كلية الحاسبات والذكاء الاصطناعي، جامعة حلوان.",
      ctaPrimary: "احجز حصتك الأولى",
      ctaSecondary: "جرّب اختبار درس",
      chips: ["الصف الأول الثانوي", "الصف الثاني الثانوي", "Python", "Flutter", "أساسيات الذكاء الاصطناعي"],
      card: {
        badge: "صورة مؤقتة",
        play: "اسمع التعريف",
        playing: "بيتكلم...",
        pause: "وقّف",
        monogram: "ي.ر",
        name: "يوسف رضا",
        role: "مدرّس",
        caption: "دوس على الزرار وخليني أعرّفك بنفسي.",
        photoAlt: "صورة يوسف رضا"
      }
    },

    tracks: {
      eyebrow: "المسارات",
      title: "البداية من المكان الصح",
      lead: "اختار مكانك، وكل مسار مبني على اللي قبله. مش محتاج تكون عارف حاجة قبل التأسيس.",
      items: [
        {
          tag: "من الصفر",
          title: "التأسيس",
          text: "المصطلحات والأفكار اللي بتتكرر في أي لغة برمجة، في جلسات قصيرة، وبعد كل فكرة كود بتكتبه بنفسك.",
          meta: "اللي عمره ما كتب كود"
        },
        {
          tag: "منهج المدرسة",
          title: "الصف الأول الثانوي",
          text: "منهج البرمجة للسنة الأولى، بشرح من الأول وبتمارين على كل درس، والاختبار في آخر كل جزء.",
          meta: "أولى ثانوي"
        },
        {
          tag: "منهج المدرسة",
          title: "الصف الثاني الثانوي",
          text: "المنهج كامل بترتيبه، من المتغيرات لحد المصفوفات ومبادئ الـ AI، مع اختبار قصير بعد كل درس.",
          meta: "تانية ثانوي"
        }
      ]
    },

    courses: {
      eyebrow: "الكورسات",
      title: "الكورسات",
      lead: "كل كورس مرتب على دروس، وكل درس وراه تمرين واختبار قصير. الأرقام والسعر بيتحددوا قبل النشر، فمكانهم هنا فاضي على قصد.",
      pending: "بيتحدد",
      facts: {
        lectures: "المحاضرات",
        duration: "المدة",
        price: "السعر",
        language: "اللغة",
        arabic: "عربي"
      },
      cta: "اعرف التفاصيل",
      items: [
        {
          tag: "تأسيس",
          title: "أساسيات البرمجة",
          text: "للي بيبدأ من الصفر: المتغيرات، الشروط، الحلقات، الدوال، والمصفوفات.",
          facts: { lectures: "بيتحدد", duration: "بيتحدد", price: "بيتحدد", language: "عربي" }
        },
        {
          tag: "أولى ثانوي",
          title: "منهج البرمجة · الصف الأول الثانوي",
          text: "المنهج كامل بترتيب الكتاب، مع تمرين واختبار على كل درس.",
          facts: { lectures: "بيتحدد", duration: "بيتحدد", price: "بيتحدد", language: "عربي" }
        },
        {
          tag: "تانية ثانوي",
          title: "منهج البرمجة · الصف الثاني الثانوي",
          text: "من المتغيرات لحد المصفوفات ومبادئ الـ AI، واختبار على كل درس.",
          facts: { lectures: "بيتحدد", duration: "بيتحدد", price: "بيتحدد", language: "عربي" }
        }
      ]
    },

    about: {
      eyebrow: "عني",
      title: "مين يوسف رضا؟",
      lead: "بدرّس البرمجة، وبكتبها شغل. الحاجة اللي بشرحها في الحصة هي نفسها اللي بتستخدم في السوق.",
      facts: [
        { title: "مدرّس برمجة", text: "للصف الأول والثاني الثانوي" },
        { title: "مهندس برمجيات", text: "شغل على مشاريع حقيقية" },
        { title: "مطوّر تطبيقات موبايل", text: "Flutter، وتطبيق منشور على Google Play" },
        { title: "خريج كلية الحاسبات والذكاء الاصطناعي", text: "جامعة حلوان" }
      ]
    },

    session: {
      eyebrow: "الحصة",
      title: "الحصة بتمشي إزاي",
      lead: "أربع خطوات في كل حصة، عشان تعرف إنت فين وليه بنعمل كده.",
      steps: [
        {
          num: "01",
          title: "مراجعة سريعة",
          text: "بنفتكر اللي خدناه الأسبوع اللي فات بسؤال أو اتنين، ونشوف إيه اللي لسه محتاج تثبيت."
        },
        {
          num: "02",
          title: "فكرة واحدة بس",
          text: "بشرح فكرة الحصة بأمثلة من حياتك، وبعدين نشوف شكلها في الكود."
        },
        {
          num: "03",
          title: "إنت اللي بتكتب",
          text: "أنا بكتب على الشاشة وإنت بتكتب معايا، وبسألك كل شوية. الغلط هنا جزء من الشغل، مش مشكلة."
        },
        {
          num: "04",
          title: "تحدي صغير",
          text: "مسألة على نفس الفكرة بتحلها لوحدك، وفي آخر الحصة بنراجع الحل سوا."
        }
      ]
    },

    outcomes: {
      eyebrow: "الطالب",
      title: "الطالب بياخد إيه",
      lead: "مش بس شرح في الحصة. في حاجات بتفضل معاه بعدها.",
      items: [
        { title: "ملخص الحصة", text: "الكود والأفكار في ملف قصير، ترجعله وقت المراجعة." },
        { title: "تمارين على كل حصة", text: "تمارين على نفس الفكرة، وبنصححها مع بعض." },
        { title: "ملاحظات على كودك", text: "بعلّق على الكود بتاعك زي ما بيحصل في الشغل الحقيقي." },
        { title: "متابعة للأهل", text: "كل فترة صورة واضحة عن المستوى وإيه اللي محتاج تقوية." },
        { title: "مشروع صغير", text: "في آخر كل جزء، الطالب بيبني حاجة صغيرة بنفسه ويشرحها." }
      ]
    },

    quiz: {
      eyebrow: "اختبار مجاني",
      title: "جرّب بنفسك: 12 سؤال",
      lead: "أسئلة على مستوى الصف الأول والثاني الثانوي، من المتغيرات لحد مبادئ الـ AI. اختار إجابة واحدة وهتعرف على طول صح ولا غلط.",
      start: "ابدأ المراجعة",
      questionOf: "سؤال {n} من {total}",
      next: "السؤال اللي بعده",
      finish: "شوف النتيجة",
      correctLines: ["صح. كده بالظبط.", "تمام، إجابة صح.", "برافو، إجابة مظبوطة.", "صح، وإنت فاهمها."],
      wrongLine: "الإجابة الصح هي",
      scoreTitle: "خلصت المراجعة",
      scoreLine: "جاوبت صح {score} من {total}",
      tiers: [
        { min: 10, text: "ده مستوى ممتاز. إنت فاهم الأساسيات كويس." },
        { min: 7, text: "مستوى كويس، محتاج تراجع نقطة أو اتنين بس." },
        { min: 4, text: "في أساس محتاج يتظبط، وده طبيعي. الحصص بتبدأ من هنا." },
        { min: 0, text: "متقلقش، ده بالظبط اللي بنبدأ منه في أول حصة." }
      ],
      retry: "جرّب تاني",
    },

    faq: {
      eyebrow: "للأهل",
      title: "أسئلة بتتكرر من الأهل",
      lead: "لو سؤالك مش هنا، ابعتهولي وأنا برد.",
      items: [
        {
          q: "ابني مش عارف أي حاجة في البرمجة. ينفع يبدأ؟",
          a: "أيوة، والمنهج متبني أصلاً على إنه يبدأ من الصفر. أول حصة بنبدأ من يعني إيه متغير، ومفيش حاجة قبلها مفترض إنه يعرفها."
        },
        {
          q: "الشرح بالعربي ولا بالإنجليزي؟",
          a: "بالعربي المصري، والمصطلح الإنجليزي بيفضل إنجليزي (variable، loop، function) لأنه هيشوفه بالشكل ده في الكتاب والامتحان."
        },
        {
          q: "الحصص بتفيده في الامتحان ولا في الشغل بعدين؟",
          a: "الاتنين، بس الأولوية للفهم. اللي فاهم الأساسيات بيحل الامتحان، وبيعرف يكمّل لوحده بعدها."
        },
        {
          q: "الطالب محتاج إيه؟",
          a: "لابتوب أو كمبيوتر يقدر يشغّل عليه Python، ونت. مفيش برامج محتاجة تشتريها."
        },
        {
          q: "إزاي أعرف إنه بيتقدم؟",
          a: "بتبعتلك متابعة بسيطة كل فترة: إيه اللي خده، وإيه اللي لسه محتاج تمرين فيه."
        },
        {
          q: "لو الطالب غاب عن حصة؟",
          a: "بنظبطها سوا. المهم إنه ميجيش الحصة اللي بعدها وهو مش فاهم اللي قبلها."
        }
      ]
    },

    booking: {
      eyebrow: "الحجز",
      title: "احجز حصتك الأولى",
      lead: "اختار اليوم والوقت اللي يناسبك واكتب بياناتك. الحصة الأولى بنعرف فيها مستوى الطالب ونحدد الخطة.",
      dayLabel: "اليوم",
      timeLabel: "الوقت",
      nameLabel: "اسم الطالب",
      namePlaceholder: "الاسم بالكامل",
      phoneLabel: "رقم الموبايل",
      phonePlaceholder: "01xxxxxxxxx",
      subjectLabel: "المادة",
      subjects: ["أساسيات البرمجة", "Python", "الخوارزميات والـ Flowchart", "مبادئ الـ AI"],
      levelLabel: "المستوى",
      levels: ["الصف الأول الثانوي", "الصف الثاني الثانوي", "تأسيس من الصفر"],
      noteLabel: "ملاحظة (اختياري)",
      notePlaceholder: "مثلاً: الطالب خد شوية أساسيات قبل كده",
      confirm: "كمّل على واتساب",
      errorEmpty: "اختار اليوم والوقت، واكتب اسم الطالب ورقم الموبايل.",
      errorPhone: "رقم الموبايل لازم 11 رقم ويبدأ بـ 01.",
      demoTitle: "الحجز بيتم على واتساب",
      demoBody: "مفيش أي حاجة اتبعتت لوحدها. الرسالة بتتفتح في واتساب على رقم المهندس يوسف وفيها البيانات اللي كتبتها، وانت اللي بتضغط إرسال. لو واتساب مفتحش، اضغط «افتح واتساب».",
      demoSummary: "اللي هيتكتب في الرسالة",
      demoAgain: "ابدأ من جديد",
      waOpen: "افتح واتساب",
      waIntro: "السلام عليكم يا مهندس يوسف، عايز أحجز حصة برمجة.",
      slots: ["4:00 م", "5:30 م", "7:00 م", "8:30 م"],
      unavailable: "مشغول"
    },

    contact: {
      eyebrow: "كلام",
      title: "لو عندك سؤال",
      lead: "أي سؤال عن المستوى أو المواعيد أو طريقة الشغل، ابعتهولي وأنا برد.",
      rows: [
        { label: "واتساب", value: "01143974468", wa: true },
        { label: "إيميل", value: "(بيتحدد قبل النشر)" }
      ],
      note: "الرقم اللي فوق هو واتساب المهندس يوسف، وبيوصله عليه أي حجز أو استفسار. الإيميل لسه بيتحدد.",
      copy: "انسخ",
      copied: "اتنسخ",
      copyAria: "انسخ رقم الواتساب",
      cta: "روح للحجز"
    },

    footer: {
      name: "يوسف رضا",
      role: "مدرّس برمجة وذكاء اصطناعي",
      note: "نسخة تجريبية للتصميم. المحتوى نماذج، والمواعيد والأسعار بتتحط قبل النشر."
    },

    ribbon: "نسخة تجريبية للتصميم · المحتوى نماذج",

    waBooking: "https://wa.me/201143974468?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%8A%D8%A7+%D9%85%D9%87%D9%86%D8%AF%D8%B3+%D9%8A%D9%88%D8%B3%D9%81%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D8%AD%D8%B5%D8%A9+%D8%A8%D8%B1%D9%85%D8%AC%D8%A9.+%D9%85%D9%85%D9%83%D9%86+%D8%A3%D8%B9%D8%B1%D9%81+%D8%A7%D9%84%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF+%D8%A7%D9%84%D9%85%D8%AA%D8%A7%D8%AD%D8%A9%D8%9F"
  },

  en: {
    dir: "ltr",
    htmlLang: "en",
    switchLabel: "ع",
    switchAria: "Switch the site to Arabic",

    nav: {
      brand: "Youssef Reda",
      links: [
        { href: "#tracks", label: "Tracks" },
        { href: "#courses", label: "Courses" },
        { href: "#quiz", label: "Free quiz" },
        { href: "#about", label: "About" },
        { href: "#faq", label: "Parents" },
        { href: "#booking", label: "Booking" }
      ],
      cta: "Book a session",
      theme: "Toggle light or dark theme"
    },

    hero: {
      eyebrow: "Programming teacher · Software engineer · App developer",
      title: "Programming from <em>your first line of code</em> to building something yourself.",
      sub: "I'm Youssef Reda. I teach programming to first and second secondary students, and I work as a software engineer and mobile app developer. Graduate of the Faculty of Computers and Artificial Intelligence, Helwan University.",
      ctaPrimary: "Book your first session",
      ctaSecondary: "Try a lesson quiz",
      chips: ["First secondary", "Second secondary", "Python", "Flutter", "AI basics"],
      card: {
        badge: "Placeholder portrait",
        play: "Hear the intro",
        playing: "Speaking...",
        pause: "Pause",
        monogram: "YR",
        name: "Youssef Reda",
        role: "Programming teacher and software engineer",
        caption: "Press the button and I'll introduce myself.",
        photoAlt: "Portrait of Youssef Reda"
      }
    },

    tracks: {
      eyebrow: "Tracks",
      title: "Start from the right place",
      lead: "Pick where you are. Each track builds on the one before it, and nothing is assumed before the foundation.",
      items: [
        {
          tag: "From zero",
          title: "Foundation",
          text: "The terms and ideas that repeat in every programming language, in short sessions, with code you write yourself after each idea.",
          meta: "Never written code"
        },
        {
          tag: "School curriculum",
          title: "First secondary",
          text: "The first-year programming curriculum, explained from the start, with exercises on every lesson and a test at the end of each part.",
          meta: "First secondary"
        },
        {
          tag: "School curriculum",
          title: "Second secondary",
          text: "The full curriculum in order, from variables to arrays and AI basics, with a short test after every lesson.",
          meta: "Second secondary"
        }
      ]
    },

    courses: {
      eyebrow: "Courses",
      title: "Courses",
      lead: "Each course is built from lessons, and every lesson has an exercise and a short test. Numbers and price are set before launch, so their place here is deliberately empty.",
      pending: "To be set",
      facts: {
        lectures: "Lectures",
        duration: "Duration",
        price: "Price",
        language: "Language",
        arabic: "Arabic"
      },
      cta: "See details",
      items: [
        {
          tag: "Foundation",
          title: "Programming basics",
          text: "For a student starting from zero: variables, conditions, loops, functions and arrays.",
          facts: { lectures: "To be set", duration: "To be set", price: "To be set", language: "Arabic" }
        },
        {
          tag: "First secondary",
          title: "Programming curriculum · First secondary",
          text: "The full curriculum in the book's order, with an exercise and a test on every lesson.",
          facts: { lectures: "To be set", duration: "To be set", price: "To be set", language: "Arabic" }
        },
        {
          tag: "Second secondary",
          title: "Programming curriculum · Second secondary",
          text: "From variables to arrays and AI basics, with a test on every lesson.",
          facts: { lectures: "To be set", duration: "To be set", price: "To be set", language: "Arabic" }
        }
      ]
    },

    about: {
      eyebrow: "About",
      title: "Who is Youssef Reda?",
      lead: "I teach programming, and I write it for a living. What I explain in a session is the same thing used in real work.",
      facts: [
        { title: "Programming teacher", text: "First and second secondary" },
        { title: "Software engineer", text: "Working on real projects" },
        { title: "Mobile app developer", text: "Flutter, with an app published on Google Play" },
        { title: "Computers and AI graduate", text: "Helwan University" }
      ]
    },

    session: {
      eyebrow: "A session",
      title: "How a session runs",
      lead: "Four steps, every session, so you always know where you are and why.",
      steps: [
        {
          num: "01",
          title: "Quick review",
          text: "One or two questions on last week, to see what still needs pinning down."
        },
        {
          num: "02",
          title: "One idea only",
          text: "I explain the idea with examples from your own life, then we look at how it looks in code."
        },
        {
          num: "03",
          title: "You write it",
          text: "I type on screen, you type along, and I keep asking you. Mistakes here are part of the work."
        },
        {
          num: "04",
          title: "A small challenge",
          text: "One problem on the same idea that you solve alone, and we go through it together at the end."
        }
      ]
    },

    outcomes: {
      eyebrow: "The student",
      title: "What the student takes away",
      lead: "Not only an explanation. Things that stay with you after the session.",
      items: [
        { title: "Session summary", text: "The code and the ideas in a short file you can come back to." },
        { title: "Exercises each session", text: "Practice on the same idea, corrected with you." },
        { title: "Notes on your code", text: "Comments on your code the way it happens in real work." },
        { title: "Updates for parents", text: "A clear picture of the level, and what still needs work." },
        { title: "A small project", text: "At the end of each part, you build something small yourself and explain it." }
      ]
    },

    quiz: {
      eyebrow: "Free quiz",
      title: "Try it: 12 questions",
      lead: "Questions at first and second secondary level, from variables to AI basics. Pick one answer and you'll know straight away if it's right.",
      start: "Start the review",
      questionOf: "Question {n} of {total}",
      next: "Next question",
      finish: "See the result",
      correctLines: ["Right. Exactly that.", "Good, that's correct.", "Nice one, correct.", "Correct, and you know why."],
      wrongLine: "The correct answer is",
      scoreTitle: "Review finished",
      scoreLine: "You got {score} out of {total}",
      tiers: [
        { min: 10, text: "That's a strong level. You know the basics well." },
        { min: 7, text: "A good level. One or two things to revise." },
        { min: 4, text: "There's a foundation to tighten, and that's normal. Sessions start here." },
        { min: 0, text: "No worries. This is exactly where we start in the first session." }
      ],
      retry: "Try again",
    },

    faq: {
      eyebrow: "For parents",
      title: "Questions parents ask",
      lead: "If your question isn't here, send it and I'll answer.",
      items: [
        {
          q: "My son knows nothing about programming. Can he start?",
          a: "Yes. The curriculum is built to start from zero. The first session begins with what a variable is, and nothing before that is assumed."
        },
        {
          q: "Is it taught in Arabic or English?",
          a: "In Egyptian Arabic, with the technical term kept in English (variable, loop, function), because that's how he'll meet it in the book and the exam."
        },
        {
          q: "Does this help with the exam or with work later?",
          a: "Both, but understanding comes first. A student who understands the basics can handle the exam, and can keep going alone afterwards."
        },
        {
          q: "What does the student need?",
          a: "A laptop or computer that can run Python, and an internet connection. No software to buy."
        },
        {
          q: "How do I know he is improving?",
          a: "You get a short update every so often: what he covered, and what still needs practice."
        },
        {
          q: "What if he misses a session?",
          a: "We sort it out together. What matters is that he doesn't arrive at the next session without the one before it."
        }
      ]
    },

    booking: {
      eyebrow: "Booking",
      title: "Book your first session",
      lead: "Pick a day and a time that suit you and leave your details. The first session is where we see the student's level and set the plan.",
      dayLabel: "Day",
      timeLabel: "Time",
      nameLabel: "Student name",
      namePlaceholder: "Full name",
      phoneLabel: "Mobile number",
      phonePlaceholder: "01xxxxxxxxx",
      subjectLabel: "Subject",
      subjects: ["Programming basics", "Python", "Algorithms and flowcharts", "AI basics"],
      levelLabel: "Level",
      levels: ["First secondary", "Second secondary", "Foundation from zero"],
      noteLabel: "Note (optional)",
      notePlaceholder: "For example: he has done a little basics before",
      confirm: "Continue on WhatsApp",
      errorEmpty: "Pick a day and a time, and fill in the student name and mobile number.",
      errorPhone: "The mobile number must be 11 digits and start with 01.",
      demoTitle: "Booking happens on WhatsApp",
      demoBody: "Nothing was sent on its own. The message opens in WhatsApp to Youssef with the details you entered, and you press send. If WhatsApp didn't open, tap Open WhatsApp.",
      demoSummary: "What goes in the message",
      demoAgain: "Start again",
      waOpen: "Open WhatsApp",
      waIntro: "Hello Eng. Youssef, I would like to book a programming session.",
      slots: ["4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"],
      unavailable: "Taken"
    },

    contact: {
      eyebrow: "Contact",
      title: "If you have a question",
      lead: "Anything about the level, the times or how the sessions run, send it and I'll answer.",
      rows: [
        { label: "WhatsApp", value: "01143974468", wa: true },
        { label: "Email", value: "(set before launch)" }
      ],
      note: "The number above is Youssef's WhatsApp, and any booking or question goes straight to him there. The email is still to be set.",
      copy: "Copy",
      copied: "Copied",
      copyAria: "Copy the WhatsApp number",
      cta: "Go to booking"
    },

    footer: {
      name: "Youssef Reda",
      role: "Programming and AI teacher",
      note: "Design demo. The content is sample copy, and times and prices are added before launch."
    },

    ribbon: "Design demo · sample content",

    waBooking: "https://wa.me/201143974468?text=Hello+Eng.+Youssef%2C+I+would+like+to+book+a+programming+session.+Could+you+tell+me+the+available+times%3F"
  }
};
