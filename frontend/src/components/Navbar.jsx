import Timer from './Timer';

export default function Navbar({ examName, candidateName, duration = 60, onSubmit, onTimeUp }) {
  return (
    <nav className="bg-exam-card border-b border-exam-border p-3 sm:p-4 flex flex-col gap-3 z-10 relative shadow-md">
      <div className="flex justify-between items-start sm:items-center w-full">
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-exam-primary rounded flex shrink-0 items-center justify-center font-bold text-lg sm:text-xl text-white">
            G
          </div>
          <div className="truncate pr-2">
            <h1 className="text-base sm:text-lg font-bold text-white truncate">{examName}</h1>
            <p className="text-xs sm:text-sm text-exam-muted truncate">{candidateName}</p>
          </div>
        </div>
        
        <div className="shrink-0">
          <Timer initialMinutes={duration} onTimeUp={onTimeUp} />
        </div>
      </div>
      
      <div className="block lg:hidden w-full">
         <button 
          onClick={onSubmit}
          className="w-full py-2 bg-exam-primary hover:bg-blue-700 text-white text-sm rounded font-bold transition-colors"
        >
          Submit Test
        </button>
      </div>
    </nav>
  );
}