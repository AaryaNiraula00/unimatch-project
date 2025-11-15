'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Question {
  id: number;
  question: string;
  options: string[];
  key: string;
  multiSelect?: boolean;
}

//create list of questions (no hardcoding :))
const questions: Question[] = [
  {
    id: 1,
    question: "What academic or career organization(s) pertain to you?",
    key: "academicInterest",
    multiSelect: true,
    options: [
      "Engineering",
      "Natural Science and Math",
      "Arts and Humanities",
      "Business and Finance",
      "Social Sciences"
    ]
  },
  {
    id: 2,
    question: "Do you prefer social or professional focused organizations?",
    key: "focusType",
    options: [
      "Social - Fun events and making friends",
      "Professional - Career development and networking",
      "Balanced - Mix of both",
      "Academic - Learning and education focused"
    ]
  },
  {
    id: 3,
    question: "What size of organization do you prefer?",
    key: "sizePreference",
    options: [
      "Small (10-30 members) - Intimate and close-knit",
      "Medium (30-100 members) - Good balance",
      "Large (100+ members) - Lots of opportunities",
      "No preference"
    ]
  },
  {
    id: 4,
    question: "What are your specific interests?",
    key: "specificInterests",
    multiSelect: true,
    options: [
      "Technology and Innovation",
      "Sports and Fitness",
      "Arts and Music",
      "Community Service and Volunteering",
      "Entrepreneurship and Business",
      "Cultural and Identity Groups"
    ]
  },
  {
    id: 5,
    question: "When do you prefer to attend events?",
    key: "meetingTime",
    options: [
      "Weekday Evenings",
      "Weekday Afternoons",
      "Weekends",
      "Flexible - Any time works"
    ]
  }
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});

  const handleAnswer = (option: string) => {
    const questionKey = questions[currentQuestion].key;
    const isMultiSelect = questions[currentQuestion].multiSelect;

    if (isMultiSelect) {
      //multi-select qs
      const currentAnswers = (answers[questionKey] as string[]) || [];
      if (currentAnswers.includes(option)) {
        //remove if already selected
        setAnswers({
          ...answers,
          [questionKey]: currentAnswers.filter(a => a !== option)
        });
      } else {
        //add to selections
        setAnswers({
          ...answers,
          [questionKey]: [...currentAnswers, option]
        });
      }
    } else {
      // Handle single select
      setAnswers({ ...answers, [questionKey]: option });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      //if quiz complete & user presses next: navigate to recommendations with answers
      localStorage.setItem('quizAnswers', JSON.stringify(answers));
      router.push('/recommendations');
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const currentQuestionData = questions[currentQuestion];
  const currentAnswer = answers[currentQuestionData.key];
  const isMultiSelect = currentQuestionData.multiSelect;
  
  //check if question is answered (for enabling Next button)
  const isAnswered = isMultiSelect 
    ? (currentAnswer as string[] || []).length > 0 
    : !!currentAnswer;

  //Helper to check if option is selected
  const isOptionSelected = (option: string) => {
    if (isMultiSelect) {
      return ((currentAnswer as string[]) || []).includes(option);
    }
    return currentAnswer === option;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/*navbar components*/}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-3xl font-bold tracking-tight">
              UniMatch
            </Link>

            <div className="flex items-center gap-6">
              <Link 
                href="/" 
                className="px-6 py-2 rounded-full bg-gray-200 text-black font-medium hover:bg-gray-300 transition"
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="px-6 py-2 text-black font-medium hover:text-gray-600 transition"
              >
                About
              </Link>
              <Link 
                href="/quiz" 
                className="px-8 py-2 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition"
              >
                Join Us
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Quiz Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Preferences Quiz</h1>
          <p className="text-xl text-gray-700">
            Personalize your taste and goals before our recommendation:
          </p>
        </div>

        {/* Progress */}
        <div className="text-center mb-8">
          <p className="text-gray-400 text-lg">
            Question {currentQuestion + 1} of {questions.length}:
          </p>
        </div>

        {/* Question */}
        <div className="mb-12">
          <h2 className="text-3xl text-gray-500 text-center mb-4">
            {currentQuestionData.question}
          </h2>
          
          {isMultiSelect && (
            <p className="text-center text-gray-400 mb-8 text-sm">
              (Select all that apply)
            </p>
          )}

          {/* Options */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {/*maps each answer component to a button (no hardcode!)*/}
            {currentQuestionData.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`w-full px-8 py-4 rounded-full text-lg font-medium transition ${
                  isOptionSelected(option)
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-gray-100 border-2 border-gray-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/*handles next & back buttons*/}
        <div className="flex justify-between max-w-3xl mx-auto mt-16">
          <button
            onClick={handleBack}
            disabled={currentQuestion === 0}
            className={`px-8 py-3 rounded-full font-medium transition ${
              currentQuestion === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-300 text-black hover:bg-gray-400'
            }`}
          >
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className={`px-8 py-3 rounded-full font-medium transition ${
              !isAnswered
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gray-300 text-black hover:bg-gray-400'
            }`}
          >
            {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </main>
    </div>
  );
}