import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Mic, MicOff, Volume2, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Phrase {
  id: number;
  text: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
}

const phrases: Phrase[] = [
  {
    id: 1,
    text: 'Hello, how are you today?',
    difficulty: 'Easy',
    category: 'Greetings',
  },
  {
    id: 2,
    text: 'The weather is beautiful this morning.',
    difficulty: 'Easy',
    category: 'Small Talk',
  },
  {
    id: 3,
    text: 'I would like to make a reservation for dinner.',
    difficulty: 'Medium',
    category: 'Dining',
  },
  {
    id: 4,
    text: 'Could you please help me with this problem?',
    difficulty: 'Medium',
    category: 'Requests',
  },
  {
    id: 5,
    text: 'The implementation of sustainable practices requires comprehensive planning.',
    difficulty: 'Hard',
    category: 'Business',
  },
];

export function SpeakingMode() {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [accuracy, setAccuracy] = useState<number | null>(null);

  const phrase = phrases[currentPhrase];

  const handlePlayPhrase = () => {
    const utterance = new SpeechSynthesisUtterance(phrase.text);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
    toast.success('Listen carefully and repeat!');
  };

  const handleStartRecording = () => {
    // Check if browser supports Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast.error('Speech recognition is not supported in your browser. Please try Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    setIsRecording(true);
    setTranscript('');
    setAccuracy(null);

    recognition.onresult = (event: any) => {
      const spokenText = event.results[0][0].transcript;
      setTranscript(spokenText);
      
      // Calculate simple accuracy based on word matching
      const originalWords = phrase.text.toLowerCase().split(' ');
      const spokenWords = spokenText.toLowerCase().split(' ');
      const matchingWords = spokenWords.filter(word => 
        originalWords.some(original => original.includes(word) || word.includes(original))
      );
      const accuracyPercentage = Math.round((matchingWords.length / originalWords.length) * 100);
      setAccuracy(Math.min(accuracyPercentage, 100));
      setHasRecorded(true);
      
      if (accuracyPercentage >= 80) {
        toast.success('Excellent pronunciation! 🎉');
      } else if (accuracyPercentage >= 60) {
        toast.success('Good job! Keep practicing! 👍');
      } else {
        toast.error('Try again! You can do better! 💪');
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      toast.error('Could not capture audio. Please try again.');
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
    toast.success('Recording... Start speaking now!');
  };

  const handleStopRecording = () => {
    speechSynthesis.cancel();
    setIsRecording(false);
  };

  const handleNext = () => {
    if (currentPhrase < phrases.length - 1) {
      setCurrentPhrase(currentPhrase + 1);
      setHasRecorded(false);
      setTranscript('');
      setAccuracy(null);
    } else {
      toast.success('Great work! You completed all phrases! 🎊');
      setCurrentPhrase(0);
      setHasRecorded(false);
      setTranscript('');
      setAccuracy(null);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Hard':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="p-6 mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Mic className="w-5 h-5 text-green-600" />
            <span className="text-gray-700">Speaking Practice</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              Phrase {currentPhrase + 1} / {phrases.length}
            </Badge>
            <Badge className={getDifficultyColor(phrase.difficulty)}>
              {phrase.difficulty}
            </Badge>
          </div>
        </div>
      </Card>

      <motion.div
        key={currentPhrase}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="p-8 mb-6">
          <div className="text-center mb-6">
            <Badge variant="outline" className="mb-4">
              {phrase.category}
            </Badge>
            <h2 className="mb-6 text-gray-900">{phrase.text}</h2>
          </div>

          {/* Listen Button */}
          <div className="mb-6">
            <Button
              onClick={handlePlayPhrase}
              variant="outline"
              className="w-full border-green-300 hover:bg-green-50"
            >
              <Volume2 className="w-4 h-4 mr-2" />
              Listen to Pronunciation
            </Button>
          </div>

          {/* Recording Section */}
          <div className="mb-6 p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg text-center">
            <div className="mb-4">
              {isRecording ? (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto"
                >
                  <Mic className="w-10 h-10 text-white" />
                </motion.div>
              ) : (
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                  <Mic className="w-10 h-10 text-white" />
                </div>
              )}
            </div>
            <p className="text-gray-700 mb-4">
              {isRecording ? 'Recording... Speak now!' : 'Click to start recording'}
            </p>
            <Button
              onClick={isRecording ? handleStopRecording : handleStartRecording}
              className={`${
                isRecording
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-gradient-to-r from-green-500 to-green-600'
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="w-4 h-4 mr-2" />
                  Stop Recording
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4 mr-2" />
                  Start Recording
                </>
              )}
            </Button>
          </div>

          {/* Results */}
          {hasRecorded && accuracy !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6 bg-blue-50 border-blue-200 mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h4 className="mb-2">Your Speech:</h4>
                    <p className="text-gray-700 italic">"{transcript}"</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">Accuracy Score:</span>
                    <Badge
                      className={
                        accuracy >= 80
                          ? 'bg-green-100 text-green-700'
                          : accuracy >= 60
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }
                    >
                      {accuracy}%
                    </Badge>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${accuracy}%` }}
                      transition={{ duration: 0.5 }}
                      className={`h-full ${
                        accuracy >= 80
                          ? 'bg-green-500'
                          : accuracy >= 60
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                    />
                  </div>
                </div>
              </Card>

              <Button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-green-500 to-green-600"
              >
                {currentPhrase < phrases.length - 1 ? 'Next Phrase' : 'Start Over'}
              </Button>
            </motion.div>
          )}
        </Card>

        <Card className="p-6 bg-yellow-50 border-yellow-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="mb-2">Tips for Better Results:</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Speak clearly and at a moderate pace</li>
                <li>• Use Chrome or Edge browser for best results</li>
                <li>• Ensure your microphone is working properly</li>
                <li>• Practice in a quiet environment</li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
