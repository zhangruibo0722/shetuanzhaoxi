import { useState, useEffect } from 'react';
import ProfileForm, { UserProfile } from '../components/ProfileForm';

const PROFILE_KEY = 'user_profile';

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // 从localStorage加载个人档案
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (error) {
        console.error('Failed to parse profile data:', error);
      }
    }
  }, []);

  const handleSaveProfile = (newProfile: UserProfile) => {
    // 保存到localStorage
    localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
    setProfile(newProfile);
    setIsEditing(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">个人档案</h1>
        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition-colors"
        >
          编辑档案
        </button>
      </div>

      {isEditing ? (
        <ProfileForm onSave={handleSaveProfile} profile={profile} />
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
          {profile ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">个人信息</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">姓名</p>
                    <p className="font-medium">{profile.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">专业</p>
                    <p className="font-medium">{profile.major}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">技能</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">经历</h3>
                <ul className="list-disc list-inside space-y-1">
                  {profile.experiences.map((experience, index) => (
                    <li key={index}>{experience}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">爱好</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.hobbies.map((hobby, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>

              {profile.bio && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">个人简介</h3>
                  <p className="text-gray-600">{profile.bio}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">您还没有创建个人档案</p>
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition-colors"
              >
                创建档案
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
