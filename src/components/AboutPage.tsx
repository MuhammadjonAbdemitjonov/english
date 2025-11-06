import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Target, Heart, Users, Lightbulb, BookOpen, Globe } from 'lucide-react';

export function AboutPage() {
  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To make English learning accessible, engaging, and effective for students worldwide through interactive technology.',
    },
    {
      icon: Heart,
      title: 'Student-Centered',
      description: 'Every feature is designed with students in mind, focusing on making learning enjoyable and rewarding.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Join a global community of learners, compete on leaderboards, and motivate each other to succeed.',
    },
    {
      icon: Lightbulb,
      title: 'Smart Learning',
      description: 'AI-powered features adapt to your level and provide personalized feedback for continuous improvement.',
    },
  ];

  const benefits = [
    {
      icon: BookOpen,
      title: 'Comprehensive Content',
      description: 'Grammar, vocabulary, listening, and speaking - all in one platform',
    },
    {
      icon: Globe,
      title: 'Learn Anywhere',
      description: 'Access from any device, anytime, anywhere with our responsive design',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Smart English Quiz
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
          We believe that learning English should be fun, interactive, and accessible to everyone. 
          Our platform combines gamification with proven learning techniques to help students improve their English skills.
        </p>
      </motion.div>

      {/* Mission Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* How It Helps Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 max-w-5xl mx-auto"
      >
        <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <h2 className="text-center mb-8">How Smart English Quiz Helps Students</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="mb-4">For Language Learning</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Interactive exercises reinforce grammar rules and vocabulary retention</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Audio exercises improve listening comprehension and pronunciation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Immediate feedback helps identify and correct mistakes quickly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Progress tracking motivates consistent practice and improvement</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4">For Digital Literacy</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 flex-shrink-0">✓</span>
                  <span>Navigate modern web interfaces and interactive applications</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 flex-shrink-0">✓</span>
                  <span>Experience gamified learning platforms similar to industry standards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 flex-shrink-0">✓</span>
                  <span>Use speech recognition and other modern web technologies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 flex-shrink-0">✓</span>
                  <span>Develop comfort with digital tools for future learning</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="p-6 text-center">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <Card className="p-8 bg-gradient-to-r from-blue-500 to-purple-600 border-0">
          <h2 className="mb-4 text-white">Join Our Learning Community</h2>
          <p className="text-blue-50 mb-6">
            Whether you're a beginner or looking to perfect your English, Smart English Quiz 
            adapts to your level and helps you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-white">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>10,000+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              <span>500+ Exercises</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span>Available Worldwide</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
