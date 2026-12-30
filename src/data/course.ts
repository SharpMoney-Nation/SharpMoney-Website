// The free course. The lessons with a video are ready; the rest say "Coming soon".
export interface Question {
  question: string;
  options: string[];
  /** Place of the right answer in options. */
  correct: number;
}
export interface Lesson {
  title: string;
  length: string;
  video: string;
  quiz: Question[];
}

const READY: Lesson[] = [
  {
    title: 'How the Academy works',
    length: '2 min',
    video: 'https://github.com/closingdime-tech/SharpMoney-Website/releases/download/Course-Videos/Before.Course.mp4',
    quiz: [],
  },
  {
    title: 'Course introduction',
    length: '3 min',
    video: 'https://github.com/closingdime-tech/SharpMoney-Website/releases/download/Course-Videos/SharpMoney.Free.Course.1.1.mp4',
    quiz: [
      {
        question: 'According to Robbie, what percentage of people who watch this course will likely NOT become profitable sports bettors?',
        options: ['25%', 'More than 50%', '75%', '90%'],
        correct: 1,
      },
      {
        question: 'Robbie says anyone can be a profitable sports bettor as long as they are:',
        options: ['Betting on the right sports', 'Committed to the process', 'Already wealthy', 'Watching sports every day'],
        correct: 1,
      },
      {
        question: 'Which of these is NOT a reason Robbie says people fail at profitable sports betting?',
        options: ["It's too much effort", "They don't understand the math", "They think it's boring", "They don't have enough money to start"],
        correct: 3,
      },
      {
        question: "What was Robbie's original sports betting income goal before realizing its full potential?",
        options: ['$2,000–$3,000 per month', '$200–$300 per month', '$50–$100 per month', '$1,000 per month'],
        correct: 1,
      },
      {
        question: 'After completing this course, Robbie says you will be ____ compared to 99% of other sports bettors.',
        options: ['Richer', 'More educated', 'More disciplined', 'Faster at placing bets'],
        correct: 1,
      },
    ],
  },
  {
    title: 'Meet Robbie',
    length: '11 min',
    video: 'https://github.com/closingdime-tech/SharpMoney-Website/releases/download/Course-Videos/SharpMoney.Course.1.2.mp4',
    quiz: [
      {
        question: 'How much money did Robbie start his sports betting journey with?',
        options: ['$500', '$1,000', '$2,000', '$10,000'],
        correct: 2,
      },
      {
        question: 'Why did Robbie start a YouTube channel about one year into his sports betting journey?',
        options: [
          'To sell a course',
          'He was getting limited by sportsbooks and wanted to stay involved in the community',
          'His friends told him to',
          'To get sponsored by sportsbooks',
        ],
        correct: 1,
      },
      {
        question: 'How much profit did Robbie make in his first year of sports betting?',
        options: ['About $5,000', 'About $15,000', 'About $30,000', 'About $55,000'],
        correct: 2,
      },
      {
        question: "What is true about Robbie's personal situation while making money sports betting?",
        options: [
          'He does it full-time with no other job',
          'He works full-time, has a part-time job, and has two kids under three',
          "He's a retired math teacher",
          "He's a college student",
        ],
        correct: 1,
      },
      {
        question: 'Why did Robbie originally start looking into profitable sports betting?',
        options: [
          'He wanted to get rich quick',
          "He didn't want to lose money over a lifetime of sports betting",
          'A friend dared him',
          'He lost a big bet and wanted revenge',
        ],
        correct: 1,
      },
    ],
  },
  {
    title: 'The sports betting industry',
    length: '20 min',
    video: 'https://github.com/closingdime-tech/SharpMoney-Website/releases/download/Course-Videos/SharpMoney.Course.1.3.mp4',
    quiz: [
      {
        question: 'In 2023, how much money was wagered on sports betting in the United States?',
        options: ['$50 billion', '$73 billion', '$93 billion', '$120 billion'],
        correct: 2,
      },
      {
        question: 'What percentage ROI are sportsbooks making on same game parlays?',
        options: ['5%', '9%', '13%', '18%'],
        correct: 3,
      },
      {
        question: 'For every $100 bet in 2023, how much was the average bettor expected to lose?',
        options: ['$3', '$5', '$9', '$15'],
        correct: 2,
      },
      {
        question: 'Why does Robbie say knowing sports well does NOT make you a good sports bettor?',
        options: [
          'Sports knowledge is irrelevant to betting odds and price sensitivity',
          'Only mathematicians can bet profitably',
          'You need to play the sport professionally first',
          'Sports analysts always pick winners',
        ],
        correct: 0,
      },
      {
        question: 'Why does Robbie say celebrity-endorsed parlays on sportsbooks are bad bets?',
        options: [
          'Celebrities are unlucky',
          'The sportsbook puts their face on terrible bets because more people will take them',
          "They're always for the wrong sport",
          'The odds are always even money',
        ],
        correct: 1,
      },
    ],
  },
];
const ready = (title: string): Lesson => READY.find((l) => l.title === title)!;
const soon = (title: string): Lesson => ({ title, length: '', video: '', quiz: [] });

export const COURSE: { chapter: string; lessons: Lesson[] }[] = [
  { chapter: 'Start', lessons: [ready('How the Academy works')] },
  { chapter: 'The basics of betting', lessons: [ready('Course introduction'), ready('Meet Robbie'), ready('The sports betting industry')] },
  { chapter: 'The math', lessons: ['What is +EV betting?', 'Understanding the vig', 'Implied win probability', 'No-vig fair odds'].map(soon) },
  { chapter: 'Strategy', lessons: ['Expected value', 'Bankroll and units'].map(soon) },
  { chapter: 'Using SharpMoney', lessons: ['+EV tool tutorial', '+EV strategies and line movement'].map(soon) },
];
