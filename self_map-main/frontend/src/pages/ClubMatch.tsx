/**
 * ClubMatch Page - Club Matching Questionnaire and Results
 * Frontend-only version using mockService for matching logic
 */

import { useState } from 'react';
import { mockMatchingService, questionnaire, InterestProfile, MatchResult, Club } from '../utils/mockService';
import ClubDetailModal from '../components/ClubDetailModal';
import RadarChart from '../components/RadarChart';
import ClubCard from '../components/ClubCard';
import ApplicationCard from '../components/ApplicationCard';
import Profile from './Profile';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function ClubMatch() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [results, setResults] = useState<MatchResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [applications, setApplications] = useState<Record<string, any>>({});
  const [activeTab, setActiveTab] = useState<'match' | 'browse' | 'applications' | 'profile'>('match');
  const [tabTransition, setTabTransition] = useState('');
  const [animatedScores, setAnimatedScores] = useState<Record<string, number>>({});

  const handleTabChange = (tab: 'match' | 'browse' | 'applications' | 'profile') => {
    setTabTransition('fade-out');
    setTimeout(() => {
      setActiveTab(tab);
      setTabTransition('fade-in');
    }, 200);
  };

  // Time slot options
  const timeSlotOptions = [
    '18:00-20:00',
    '18:30-20:30',
    '19:00-21:00',
    '09:00-12:00',
    '14:00-17:00',
  ];

  const handleMultiSelect = (questionId: string, value: string) => {
    setAnswers(prev => {
      const current = prev[questionId] || [];
      if (current.includes(value)) {
        return { ...prev, [questionId]: current.filter(v => v !== value) };
      } else {
        return { ...prev, [questionId]: [...current, value] };
      }
    });
  };

  const handleTimeSlotSelect = (day: string, timeRange: string) => {
    setAnswers(prev => {
      const key = `time_${day}`;
      const current = prev[key] || [];
      if (current.includes(timeRange)) {
        return { ...prev, [key]: current.filter(t => t !== timeRange) };
      } else {
        return { ...prev, [key]: [...current, timeRange] };
      }
    });
  };

  const handleNext = () => {
    if (currentQuestion < questionnaire.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setLoading(true);

    // Build interest profile from answers
    const interestTags = answers['q1'] || [];
    const skillTags = answers['q2'] || [];
    const expectations = answers['q3'] || [];
    const mbtiType = answers['q4'] || [];
    const growthGoals = answers['q5'] || [];

    // Build time availability
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const timeAvailability: any[] = [];
    days.forEach(day => {
      const timeRanges = answers[`time_${day}`] || [];
      if (timeRanges.length > 0) {
        timeAvailability.push({ day: day as any, timeRanges });
      }
    });

    // Generate a temporary student ID
    const studentId = `temp_${Date.now()}`;

    const profile: InterestProfile = {
      studentId,
      interestTags,
      skillTags,
      timeAvailability,
      expectations,
      mbtiType: mbtiType[0] !== '不确定' ? mbtiType[0] : undefined,
      growthGoals: growthGoals,
    };

    // Get recommendations
    setTimeout(() => {
      const recommendations = mockMatchingService.getRecommendations(profile, 5);
      setResults(recommendations);
      
      // Initialize animated scores to 0
      const initialScores: Record<string, number> = {};
      recommendations.forEach(result => {
        initialScores[result.clubId] = 0;
      });
      setAnimatedScores(initialScores);
      
      setShowResults(true);
      setLoading(false);
      
      // Start score animation
      setTimeout(() => {
        recommendations.forEach(result => {
          let current = 0;
          const target = result.matchScore;
          const duration = 1000;
          const step = target / (duration / 16);
          
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              setAnimatedScores(prev => ({
                ...prev,
                [result.clubId]: target
              }));
              clearInterval(interval);
            } else {
              setAnimatedScores(prev => ({
                ...prev,
                [result.clubId]: Math.round(current)
              }));
            }
          }, 16);
        });
      }, 100);
    }, 500);
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResults([]);
    setShowResults(false);
    setSelectedClub(null);
    setIsModalOpen(false);
  };

  const handleApply = (clubId: string, applications: any[]) => {
    const application = {
      clubId,
      status: 'pending',
      appliedAt: new Date().toISOString(),
      studentId: `temp_${Date.now()}`,
      departments: applications,
    };
    mockMatchingService.saveApplication(application);
    setApplications(prev => ({ ...prev, [clubId]: application }));
    setIsModalOpen(false);
    setSelectedClub(null);
  };

  const currentQ = questionnaire[currentQuestion];
  const progress = ((currentQuestion + 1) / questionnaire.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">社团智能匹配</h1>
          <p className="text-gray-600">找到最适合你的社团</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1 inline-flex">
            <button
              onClick={() => handleTabChange('match')}
              className={`px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
                activeTab === 'match'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              智能匹配
            </button>
            <button
              onClick={() => handleTabChange('browse')}
              className={`px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
                activeTab === 'browse'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              浏览社团
            </button>
            <button
              onClick={() => handleTabChange('applications')}
              className={`px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
                activeTab === 'applications'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              我的申请
            </button>
            <button
              onClick={() => handleTabChange('profile')}
              className={`px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
                activeTab === 'profile'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              个人档案
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className={`transition-opacity duration-300 ${tabTransition === 'fade-out' ? 'opacity-0' : 'opacity-100'}`}>
          {activeTab === 'match' && (
            <div className="max-w-2xl mx-auto">
              {!showResults ? (
                <>
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>进度</span>
                      <span>{currentQuestion + 1} / {questionnaire.length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Question Card */}
                  <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">{currentQ.question}</h2>

                    {currentQ.category === 'time' ? (
                      // Time selection grid
                      <div className="space-y-4">
                        {currentQ.options.map(option => (
                          <div key={option.value} className="border border-gray-200 rounded-lg p-4">
                            <div className="font-medium text-gray-700 mb-3">{option.label}</div>
                            <div className="grid grid-cols-2 gap-2">
                              {timeSlotOptions.map(time => (
                                <button
                                  key={time}
                                  onClick={() => handleTimeSlotSelect(option.value, time)}
                                  className={`px-4 py-2 rounded-lg text-sm transition-all transform hover:scale-105 active:scale-95 ${
                                    answers[`time_${option.value}`]?.includes(time)
                                      ? 'bg-indigo-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {time}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      // Regular multi-select options
                      <div className="grid grid-cols-2 gap-3">
                        {currentQ.options.map(option => (
                          <button
                            key={option.value}
                            onClick={() => handleMultiSelect(currentQ.id, option.value)}
                            className={`px-4 py-4 rounded-xl text-left transition-all transform hover:scale-105 active:scale-95 ${
                              answers[currentQ.id]?.includes(option.value)
                                ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <div className="font-medium">{option.label}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between">
                    <button
                      onClick={handlePrevious}
                      disabled={currentQuestion === 0}
                      className={`px-6 py-3 rounded-xl font-medium transition-all ${
                        currentQuestion === 0
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                      }`}
                    >
                      上一步
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={loading}
                      className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? '分析中...' : currentQuestion === questionnaire.length - 1 ? '查看匹配结果' : '下一步'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Results */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="text-center mb-6">
                      <div className="text-5xl mb-4">🎉</div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">为您推荐以下社团</h2>
                      <p className="text-gray-600">基于您的兴趣和偏好智能匹配</p>
                    </div>

                    {results.length === 0 ? (
                      <div className="text-center py-12 text-gray-500">
                        <div className="text-4xl mb-4">😕</div>
                        <p>暂时没有找到匹配的社团</p>
                        <p className="text-sm mt-2">试试选择更多选项或稍后重试</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                          <h3 className="text-lg font-semibold text-gray-800 mb-4">匹配分析</h3>
                          <RadarChart data={results[0].matchDetails} />
                        </div>

                        <div className="space-y-4">
                          {results.map((result, index) => {
                            const getClubColor = (category: string) => {
                              switch (category) {
                                case 'technology': return 'from-blue-500 to-cyan-500';
                                case 'sports': return 'from-green-500 to-emerald-500';
                                case 'culture': return 'from-purple-500 to-violet-500';
                                case 'art': return 'from-pink-500 to-rose-500';
                                case 'volunteer': return 'from-red-500 to-orange-500';
                                case 'academic': return 'from-yellow-500 to-amber-500';
                                case 'social': return 'from-orange-500 to-amber-500';
                                case 'entrepreneurship': return 'from-indigo-500 to-purple-500';
                                default: return 'from-indigo-500 to-purple-500';
                              }
                            };
                            
                            const getTextColor = (category: string) => {
                              switch (category) {
                                case 'technology': return 'text-blue-600';
                                case 'sports': return 'text-green-600';
                                case 'culture': return 'text-purple-600';
                                case 'art': return 'text-pink-600';
                                case 'volunteer': return 'text-red-600';
                                case 'academic': return 'text-yellow-600';
                                case 'social': return 'text-orange-600';
                                case 'entrepreneurship': return 'text-indigo-600';
                                default: return 'text-indigo-600';
                              }
                            };
                            
                            const clubCategory = result.clubPreview.category || 'default';
                            const colorGradient = getClubColor(clubCategory);
                            const textColor = getTextColor(clubCategory);
                            
                            return (
                              <div
                                key={result.clubId}
                                className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all"
                              >
                                <div className="flex items-start gap-4">
                                  <div className={`w-16 h-16 bg-gradient-to-br ${colorGradient} rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0`}>
                                    {index + 1}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                      <h3 className="text-lg font-semibold text-gray-800">{result.clubName}</h3>
                                      <div className="flex items-center gap-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                          <div
                                            className={`bg-gradient-to-r ${colorGradient} h-2 rounded-full transition-all duration-1000 ease-out`}
                                            style={{ width: `${animatedScores[result.clubId] || 0}%` }}
                                          />
                                        </div>
                                        <span className={`text-sm font-medium ${textColor}`}>{animatedScores[result.clubId] || 0}%</span>
                                      </div>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-3">{result.clubPreview.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                      {result.clubPreview.tags?.slice(0, 4).map(tag => (
                                        <span key={tag} className={`px-2 py-1 bg-opacity-20 ${textColor} text-xs rounded-full`}>
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                    <div className="space-y-1 mb-4">
                                      {result.matchReasons.slice(0, 2).map((reason, i) => (
                                        <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                                          <span className={textColor}>✓</span>
                                          <span>{reason}</span>
                                        </div>
                                      ))}
                                    </div>
                                    <button
                                      onClick={() => {
                                        setSelectedClub(result.clubPreview);
                                        setIsModalOpen(true);
                                      }}
                                      className={`px-4 py-2 bg-gradient-to-r ${colorGradient} text-white rounded-lg hover:shadow-lg transition-all transform hover:scale-105 active:scale-95`}
                                    >
                                      查看详情
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Reset Button */}
                    <div className="mt-8 text-center">
                      <button
                        onClick={handleReset}
                        className="px-6 py-3 rounded-xl font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                      >
                        重新测评
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'browse' && (
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">所有社团</h2>
                <p className="text-gray-600">浏览并了解各个社团的详细信息</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockMatchingService.getAllClubs().map(club => (
                  <ClubCard
                    key={club.id}
                    club={club}
                    onClick={() => {
                      setSelectedClub(club);
                      setIsModalOpen(true);
                    }}
                    hasApplied={applications[club.id] !== undefined}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">我的申请</h2>
                <p className="text-gray-600">查看您的社团申请状态</p>
              </div>

              {Object.keys(applications).length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-6xl mb-4">📝</div>
                  <p className="text-gray-500 text-lg">您还没有申请任何社团</p>
                  <p className="text-gray-400 mt-2">前往智能匹配或浏览社团页面开始申请</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {Object.entries(applications).map(([clubId, application]) => {
                    const club = mockMatchingService.getClubById(clubId);
                    return (
                      <ApplicationCard
                        key={clubId}
                        club={club}
                        status={application.status}
                        appliedAt={application.appliedAt}
                        onStatusChange={(newStatus) => {
                          const updated = { ...applications };
                          updated[clubId] = { ...updated[clubId], status: newStatus };
                          setApplications(updated);
                          mockMatchingService.saveApplication(updated[clubId]);
                        }}
                        onCancel={() => {
                          const updated = { ...applications };
                          delete updated[clubId];
                          setApplications(updated);
                          mockMatchingService.saveApplication(updated);
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <Profile />
          )}
        </div>

        {/* Club Detail Modal */}
        <ClubDetailModal
          club={selectedClub}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedClub(null);
          }}
          onApply={handleApply}
        />
      </div>
    </div>
  );
}
