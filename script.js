const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const facts = [
  'Climate justice means protecting people most affected by climate change, not just lowering emissions.',
  'Youth-led climate strikes have taken place in thousands of cities around the world.',
  'Local action matters because schools, cities, and communities can cut pollution and build resilience.',
  'Climate solutions can create cleaner air, healthier neighborhoods, and green jobs.'
];
let factIndex = 0;
const factButton = document.querySelector('#fact-button');
const rotatingFact = document.querySelector('#rotating-fact');
factButton.addEventListener('click', () => {
  factIndex = (factIndex + 1) % facts.length;
  rotatingFact.textContent = facts[factIndex];
});

const questions = [
  {
    q: 'What kind of action sounds most like you?',
    options: [
      { text: 'Organizing events with friends', type: 'organizer' },
      { text: 'Making posters, videos, or posts', type: 'storyteller' },
      { text: 'Researching policies and solutions', type: 'advocate' }
    ]
  },
  {
    q: 'Which problem do you most want to work on?',
    options: [
      { text: 'Getting more people involved', type: 'organizer' },
      { text: 'Changing hearts and minds', type: 'storyteller' },
      { text: 'Changing laws and school rules', type: 'advocate' }
    ]
  },
  {
    q: 'Pick your superpower.',
    options: [
      { text: 'Team building', type: 'organizer' },
      { text: 'Creative communication', type: 'storyteller' },
      { text: 'Speaking up to leaders', type: 'advocate' }
    ]
  }
];
const results = {
  organizer: 'You are a Movement Organizer. Start a club, plan a cleanup, or coordinate a climate awareness day.',
  storyteller: 'You are a Climate Storyteller. Use art, social media, speeches, or videos to make climate justice personal.',
  advocate: 'You are a Policy Advocate. Write representatives, speak at school board meetings, and push for science-based action.'
};
let currentQuestion = 0;
const scores = { organizer: 0, storyteller: 0, advocate: 0 };
const quizQuestion = document.querySelector('#quiz-question');
const quizOptions = document.querySelector('#quiz-options');
const quizResult = document.querySelector('#quiz-result');
const restartQuiz = document.querySelector('#restart-quiz');

function renderQuestion() {
  quizResult.textContent = '';
  const item = questions[currentQuestion];
  quizQuestion.textContent = item.q;
  quizOptions.innerHTML = '';
  item.options.forEach((option) => {
    const button = document.createElement('button');
    button.textContent = option.text;
    button.addEventListener('click', () => {
      scores[option.type] += 1;
      currentQuestion += 1;
      if (currentQuestion < questions.length) renderQuestion();
      else showResult();
    });
    quizOptions.appendChild(button);
  });
}

function showResult() {
  quizQuestion.textContent = 'Your activism style is ready!';
  quizOptions.innerHTML = '';
  const topType = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  quizResult.textContent = results[topType];
}

restartQuiz.addEventListener('click', () => {
  currentQuestion = 0;
  Object.keys(scores).forEach((key) => scores[key] = 0);
  renderQuestion();
});
renderQuestion();

const pledgeName = document.querySelector('#pledge-name');
const pledgeAction = document.querySelector('#pledge-action');
const makePledge = document.querySelector('#make-pledge');
const pledgeOutput = document.querySelector('#pledge-output');
makePledge.addEventListener('click', () => {
  const name = pledgeName.value.trim() || 'I';
  pledgeOutput.textContent = `${name} pledge${name === 'I' ? '' : 's'} to ${pledgeAction.value} and help build a fair, healthy, climate-safe future.`;
});

const checks = document.querySelectorAll('.impact-check');
const impactBar = document.querySelector('#impact-bar');
const impactCount = document.querySelector('#impact-count');
function updateProgress() {
  const total = checks.length;
  const done = [...checks].filter((check) => check.checked).length;
  impactCount.textContent = done;
  impactBar.style.width = `${(done / total) * 100}%`;
}
checks.forEach((check) => check.addEventListener('change', updateProgress));

const flipCards = document.querySelectorAll('.flip-card');
flipCards.forEach((card) => card.addEventListener('click', () => card.classList.toggle('flipped')));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
