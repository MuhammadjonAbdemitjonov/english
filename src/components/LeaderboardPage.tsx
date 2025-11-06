import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Trophy, Medal, Award, TrendingUp, Zap, Crown } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  quizzes: number;
  streak: number;
  badge?: string;
}

const weeklyLeaders: LeaderboardEntry[] = [
  { rank: 1, name: 'Emma Thompson', score: 2450, quizzes: 48, streak: 15, badge: '👑' },
  { rank: 2, name: 'James Wilson', score: 2380, quizzes: 45, streak: 12, badge: '🥈' },
  { rank: 3, name: 'Sophia Chen', score: 2310, quizzes: 42, streak: 10, badge: '🥉' },
  { rank: 4, name: 'Oliver Brown', score: 2180, quizzes: 40, streak: 8 },
  { rank: 5, name: 'Ava Martinez', score: 2050, quizzes: 38, streak: 7 },
  { rank: 6, name: 'Lucas Garcia', score: 1980, quizzes: 35, streak: 6 },
  { rank: 7, name: 'Isabella Lee', score: 1890, quizzes: 33, streak: 5 },
  { rank: 8, name: 'Ethan Davis', score: 1820, quizzes: 31, streak: 5 },
  { rank: 9, name: 'Mia Johnson', score: 1750, quizzes: 29, streak: 4 },
  { rank: 10, name: 'Noah Smith', score: 1680, quizzes: 27, streak: 3 },
];

const monthlyLeaders: LeaderboardEntry[] = [
  { rank: 1, name: 'Sophia Chen', score: 8450, quizzes: 142, streak: 28, badge: '👑' },
  { rank: 2, name: 'Emma Thompson', score: 8320, quizzes: 138, streak: 25, badge: '🥈' },
  { rank: 3, name: 'Oliver Brown', score: 8180, quizzes: 135, streak: 22, badge: '🥉' },
  { rank: 4, name: 'James Wilson', score: 7950, quizzes: 130, streak: 20 },
  { rank: 5, name: 'Ava Martinez', score: 7720, quizzes: 125, streak: 18 },
];

export function LeaderboardPage() {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-orange-600" />;
      default:
        return <span className="text-gray-500">#{rank}</span>;
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const renderLeaderboard = (leaders: LeaderboardEntry[]) => (
    <div className="space-y-3">
      {leaders.map((entry, index) => (
        <motion.div
          key={entry.rank}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <Card className={`p-4 hover:shadow-md transition-shadow ${
            entry.rank <= 3 ? 'border-2' : ''
          } ${
            entry.rank === 1 ? 'border-yellow-300 bg-gradient-to-r from-yellow-50 to-amber-50' :
            entry.rank === 2 ? 'border-gray-300 bg-gradient-to-r from-gray-50 to-slate-50' :
            entry.rank === 3 ? 'border-orange-300 bg-gradient-to-r from-orange-50 to-yellow-50' :
            'border-gray-200'
          }`}>
            <div className="flex items-center gap-4">
              {/* Rank */}
              <div className="flex items-center justify-center w-12">
                {getRankIcon(entry.rank)}
              </div>

              {/* Avatar */}
              <Avatar className="w-12 h-12">
                <AvatarFallback className={`${
                  entry.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                  entry.rank === 2 ? 'bg-gray-100 text-gray-700' :
                  entry.rank === 3 ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {getInitials(entry.name)}
                </AvatarFallback>
              </Avatar>

              {/* Name and Badge */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="truncate">{entry.name}</span>
                  {entry.badge && <span className="text-lg">{entry.badge}</span>}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Trophy className="w-3 h-3" />
                    {entry.quizzes} quizzes
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {entry.streak} day streak
                  </span>
                </div>
              </div>

              {/* Score */}
              <div className="text-right">
                <div className={`mb-1 ${
                  entry.rank === 1 ? 'text-yellow-600' :
                  entry.rank === 2 ? 'text-gray-600' :
                  entry.rank === 3 ? 'text-orange-600' :
                  'text-gray-900'
                }`}>
                  {entry.score.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">points</div>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="mb-4">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
        </div>
        <h1 className="mb-4 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
          Leaderboard
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Compete with learners worldwide and track your progress. Complete more quizzes and maintain your streak to climb the ranks!
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <div className="text-gray-900 mb-1">Your Rank</div>
            <div className="text-blue-600">#47</div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-6 text-center bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <Award className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <div className="text-gray-900 mb-1">Your Score</div>
            <div className="text-green-600">1,240 pts</div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="p-6 text-center bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <Zap className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <div className="text-gray-900 mb-1">Day Streak</div>
            <div className="text-purple-600">5 days</div>
          </Card>
        </motion.div>
      </div>

      {/* Leaderboard Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-4xl mx-auto"
      >
        <Tabs defaultValue="weekly" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="weekly">This Week</TabsTrigger>
            <TabsTrigger value="monthly">This Month</TabsTrigger>
          </TabsList>
          
          <TabsContent value="weekly">
            {renderLeaderboard(weeklyLeaders)}
          </TabsContent>
          
          <TabsContent value="monthly">
            {renderLeaderboard(monthlyLeaders)}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-12 max-w-4xl mx-auto"
      >
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <h3 className="mb-3">How to Earn Points</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="flex items-start gap-2">
              <Trophy className="w-4 h-4 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Complete Quizzes:</strong> Earn 50-100 points per quiz based on performance
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Zap className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Daily Streak:</strong> Get bonus points for consecutive days of practice
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Award className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Perfect Score:</strong> Triple points for 100% accuracy
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Medal className="w-4 h-4 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Achievements:</strong> Unlock badges and earn extra points
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
