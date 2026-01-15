const quizData = [
    {
        question: "Which language runs in a web browser?",
        a: "Java",
        b: "Python",
        c: "JavaScript",
        d: "C++",
        correct: "c"
    },
    {
        question: "What does CSS stand for?",
        a: "Central Style Sheets",
        b: "Cascading Style Sheets",
        c: "Computer Style Sheets",
        d: "Colorful Style Sheets",
        correct: "b"
    },
    {
        question: "What does HTML stand for?",
        a: "Hypertext Markup Language",
        b: "Hypertext Machine Language",
        c: "Hypertext Markup Level",
        d: "Hypertext Markup Language",
        correct: "a"
    },
    {
        question: "What year was JavaScript launched?",
        a: "1995",
        b: "1997",
        c: "1998",
        d: "1999",
        correct: "a"
    },

    {
        question: "Which HTML tag is used to define an internal style sheet?",
        a: "<style>",
        b: "<css>",
        c: "<script>",
        d: "<link>",
        correct: "a"
    },
    {
        question: "Which property is used to change the background color in CSS?",
        a: "color",
        b: "bgcolor",
        c: "background-color",
        d: "background",
        correct: "c"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        a: "//",
        b: "<!-- -->",
        c: "/* */",
        d: "#",
        correct: "a"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        a: "class",
        b: "style",
        c: "font",
        d: "styles",
        correct: "b"
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        a: "msg('Hello World')",
        b: "alertBox('Hello World')",
        c: "alert('Hello World')",
        d: "console.log('Hello World')",
        correct: "c"
    },
    {
        question: "Which CSS property controls the text size?",
        a: "font-style",
        b: "text-size",
        c: "font-size",
        d: "text-style",
        correct: "c"
    },
    {
        question: "Which HTML element is used to insert a line break?",
        a: "<lb>",
        b: "<break>",
        c: "<br>",
        d: "<hr>",
        correct: "c"
    },
    {
        question: "Which operator is used to assign a value in JavaScript?",
        a: "==",
        b: "===",
        c: "=",
        d: "=>",
        correct: "c"
    },
    {
        question: "Which method is used to select an element by ID in JavaScript?",
        a: "getElementByClass",
        b: "getElementById",
        c: "querySelectorAll",
        d: "getElementsByName",
        correct: "b"
    },
    {
        question: "Which HTML tag is used to display an image?",
        a: "<image>",
        b: "<img>",
        c: "<src>",
        d: "<picture>",
        correct: "b"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        a: "var",
        b: "let",
        c: "const",
        d: "static",
        correct: "c"
    },
    {
        question: "Which CSS property is used to make text bold?",
        a: "font-weight",
        b: "font-style",
        c: "text-decoration",
        d: "bold",
        correct: "a"
    },
    {
        question: "Which HTML tag is used to create a checkbox?",
        a: "<check>",
        b: "<input type='checkbox'>",
        c: "<box>",
        d: "<checkbox>",
        correct: "b"
    },
    {
        question: "Which function is used to print something in the browser console?",
        a: "print()",
        b: "log()",
        c: "console.log()",
        d: "write()",
        correct: "c"
    },
    {
    question: "Which JavaScript method is used to add an element at the end of an array?",
    a: "pop()",
    b: "push()",
    c: "shift()",
    d: "unshift()",
    correct: "b"
    },
    {
        question: "Which CSS unit is relative to the font size of the root element?",
        a: "px",
        b: "%",
        c: "em",
        d: "rem",
        correct: "d"
    }
];

const quiz=document.getElementById('quiz');
const answerEls=document.querySelectorAll('.answer');
const questionEl=document.getElementById('question');
const a_text=document.getElementById('a_text');
const b_text=document.getElementById('b_text');
const c_text=document.getElementById('c_text');
const d_text=document.getElementById('d_text');
const submitBtn=document.getElementById('submit');

let currentQuiz=0;
let score=0;

loadQuiz()

function loadQuiz(){

    deselectAnswers()

    const currentQuizData=quizData[currentQuiz];

    questionEl.innerText=currentQuizData.question;
    a_text.innerText=currentQuizData.a;
    b_text.innerText=currentQuizData.b;
    c_text.innerText=currentQuizData.c;
    d_text.innerText=currentQuizData.d;
}

function deselectAnswers(){
    answerEls.forEach(answerEl=>answerEl.checked=false);
}

function getSelected(){
    let answer

    answerEls.forEach(answerEl=>{
        if(answerEl.checked){
            answer=answerEl.id;
        }
    })
    return answer;
}

submitBtn.addEventListener('click',()=>{
    const answer=getSelected();
    if(answer){
        if(answer===quizData[currentQuiz].correct){
            score++;
        }
        currentQuiz++;
        if(currentQuiz<quizData.length){
            loadQuiz();
        } else{
            quiz.innerHTML=`<h2>You answered  ${score}/${quizData.length} questions correctly.</h2>
            
            <button onclick="location.reload()">Reload</button>`;
        }
    }
});