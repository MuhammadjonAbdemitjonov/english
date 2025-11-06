import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Headphones, Volume2, CheckCircle2, XCircle, RefreshCw, Play } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ListeningQuestion {
  id: number;
  audioText: string;
  question: string;
  options: string[];
  correct: number;
}

const questions: ListeningQuestion[] = [
  {
    id: 1,
    audioText: 'The weather forecast says it will rain heavily tomorrow afternoon.',
    question: 'When will it rain heavily?',
    options: ['This morning', 'Tomorrow afternoon', 'Tonight', 'Next week'],
    correct: 1,
  },
  {
    id: 2,
    audioText: 'Please remember to bring your passport and boarding pass to the airport.',
    question: 'What should you bring to the airport?',
    options: [
      'Luggage only',
      'Passport and boarding pass',
      'Money and credit card',
      'Just your ID',
    ],
    correct: 1,
  },
  {
    id: 3,
    audioText: 'The library opens at 9 AM and closes at 6 PM on weekdays.',
    question: 'What time does the library close on weekdays?',
    options: ['5 PM', '6 PM', '7 PM', '8 PM'],
    correct: 1,
  },
  {
    id: 4,
    audioText: 'To make a reservation, please call us at least 24 hours in advance.',
    question: 'How early should you call for a reservation?',
    options: ['12 hours', '24 hours', '48 hours', '1 week'],
    correct: 1,
  },
];

export function ListeningMode() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayAudio = () => {
    setIsPlaying(true);
    const text = questions[currentQuestion].audioText;
    
    // Text-to-speech simulation
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.lang = 'en-US';
    
    utterance.onend = () => {
      setIsPlaying(false);
    };
    
    speechSynthesis.speak(utterance);
    toast.success('Playing audio...');
  };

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
      toast.success('Correct! Great listening! 🎉');
    } else {
      toast.error('Incorrect. Listen again! 👂');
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
            {percentage >= 75 ? (
              <div className="text-6xl mb-4">🎧</div>
            ) : percentage >= 50 ? (
              <div className="text-6xl mb-4">⭐</div>
            ) : (
              <div className="text-6xl mb-4">📻</div>
            )}
          </div>
          <h2 className="mb-4">Listening Practice Complete!</h2>
          <div className="text-gray-900 mb-2">
            Your Score: {score} / {questions.length}
          </div>
          <div className="text-gray-600 mb-6">
            {percentage >= 75
              ? 'Excellent listening skills!'
              : percentage >= 50
              ? 'Good work! Keep practicing!'
              : 'Keep listening and improving!'}
          </div>
          <div className="mb-8">
            <Progress value={percentage} className="h-3" />
            <p className="text-sm text-gray-600 mt-2">{percentage.toFixed(0)}% Correct</p>
          </div>
          <Button onClick={handleRestart} className="bg-gradient-to-r from-purple-500 to-purple-600">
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
      <Card className="p-6 mb-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Headphones className="w-5 h-5 text-purple-600" />
            <span className="text-gray-700">Listening Comprehension</span>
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
          {/* Audio Player */}
          <div className="mb-8 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg text-center">
            <Headphones className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <p className="text-gray-700 mb-4">Listen carefully to the audio clip</p>
            <Button
              onClick={handlePlayAudio}
              disabled={isPlaying}
              className="bg-gradient-to-r from-purple-500 to-purple-600"
            >
              {isPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 mr-2 animate-pulse" />
                  Playing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Play Audio
                </>
              )}
            </Button>
          </div>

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
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 bg-white'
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
              className="p-4 bg-purple-50 rounded-lg mb-6 border border-purple-200"
            >
              <p className="text-sm text-gray-700">
                <strong>Audio text:</strong> "{question.audioText}"
              </p>
            </motion.div>
          )}

          <div className="flex gap-3">
            {!answered ? (
              <Button 
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600"
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </Button>
            ) : (
              <Button 
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600"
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
