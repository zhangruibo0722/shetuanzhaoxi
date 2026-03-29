import { useState } from 'react';

interface ApplicationOption {
  departmentId: string;
  departmentName: string;
  firstChoice: boolean;
  secondChoice: boolean;
}

interface ClubDetailModalProps {
  club: any;
  isOpen: boolean;
  onClose: () => void;
  onApply: (clubId: string, applications: ApplicationOption[]) => void;
}

export default function ClubDetailModal({ club, isOpen, onClose, onApply }: ClubDetailModalProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [applications, setApplications] = useState<ApplicationOption[]>([]);

  const handleApplicationToggle = (departmentId: string, departmentName: string, type: 'first' | 'second') => {
    setApplications(prev => {
      const existingIndex = prev.findIndex(app => app.departmentId === departmentId);
      
      if (existingIndex !== -1) {
        const updated = [...prev];
        if (type === 'first') {
          updated[existingIndex].firstChoice = !updated[existingIndex].firstChoice;
          if (!updated[existingIndex].firstChoice && !updated[existingIndex].secondChoice) {
            return updated.filter(app => app.departmentId !== departmentId);
          }
        } else {
          updated[existingIndex].secondChoice = !updated[existingIndex].secondChoice;
          if (!updated[existingIndex].firstChoice && !updated[existingIndex].secondChoice) {
            return updated.filter(app => app.departmentId !== departmentId);
          }
        }
        return updated;
      } else {
        if (prev.length >= 2) return prev;
        return [...prev, {
          departmentId,
          departmentName,
          firstChoice: type === 'first',
          secondChoice: type === 'second'
        }];
      }
    });
  };

  const handleSubmitApplication = () => {
    onApply(club.id, applications);
    setIsApplicationOpen(false);
    setApplications([]);
  };

  if (!isOpen || !club) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-t-2xl flex items-center justify-center">
            <div className="text-white text-center">
              <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl font-bold">{club.name.charAt(0)}</span>
              </div>
              <h2 className="text-3xl font-bold">{club.name}</h2>
              <p className="text-indigo-100 mt-2">{club.category}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-2xl hover:text-gray-200"
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === 'overview'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            概览
          </button>
          <button
            onClick={() => setActiveTab('activities')}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === 'activities'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            活动剪影
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === 'reviews'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            往届评价
          </button>
          <button
            onClick={() => setActiveTab('departments')}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === 'departments'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            部门设置
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">社团简介</h3>
                <p className="text-gray-600 leading-relaxed">{club.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">招生宣言</h3>
                <p className="text-gray-600 leading-relaxed">{club.recruitmentStatement || '欢迎所有对社团活动感兴趣的同学加入！'}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">招生要求</h3>
                <p className="text-gray-600 leading-relaxed">{club.requirements || '对社团活动有兴趣，愿意投入时间和精力。'}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">日常活动</h3>
                <p className="text-gray-600 leading-relaxed">
                  {club.activities?.length ? 
                    `${club.activities[0]}，${club.activities[1]}，以及其他相关活动。` : 
                    '该社团定期组织各类活动，具体内容可咨询社团负责人。'
                  }
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">活动时间</h3>
                <div className="space-y-2">
                  {club.activityTime?.map((time: any, index: number) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-indigo-500">•</span>
                      <span className="text-gray-600">{time.day} {time.timeRanges.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-gray-600">{club.ratingAvg || 4.5}</span>
                    <span className="text-gray-500">({club.ratingCount || 100}评价)</span>
                  </div>
                  <div className="text-gray-600">
                    成员: {club.currentMembers || 0}/{club.maxMembers || 50}
                  </div>
                </div>
                <button
                  onClick={() => setIsApplicationOpen(true)}
                  className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all"
                >
                  申请加入
                </button>
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400">活动剪影 {i}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-yellow-500">★</span>
                    <span className="text-gray-600">用户{i}</span>
                    <span className="text-gray-400 text-sm">2024-03-{20 + i}</span>
                  </div>
                  <p className="text-gray-600">这是一个很棒的社团，活动丰富，收获很多！</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'departments' && (
            <div className="space-y-6">
              {club.departments?.map((dept: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-white text-3xl font-bold flex-shrink-0 ${club.category === 'technology' ? 'bg-gradient-to-br from-blue-500 to-cyan-500' : club.category === 'sports' ? 'bg-gradient-to-br from-green-500 to-emerald-500' : club.category === 'culture' ? 'bg-gradient-to-br from-purple-500 to-violet-500' : club.category === 'art' ? 'bg-gradient-to-br from-pink-500 to-rose-500' : club.category === 'volunteer' ? 'bg-gradient-to-br from-red-500 to-orange-500' : club.category === 'academic' ? 'bg-gradient-to-br from-yellow-500 to-amber-500' : club.category === 'social' ? 'bg-gradient-to-br from-orange-500 to-amber-500' : club.category === 'entrepreneurship' ? 'bg-gradient-to-br from-indigo-500 to-purple-500' : 'bg-gradient-to-br from-indigo-500 to-purple-500'}`}>
                      {dept.icon || '📁'}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-xl text-gray-800">{dept.name}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm ${club.category === 'technology' ? 'bg-blue-100 text-blue-700' : club.category === 'sports' ? 'bg-green-100 text-green-700' : club.category === 'culture' ? 'bg-purple-100 text-purple-700' : club.category === 'art' ? 'bg-pink-100 text-pink-700' : club.category === 'volunteer' ? 'bg-red-100 text-red-700' : club.category === 'academic' ? 'bg-yellow-100 text-yellow-700' : club.category === 'social' ? 'bg-orange-100 text-orange-700' : club.category === 'entrepreneurship' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'}`}>{dept.category}</span>
                      </div>
                      <p className="text-gray-600">{dept.description}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-700 mb-2">部门职责</h5>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {dept.responsibilities?.map((responsibility: string, i: number) => (
                        <li key={i}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-700 mb-2">日常活动</h5>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {dept.activities?.map((activity: string, i: number) => (
                        <li key={i}>{activity}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-gray-700 mb-2">需要的成员类型</h5>
                    <div className="flex flex-wrap gap-2">
                      {dept.memberTypes?.map((type: string, i: number) => (
                        <span key={i} className={`px-3 py-1 rounded-full text-sm ${club.category === 'technology' ? 'bg-blue-100 text-blue-700' : club.category === 'sports' ? 'bg-green-100 text-green-700' : club.category === 'culture' ? 'bg-purple-100 text-purple-700' : club.category === 'art' ? 'bg-pink-100 text-pink-700' : club.category === 'volunteer' ? 'bg-red-100 text-red-700' : club.category === 'academic' ? 'bg-yellow-100 text-yellow-700' : club.category === 'social' ? 'bg-orange-100 text-orange-700' : club.category === 'entrepreneurship' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>{type}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Application Modal */}
        {isApplicationOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">选择部门申请</h3>
                  <button
                    onClick={() => {
                      setIsApplicationOpen(false);
                      setApplications([]);
                    }}
                    className="text-gray-500 hover:text-gray-700 text-xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="mb-6">
                  <p className="text-gray-600 mb-4">请选择您想要申请的部门，并设置第一志愿和第二志愿。最多可以选择2个部门。</p>
                  
                  <div className="space-y-4">
                    {club.departments?.map((dept: any, index: number) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-all">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-semibold text-lg text-gray-800">{dept.name}</h4>
                          <span className={`px-3 py-1 rounded-full text-sm ${club.category === 'technology' ? 'bg-blue-100 text-blue-700' : club.category === 'sports' ? 'bg-green-100 text-green-700' : club.category === 'culture' ? 'bg-purple-100 text-purple-700' : club.category === 'art' ? 'bg-pink-100 text-pink-700' : club.category === 'volunteer' ? 'bg-red-100 text-red-700' : club.category === 'academic' ? 'bg-yellow-100 text-yellow-700' : club.category === 'social' ? 'bg-orange-100 text-orange-700' : club.category === 'entrepreneurship' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'}`}>{dept.category}</span>
                        </div>
                        
                        <div className="flex gap-4">
                          <button
                            onClick={() => handleApplicationToggle(dept.id || `dept-${index}`, dept.name, 'first')}
                            className={`flex-1 py-2 rounded-lg border transition-all ${applications.some(app => app.departmentId === (dept.id || `dept-${index}`)) && applications.find(app => app.departmentId === (dept.id || `dept-${index}`))?.firstChoice ? 'bg-indigo-500 text-white border-indigo-500' : 'border-gray-300 text-gray-700 hover:border-indigo-300'}`}
                          >
                            第一志愿
                          </button>
                          <button
                            onClick={() => handleApplicationToggle(dept.id || `dept-${index}`, dept.name, 'second')}
                            className={`flex-1 py-2 rounded-lg border transition-all ${applications.some(app => app.departmentId === (dept.id || `dept-${index}`)) && applications.find(app => app.departmentId === (dept.id || `dept-${index}`))?.secondChoice ? 'bg-indigo-500 text-white border-indigo-500' : 'border-gray-300 text-gray-700 hover:border-indigo-300'}`}
                          >
                            第二志愿
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <button
                    onClick={() => {
                      setIsApplicationOpen(false);
                      setApplications([]);
                    }}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleSubmitApplication}
                    disabled={applications.length === 0}
                    className={`px-6 py-2 rounded-lg transition-all ${applications.length > 0 ? 'bg-indigo-500 text-white hover:bg-indigo-600' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                  >
                    提交申请
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}