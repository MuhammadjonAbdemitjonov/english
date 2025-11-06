import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import {
  BookOpen,
  Brain,
  Headphones,
  Mic,
  Play,
  CheckCircle2,
  XCircle,
  Volume2,
} from 'lucide-react';
import { GrammarMode } from './modes/GrammarMode';
import { VocabularyMode } from './modes/VocabularyMode';
import { ListeningMode } from './modes/ListeningMode';
import { SpeakingMode } from './modes/SpeakingMode';

type Mode = 'grammar' | 'vocabulary' | 'listening' | 'speaking' | null;

export function ModesPage() {
  const [selectedMode, setSelectedMode] = useState<Mode>(null);

  const modes = [
    {
      id: 'grammar' as Mode,
      icon: BookOpen,
      title: 'Grammar Mode',
      description: 'Master English grammar through interactive quizzes and sentence-building exercises',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      exercises: 45,
      difficulty: 'Beginner to Advanced',
    },
    {
      id: 'vocabulary' as Mode,
      icon: Brain,
      title: 'Vocabulary Mode',
      description: 'Expand your word bank with fun games like Word Race and Find the Pair',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      exercises: 60,
      difficulty: 'All Levels',
    },
    {
      id: 'listening' as Mode,
      icon: Headphones,
      title: 'Listening Mode',
      description: 'Improve comprehension with audio clips and real-world conversations',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      exercises: 35,
      difficulty: 'Intermediate',
    },
    {
      id: 'speaking' as Mode,
      icon: Mic,
      title: 'Speaking Practice',
      description: 'Perfect your pronunciation with AI-powered speech recognition',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      exercises: 25,
      difficulty: 'All Levels',
    },
  ];

  if (selectedMode) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="outline" 
          onClick={() => setSelectedMode(null)}
          className="mb-6"
        >
          ← Back to Modes
        </Button>
        {selectedMode === 'grammar' && <GrammarMode />}
        {selectedMode === 'vocabulary' && <VocabularyMode />}
        {selectedMode === 'listening' && <ListeningMode />}
        {selectedMode === 'speaking' && <SpeakingMode />}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Choose Your Learning Mode
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Select a mode to start practicing. Each mode is designed to target specific English skills 
          and help you improve step by step.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {modes.map((mode, index) => (
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className={`p-6 h-full hover:shadow-xl transition-all cursor-pointer ${mode.borderColor} border-2`}>
              <div className="flex items-start gap-4 mb-4">
                <div className={`bg-gradient-to-br ${mode.color} p-3 rounded-xl flex-shrink-0`}>
                  <mode.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2">{mode.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{mode.description}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Exercises Available</span>
                  <Badge variant="secondary">{mode.exercises}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Difficulty</span>
                  <span className="text-gray-900">{mode.difficulty}</span>
                </div>
              </div>

              <Button 
                className={`w-full bg-gradient-to-r ${mode.color} hover:opacity-90`}
                onClick={() => setSelectedMode(mode.id)}
              >
                <Play className="w-4 h-4 mr-2" />
                Start Practice
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12"
      >
        <Card className="p-8 max-w-3xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <h3 className="text-center mb-6">Your Progress Overview</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-blue-600 mb-1">24</div>
              <div className="text-gray-600 text-sm">Quizzes Completed</div>
            </div>
            <div className="text-center">
              <div className="text-green-600 mb-1">85%</div>
              <div className="text-gray-600 text-sm">Average Score</div>
            </div>
            <div className="text-center">
              <div className="text-purple-600 mb-1">12</div>
              <div className="text-gray-600 text-sm">Day Streak</div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
