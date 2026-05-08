import React, { useState, useMemo } from 'react';
import { useStore } from '../../store';
import { useNewsData } from '../../hooks/useNewsData';
import { format } from 'date-fns';

export const NewsDashboard: React.FC = () => {
  const { articles, newsLoading } = useStore();
  const { refreshNews } = useNewsData();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredArticles = useMemo(() => {
    let filtered = articles;
    
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(a => 
        a.title?.toLowerCase().includes(q) || 
        a.description?.toLowerCase().includes(q) ||
        a.source?.name?.toLowerCase().includes(q)
      );
    }

    return filtered.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      if (sortBy === 'oldest') return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      return 0;
    });
  }, [articles, search, sortBy]);

  return (
    <div className="bg-[#181824] rounded-xl p-6 flex flex-col h-full border border-gray-800 shadow-2xl font-sans text-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white tracking-wide">
          Breaking News
        </h2>
        <button 
          onClick={refreshNews}
          disabled={newsLoading}
          className="px-4 py-1.5 bg-[#252536] border border-gray-700 hover:bg-[#2f2f45] text-sm text-gray-300 rounded-lg transition-colors disabled:opacity-50"
        >
          {newsLoading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input 
          type="text" 
          placeholder="Search title, source, author..."
          className="flex-1 bg-[#12121a] border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-brand-blue"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          className="bg-[#12121a] border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-brand-blue appearance-none cursor-pointer w-48"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
        >
          <option value="newest">Sort by Date</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar max-h-[600px]">
        {newsLoading && articles.length === 0 ? (
          <div className="text-center text-gray-500 py-8 animate-pulse">Loading intelligence feed...</div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No articles found.</div>
        ) : (
          filteredArticles.map((article, idx) => {
            const isExpanded = expandedId === idx;
            const titleFirstWord = (article.category || article.source?.name || 'NEWS').split(' ')[0].toUpperCase();
            
            return (
              <div 
                key={idx} 
                className="bg-[#1e1e2d] border border-gray-700 rounded-xl p-2.5 flex items-start gap-4 hover:border-gray-500 transition-colors cursor-pointer group"
                onClick={() => setExpandedId(isExpanded ? null : idx)}
              >
                {/* Left side: Image and Badge */}
                <div className="relative shrink-0 mt-0.5">
                  <div className="absolute -top-2 -left-2 w-5 h-5 bg-[#ff4a5a] rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-[#1e1e2d] z-10 shadow-sm">
                    {idx + 1}
                  </div>
                  
                  <div className="w-24 h-[60px] bg-[#2a2a3c] rounded-lg overflow-hidden flex items-center justify-center">
                    {article.urlToImage ? (
                      <img src={article.urlToImage} alt="" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" loading="lazy" />
                    ) : (
                      <div className="w-full h-full border-[3px] border-gray-500 rounded-md m-1.5 opacity-30"></div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-center min-h-[60px]">
                  <div className="flex items-center gap-3">
                    <span className="text-[#00e5ff] font-extrabold text-[13px] tracking-wider uppercase shrink-0">
                      {titleFirstWord}
                    </span>
                    <span className="text-gray-400 text-[12px] truncate">
                      {article.publishedAt ? format(new Date(article.publishedAt), 'dd/MM/yyyy, HH:mm:ss') : 'Unknown Date'}
                    </span>
                  </div>
                  
                  {article.title && (
                    <div className={`text-gray-200 text-sm mt-1 leading-snug ${isExpanded ? '' : 'line-clamp-1'}`}>
                      {article.title}
                    </div>
                  )}
                  {isExpanded && article.description && (
                    <div className="text-gray-400 text-xs mt-2 italic">
                      {article.description}
                    </div>
                  )}
                </div>

                {/* Right Arrow */}
                <div className="shrink-0 flex items-center justify-center h-[60px]">
                  <button className="bg-[#2a2a3c] rounded-md px-1.5 py-1 text-[#ff4a5a] group-hover:bg-[#3a3a4c] transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                      <path d="M7 10l5 5 5-5z" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
