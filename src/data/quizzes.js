const quizzes = {
  Riyaziyyat: [
    { question: "15 + 25 neçə edir?", options: ["30", "40", "45", "50"], answer: 1 },
    { question: "12 × 8 neçə edir?", options: ["86", "92", "96", "108"], answer: 2 },
    { question: "144-ün kvadrat kökü neçədir?", options: ["10", "11", "12", "14"], answer: 2 },
    { question: "100-ün 20%-i neçədir?", options: ["10", "15", "20", "25"], answer: 2 },
    { question: "9 × 9 neçə edir?", options: ["72", "81", "90", "99"], answer: 1 },
    { question: "1 kilometr neçə metrdir?", options: ["100", "500", "1000", "10000"], answer: 2 },
    { question: "50 / 5 neçə edir?", options: ["5", "10", "15", "20"], answer: 1 },
    { question: "Üçbucağın daxili bucaqlarının cəmi neçədir?", options: ["90°", "180°", "270°", "360°"], answer: 1 },
    { question: "7² neçədir?", options: ["14", "42", "49", "56"], answer: 2 },
    { question: "200-ün yarısı neçədir?", options: ["50", "100", "150", "200"], answer: 1 }
  ],

  "Ana dili": [
    { question: "Azərbaycan əlifbasında neçə hərf var?", options: ["28", "30", "32", "33"], answer: 3 },
    { question: "İsim hansı suala cavab verir?", options: ["Necə?", "Kim? Nə?", "Nə edir?", "Hara?"], answer: 1 },
    { question: "Sifət nə bildirir?", options: ["Əşyanın əlamətini", "Hərəkəti", "Miqdarı", "Zamanı"], answer: 0 },
    { question: "Feil nə bildirir?", options: ["Əlamət", "Əşya", "Hərəkət", "Say"], answer: 2 },
    { question: "Hansı söz isimdir?", options: ["Gözəl", "Kitab", "Qaçmaq", "Beş"], answer: 1 },
    { question: "Cümlənin sonunda hansı işarə qoyulur?", options: ["Vergül", "Nöqtə", "Tire", "Mötərizə"], answer: 1 },
    { question: "Azərbaycan dili hansı dil ailəsinə daxildir?", options: ["Hind-Avropa", "Slavyan", "Türk", "German"], answer: 2 },
    { question: "Hansı söz sifətdir?", options: ["Masa", "Gözəl", "Oxumaq", "On"], answer: 1 },
    { question: "Antonim sözlər nədir?", options: ["Yaxın mənalı", "Əks mənalı", "Eyni səslənən", "Çoxmənalı"], answer: 1 },
    { question: "Hansı söz əvəzlikdir?", options: ["Mən", "Kitab", "Gözəl", "Getmək"], answer: 0 }
  ],

  Python: [
    { question: "Python hansı proqramlaşdırma dilidir?", options: ["Aşağı səviyyəli", "Yüksək səviyyəli", "Maşın dili", "Assembler"], answer: 1 },
    { question: "Ekrana məlumat çıxarmaq üçün hansı funksiyadan istifadə olunur?", options: ["input()", "print()", "write()", "show()"], answer: 1 },
    { question: "Dəyişən yaratmaq üçün hansı simvoldan istifadə edilir?", options: ["=", "==", "!=", "=>"], answer: 0 },
    { question: "Siyahı hansı mötərizə ilə yaradılır?", options: ["{}", "()", "[]", "<>"], answer: 2 },
    { question: "İstifadəçidən məlumat almaq üçün hansı funksiyadan istifadə olunur?", options: ["print()", "input()", "int()", "str()"], answer: 1 },
    { question: "Python-da şərt operatoru hansıdır?", options: ["for", "while", "if", "def"], answer: 2 },
    { question: "Hansı məlumat tipi tam ədədlər üçündür?", options: ["str", "int", "float", "bool"], answer: 1 },
    { question: "Python-da funksiya yaratmaq üçün hansı açar sözdən istifadə olunur?", options: ["function", "func", "def", "create"], answer: 2 },
    { question: "10 % 3 nəticəsi neçədir?", options: ["1", "2", "3", "0"], answer: 0 },
    { question: "Python faylının uzantısı hansıdır?", options: [".html", ".css", ".py", ".js"], answer: 2 }
  ]
};

export default quizzes;