import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { 
  BookOpen, 
  Headphones, 
  Mic, 
  Trophy, 
  Zap, 
  Users,
  Star,
  ArrowRight
} from 'lucide-react';

type Page = 'home' | 'modes' | 'about' | 'leaderboard' | 'contact';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: BookOpen,
      title: 'Grammar & Vocabulary',
      description: 'Master English grammar and expand your vocabulary through interactive exercises',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Headphones,
      title: 'Listening Practice',
      description: 'Improve comprehension with audio clips and real-world conversations',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Mic,
      title: 'Speaking Training',
      description: 'Perfect your pronunciation with AI-powered speech recognition',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Trophy,
      title: 'Compete & Win',
      description: 'Challenge friends and climb the leaderboard to become the top learner',
      color: 'from-green-500 to-green-600',
    },
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Active Learners' },
    { icon: BookOpen, value: '500+', label: 'Quiz Questions' },
    { icon: Star, value: '4.8/5', label: 'Average Rating' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-blue-500 to-yellow-500 text-white px-4 py-2 rounded-full text-sm">
                🎉 Welcome to the Future of Learning!
              </span>
            </div>
            <h1 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Smart English Quiz – Learn English the Fun Way!
            </h1>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              An interactive platform to improve your grammar, vocabulary, listening, and speaking skills while having fun. 
              Join thousands of students worldwide on their journey to English fluency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-lg px-8"
                onClick={() => onNavigate('modes')}
              >
                Start Learning
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-lg px-8 border-blue-300 hover:bg-blue-50"
                onClick={() => onNavigate('about')}
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 bg-white/60 backdrop-blur border-blue-100">
                <stat.icon className="w-8 h-8 text-blue-500 mb-3 mx-auto" />
                <div className="text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/60 backdrop-blur py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Why Choose Smart English Quiz?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to master English in one engaging platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow cursor-pointer border-blue-100">
                  <div className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-12 text-center border-0">
            <Zap className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-white mb-4">Ready to Boost Your English Skills?</h2>
            <p className="mb-8 text-blue-50 max-w-2xl mx-auto">
              Join thousands of students who are improving their English every day. Start your journey now!
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8"
              onClick={() => onNavigate('modes')}
            >
              Get Started Free
            </Button>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}
