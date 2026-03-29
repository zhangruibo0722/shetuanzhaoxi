/**
 * Student Application - Club Recruitment Platform
 */

import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import type { Club, MatchResult, InterestProfile, User } from '../../types';
import { ClubCategoryNames, ClubCategoryColors } from '../../types';

const StudentApp = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'clubs' | 'recommendations' | 'assessments' | 'my-clubs'>('home');
  const [clubs, setClubs] = useState<Club[]>([]);
  const [recommendations, setRecommendations] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [studentId] = useState('2024001'); // Demo student ID
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<InterestProfile | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Load data
  useEffect(() => {
    loadData();
  }, [studentId]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [clubsData, user, profile, recommendations] = await Promise.all([
        api.getPopularClubs(12),
        api.getStudent(studentId).catch(() => null),
        api.getInterestProfile(studentId).catch(() => null),
        api.getRecommendations(studentId, 6).catch(() => []),
      ]);
      setClubs(clubsData);
      setUser(user);
      setProfile(profile);
      setRecommendations(recommendations);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinClub = async (clubId: string) => {
    try {
      await api.createRegistration(studentId, parseInt(clubId));
      alert('报名成功！');
      loadData();
    } catch (error: any) {
      alert(error.message || '报名失败，请重试');
    }
  };

  const filteredClubs = clubs.filter(club => {
    const matchKeyword = !searchKeyword ||
      club.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      club.description.toLowerCase().includes(searchKeyword.toLowerCase());
    const matchCategory = !selectedCategory || club.category === selectedCategory;
    return matchKeyword && matchCategory;
  });

  if (selectedClub) {
    return <ClubDetail club={selectedClub} onBack={() => setSelectedClub(null)} onJoin={handleJoinClub} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                社
              </div>
              <h1 className="text-xl font-bold text-slate-900">社团招新智能匹配平台</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索社团..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-64 px-4 py-2 pl-10 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <svg className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              {user && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-medium">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-slate-700">{user.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {[
              { id: 'home', label: '首页' },
              { id: 'clubs', label: '社团列表' },
              { id: 'recommendations', label: '智能推荐' },
              { id: 'assessments', label: '兴趣测评' },
              { id: 'my-clubs', label: '我的社团' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <HomeTab
            clubs={clubs.slice(0, 6)}
            recommendations={recommendations}
            onClubClick={setSelectedClub}
            onJoin={handleJoinClub}
          />
        )}

        {activeTab === 'clubs' && (
          <ClubsTab
            clubs={filteredClubs}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onClubClick={setSelectedClub}
          />
        )}

        {activeTab === 'recommendations' && (
          <RecommendationsTab
            recommendations={recommendations}
            onRefresh={() => api.getRecommendations(studentId).then(setRecommendations)}
            onClubClick={setSelectedClub}
            onJoin={handleJoinClub}
          />
        )}

        {activeTab === 'assessments' && (
          <AssessmentsTab studentId={studentId} onComplete={loadData} />
        )}

        {activeTab === 'my-clubs' && (
          <MyClubsTab studentId={studentId} onClubClick={setSelectedClub} />
        )}
      </main>
    </div>
  );
};

// ==================== Components ====================

const HomeTab = ({ clubs, recommendations, onClubClick, onJoin }: any) => (
  <div className="space-y-12">
    {/* Hero Section */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
      <h2 className="text-3xl font-bold mb-2">发现适合你的社团</h2>
      <p className="text-blue-100 text-lg mb-6">通过智能匹配算法，快速找到最适合的社团</p>
      <button
        onClick={() => onJoin?.('start-assessment')}
        className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
      >
        开始兴趣测评
      </button>
    </div>

    {/* Recommendations */}
    {recommendations.length > 0 && (
      <section>
        <h3 className="text-2xl font-bold text-slate-900 mb-6">为你推荐</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.slice(0, 3).map((rec: MatchResult) => (
            <RecommendationCard
              key={rec.clubId}
              recommendation={rec}
              onClubClick={() => onClubClick(rec.clubId)}
              onJoin={() => onJoin(rec.clubId)}
            />
          ))}
        </div>
      </section>
    )}

    {/* Popular Clubs */}
    <section>
      <h3 className="text-2xl font-bold text-slate-900 mb-6">热门社团</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clubs.map((club: Club) => (
          <ClubCard
            key={club.id}
            club={club}
            onClick={() => onClubClick(club.id)}
          />
        ))}
      </div>
    </section>
  </div>
);

const ClubsTab = ({ clubs, selectedCategory, onCategoryChange, onClubClick }: any) => {
  const categories = Object.entries(ClubCategoryNames).map(([value, label]) => ({ value, label }));

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => onCategoryChange('')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedCategory === ''
              ? 'bg-blue-600 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          全部
        </button>
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === cat.value
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Clubs Grid */}
      {clubs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club: Club) => (
            <ClubCard
              key={club.id}
              club={club}
              onClick={() => onClubClick(club.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-500">没有找到符合条件的社团</div>
      )}
    </div>
  );
};

const RecommendationsTab = ({ recommendations, onRefresh, onClubClick, onJoin }: any) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h3 className="text-2xl font-bold text-slate-900">智能推荐</h3>
      <button
        onClick={onRefresh}
        className="text-blue-600 hover:text-blue-700 font-medium"
      >
        刷新推荐
      </button>
    </div>

    {recommendations.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recommendations.map((rec: MatchResult) => (
          <RecommendationCard
            key={rec.clubId}
            recommendation={rec}
            onClubClick={() => onClubClick(rec.clubId)}
            onJoin={() => onJoin(rec.clubId)}
          />
        ))}
      </div>
    ) : (
      <div className="text-center py-12 text-slate-500">
        <p>暂无推荐</p>
        <p className="text-sm mt-2">完成兴趣测评后将获得更精准的推荐</p>
      </div>
    )}
  </div>
);

const ClubCard = ({ club, onClick }: { club: Club; onClick: () => void }) => (
  <div
    onClick={onClick}
    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
  >
    <div className="h-40 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
      {club.logoUrl ? (
        <img src={club.logoUrl} alt={club.name} className="w-20 h-20 object-contain" />
      ) : (
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl font-bold text-blue-600">
          {club.name.charAt(0)}
        </div>
      )}
    </div>
    <div className="p-4">
      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-md mb-2 ${ClubCategoryColors[club.category]}`}>
        {ClubCategoryNames[club.category]}
      </span>
      <h4 className="font-bold text-slate-900 text-lg mb-1">{club.name}</h4>
      <p className="text-slate-500 text-sm line-clamp-2 mb-3">{club.description}</p>
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>成员 {club.currentMembers}</span>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span>{club.ratingAvg.toFixed(1)}</span>
        </div>
      </div>
    </div>
  </div>
);

const RecommendationCard = ({ recommendation, onClubClick, onJoin }: any) => (
  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden">
    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600">匹配度</span>
        <span className="text-2xl font-bold text-blue-600">{recommendation.matchScore}%</span>
      </div>
    </div>
    <div className="p-4">
      <h4 className="font-bold text-slate-900 text-lg mb-2">{recommendation.clubName}</h4>
      <div className="flex flex-wrap gap-1 mb-3">
        {recommendation.matchReasons.slice(0, 2).map((reason: string, idx: number) => (
          <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
            {reason}
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onClubClick(recommendation.clubId)}
          className="flex-1 py-2 border border-slate-200 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          查看详情
        </button>
        <button
          onClick={() => onJoin(recommendation.clubId)}
          className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          加入社团
        </button>
      </div>
    </div>
  </div>
);

const ClubDetail = ({ club, onBack, onJoin }: { club: Club; onBack: () => void; onJoin: (id: string) => void }) => {
  const [showAssessment, setShowAssessment] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Banner */}
      <div className="h-64 bg-gradient-to-br from-blue-600 to-purple-600 relative">
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-colors"
        >
          ← 返回
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-32">
        {/* Club Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex gap-6">
            <div className="w-32 h-32 bg-slate-100 rounded-xl flex items-center justify-center text-5xl font-bold text-blue-600 flex-shrink-0">
              {club.logoUrl ? (
                <img src={club.logoUrl} alt={club.name} className="w-full h-full object-cover rounded-xl" />
              ) : (
                club.name.charAt(0)
              )}
            </div>
            <div className="flex-1">
              <span className={`inline-block px-3 py-1 text-sm font-medium rounded-md mb-2 ${ClubCategoryColors[club.category]}`}>
                {ClubCategoryNames[club.category]}
              </span>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{club.name}</h1>
              <div className="flex gap-6 text-slate-600">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span>{club.ratingAvg.toFixed(1)}</span>
                  <span className="text-slate-400">({club.ratingCount})</span>
                </div>
                <div>成员 {club.currentMembers}/{club.maxMembers || '∞'}</div>
                <div>成立于 {club.establishedYear}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Club Info */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">社团介绍</h2>
          <p className="text-slate-600 leading-relaxed">{club.description}</p>

          {club.requirements && (
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">加入要求</h3>
              <p className="text-slate-600">{club.requirements}</p>
            </div>
          )}

          {club.tags.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">标签</h3>
              <div className="flex flex-wrap gap-2">
                {club.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {club.activityTime.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">活动时间</h3>
              <div className="space-y-2">
                {club.activityTime.map((time, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-600">
                    <span className="w-20 font-medium">
                      {time.day === 'monday' && '周一'}
                      {time.day === 'tuesday' && '周二'}
                      {time.day === 'wednesday' && '周三'}
                      {time.day === 'thursday' && '周四'}
                      {time.day === 'friday' && '周五'}
                      {time.day === 'saturday' && '周六'}
                      {time.day === 'sunday' && '周日'}
                    </span>
                    <span>{time.timeRanges.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {club.canProvide && club.canProvide.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">你能获得</h3>
              <div className="flex flex-wrap gap-2">
                {club.canProvide.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">联系方式</h2>
          <div className="space-y-2 text-slate-600">
            <div><span className="font-medium">社长：</span>{club.president}</div>
            <div><span className="font-medium">指导老师：</span>{club.advisor}</div>
            <div><span className="font-medium">邮箱：</span>{club.contactEmail}</div>
            {club.contactPhone && <div><span className="font-medium">电话：</span>{club.contactPhone}</div>}
            {club.location && <div><span className="font-medium">地址：</span>{club.location}</div>}
          </div>
        </div>

        {/* Join Button */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 rounded-t-2xl shadow-lg">
          <button
            onClick={() => onJoin(club.id)}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            加入社团
          </button>
        </div>
      </div>
    </div>
  );
};

const AssessmentsTab = ({ studentId, onComplete }: any) => {
  const [assessments, setAssessments] = useState<any[]>([]);
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    api.getAssessments().then(setAssessments);
  }, []);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentQuestion < selectedAssessment.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    try {
      await api.submitAssessment(studentId, selectedAssessment.id, answers);
      alert('测评完成！');
      setSelectedAssessment(null);
      setAnswers({});
      setCurrentQuestion(0);
      onComplete();
    } catch (error: any) {
      alert(error.message || '提交失败');
    }
  };

  if (selectedAssessment) {
    const question = selectedAssessment.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / selectedAssessment.questions.length) * 100;

    return (
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => setSelectedAssessment(null)}
            className="text-slate-500 hover:text-slate-700 font-medium"
          >
            ← 返回测评列表
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>{selectedAssessment.title}</span>
            <span>{currentQuestion + 1} / {selectedAssessment.questions.length}</span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h3 className="text-xl font-bold text-slate-900 mb-6">{question.question}</h3>
          <div className="space-y-3">
            {question.options.map((option: any, idx: number) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(question.id, option.value)}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                  answers[question.id] === option.value
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    answers[question.id] === option.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-slate-700">{option.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {currentQuestion === selectedAssessment.questions.length - 1 && Object.keys(answers).length === selectedAssessment.questions.length && (
          <button
            onClick={handleSubmit}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            提交测评
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">兴趣测评</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assessments.map(assessment => (
          <div
            key={assessment.id}
            onClick={() => setSelectedAssessment(assessment)}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer p-6"
          >
            <h4 className="font-bold text-slate-900 text-lg mb-2">{assessment.title}</h4>
            <p className="text-slate-500 text-sm mb-4">{assessment.description}</p>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span>{assessment.questions.length} 题</span>
              <span>约 {assessment.duration} 分钟</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MyClubsTab = ({ studentId, onClubClick }: any) => {
  const [registrations, setRegistrations] = useState<any[]>([]);

  useEffect(() => {
    api.getStudentRegistrations(studentId).then(setRegistrations);
  }, [studentId]);

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">我的社团</h3>
      {registrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {registrations.map((reg: any) => (
            <div
              key={reg.id}
              className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onClubClick(reg.club.id)}
            >
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center text-2xl font-bold text-blue-600 flex-shrink-0">
                  {reg.club.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">{reg.club.name}</h4>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className={`px-2 py-1 rounded ${
                      reg.registrationStatus === 'accepted' ? 'bg-green-100 text-green-700' :
                      reg.registrationStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      reg.registrationStatus === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {reg.registrationStatus === 'accepted' && '已加入'}
                      {reg.registrationStatus === 'pending' && '待审核'}
                      {reg.registrationStatus === 'rejected' && '未通过'}
                      {reg.registrationStatus === 'reviewing' && '审核中'}
                      {reg.registrationStatus === 'interviewing' && '面试中'}
                      {reg.registrationStatus === 'withdrawn' && '已取消'}
                    </span>
                    <span className="text-slate-500">匹配度 {reg.matchScore}%</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-2">
                    申请时间: {new Date(reg.appliedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-500">
          <p>还没有加入任何社团</p>
          <p className="text-sm mt-2">去发现更多有趣的社团吧！</p>
        </div>
      )}
    </div>
  );
};

export default StudentApp;
