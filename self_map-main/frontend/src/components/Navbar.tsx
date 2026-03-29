import { useState } from 'react';

export default function Navbar() {
  const [currentPage, setCurrentPage] = useState('match');

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-indigo-600">社团智能匹配</h1>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentPage('match')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 'match'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              智能匹配
            </button>
            <button
              onClick={() => setCurrentPage('browse')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 'browse'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              浏览社团
            </button>
            <button
              onClick={() => setCurrentPage('applications')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 'applications'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              我的申请
            </button>
            <button
              onClick={() => setCurrentPage('profile')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 'profile'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              个人档案
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}