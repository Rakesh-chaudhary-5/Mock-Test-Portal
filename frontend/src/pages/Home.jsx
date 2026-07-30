import { useState, useEffect } from 'react';

export default function Home({ onNavigate, hasSavedExam, onViewPastResult }) {
  const [pastResults, setPastResults] = useState([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('cbt_exam_history') || '[]');
    setPastResults(history);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 flex-1 flex flex-col justify-center min-h-[100dvh]">
      
      <div className="text-center mb-8 sm:mb-10 mt-4 sm:mt-0 flex-shrink-0">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight leading-tight">
          Mock Test Portal
        </h1>
        <p className="text-exam-muted text-base sm:text-lg px-2">
          Create custom mock tests using AI and practice with real-time analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start w-full pb-4 flex-shrink-0">
        
        <div className="bg-exam-card border border-exam-border rounded-xl p-5 sm:p-6 space-y-4 shadow-xl">
          <h2 className="text-lg sm:text-xl font-bold text-white mb-3">Test Panel</h2>
          
          <button
            onClick={() => onNavigate('instructions')}
            className="w-full py-4 bg-exam-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Create New Test
          </button>

          {hasSavedExam ? (
            <button
              onClick={() => onNavigate('exam')}
              className="w-full py-4 bg-exam-secondary border border-exam-border hover:bg-slate-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Retake Last Configured Test
            </button>
          ) : (
            <div className="text-center p-4 border border-dashed border-exam-border rounded-lg text-sm text-exam-muted">
              No custom test generated yet. Click above to create one.
            </div>
          )}
        </div>

        <div className="bg-exam-card border border-exam-border rounded-xl p-5 sm:p-6 shadow-xl h-full flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-exam-warning shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              Exam History
            </h2>
            <span className="text-xs text-exam-muted">Click to view analysis</span>
          </div>
          
          <div className="flex-1 overflow-y-auto max-h-[250px] sm:max-h-[300px] space-y-3 pr-1">
            {pastResults.length === 0 ? (
              <p className="text-exam-muted text-sm italic text-center my-6 sm:my-8">No exam attempts recorded yet.</p>
            ) : (
              pastResults.slice().reverse().map((res, index) => {
                const hasDetailedData = Boolean(res.questions && res.answers);
                
                return (
                  <div 
                    key={res.id || index} 
                    onClick={() => hasDetailedData && onViewPastResult(res)}
                    className={`flex justify-between items-center p-3 bg-exam-bg rounded border border-exam-border text-sm transition-all group ${
                      hasDetailedData 
                        ? 'cursor-pointer hover:bg-[#0a1f35] hover:border-exam-primary' 
                        : 'opacity-70 cursor-not-allowed'
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <span className={`font-semibold text-white block truncate ${hasDetailedData ? 'group-hover:text-exam-primary transition-colors' : ''}`}>
                        {res.topic || 'Custom Exam'}
                      </span>
                      <span className="text-xs text-exam-muted">{res.date} {res.time && `• ${res.time}`}</span>
                    </div>
                    <div className="text-right shrink-0 flex items-center gap-3">
                      <div>
                        <span className="font-bold text-exam-success block">{res.score} / {res.total}</span>
                        <span className="text-xs text-exam-muted">({Math.round((res.score / res.total) * 100)}%)</span>
                      </div>
                      
                      {hasDetailedData && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-exam-muted group-hover:text-exam-primary transition-colors" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        
      </div>

      {/* DEVELOPER SIGNATURE FOOTER */}
      <div className="mt-auto pt-6 pb-2 text-center w-full">
        <p className=" text-xs font-semibold tracking-widest ">
          🔥Developed by <span className='text-orange-600'>R_</span>Chaudhary🔥
        </p>
      </div>

    </div>
  );
}