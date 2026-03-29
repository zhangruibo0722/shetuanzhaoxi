/**
 * Admin Application - School Management Dashboard
 */

import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import type { DashboardStats, Club, ClubCategory } from '../../types';
import { ClubCategoryNames } from '../../types';

const AdminApp = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'clubs' | 'analytics'>('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [statsData, clubsData] = await Promise.all([
        api.getDashboardStats(),
        api.getClubs(),
      ]);
      setStats(statsData);
      setClubs(Array.isArray(clubsData) ? clubsData : clubsData.items || []);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-slate-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                管
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">社团招新管理平台</h1>
                <p className="text-sm text-slate-500">学校管理端</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={loadDashboardData}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200"
              >
                刷新数据
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {[
              { id: 'dashboard', label: '数据概览' },
              { id: 'clubs', label: '社团管理' },
              { id: 'analytics', label: '数据分析' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600'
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
        {activeTab === 'dashboard' && <DashboardTab stats={stats} clubs={clubs} />}
        {activeTab === 'clubs' && <ClubsTab clubs={clubs} onRefresh={loadDashboardData} />}
        {activeTab === 'analytics' && <AnalyticsTab onRefresh={loadDashboardData} />}
      </main>
    </div>
  );
};

// ==================== Components ====================

const DashboardTab = ({ stats, clubs }: any) => {
  const topClubs = clubs
    .sort((a: Club, b: Club) => b.currentMembers - a.currentMembers)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="总学生数"
          value={stats?.totalStudents || 0}
          icon="👨‍🎓"
          color="blue"
        />
        <StatCard
          title="总社团数"
          value={stats?.totalClubs || 0}
          icon="🏛️"
          color="purple"
        />
        <StatCard
          title="活跃招新"
          value={stats?.activeRecruitments || 0}
          icon="📋"
          color="green"
        />
        <StatCard
          title="今日报名"
          value={stats?.todayApplications || 0}
          icon="📝"
          color="orange"
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">本周/本月报名</h3>
          <div className="space-y-4">
            <div>
              <div className="text-sm text-slate-500 mb-1">本周报名</div>
              <div className="text-2xl font-bold text-slate-900">{stats?.weekApplications || 0}</div>
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">本月报名</div>
              <div className="text-2xl font-bold text-slate-900">{stats?.monthApplications || 0}</div>
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">平均匹配度</div>
              <div className="text-2xl font-bold text-slate-900">{stats?.averageMatchScore || 0}%</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">热门类别</h3>
          <div className="space-y-3">
            {stats?.topCategories.map((cat: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm">
                    {idx + 1}
                  </div>
                  <span className="text-slate-700">{ClubCategoryNames[cat.category as ClubCategory]}</span>
                </div>
                <span className="font-bold text-slate-900">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Clubs */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">成员最多的社团</h3>
        <div className="space-y-3">
          {topClubs.map((club: Club, idx: number) => (
            <div key={club.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-medium text-slate-900">{club.name}</div>
                  <div className="text-sm text-slate-500">{ClubCategoryNames[club.category]}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-500">★ {club.ratingAvg.toFixed(1)}</span>
                <span className="font-bold text-slate-900">{club.currentMembers} 人</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }: any) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-500">{title}</span>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-slate-900">{value}</div>
    </div>
  );
};

const ClubsTab = ({ clubs, onRefresh }: any) => {
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  const filteredClubs = clubs.filter((club: Club) => {
    const matchCategory = !filterCategory || club.category === filterCategory;
    const matchSearch = !searchKeyword ||
      club.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      club.description.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-900">社团管理</h2>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="搜索社团..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-lg"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-lg"
          >
            <option value="">全部分类</option>
            {Object.entries(ClubCategoryNames).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">社团名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">类别</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">成员数</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">评分</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredClubs.map((club: Club) => (
              <tr key={club.id}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 font-bold">
                      {club.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{club.name}</div>
                      <div className="text-xs text-slate-500">成立于 {club.establishedYear}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{ClubCategoryNames[club.category]}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{club.currentMembers}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <span className="text-yellow-500">★</span>
                    <span>{club.ratingAvg.toFixed(1)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${
                    club.status === 'active' ? 'bg-green-100 text-green-700' :
                    club.status === 'suspended' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {club.status === 'active' && '活跃'}
                    {club.status === 'suspended' && '暂停'}
                    {club.status === 'dissolved' && '已解散'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AnalyticsTab = ({ onRefresh }: any) => {
  const [trend, setTrend] = useState<Array<{ date: string; count: number }>>([]);
  const [statusDistribution, setStatusDistribution] = useState<Array<{ status: string; count: number; percentage: number }>>([]);
  const [matchScoreDistribution, setMatchScoreDistribution] = useState<Array<{ range: string; count: number }>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const [trendData, statusData, matchData] = await Promise.all([
        api.getApplicationTrend(30),
        api.getStatusDistribution(),
        api.getMatchScoreDistribution(),
      ]);
      setTrend(trendData);
      setStatusDistribution(statusData);
      setMatchScoreDistribution(matchData);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-slate-500">
        加载分析数据中...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-900">数据分析</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">报名趋势（30天）</h3>
          {trend.length > 0 ? (
            <div className="h-48 flex items-end gap-1">
              {trend.map((item, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-indigo-100 hover:bg-indigo-200 transition-colors rounded-t relative group"
                  style={{ height: `${Math.max((item.count / Math.max(...trend.map(t => t.count))) * 100, 10)}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.count}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">暂无数据</div>
          )}
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">报名状态分布</h3>
          {statusDistribution.length > 0 ? (
            <div className="space-y-3">
              {statusDistribution.map((item) => (
                <div key={item.status}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">{item.status}</span>
                    <span className="font-medium text-slate-900">{item.count} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">暂无数据</div>
          )}
        </div>
      </div>

      {/* Match Score Distribution */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">匹配度分布</h3>
        {matchScoreDistribution.length > 0 ? (
          <div className="flex items-center gap-2">
            {matchScoreDistribution.map((item) => (
              <div key={item.range} className="flex-1 text-center">
                <div
                  className="h-32 bg-gradient-to-t from-indigo-500 to-indigo-300 rounded-t relative group"
                  style={{ height: `${Math.max((item.count / Math.max(...matchScoreDistribution.map(d => d.count))) * 100, 10)}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.count}
                  </div>
                </div>
                <div className="text-xs text-slate-500 mt-2">{item.range}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">暂无数据</div>
        )}
      </div>
    </div>
  );
};

export default AdminApp;
