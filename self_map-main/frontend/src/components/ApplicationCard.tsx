import { useState } from 'react';

interface ApplicationCardProps {
  club: any;
  status: string;
  appliedAt: string;
  onStatusChange: (newStatus: string) => void;
  onCancel: () => void;
}

export default function ApplicationCard({ club, status, appliedAt, onStatusChange, onCancel }: ApplicationCardProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-600';
      case 'approved': return 'bg-green-100 text-green-600';
      case 'rejected': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '待审核';
      case 'approved': return '已通过';
      case 'rejected': return '已拒绝';
      default: return '未知';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
            {club.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{club.name}</h3>
            <p className="text-gray-600 text-sm">{club.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(status)}`}>
            {getStatusText(status)}
          </span>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
            >
              操作
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => onStatusChange('cancelled')}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  取消申请
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="text-sm text-gray-500">
        申请时间: {new Date(appliedAt).toLocaleDateString()}
      </div>
    </div>
  );
}