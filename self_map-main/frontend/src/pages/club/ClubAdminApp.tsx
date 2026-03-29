/**
 * Club Admin Application - Club Management
 */

import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import type { Club, Recruitment, Registration, RegistrationStatus } from '../../types';

const ClubAdminApp = () => {
  const [clubId] = useState(1); // Demo club ID
  const [activeTab, setActiveTab] = useState<'overview' | 'recruitments' | 'registrations' | 'members'>('overview');
  const [club, setClub] = useState<Club | null>(null);
  const [recruitments, setRecruitments] = useState<Recruitment[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadClubData();
  }, [clubId]);

  const loadClubData = async () => {
    try {
      setLoading(true);
      const [clubData, recruitmentsData, registrationsData] = await Promise.all([
        api.getClub(clubId.toString()),
        api.getRecruitments(clubId),
        api.getClubRegistrations(clubId),
      ]);
      setClub(clubData);
      setRecruitments(recruitmentsData);
      setRegistrations(registrationsData);
    } catch (error) {
      console.error('Failed to load club data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (registrationId: number, status: RegistrationStatus) => {
    try {
      await api.updateRegistrationStatus(registrationId, status);
      loadClubData();
    } catch (error: any) {
      alert(error.message || '更新失败');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-slate-500">加载中...</div>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-slate-500">未找到社团信息</div>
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
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                社
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">{club.name}</h1>
                <p className="text-sm text-slate-500">社团管理中心</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-slate-500">当前成员</div>
                <div className="text-lg font-bold text-slate-900">{club.currentMembers}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {[
              { id: 'overview', label: '概览' },
              { id: 'recruitments', label: '招新管理' },
              { id: 'registrations', label: '报名管理' },
              { id: 'members', label: '成员管理' },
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
        {activeTab === 'overview' && (
          <OverviewTab club={club} recruitments={recruitments} registrations={registrations} />
        )}

        {activeTab === 'recruitments' && (
          <RecruitmentsTab clubId={clubId} recruitments={recruitments} onRefresh={loadClubData} />
        )}

        {activeTab === 'registrations' && (
          <RegistrationsTab clubId={clubId} registrations={registrations} onUpdateStatus={handleUpdateStatus} onRefresh={loadClubData} />
        )}

        {activeTab === 'members' && (
          <MembersTab clubId={clubId} registrations={registrations} />
        )}
      </main>
    </div>
  );
};

// ==================== Components ====================

const OverviewTab = ({ club, recruitments, registrations }: any) => {
  const pendingCount = registrations.filter((r: any) => r.status === 'pending').length;
  const acceptedCount = registrations.filter((r: any) => r.status === 'accepted').length;
  const activeRecruitments = recruitments.filter((r: Recruitment) => r.status === 'active');

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-sm text-slate-500 mb-2">总成员数</div>
          <div className="text-3xl font-bold text-slate-900">{club.currentMembers}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-sm text-slate-500 mb-2">待审核报名</div>
          <div className="text-3xl font-bold text-yellow-600">{pendingCount}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-sm text-slate-500 mb-2">已加入成员</div>
          <div className="text-3xl font-bold text-green-600">{acceptedCount}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-sm text-slate-500 mb-2">活跃招新</div>
          <div className="text-3xl font-bold text-blue-600">{activeRecruitments.length}</div>
        </div>
      </div>

      {/* Club Info */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">社团信息</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-slate-500">社团名称</div>
            <div className="font-medium text-slate-900">{club.name}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">类别</div>
            <div className="font-medium text-slate-900">{club.category}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">社长</div>
            <div className="font-medium text-slate-900">{club.president}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">指导老师</div>
            <div className="font-medium text-slate-900">{club.advisor}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">联系方式</div>
            <div className="font-medium text-slate-900">{club.contactEmail}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">评分</div>
            <div className="font-medium text-slate-900">★ {club.ratingAvg.toFixed(1)}</div>
          </div>
        </div>
      </div>

      {/* Recent Registrations */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">最近报名</h2>
        {registrations.slice(0, 5).length > 0 ? (
          <div className="space-y-3">
            {registrations.slice(0, 5).map((reg: any) => (
              <div key={reg.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-medium">
                    {reg.studentName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{reg.studentName}</div>
                    <div className="text-sm text-slate-500">{reg.major} · {reg.grade}年级</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-500">匹配度 {reg.matchScore}%</span>
                  <span className={`px-2 py-1 text-xs rounded ${
                    reg.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    reg.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    reg.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {reg.status === 'pending' && '待审核'}
                    {reg.status === 'accepted' && '已通过'}
                    {reg.status === 'rejected' && '已拒绝'}
                    {reg.status === 'reviewing' && '审核中'}
                    {reg.status === 'interviewing' && '面试中'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">暂无报名记录</div>
        )}
      </div>
    </div>
  );
};

const RecruitmentsTab = ({ clubId, recruitments, onRefresh }: any) => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-900">招新管理</h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
        >
          + 新建招新
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">标题</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">时间</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">报名数</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {recruitments.map((recruitment: Recruitment) => (
              <tr key={recruitment.id}>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{recruitment.title}</td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {new Date(recruitment.startDate).toLocaleDateString()} - {new Date(recruitment.endDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{recruitment.applicationCount}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    recruitment.status === 'active' ? 'bg-green-100 text-green-700' :
                    recruitment.status === 'closed' ? 'bg-slate-100 text-slate-600' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {recruitment.status === 'active' && '进行中'}
                    {recruitment.status === 'closed' && '已结束'}
                    {recruitment.status === 'draft' && '草稿'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showCreateModal && (
        <CreateRecruitmentModal
          clubId={clubId}
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            onRefresh();
          }}
        />
      )}
    </div>
  );
};

const RegistrationsTab = ({ clubId, registrations, onUpdateStatus, onRefresh }: any) => {
  const [filterStatus, setFilterStatus] = useState<string>('');

  const filteredRegistrations = filterStatus
    ? registrations.filter((r: any) => r.status === filterStatus)
    : registrations;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-900">报名管理</h2>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-lg"
        >
          <option value="">全部状态</option>
          <option value="pending">待审核</option>
          <option value="accepted">已通过</option>
          <option value="rejected">已拒绝</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">学生</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">专业</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">匹配度</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">申请时间</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredRegistrations.map((reg: any) => (
              <tr key={reg.id}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 text-sm font-medium">
                      {reg.studentName.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{reg.studentName}</div>
                      <div className="text-xs text-slate-500">{reg.studentIdDisplay}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{reg.major}</td>
                <td className="px-6 py-4">
                  <span className={`text-sm font-medium ${
                    reg.matchScore >= 80 ? 'text-green-600' :
                    reg.matchScore >= 60 ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {reg.matchScore}%
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {new Date(reg.appliedAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${
                    reg.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    reg.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    reg.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {reg.status === 'pending' && '待审核'}
                    {reg.status === 'accepted' && '已通过'}
                    {reg.status === 'rejected' && '已拒绝'}
                    {reg.status === 'reviewing' && '审核中'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {reg.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateStatus(reg.id, 'accepted')}
                        className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
                      >
                        通过
                      </button>
                      <button
                        onClick={() => onUpdateStatus(reg.id, 'rejected')}
                        className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                      >
                        拒绝
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const MembersTab = ({ clubId, registrations }: any) => {
  const members = registrations.filter((r: any) => r.status === 'accepted');

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-900">成员管理</h2>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="text-sm text-slate-500 mb-4">共 {members.length} 名成员</div>
        <div className="space-y-3">
          {members.map((member: any) => (
            <div key={member.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-medium">
                  {member.studentName.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-slate-900">{member.studentName}</div>
                  <div className="text-sm text-slate-500">{member.major} · {member.grade}年级</div>
                </div>
              </div>
              <div className="text-sm text-slate-500">
                加入时间: {new Date(member.appliedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CreateRecruitmentModal = ({ clubId, onClose, onSuccess }: any) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    quota: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createRecruitment({
        clubId,
        ...formData,
        quota: formData.quota ? parseInt(formData.quota) : undefined,
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate),
        status: 'active',
      });
      onSuccess();
    } catch (error: any) {
      alert(error.message || '创建失败');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-slate-900 mb-4">创建招新</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">招新标题</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">描述</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg h-24"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">开始日期</label>
              <input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">结束日期</label>
              <input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">名额限制（可选）</label>
            <input
              type="number"
              value={formData.quota}
              onChange={(e) => setFormData({ ...formData, quota: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border border-slate-200 rounded-lg font-medium hover:bg-slate-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
            >
              创建
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClubAdminApp;
