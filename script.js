// Utils
function randint(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

let signs = ['+', '-', '*', '/'];

function getRandomSign() {
  return signs[randint(0, 3)];
}

function shuffle(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

// DOM
let container_main = document.querySelector('.main');
let container_start = document.querySelector('.start');
let container_start_h3 = container_start.querySelector('h3');
let question_field = document.querySelector('.question');
let answer_buttons = document.querySelectorAll('.answer');
let start_button = document.querySelector('.start-btn');

class Question {
  constructor() {
    let a = randint(1, 30);
    let b = randint(1, 30);
    let sign = getRandomSign();
    this.question = `${a} ${sign} ${b}`;

    if (sign === '+') this.correct = a + b;
    else if (sign === '-') this.correct = a - b;
    else if (sign === '*') this.correct = a * b;
    else {
      let res = a / b;
      if (a % b === 0) this.correct = res;
      else this.correct = +res.toFixed(2);
    }

    // Generate answers
    this.answers = [
      randint(this.correct - 10, this.correct - 1),
      this.correct,
      randint(this.correct + 1, this.correct + 10),
      randint(this.correct - 10, this.correct - 1),
      randint(this.correct + 1, this.correct + 10)
    ];
    shuffle(this.answers);
  }

  display() {
    question_field.textContent = this.question;
    for (let i = 0; i < answer_buttons.length; i++) {
      answer_buttons[i].textContent = this.answers[i];
      answer_buttons[i].style.background = '#fff';
    }
  }
}

// Game state
let current_question;
let correct_answers_given = 0;
let total_answers_given = 0;

// Start game
start_button.addEventListener('click', function() {
  container_main.style.display = 'flex';
  container_start.style.display = 'none';

  correct_answers_given = 0;
  total_answers_given = 0;

  current_question = new Question();
  current_question.display();

  setTimeout(function() {
    container_main.style.display = 'none';
    container_start.style.display = 'flex';
    let accuracy = total_answers_given > 0 ? Math.round(correct_answers_given * 100 / total_answers_given) : 0;
    container_start_h3.textContent = `You gave ${correct_answers_given} correct answers out of ${total_answers_given}. Accuracy is ${accuracy}%.`;
  }, 10000);
});

// Answer clicks
for (let i = 0; i < answer_buttons.length; i++) {
  answer_buttons[i].addEventListener('click', function() {
    let chosen = Number(answer_buttons[i].textContent);
    let correctVal = Number(current_question.correct);
    let isCorrect = Math.abs(chosen - correctVal) < 0.01;

    if (isCorrect) {
      correct_answers_given++;
      answer_buttons[i].style.backgroundColor = '#00FF00';
    } else {
      answer_buttons[i].style.backgroundColor = '#FF0000';
    }
    total_answers_given++;

    // Animate trở lại trắng
    anime({
      targets: answer_buttons[i],
      backgroundColor: '#FFFFFF',
      duration: 600,
      delay: 200,
      easing: 'linear'
    });

    // Tạo câu hỏi mới sau khi animation xong
    setTimeout(() => {
      current_question = new Question();
      current_question.display();
    }, 800);
  });
}

