/* ============================================================
   QUIZ BANK  ·  PLACEHOLDER QUESTIONS
   ------------------------------------------------------------
   >>> THIS IS THE ONE BLOCK TO REPLACE when Youssef sends his
   >>> real question bank. Nothing else in the site needs to change.

   Shape of each item:
     {
       q:       "نص السؤال",
       options: ["اختيار 1", "اختيار 2", "اختيار 3", "اختيار 4"],
       answer:  0,            // index of the correct option (0-3)
       note:    "سطر قصير يشرح ليه الإجابة صح"
     }

   Notes for whoever fills this in:
   - Options are shuffled on every attempt, so `answer` is an index
     into the options array above, not a screen position.
   - Keep 4 options per question. The quiz takes any number of
     questions; the progress ticks and the score follow the length.
   - `ar` is what students see by default. `en` is the same question
     in English for the language toggle. Both arrays must be the
     same length and in the same order.
   - The questions below are written at second-year baccalaureate
     level as a stand-in until the real bank arrives.
   ============================================================ */

window.QUIZ_BANK = {
  ar: [
    {
      q: "لو كتبت 5 بين علامتين تنصيص كده: \"5\"، نوع البيانات هنا إيه؟",
      options: ["نص (string)", "رقم صحيح (int)", "قيمة منطقية (bool)", "متغير (variable)"],
      answer: 0,
      note: "أي حاجة بين علامات تنصيص بتتعتبر نص، حتى لو شكلها رقم."
    },
    {
      q: "عايز تقرأ رقم من المستخدم في Python، تستخدم إيه؟",
      options: ["input()", "print()", "len()", "range()"],
      answer: 0,
      note: "input() بتقرا من المستخدم، وprint() بتطبع على الشاشة."
    },
    {
      q: "x = 5، وبعدين x = x + 3. قيمة x بقت كام؟",
      options: ["8", "5", "3", "53"],
      answer: 0,
      note: "المتغير بياخد آخر قيمة اتخزن فيه، فبقت 8."
    },
    {
      q: "عندك شرط if score >= 50، والدرجة 40. اللي جوه الشرط بيتنفذ؟",
      options: ["لأ، البرنامج بيتخطاه", "أيوة، بيتنفذ", "بيتنفذ مرتين", "بيطلع رسالة خطأ"],
      answer: 0,
      note: "40 مش أكبر من ولا يساوي 50، فالشرط غلط."
    },
    {
      q: "for i in range(3): الكود اللي جوه الحلقة هيتنفذ كام مرة؟",
      options: ["3", "2", "4", "0"],
      answer: 0,
      note: "range(3) بيدي 0 و1 و2، يعني 3 مرات."
    },
    {
      q: "لو شرط الـ while فضل صح على طول، بيحصل إيه؟",
      options: ["البرنامج بيفضل يلف ومش بيخلص", "البرنامج بيقف لوحده", "الحلقة بتتشال", "بيطبع رسالة خطأ"],
      answer: 0,
      note: "ده اسمه infinite loop، وعشان كده لازم الشرط يتغير جوه الحلقة."
    },
    {
      q: "الدالة (function) بنستخدمها ليه؟",
      options: ["نجمع كود بيعمل مهمة معينة ونستخدمه أكتر من مرة", "نخزن فيها أرقام بس", "نوقف بيها البرنامج", "نطبع بيها على الشاشة بس"],
      answer: 0,
      note: "الدالة بتخلي الكود أقصر وأسهل في القراءة والتصحيح."
    },
    {
      q: "في قائمة فيها 5 عناصر، أول عنصر رقمه (index) كام؟",
      options: ["0", "1", "5", "-1"],
      answer: 0,
      note: "الفهرسة في Python بتبدأ من 0، مش من 1."
    },
    {
      q: "في الـ flowchart، الشكل المعيّن (المعين) بيعبّر عن إيه؟",
      options: ["قرار أو شرط", "بداية ونهاية", "عملية حسابية", "إدخال وإخراج"],
      answer: 0,
      note: "المعين دايمًا سؤال بيتفرع منه مسارين: أيوة ولأ."
    },
    {
      q: "الخوارزمية (algorithm) هي إيه؟",
      options: ["خطوات مرتبة ومحددة لحل مشكلة", "لغة برمجة", "نوع من أنواع البيانات", "برنامج جاهز"],
      answer: 0,
      note: "الخوارزمية فكرة الحل، والكود تنفيذها."
    },
    {
      q: "الذكاء الاصطناعي معناه إن الكمبيوتر بقى عنده وعي زي الإنسان؟",
      options: ["لأ، دي برامج بتعمل مهام محتاجة ذكاء بشري زي التعلم والقرار", "أيوة، عنده وعي وشعور", "أيوة، بس في الأفلام بس", "لأ، ده مجرد آلة حاسبة كبيرة"],
      answer: 0,
      note: "الذكاء الاصطناعي فرع من علوم الحاسب، مش وعي."
    },
    {
      q: "موديل Machine Learning بيتعلم إزاي؟",
      options: ["من بيانات وأمثلة كتير", "من قواعد المبرمج بيكتبها كلها", "من غير أي بيانات", "بيتعلم لوحده من غير تدريب"],
      answer: 0,
      note: "إحنا بنديله أمثلة، وهو بيطلع النمط منها بنفسه."
    }
  ],

  en: [
    {
      q: "If you write 5 inside quotation marks like this: \"5\", what data type is it?",
      options: ["A string", "An integer", "A boolean", "A variable"],
      answer: 0,
      note: "Anything inside quotation marks is a string, even when it looks like a number."
    },
    {
      q: "You want to read a number from the user in Python. Which one do you use?",
      options: ["input()", "print()", "len()", "range()"],
      answer: 0,
      note: "input() reads from the user, print() writes to the screen."
    },
    {
      q: "x = 5, then x = x + 3. What is x now?",
      options: ["8", "5", "3", "53"],
      answer: 0,
      note: "A variable holds the last value stored in it, so it is 8."
    },
    {
      q: "You have if score >= 50 and the score is 40. Does the body of the condition run?",
      options: ["No, it is skipped", "Yes, it runs", "It runs twice", "It raises an error"],
      answer: 0,
      note: "40 is not greater than or equal to 50, so the condition is false."
    },
    {
      q: "for i in range(3): how many times does the loop body run?",
      options: ["3", "2", "4", "0"],
      answer: 0,
      note: "range(3) gives 0, 1 and 2, so three times."
    },
    {
      q: "If a while condition stays true forever, what happens?",
      options: ["The program keeps looping and never finishes", "The program stops by itself", "The loop is removed", "It prints an error"],
      answer: 0,
      note: "That's an infinite loop, which is why the condition has to change inside the loop."
    },
    {
      q: "What do we use a function for?",
      options: ["Grouping code that does one job, then reusing it", "Storing numbers only", "Stopping the program", "Printing to the screen only"],
      answer: 0,
      note: "A function keeps code shorter and easier to read and fix."
    },
    {
      q: "In a list of 5 items, what is the index of the first item?",
      options: ["0", "1", "5", "-1"],
      answer: 0,
      note: "Python indexes start at 0, not 1."
    },
    {
      q: "In a flowchart, what does the diamond shape mean?",
      options: ["A decision or condition", "Start and end", "A calculation", "Input and output"],
      answer: 0,
      note: "The diamond is always a question with two paths out of it: yes and no."
    },
    {
      q: "What is an algorithm?",
      options: ["Ordered, definite steps that solve a problem", "A programming language", "A data type", "A ready-made program"],
      answer: 0,
      note: "The algorithm is the idea of the solution. The code is how you run it."
    },
    {
      q: "Does AI mean the computer is now conscious like a person?",
      options: ["No, it is software doing tasks that need human-like intelligence", "Yes, it is conscious and feels", "Yes, but only in films", "No, it is just a big calculator"],
      answer: 0,
      note: "AI is a branch of computer science, not consciousness."
    },
    {
      q: "How does a machine learning model learn?",
      options: ["From data and many examples", "From rules the programmer writes in full", "Without any data", "By itself, with no training"],
      answer: 0,
      note: "We give it examples, and it finds the pattern itself."
    }
  ]
};
