import { useState } from 'react';

export default function QuestionPalette({ total, currentIndex, answers, visited, questions, onJump }) {
  // State to manage mobile toggle (default is false/hidden to save space)
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (index) => {
    if (index === currentIndex) return 'bg-exam-warning text-white border-exam-warning'; // Current
    if (answers[questions[index].id] !== undefined) return 'bg-exam-success text-white border-exam-success'; // Answered
    if (visited.has(index)) return 'bg-exam-primary text-white border-exam-primary'; // Visited but not answered
    return 'bg-exam-secondary text-exam-muted border-transparent'; // Not Visited
  };

  return (
    <div className="flex flex-col h-full">
      
      {/* Mobile Toggle Header */}
      <div 
        className="flex justify-between items-center mb-4 lg:mb-4 cursor-pointer lg:cursor-default bg-exam-card lg:bg-transparent p-3 lg:p-0 rounded border border-exam-border lg:border-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="font-bold text-white text-lg">Question Palette</h3>
        
        {/* Toggle Icon - Only visible on mobile (lg:hidden) */}
        <button className="lg:hidden text-exam-muted hover:text-white transition-colors focus:outline-none">
          {isExpanded ? (
            /* Down Arrow (Click to Hide) */
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          ) : (
            /* Up Arrow (Click to Reveal) */
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          )}
        </button>
      </div>

      {/* Collapsible Content Area */}
      {/* Hidden on mobile unless expanded. Always flex on desktop (lg:flex) */}
      <div className={`${isExpanded ? 'flex' : 'hidden'} lg:flex flex-col flex-1`}>
        
        <div className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-2 mb-8 overflow-y-auto max-h-[40vh] lg:max-h-[50vh] pr-1">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => onJump(i)}
              className={`aspect-square w-full max-w-[3rem] mx-auto rounded flex items-center justify-center font-medium border-2 transition-colors text-sm sm:text-base ${getStatusColor(i)}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="mt-auto space-y-3 text-xs sm:text-sm">
          <h4 className="font-bold text-exam-muted border-b border-exam-border pb-2 mb-2">Legend</h4>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-exam-warning shrink-0"></div> 
              <span className="truncate">Current</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-exam-success shrink-0"></div> 
              <span className="truncate">Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-exam-primary shrink-0"></div> 
              <span className="truncate text-left leading-tight">Visited <br className="hidden lg:block"/> (Not Answered)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-exam-secondary shrink-0"></div> 
              <span className="truncate">Not Visited</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}