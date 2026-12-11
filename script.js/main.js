
const quizQuestions = document.querySelector(".question-of-quiz")
const questionType = document.querySelector(".question-type");
const questionText = document.querySelector(".question");
const showAnswerBtn = document.querySelector("#show-answer");
const nextQuestionBtn = document.querySelector("#next-question");
const notCheckedMsg = document.querySelector(".not-checked");
const questionNum = document.querySelector("#num-question");
const correctMsg = document.querySelector(".correct-answer");
const optionsContainer = document.querySelector(".options-container")
const secondTitle = document.querySelector(".quiz-type")
const type = document.querySelector(".type")
let currentQuestion = 0
function setting(){
    questions[currentQuestion].answers.forEach((answer, index) => {
        const input = document.createElement("input")
        input.type = "radio";
        input.value = answer
        input.name = questions[currentQuestion].name
        input.id = "alternative" + (index+1)
        input.classList.add("alternative")
        
        const label = document.createElement("label")
        label.htmlFor = "alternative" + (index+1)
        label.append(input, answer)
        optionsContainer.append(label)

        input.addEventListener("click", ()=>{
             checkAnswer()
        })
    })
}

questionNum.textContent = "Question " + (currentQuestion + 1) + "/ 10";
questionText.textContent = questions[currentQuestion].text
setting()    

function mainFunction () {
    
    const inputs = document.querySelectorAll('.alternative');
    const chosenInput = Array.from(inputs).find(input => input.checked);
    if(!chosenInput){
        notCheckedMsg.textContent = "Välj ett svar först!"
        quizQuestions.append(notCheckedMsg);
        return;
    }
    
    notCheckedMsg.textContent = "";
    
    currentQuestion +=1
    inputs.forEach((input)=>{
        input.disabled = false; 
    })
    
    optionsContainer.innerHTML= "";
    
    setting()
    
    questionNum.textContent = "Question " + (currentQuestion + 1) + "/ 10";
    questionText.textContent = questions[currentQuestion].text;
    
    Array.from(document.querySelectorAll('.alternative')).forEach((input) => input.checked = false) ;
    correctMsg.textContent = ""; 
    
    if(currentQuestion === questions.length-1){
        nextQuestionBtn.style.display = "none";;
    }
};

let chosenInputCount = 0;
let correctArr = [];
function checkAnswer () {
    const inputs = document.querySelectorAll('.alternative');
    const chosenInput = Array.from(inputs).find(input => input.checked);
    const answer = questions[currentQuestion].correctAnswer;
    const qName = questions[currentQuestion].name;
    
    if(!chosenInput){
        notCheckedMsg.textContent = "Välj ett svar först!"
        quizQuestions.append(notCheckedMsg);
        return;
    } 
    
    if (chosenInput.value === answer && !correctArr.includes(qName)){
        correctMsg.textContent = "Korrekt svar";
        correctArr.push(qName)
        chosenInput.parentElement.style.backgroundColor = "#4bfe2b28";
        chosenInput.parentElement.style.boxShadow = "3px 3px 3px 3px darkGreen"
        correctMsg.style.color = "darkGreen" ;
        if(mainContainer.classList.contains("dark-mode")){
            chosenInput.parentElement.style.backgroundColor = "#67c95528";
            correctMsg.style.color = "lightGreen" ;
        }
    } else {
        correctMsg.textContent = "Felaktigt svar. Korrekt svar är " + "'" + answer + "'"; 
        chosenInput.parentElement.style.boxShadow = "3px 3px 3px 3px darkRed";
        chosenInput.parentElement.style.backgroundColor = "#fe2b3d28"
        correctMsg.style.color = "darkRed" ;
        if(mainContainer.classList.contains("dark-mode")){
            chosenInput.parentElement.style.backgroundColor = "#c95d5528";
            correctMsg.style.color = "#fa9d96dc" ;
        } 
    }
    
    if(chosenInputCount === questions.length-1){
        resultBtn.style.display = "block";
    }
    chosenInput.parentElement.append(correctMsg);
    inputs.forEach((input)=>{
        input.disabled = true; 
    })
    chosenInputCount +=1;
    return;
}
 
const resultBtn = document.querySelector("#result");
const resultMsg = document.querySelector(".result-messege");
const totalCorrectAnswers = document.querySelector(".total-correct-answers");
const showResultContainer = document.querySelector(".show-result");

function result () {
    resultMsg.style.display = "block";
    totalCorrectAnswers.style.display = "block";
    resultMsg.innerHTML ="";
    totalCorrectAnswers.innerHTML = "";
    totalCorrectAnswers.textContent = correctArr.length + " / 10"
    if (correctArr.length > 0.75 * 10) {
        resultMsg.textContent = "Riktigt bra jobbat."
        resultMsg.style.color = "green"
        totalCorrectAnswers.style.color = "green"
    }else if (correctArr.length < 0.75 * 10 && correctArr.length >= 0.5 * 10){
        resultMsg.textContent = "Bra"
        resultMsg.style.color = "orange"
        totalCorrectAnswers.style.color = "orange"
    } else if (correctArr.length < 0.5 * 10){
        resultMsg.textContent = "OBS! Underkänt. Försök igen."
        resultMsg.style.color = "red"
        totalCorrectAnswers.style.color = "red"
    }
    restartBtn.style.display = "block";
}

nextQuestionBtn.addEventListener("click", mainFunction)
resultBtn.addEventListener("click", () => {
    quizQuestions.style.display = "none";
    nextQuestionBtn.style.display = "none";
    resultBtn.style.display = "none";
    questionNum.style.display = "none";
    secondTitle.style.display = "none";
    result()
});

const changeModeBtn = document.querySelector(".dark-btn")
const mainContainer = document.querySelector(".container")

function changeMode(){
    mainContainer.classList.toggle("dark-mode")
}
changeModeBtn.addEventListener("click", changeMode)

const restartBtn = document.querySelector("#restart-btn")

function restart(){
    resultMsg.style.display = "none";
    totalCorrectAnswers.style.display = "none";
    restartBtn.style.display = "none";
    quizQuestions.style.display = "block";
    nextQuestionBtn.style.display = "block";
    questionNum.style.display = "block";
    secondTitle.style.display = "block";
    optionsContainer.innerHTML ="";
    currentQuestion = 0;
    questionNum.textContent = "Question " + (currentQuestion + 1) + "/ 10";
    questionText.textContent = questions[currentQuestion].text
    chosenInputCount = 0;
    correctArr = [];
    setting()
    if(mainContainer.classList.contains("dark-mode")){
        changeMode()
    }
}
restartBtn.addEventListener("click", restart)
    
