const quizDiv = document.getElementById('quiz');
const resultDiv = document.getElementById('result');
const character = document.getElementById('character');

let score = 0;
let questionIndex = 0;

// سوالات بعدی
const questions = [
    {
        question: " وقتی دوستت را دیدی، معمولاً چکار می‌کنی؟",
        options: [
            {text:"کلی می‌خندیم و بازی می‌کنیم", value:10},
            {text:"یکم حرف می‌زنیم و می‌خندیم", value:5},
            {text:"کم حرف می‌زنیم", value:0}
        ]
    },
    {
        question: " اگر دوستت اشتباه کند، تو چه واکنشی داری؟",
        options: [
            {text:"کمک می‌کنم و می‌فهمم", value:10},
            {text:"یکم ناراحت می‌شوم", value:5},
            {text:"خیلی عصبانی می‌شوم", value:0}
        ]
    }
];

function setCharacter(state) {
    const map = {
        happy:"33-removebg-preview.png",
        neutral:"44-removebg-preview.png",
        sad:"22-removebg-preview.png"
    };
    character.src = map[state] || map.neutral;
    character.classList.add('jump');
    setTimeout(()=> character.classList.remove('jump'), 300);
}

function showQuestion(index) {
    if(index === 0) return; // سوال اول HTML از قبل هست

    const q = questions[index-1];
    quizDiv.innerHTML = `<p>${q.question}</p>`;
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt.text;
        btn.className = "option";
        btn.dataset.value = opt.value;
        btn.addEventListener('click', handleAnswer);
        quizDiv.appendChild(btn);
    });
}

function handleAnswer(e) {
    score += parseInt(e.target.dataset.value);
    questionIndex++;
    if(questionIndex > questions.length) {
        showResult();
    } else {
        showQuestion(questionIndex);
    }
}

// نمایش نتیجه نهایی
function showResult() {
    quizDiv.style.display = "none";
    let message = "";
    let state = "";

    if(score >= 25){
        message = "💖 شما و دوستتان بهترین رفیق‌های دنیا هستید!";
        state = "happy";
    } else if(score >= 15){
        message = "😊 رفاقت خوبی دارید و در حال قوی شدن است!";
        state = "neutral";
    } else {
        message = "😅 نیاز به وقت بیشتر برای شناخت دارید.";
        state = "sad";
    }

    setCharacter(state);
    resultDiv.innerHTML = `<p>${message}</p>`;
}

// اضافه کردن لیسنر سوال اول
document.querySelectorAll('#quiz .option').forEach(btn=>{
    btn.addEventListener('click', handleAnswer);
});
