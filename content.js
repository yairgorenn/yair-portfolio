// Edit the English and Hebrew copy side by side. Paths are relative to index.html.
const portfolio = {
  profileImage: './assets/profile.jpg',
  email: 'yairgorenn@gmail.com',
  github: 'https://github.com/yairgorenn',
  copy: {
    skip: ['Skip to content', 'דילוג לתוכן'],
    navigation: ['Main navigation', 'ניווט ראשי'],
    language: ['Language', 'שפה'],
    name: ['Yair Goren', 'יאיר גורן'],
    portfolio: ['Personal portfolio', 'אתר אישי'],
    discipline: ['Industrial Automation - Control Systems - Software Development', 'אוטומציה תעשייתית - מערכות בקרה - פיתוח תוכנה'],
    lede: ['Combining industrial automation, engineering and software to develop practical solutions for real-world challenges.', 'אני משלב אוטומציה תעשייתית, הנדסה ותוכנה כדי לפתח פתרונות מעשיים לאתגרים בשטח.'],
    explore: ['View Projects', 'צפייה בפרויקטים'],
    heroWork: ['Production line, robotic handling and machine vision', 'קו ייצור, טיפול רובוטי בחלקים וראייה ממוחשבת'],
    aboutNav: ['About', 'אודות'],
    about: ['About Me', 'עליי'],
    bio: ["I work in industrial automation and control, with hands-on experience in PLC programming, motion control, machine vision, industrial communication, and machine integration.","אני עוסק באוטומציה ובבקרה תעשייתית, עם ניסיון מעשי בתכנות PLC, בבקרת תנועה, בראייה ממוחשבת, בתקשורת תעשייתית ובשילוב מערכות במכונות."],
    systems: ["I look at each machine as a complete system: mechanics, electrical hardware, controls, and software. I learn new technologies independently and develop practical solutions from the initial idea through to a working system.","אני מסתכל על כל מכונה כמערכת שלמה הכוללת מכניקה, חשמל, בקרה ותוכנה. אני לומד טכנולוגיות חדשות באופן עצמאי ומפתח פתרונות מעשיים משלב הרעיון ועד למערכת עובדת."],
    software: ["I develop software primarily in Python, integrating databases, APIs, hardware and industrial systems.","אני מפתח פתרונות תוכנה בעיקר באמצעות Python, תוך שילוב מסדי נתונים, ממשקי API, חומרה ומערכות תעשייתיות."],
    cloudDeployment: ["I have hands-on experience deploying and managing web applications and background services on Railway, including version control and automated deployments through GitHub.","יש לי ניסיון בפריסה ובניהול של יישומי אינטרנט ושירותי רקע בענן באמצעות Railway, כולל ניהול גרסאות ופריסה אוטומטית באמצעות GitHub."],
    aiTools: ["I also use AI tools to improve development efficiency and solve technical problems.","אני משתמש גם בכלי בינה מלאכותית כדי לייעל את תהליכי הפיתוח ולפתור בעיות טכניות."],
    philosophy: ["My Philosophy","הגישה שלי"],
    sharing: ["I believe that sharing knowledge, discoveries, and practical solutions strengthens our own understanding and helps others move forward.","אני מאמין ששיתוף ידע, תגליות ופתרונות מעשיים מעמיק את ההבנה שלנו ועוזר לאחרים להתקדם."],
    motto: ["There is no need to reinvent the wheel when we can learn from one another and build something better.","אין צורך להמציא את הגלגל מחדש כשאפשר ללמוד זה מזה ולבנות משהו טוב יותר."],
    expertiseNav: ['Expertise', 'תחומי ידע'],
    expertise: ['Technical Expertise', 'תחומי ידע טכניים'],
    projectsNav: ['Projects', 'פרויקטים'],
    projects: ['Selected Projects', 'פרויקטים נבחרים'],
    projectIntro: ['Projects in industrial control, machine vision and software development.', 'פרויקטים בבקרה תעשייתית, ראייה ממוחשבת ופיתוח תוכנה.'],
    category: ['Project area', 'תחום פרויקט'],
    project: ['Personal project', 'פרויקט אישי'],
    projectOverview: ['Project Overview', 'סקירת הפרויקט'],
    projectChallenge: ['The Challenge', 'האתגר'],
    projectDemonstration: ['Demonstration', 'הדגמה'],
    projectComparison: ['Camera triggering comparison', 'השוואת שיטות תזמון הצילום'],
    watchYoutube: ['Watch on YouTube', 'צפייה ב־YouTube'],
    projectFeatures: ['Key Features', 'יכולות מרכזיות'],
    projectApproach: ['Engineering Approach', 'תהליך הפיתוח'],
    projectArchitecture: ['System Architecture', 'ארכיטקטורת המערכת'],
    projectOutputs: ['Processing outputs', 'תוצרי העיבוד'],
    projectResults: ['Results', 'תוצאות'],
    projectSnapshot: ['Historical results from a dashboard snapshot', 'נתונים היסטוריים מתוך צילום מצב של הדשבורד'],
    projectTechnologies: ['Technologies', 'טכנולוגיות'],
    projectRole: ['My Role', 'התפקיד שלי'],
    projectFullImage: ['Open full-size image', 'פתיחת התמונה בגודל מלא'],
    projectDetails: ['Project details', 'פרטי הפרויקט'],
    projectProblem: ['Engineering problem', 'הבעיה ההנדסית'],
    projectSolution: ['The Solution', 'הפתרון'],
    projectEquipment: ['Technologies & equipment', 'טכנולוגיות וציוד'],
    playVideo: ['Play demo video', 'הפעלת סרטון הדגמה'],
    stack: ['Toolbox', 'ארגז כלים'],
    technologies: ['Technologies', 'טכנולוגיות'],
    contact: ['Contact', 'יצירת קשר'],
    email: ['Email', 'דוא״ל'],
    emailLater: ['Email will be added later.', 'כתובת דוא״ל תתווסף בהמשך.'],
    top: ['Back to top', 'חזרה לראש העמוד']
  },
  expertise: [
    {
      title: ["Industrial Automation","אוטומציה תעשייתית"],
      items: [
        ["PLC & Control Systems","בקרי PLC ומערכות בקרה"],
        ["Motion & Servo Systems","בקרת תנועה ומערכות סרוו"],
        ["Machine Vision","ראייה ממוחשבת"],
        ["Robotics & Machine Integration","רובוטיקה ושילוב מערכות במכונות"],
        ["Industrial Communication","תקשורת תעשייתית"]
      ]
    },
    {
      title: ["Software & Integration","תוכנה ואינטגרציה"],
      items: [
        ["Python & Software Development","Python ופיתוח תוכנה"],
        ["Hardware & Software Integration","שילוב חומרה ותוכנה"],
        ["Data Processing & Automation","עיבוד נתונים ואוטומציה"],
        ["Cloud Deployment & Service Management","פריסה בענן וניהול שירותים"]
      ]
    },
    {
      title: ["Engineering","הנדסה"],
      items: [
        ["Troubleshooting & Diagnostics","איתור תקלות ואבחון"],
        ["System Design & Problem Solving","תכנון מערכות ופתרון בעיות"]
      ]
    }
  ],
  projects: [
    {
      type: 'project',
      id: 'sysmac-ai',
      featured: true,
      label: ['Independent Engineering Project', 'פרויקט הנדסי עצמאי'],
      title: ['SYSMAC AI', 'SYSMAC AI'],
      subtitle: [
        'From engineering requirements to 3D machine simulation',
        'מדרישות הנדסיות לסימולציה תלת-ממדית של מכונה'
      ],
      description: [
        'How do you cut moving material into 360\u00a0mm lengths without stopping the feed? I built SYSMAC AI to turn engineering requirements into control software. In this demo, I used it to develop and test the machine logic, operator screen and synchronized motion together in Sysmac\u00a0Studio simulation.',
        'איך חותכים חומר למקטעים של 360\u00a0מ״מ בלי לעצור את ההזנה? פיתחתי את SYSMAC AI כדי לתרגם דרישות הנדסיות לתוכנת בקרה. בהדגמה השתמשתי בכלי לפיתוח לוגיקת המכונה, מסך המפעיל ובקרת התנועה, ובדקתי איך הם עובדים יחד בסימולציה של Sysmac\u00a0Studio.'
      ],
      video: {
        url: 'https://youtu.be/TYk-lVU5cTE',
        poster: './assets/sysmac-ai/flying-shear.jpg',
        placement: 'cover',
        title: ['SYSMAC AI - Flying Shear 3D simulation', 'SYSMAC AI - סימולציה תלת-ממדית של מכונת חיתוך בתנועה'],
        autoplay: true
      },
      overview: [
        'I combined OpenAI Codex with a Python SDK I developed for OMRON Sysmac\u00a0Studio projects. The tool uses technical manuals, tested templates and programming conventions I have refined over more than 20 years in industrial automation.',
        'שילבתי את OpenAI Codex עם ערכת פיתוח ב-Python שבניתי לעבודה עם פרויקטים של OMRON Sysmac\u00a0Studio. הכלי נעזר בספרות היצרן, בתבניות שבדקתי ובמוסכמות תכנות שגיבשתי במשך יותר מ-20 שנות עבודה באוטומציה תעשייתית.'
      ],
      problem: [
        'In the Flying Shear simulation, material advances at 100\u00a0mm/s. The cutting carriage must match its speed while the blade cuts, then return in time for the next cut. Three servo axes coordinate the feed, carriage and blade.',
        'בסימולציית Flying Shear החומר נע במהירות של 100\u00a0מ״מ לשנייה. עגלת החיתוך צריכה לנוע במהירות החומר בזמן שהסכין חותכת, ואז לחזור בזמן לחיתוך הבא. שלושה צירי סרוו אחראים להזנה, לתנועת העגלה ולהפעלת הסכין.'
      ],
      solution: [
        'I used MC_MoveLink to synchronize the carriage with the feed. The project combines Ladder and Structured Text for an NX102 controller, a bilingual NA12 operator interface and a 3D model that shows material advancing and being cut. The project compiled successfully and I tested the components together in Sysmac\u00a0Studio simulation.',
        'השתמשתי ב-MC_MoveLink לסנכרון העגלה עם ציר ההזנה. הפרויקט משלב תוכנת Ladder ו-ST לבקר NX102, מסך מפעיל NA12 בעברית ובאנגלית ומודל תלת-ממדי שממחיש את תנועת החומר והחיתוך. הפרויקט עבר קומפילציה בהצלחה ובדקתי את כל הרכיבים יחד בסימולציה של Sysmac\u00a0Studio.'
      ],
      features: [
        [
          'Generate and edit PLC logic, reusable function blocks and HMI variable mappings from natural-language requirements.',
          'יצירה ועריכה של לוגיקת בקרה, בלוקים לשימוש חוזר ומיפוי משתנים בין הבקר למסך על סמך דרישות בשפה טבעית.'
        ],
        [
          'Trace variable reads and writes in supported project structures, compare revisions and run automated regression checks.',
          'איתור מקומות קריאה וכתיבה של משתנים במבני הפרויקט הנתמכים, השוואת גרסאות והרצת בדיקות רגרסיה אוטומטיות.'
        ],
        [
          'Search 25 OMRON manuals covering over 11,000 indexed pages. Source references distinguish manufacturer guidance from my own engineering notes and test results.',
          'חיפוש מקומי ב-25 מדריכים של OMRON הכוללים יותר מ-11,000 עמודים מאונדקסים. הפניות למקור עוזרות להבחין בין הנחיות היצרן, הניסיון שלי ותוצאות הבדיקות.'
        ]
      ],
      equipment: ['Python', 'OpenAI Codex', 'Sysmac\u00a0Studio', 'NX102', 'NA12', 'EtherCAT', 'MC_MoveLink', 'C# Shape Scripts'],
      role: [
        'I built the tool and defined the hardware configuration, axes and mechanical relationships for the demo. I guided the generation of the PLC program, operator interface and simulation scripts, reviewed the output and directed corrections. Testing was limited to simulation. The engineer remains responsible for design, testing and final approval. SYSMAC AI is my independent project and has no official OMRON endorsement.',
        'פיתחתי את הכלי והגדרתי להדגמה את תצורת החומרה, הצירים והקשרים המכניים. הנחיתי את המערכת ביצירת תוכנת הבקר, מסך המפעיל וקוד הסימולציה, בדקתי את התוצרים והנחיתי את התיקונים. הבדיקות נערכו בסימולציה בלבד. האחריות לתכנון, לבדיקות ולאישור הסופי נשארת בידי המהנדס. SYSMAC AI הוא פיתוח עצמאי שלי ללא אישור רשמי מטעם OMRON.'
      ]
    },
    {
      "type": "project",
      "id": "precision-punching",
      "label": ["Industrial Engineering Project", "פרויקט הנדסי תעשייתי"],
      "featured": true,
      "title": [
        "High-Speed Precision Punching & Vision Control",
        "מערכת חירור מדויקת במהירות גבוהה עם בקרת ראייה"
      ],
      "description": [
        "A collaborative control, servo and vision solution for punch-position correction on a drip-irrigation production line operating at up to 250 m/min.",
        "פתרון משולב של בקרה, סרוו וראייה לתיקון מיקום החירור בקו ייצור טפטפות במהירות של עד 250 מטר לדקה, שפותח בעבודת צוות."
      ],
      "cardTags": [
        "PLC",
        "Servo Motion",
        "Timestamp",
        "Machine Vision"
      ],
      "image": "./assets/precision-punching/production_line.jpg",
      "imageAlt": [
        "High-speed drip-irrigation production line",
        "קו ייצור טפטפות במהירות גבוהה"
      ],
      "highlights": [
        {
          "value": "250 m/min",
          "label": [
            "Production speed demonstrated",
            "מהירות הייצור שהודגמה"
          ]
        },
        {
          "value": "1 ms → 1 µs",
          "label": [
            "Nominal timing resolution",
            "רזולוציית תזמון נומינלית"
          ]
        },
        {
          "value": "1000×",
          "label": [
            "Finer nominal timing resolution",
            "רזולוציית תזמון נומינלית עדינה יותר"
          ]
        },
        {
          "value": "Vision",
          "label": [
            "Closed-loop position correction",
            "תיקון מיקום בחוג סגור"
          ]
        }
      ],
      "problem": [
        "Accurate punch positioning at high line speed requires synchronization between material movement, camera acquisition and the punching mechanism. Conventional camera triggering through a scan-based PNP output was tied to a 1 ms PLC cycle, limiting timing granularity.",
        "שמירה על מיקום חירור מדויק במהירות קו גבוהה דורשת סנכרון בין תנועת החומר, צילום המצלמה ומנגנון החירור. הפעלת המצלמה באמצעות יציאת PNP רגילה הייתה תלויה במחזור סריקה של 1 מילי־שנייה, שהגביל את רזולוציית התזמון."
      ],
      "solution": [
        "The team integrated hardware timestamp-based camera triggering with a nominal 1 µs timing resolution, synchronized servo motion and electronic cam-based punching. Machine vision feeds back position measurements for longitudinal and lateral correction of the punch position, forming a closed-loop system. Hardware-timed output reduces dependence on the PLC scan cycle while the PLC and servo system coordinate the punching motion.",
        "בפיתוח שולב תזמון צילום חומרתי באמצעות Timestamp ברזולוציה נומינלית של 1 מיקרו־שנייה, לצד תנועת סרוו מסונכרנת וחירור באמצעות Cam אלקטרוני. מערכת הראייה מחזירה מדידות מיקום לתיקון החירור לאורך ולרוחב הקו, בחוג סגור. התזמון החומרתי מצמצם את התלות במחזור סריקת הבקר, בזמן שמערכות הבקרה והסרוו מתאמות את תנועת החירור."
      ],
      "timingNote": [
        "The 1 ms to 1 µs comparison describes nominal output timing resolution. It does not establish a measured punching tolerance or a 1000× improvement in mechanical accuracy, and it does not mean the entire PLC program runs at 1 µs. Actual accuracy also depends on calibration, latency, mechanics, vision and motion performance.",
        "ההשוואה בין 1 מילי־שנייה ל־1 מיקרו־שנייה מתייחסת לרזולוציית תזמון נומינלית של היציאה. היא אינה מדידה של טולרנס החירור או שיפור פי 1,000 בדיוק המכני, ואינה אומרת שתוכנת הבקר כולה רצה במחזור של מיקרו־שנייה. הדיוק בפועל תלוי גם בכיול, בהשהיות, במכניקה ובביצועי הראייה והתנועה."
      ],
      "comparison": [
        {
          "title": [
            "Previous method — scan-based trigger",
            "השיטה הקודמת — תזמון לפי סריקת הבקר"
          ],
          "description": [
            "PNP camera output tied to a 1 ms PLC cycle. Demonstrated at 230 m/min.",
            "הפעלת מצלמה דרך יציאת PNP התלויה במחזור בקר של 1 ms. הודגמה ב־230 מטר לדקה."
          ],
          "src": "./assets/precision-punching/vision_standard_230.jpg",
          "alt": [
            "Vision display with original captions for scan-based PNP triggering at 230 m/min",
            "מסך Vision עם הכיתוב המקורי של צילום באמצעות יציאת PNP ב־230 מטר לדקה"
          ]
        },
        {
          "title": [
            "New method — hardware timestamp",
            "השיטה החדשה — Timestamp חומרתי"
          ],
          "description": [
            "Hardware-timed camera triggering with nominal 1 µs resolution. Demonstrated at 250 m/min.",
            "תזמון צילום חומרתי ברזולוציה נומינלית של 1 µs. הודגם ב־250 מטר לדקה."
          ],
          "src": "./assets/precision-punching/vision_timestamp_250.jpg",
          "alt": [
            "Vision display with original hardware timestamp captions at 250 m/min",
            "מסך Vision עם הכיתוב המקורי של תזמון צילום חומרתי ב־250 מטר לדקה"
          ]
        }
      ],
      "comparisonNote": [
        "The demonstrations were recorded at different speeds, 230 and 250 m/min. These frames illustrate the two triggering methods and are not a controlled accuracy experiment.",
        "ההדגמות צולמו במהירויות שונות, 230 ו־250 מטר לדקה. התמונות ממחישות את שתי שיטות התזמון ואינן ניסוי מבוקר למדידת דיוק."
      ],
      "role": [
        "I participated in the engineering development from the initial stages through integration and system testing, contributing to the combined control, servo, cam and vision solution. This was a collaborative engineering project.",
        "הייתי שותף לפיתוח ההנדסי מתחילתו ועד סופו, מהשלבים הראשונים דרך האינטגרציה ועד בדיקות המערכת, תוך תרומה לפתרון המשולב של בקרה, סרוו, Cam וראייה ממוחשבת. זהו פרויקט הנדסי שפותח בעבודת צוות."
      ],
      "video": {
        "url": "https://youtu.be/jtHIjyRHP7s",
        "poster": "./assets/precision-punching/production_line.jpg",
        "autoplay": false
      }
    },
    {
      "type": "project",
      "id": "flexible-robotic-automation",
      "featured": true,
      "label": [
        "Industrial Engineering Project",
        "פרויקט הנדסי תעשייתי"
      ],
      "title": [
        "Flexible Robotic Automation & Machine Vision",
        "אוטומציה רובוטית גמישה וראייה ממוחשבת"
      ],
      "description": [
        "A collaborative machine development project combining flexible part feeding, machine vision and robotics to handle parts with different shapes, sizes, colors and optical properties.",
        "פרויקט משותף לפיתוח מכונה המשלבת הזנה גמישה, ראייה ממוחשבת ורובוטיקה לטיפול בחלקים בעלי צורות, מידות, צבעים ומאפיינים אופטיים שונים."
      ],
      "image": "./assets/flexible-robotics/robot_operation.jpg",
      "imageAlt": [
        "Industrial robot feeding parts inside the machine",
        "רובוט תעשייתי מזין חלקים בתוך המכונה"
      ],
      "highlights": [
        {
          "value": "3",
          "label": [
            "Industrial robots",
            "רובוטים תעשייתיים"
          ]
        },
        {
          "value": "3",
          "label": [
            "OMRON FH vision systems",
            "מערכות ראייה OMRON FH"
          ]
        },
        {
          "value": "AnyFeeder",
          "label": [
            "Flexible feeding",
            "הזנה גמישה"
          ]
        },
        {
          "value": [
            "End-to-end",
            "מתחילה ועד סיום"
          ],
          "label": [
            "Engineering involvement",
            "מעורבות בפיתוח ההנדסי"
          ]
        }
      ],
      "problem": [
        "The machine had to handle several product variants, including transparent parts. Differences in shape and size affected feeding and handling, while color and transparency affected how the cameras could recognize each part and determine its orientation.",
        "המכונה נדרשה לטפל בכמה סוגי מוצרים, לרבות חלקים שקופים. השוני בצורה ובמידות השפיע על ההזנה ועל הטיפול בחלקים, ואילו הצבע והשקיפות השפיעו על יכולת המצלמות לזהות את החלק ולקבוע את הכיוון שלו."
      ],
      "solution": [
        "The team chose an AnyFeeder for flexible feeding and integrated three OMRON FH vision systems to identify parts and determine their orientation. Backlighting helped detect transparent parts, and a servo set the required angular position. Three robots carried out picking, handling, unloading and sorting. The systems were integrated with the PLC and operator HMI as one machine.",
        "הצוות בחר ב־AnyFeeder להזנה גמישה ושילב שלוש מערכות ראייה OMRON FH לזיהוי החלקים והכיוון שלהם. תאורה אחורית סייעה בזיהוי חלקים שקופים, וסרוו הביא את החלק לזווית הנדרשת. שלושה רובוטים ביצעו איסוף, טיפול, פריקה ומיון. המערכות שולבו עם הבקר ומסך המפעיל במכונה אחת."
      ],
      "equipment": [
        "Industrial Robotics",
        "OMRON FH",
        "AnyFeeder",
        "Machine Vision",
        "Servo Positioning",
        "PLC",
        "HMI"
      ],
      "role": [
        "I programmed all three robots and all three vision systems, helped develop the PLC and HMI software, and took part in the engineering and integration of the machine from the initial stages through completion.",
        "כתבתי את התוכנה לכל שלושת הרובוטים ולכל שלוש מערכות הראייה. סייעתי בפיתוח תוכנות הבקר ומסך המפעיל והשתתפתי בפיתוח ההנדסי ובאינטגרציה של המכונה מתחילת הפרויקט ועד סופו."
      ],
      "images": [
        {
          "src": "./assets/flexible-robotics/anyfeeder.jpg",
          "alt": [
            "AnyFeeder tray presenting transparent parts for pickup",
            "מגש AnyFeeder המציג חלקים שקופים לאיסוף"
          ]
        },
        {
          "src": "./assets/flexible-robotics/transparent_part_backlighting.jpg",
          "alt": [
            "Backlit station for detecting transparent parts",
            "תחנה עם תאורה אחורית לזיהוי חלקים שקופים"
          ]
        }
      ],
      "video": {
        "url": "https://youtu.be/i9Wv9SZ6q4w",
        "poster": "./assets/flexible-robotics/robot_operation.jpg",
        "autoplay": false
      }
    },
    {
      type: 'project',
      featured: true,
      title: ['AI-Powered Purchase Order Automation', 'אוטומציה של הזמנות רכש בעזרת בינה מלאכותית'],
      description: [
        'An end-to-end system that turns incoming industrial purchase orders into validated Excel files for Priority ERP and a supplier portal.',
        'מערכת מקצה לקצה שהופכת הזמנות רכש נכנסות לקובצי Excel מאומתים עבור Priority ERP ופורטל ספקים.'
      ],
      overview: [
        'I developed the system to automate purchase order intake in an industrial setting. Orders arrive through an Email Worker or are uploaded manually in the web interface.',
        'פיתחתי את המערכת כדי להפוך את קליטת הזמנות הרכש בסביבה תעשייתית לתהליך אוטומטי. ההזמנות מגיעות דרך Email Worker או מועלות ידנית בממשק האינטרנט.'
      ],
      problem: [
        'Orders arrive as PDF or Excel files in different formats. A document can contain several orders, and part numbers with leading zeros, quantities, and unrelated content all need to be handled correctly before import.',
        'הזמנות מגיעות כקובצי PDF או Excel בפורמטים שונים. מסמך אחד עשוי להכיל כמה הזמנות, ולפני הייבוא צריך לטפל נכון במק״טים עם אפסים מובילים ובכמויות, ולסנן תוכן שאינו שייך להזמנה.'
      ],
      solution: [
        'Python prepares the documents for extraction with the OpenAI API. It then checks the extracted items and quantities independently against a PostgreSQL catalog of about 50,000 products, splits documents containing multiple orders, and flags exceptions for review. The system generates Excel files for Priority ERP and the supplier portal, sends email replies and alerts, and records statistics. A configuration variable selects the AI model without changes to the core processing logic.',
        'Python מכין את המסמכים לחילוץ פריטים וכמויות באמצעות OpenAI API. לאחר מכן המערכת מאמתת את הנתונים בנפרד מול קטלוג PostgreSQL של כ־50,000 פריטים, מפצלת מסמכים שמכילים כמה הזמנות ומסמנת חריגות לבדיקה. היא מפיקה קובצי Excel עבור Priority ERP ופורטל הספקים, שולחת תשובות והתראות בדוא״ל ומתעדת נתונים לדשבורד. את מודל ה־AI אפשר להחליף דרך משתנה תצורה, בלי לשנות את לוגיקת העיבוד המרכזית.'
      ],
      features: [
        ['Email and web intake for PDF and Excel orders, including documents with multiple orders.', 'קליטת הזמנות PDF ו־Excel דרך דוא״ל או העלאה באתר, כולל מסמכים עם כמה הזמנות.'],
        ['Catalog validation for item identifiers and quantities, with exceptions flagged for review.', 'אימות מק״טים וכמויות מול הקטלוג, עם סימון חריגות לבדיקה.'],
        ['Excel export for Priority ERP and the supplier portal, plus email replies, alerts, and dashboard statistics.', 'ייצוא ל־Excel עבור Priority ERP ופורטל הספקים, לצד תשובות בדוא״ל, התראות ונתוני דשבורד.']
      ],
      architecture: {
        steps: [
          ['Email / Web Upload', 'דוא״ל / העלאה דרך האתר'],
          ['Python Document Processing', 'עיבוד מסמכים ב־Python'],
          ['OpenAI API', 'OpenAI API'],
          ['Python Validation + PostgreSQL Product Catalog', 'אימות ב־Python מול קטלוג פריטים ב־PostgreSQL']
        ],
        outputs: [
          ['Excel for Priority ERP / Supplier Portal', 'קובצי Excel ל־Priority ERP ולפורטל הספקים'],
          ['Statistics Dashboard', 'דשבורד סטטיסטיקה'],
          ['Email Replies & Alerts', 'תשובות בדוא״ל והתראות']
        ]
      },
      results: [
        { value: '347', label: ['Orders processed', 'הזמנות שעובדו'] },
        { value: '5,730', label: ['Rows handled', 'שורות שטופלו'] },
        { value: '6.7', label: ['Seconds average processing time', 'שניות בממוצע לעיבוד'] },
        { value: '63.7', label: ['Estimated work hours saved', 'שעות עבודה שנחסכו לפי הערכה'] }
      ],
      equipment: ['Python', 'OpenAI API', 'PostgreSQL', 'Email Worker', 'Excel', 'Priority ERP', 'Railway', 'GitHub'],
      role: [
        'I designed the architecture, developed the software and the AI and database integrations, and handled testing, cloud deployment on Railway, and ongoing operation. I managed version control in GitHub.',
        'תכננתי את הארכיטקטורה, פיתחתי את התוכנה וחיברתי אותה למסד הנתונים ול־OpenAI API. הייתי אחראי גם לבדיקות, לפריסה בענן ב־Railway ולתפעול השוטף. ניהלתי את גרסאות הקוד ב־GitHub.'
      ],
      images: []
    },
    {
      type: 'project',
      featured: true,
      id: 'product-catalog',
      title: ['Product Catalog & Order Preparation', 'קטלוג מוצרים והכנת הזמנות'],
      subtitle: [
        'Python Desktop Application for Industrial Product Search and Order Preparation',
        'יישום שולחני ב־Python לחיפוש מוצרים תעשייתיים ולהכנת הזמנות'
      ],
      description: [
        'A standalone Windows application that brings catalog search, pricing, and order document preparation into one workflow.',
        'יישום עצמאי ל־Windows שמרכז חיפוש בקטלוג, חישובי מחיר והכנת מסמכי הזמנה בתהליך עבודה אחד.'
      ],
      overview: [
        'I identified recurring obstacles in an ERP-based order preparation workflow and built a desktop application around the users’ needs. It combines a local product database, search, a graphical interface, and document generation.',
        'זיהיתי קשיים שחזרו בתהליך הכנת הזמנות במערכת ERP ופיתחתי יישום שולחני לפי צורכי המשתמשים. היישום משלב מסד נתונים מקומי של מוצרים, חיפוש, ממשק גרפי והפקת מסמכים.'
      ],
      problem: [
        'Finding products meant navigating several screens with limited search options. Product images were hard to access alongside catalog records. The goal was to simplify those frequent tasks while keeping the ERP in its existing role.',
        'איתור מוצר דרש מעבר בין כמה מסכים, עם אפשרויות חיפוש מוגבלות וגישה לא נוחה לתמונות לצד נתוני הקטלוג. המטרה הייתה לפשט את הפעולות השכיחות האלה במסגרת תהליך העבודה הקיים עם ה־ERP.'
      ],
      solution: [
        'I built a standalone Windows application with Python, Tkinter, and SQLite. Users can search the catalog locally, compare product records and images, select items and quantities, and prepare documents or Outlook drafts from the same interface.',
        'פיתחתי יישום עצמאי ל־Windows באמצעות Python, Tkinter ו־SQLite. מאותו ממשק אפשר לחפש בקטלוג המקומי, לעיין בנתוני המוצרים ובתמונותיהם, לבחור פריטים וכמויות ולהכין מסמכים או טיוטות ב־Outlook.'
      ],
      features: [
        ['Search by internal SKU, manufacturer part number, or description, with regular expressions for processing search patterns.', 'חיפוש לפי מק״ט פנימי, מק״ט יצרן או תיאור, עם ביטויים רגולריים לעיבוד תבניות חיפוש.'],
        ['Product images alongside results and catalog search without a server connection.', 'הצגת תמונות מוצרים לצד תוצאות החיפוש וחיפוש בקטלוג ללא חיבור לשרת.'],
        ['Item and quantity selection, pricing, two levels of discounts, and automatic line and order totals.', 'בחירת פריטים וכמויות, תמחור, שתי רמות הנחה וחישוב אוטומטי של סכומי שורה והזמנה.'],
        ['Customer information management, multi-page PDF generation, and Excel export.', 'ניהול פרטי לקוח, הפקת מסמכי PDF מרובי עמודים וייצוא ל־Excel.'],
        ['Outlook integration to prepare outgoing messages with attachments.', 'שילוב עם Outlook להכנת הודעות יוצאות עם קבצים מצורפים.']
      ],
      approach: [
        ['Identify the workflow problem and clarify users’ needs.', 'זיהוי הבעיה בתהליך הקיים והבנת צורכי המשתמשים.'],
        ['Design the standalone desktop architecture and build the graphical interface.', 'תכנון ארכיטקטורה ליישום שולחני עצמאי ובניית הממשק הגרפי.'],
        ['Implement local searches, pricing rules, and order calculations.', 'מימוש חיפוש מקומי, כללי תמחור וחישובי הזמנה.'],
        ['Integrate document generation and Outlook, test the application, and package it as a Windows executable.', 'שילוב הפקת המסמכים ו־Outlook, בדיקת היישום ואריזתו כקובץ הפעלה ל־Windows.']
      ],
      equipment: ['Python', 'Tkinter', 'SQLite', 'Regular Expressions', 'ReportLab', 'openpyxl', 'Outlook COM', 'PyInstaller'],
      role: [
        'I independently designed and developed the application, from identifying the problem and defining the architecture through interface design, Python and database development, business logic, document generation, integrations, testing, and Windows packaging.',
        'תכננתי ופיתחתי את היישום באופן עצמאי, מזיהוי הבעיה ותכנון הארכיטקטורה ועד לעיצוב הממשק, פיתוח ב־Python והקמת מסד הנתונים, מימוש הלוגיקה העסקית, הפקת מסמכים, אינטגרציה, בדיקות ואריזה ל־Windows.'
      ],
      images: [
        {
          src: './assets/product-catalog-redacted.jpg',
          alt: [
            'Hebrew Windows application showing catalog search, selected order items, and PDF, Excel, and email controls. Product details are obscured.',
            'ממשק היישום בעברית המציג חיפוש בקטלוג, פריטים שנבחרו להזמנה וכפתורי PDF, Excel ודוא״ל. פרטי המוצרים מוסתרים.'
          ]
        }
      ]
    }
  ],
  technologies: [
    {
      title: ["Industrial Control","בקרה תעשייתית"],
      items: [
        "OMRON",
        "PLC",
        "HMI",
        "PLCopen",
        "Machine Vision",
        "Motion Control",
        "Industrial Robotics"
      ]
    },
    {
      title: ["Software","תוכנה"],
      items: [
        "Python",
        "OpenAI API",
        "PostgreSQL",
        "Git",
        "GitHub",
        "Railway"
      ]
    },
    {
      title: ["Communication","תקשורת"],
      items: [
        "EtherCAT",
        "Modbus TCP",
        "EtherNet/IP",
        "REST APIs"
      ]
    }
  ]
};
