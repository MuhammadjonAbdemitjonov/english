import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Brain, RefreshCw, Zap, Trophy } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface WordPair {
  word: string;
  definition: string;
  id: number;
}

const wordPairs: WordPair[] = [
  { word: 'Abundant', definition: 'Existing in large quantities', id: 1 },
  { word: 'Benevolent', definition: 'Kind and generous', id: 2 },
  { word: 'Eloquent', definition: 'Fluent and persuasive in speaking', id: 3 },
  { word: 'Meticulous', definition: 'Showing great attention to detail', id: 4 },
  { word: 'Resilient', definition: 'Able to recover quickly', id: 5 },
  { word: 'Vivid', definition: 'Producing clear images in mind', id: 6 },
];

type Card = { content: string; type: 'word' | 'definition'; pairId: number; id: string };

export function VocabularyMode() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameStarted && matched.length < wordPairs.length) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, matched.length]);

  const initializeGame = () => {
    const gameCards: Card[] = [];
    wordPairs.forEach((pair) => {
      gameCards.push({
        content: pair.word,
        type: 'word',
        pairId: pair.id,
        id: `word-${pair.id}`,
      });
      gameCards.push({
        content: pair.definition,
        type: 'definition',
        pairId: pair.id,
        id: `def-${pair.id}`,
      });
    });
    setCards(shuffleArray(gameCards));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTimer(0);
    setGameStarted(true);
  };

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleCardClick = (cardId: string) => {
    if (
      isChecking ||
      flipped.includes(cardId) ||
      matched.includes(cards.find((c) => c.id === cardId)!.pairId)
    ) {
      return;
    }

    const newFlipped = [...flipped, cardId];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves(moves + 1);

      const [first, second] = newFlipped.map((id) => cards.find((c) => c.id === id)!);

      if (first.pairId === second.pairId) {
        setTimeout(() => {
          setMatched([...matched, first.pairId]);
          setFlipped([]);
          setIsChecking(false);
          toast.success('Perfect match! 🎉');
        }, 600);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setIsChecking(false);
          toast.error('Not a match. Try again!');
        }, 1000);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isGameComplete = matched.length === wordPairs.length;

  return (
    <div className="max-w-5xl mx-auto">
      <Card className="p-6 mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-yellow-600" />
            <span className="text-gray-700">Find the Pair - Vocabulary Match</span>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary">
              <Zap className="w-3 h-3 mr-1" />
              Moves: {moves}
            </Badge>
            <Badge variant="secondary">⏱️ {formatTime(timer)}</Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={initializeGame}
              className="border-yellow-300"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {isGameComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="p-6 mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 text-center">
            <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
            <h3 className="mb-2">Congratulations! 🎊</h3>
            <p className="text-gray-600">
              You completed the game in {moves} moves and {formatTime(timer)}!
            </p>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(card.id);
          const isMatched = matched.includes(card.pairId);

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              whileHover={{ scale: isMatched ? 1 : 1.05 }}
              className="aspect-square"
            >
              <div
                onClick={() => handleCardClick(card.id)}
                className={`w-full h-full cursor-pointer perspective-1000 ${
                  isMatched ? 'pointer-events-none' : ''
                }`}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                    isFlipped || isMatched ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Back of card */}
                  <div className="absolute w-full h-full backface-hidden">
                    <Card className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 border-0">
                      <Brain className="w-8 h-8 text-white" />
                    </Card>
                  </div>

                  {/* Front of card */}
                  <div className="absolute w-full h-full backface-hidden rotate-y-180">
                    <Card
                      className={`w-full h-full flex items-center justify-center p-3 text-center ${
                        isMatched
                          ? 'bg-green-100 border-green-400'
                          : card.type === 'word'
                          ? 'bg-yellow-50 border-yellow-300'
                          : 'bg-blue-50 border-blue-300'
                      }`}
                    >
                      <p className="text-sm leading-tight">
                        {card.content}
                      </p>
                    </Card>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <Card className="p-6 mt-6 bg-blue-50 border-blue-200">
        <h3 className="mb-3">How to Play</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>• Click on cards to reveal words and their definitions</li>
          <li>• Match each word with its correct definition</li>
          <li>• Try to complete the game in as few moves as possible!</li>
        </ul>
      </Card>
    </div>
  );
}
