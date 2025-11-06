import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { CheckCircle2, XCircle, BookOpen, RefreshCw } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: 'She ___ to the store every morning.',
    options: ['go', 'goes', 'going', 'gone'],
    correct: 1,
    explanation: 'Use "goes" for third person singular (he, she, it) in present simple tense.',
  },
  {
    id: 2,
    question: 'They ___ playing football when it started raining.',
    options: ['is', 'are', 'was', 'were'],
    correct: 3,
    explanation: 'Use "were" with plural subjects (they) in past continuous tense.',
  },
  {
    id: 3,
    question: 'I have ___ seen that movie before.',
    options: ['never', 'ever', 'already', 'yet'],
    correct: 0,
    explanation: '"Never" is used in affirmative sentences to express that something has not happened.',
  },
  {
    id: 4,
    question: 'If I ___ rich, I would travel the world.',
    options: ['am', 'was', 'were', 'be'],
    correct: 2,
    explanation: 'Use "were" for all subjects in second conditional (hypothetical present/future).',
  },
  {
    id: 5,
    question: 'The book ___ by millions of people.',
    options: ['read', 'reads', 'was read', 'has read'],
    correct: 2,
    explanation: 'Use passive voice "was read" when the subject receives the action.',
  },
];

export function GrammarMode() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) {
      toast.error('Please select an answer!');
      return;
    }

    setAnswered(true);
    const isCorrect = selectedAnswer === questions[currentQuestion].correct;
    
    if (isCorrect) {
      setScore(score + 1);
      toast.success('Correct! Well done! 🎉');
    } else {
      toast.error('Incorrect. Keep learning! 💪');
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResults) {
    const percentage = (score / questions.length) * 100;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="p-8 max-w-2xl mx-auto text-center">
          <div className="mb-6">
            {percentage >= 80 ? (
              <div className="text-6xl mb-4">🏆</div>
            ) : percentage >= 60 ? (
              <div className="text-6xl mb-4">⭐</div>
            ) : (
              <div className="text-6xl mb-4">📚</div>
            )}
          </div>
          <h2 className="mb-4">Quiz Complete!</h2>
          <div className="text-gray-900 mb-2">
            Your Score: {score} / {questions.length}
          </div>
          <div className="text-gray-600 mb-6">
            {percentage >= 80 ? 'Excellent work!' : percentage >= 60 ? 'Good job!' : 'Keep practicing!'}
          </div>
          <div className="mb-8">
            <Progress value={percentage} className="h-3" />
            <p className="text-sm text-gray-600 mt-2">{percentage.toFixed(0)}% Correct</p>
          </div>
          <Button onClick={handleRestart} className="bg-gradient-to-r from-blue-500 to-blue-600">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </Card>
      </motion.div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">Grammar Quiz</span>
          </div>
          <Badge variant="secondary">
            Question {currentQuestion + 1} / {questions.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </Card>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="p-8">
          <h3 className="mb-6">{question.question}</h3>
          
          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correct;
              const showCorrect = answered && isCorrect;
              const showIncorrect = answered && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={answered}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  } ${answered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={showCorrect ? 'text-green-700' : showIncorrect ? 'text-red-700' : ''}>
                      {option}
                    </span>
                    {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                    {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-blue-50 rounded-lg mb-6 border border-blue-200"
            >
              <p className="text-sm text-gray-700">
                <strong>Explanation:</strong> {question.explanation}
              </p>
            </motion.div>
          )}

          <div className="flex gap-3">
            {!answered ? (
              <Button 
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600"
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </Button>
            ) : (
              <Button 
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
              </Button>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
