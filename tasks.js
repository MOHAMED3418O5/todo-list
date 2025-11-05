
const challenges = [
  { title: "المشي 20 دقيقة في الهواء الطلق", category: "صحة", difficulty: "سهل", points: 10 },
  { title: "شرب 8 أكواب من الماء", category: "صحة", difficulty: "سهل", points: 8 },
  { title: "مارس تمارين الإطالة لمدة 10 دقائق", category: "صحة", difficulty: "متوسط", points: 12 },
  { title: "نظّم مكتبك أو غرفتك", category: "تنظيم", difficulty: "سهل", points: 9 },
  { title: "اقرأ فصلًا من كتاب تحبه", category: "تعلم", difficulty: "متوسط", points: 15 },
  { title: "تعلم كلمة جديدة بلغة أجنبية", category: "تعلم", difficulty: "سهل", points: 7 },
  { title: "استمع إلى بودكاست تعليمي", category: "تعلم", difficulty: "متوسط", points: 10 },
  { title: "تأمل لمدة 10 دقائق بهدوء", category: "ذهن", difficulty: "سهل", points: 8 },
  { title: "مارس تمرين تنفس عميق 5 دقائق", category: "ذهن", difficulty: "سهل", points: 6 },
  { title: "اقطع استخدام الهاتف لمدة ساعة", category: "عادات", difficulty: "متوسط", points: 10 },
  { title: "نظّف مجلداتك على الحاسوب أو الهاتف", category: "تنظيم", difficulty: "متوسط", points: 11 },
  { title: "اكتب 5 أشياء أنت ممتن لها", category: "سعادة", difficulty: "سهل", points: 6 },
  { title: "ابتسم لشخص غريب", category: "مجتمع", difficulty: "سهل", points: 5 },
  { title: "ساعد شخصًا دون أن يُطلب منك", category: "مجتمع", difficulty: "متوسط", points: 10 },
  { title: "اكتب رسالة شكر لشخص أثر فيك إيجابيًا", category: "سعادة", difficulty: "سهل", points: 7 },
  { title: "اقضِ وقتًا مع العائلة بدون شاشات", category: "مجتمع", difficulty: "متوسط", points: 12 },
  { title: "جرب وصفة صحية جديدة", category: "صحة", difficulty: "متوسط", points: 14 },
  { title: "اكتب هدفًا صغيرًا لليوم وحاول تحقيقه", category: "تخطيط", difficulty: "سهل", points: 9 },
  { title: "تجنب التذمر لمدة يوم كامل", category: "عادات", difficulty: "صعب", points: 20 },
  { title: "اقضِ 15 دقيقة في ترتيب صورك أو ملفاتك", category: "تنظيم", difficulty: "سهل", points: 8 },
  { title: "مارس هواية تحبها نصف ساعة", category: "سعادة", difficulty: "متوسط", points: 10 },
  { title: "اكتب جملة إيجابية عن نفسك", category: "ذهن", difficulty: "سهل", points: 5 },
  { title: "توقف عن استخدام السوشيال ميديا ليوم", category: "عادات", difficulty: "صعب", points: 25 },
  { title: "استيقظ مبكرًا بـ30 دقيقة عن المعتاد", category: "عادات", difficulty: "متوسط", points: 10 },
  { title: "ضع خطة بسيطة لأسبوعك القادم", category: "تخطيط", difficulty: "متوسط", points: 12 },
  { title: "اكتب 3 أهداف طويلة المدى", category: "تخطيط", difficulty: "صعب", points: 20 },
  { title: "شارك معلومة مفيدة مع صديق", category: "مجتمع", difficulty: "سهل", points: 8 },
  { title: "اكتب قائمة أحلامك المستقبلية", category: "تطوير ذات", difficulty: "متوسط", points: 12 },
  { title: "اقرأ مقالًا عن موضوع جديد عليك", category: "تعلم", difficulty: "سهل", points: 7 },
  { title: "اعمل جلسة تنظيف لجهازك المحمول", category: "تنظيم", difficulty: "متوسط", points: 10 }
];
let span = document.querySelector("#span");
let difficulty = document.querySelector("#difficulty");
let category = document.querySelector("#category");
let button = document.querySelector("#ch-button");



function generateChallenge() {
      const randomIndex = Math.floor(Math.random() * challenges.length);
      const challenge = challenges[randomIndex];
      span.textContent = challenge.title;
      category.textContent = "التصنيف: " + challenge.category;
      difficulty.textContent = "المستوى: " + challenge.difficulty;

      span.addEventListener("click",function () {
        
      })
    }
  
