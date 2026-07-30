import { useState, useEffect } from 'react';

export default function Timer({ initialMinutes, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    // Check if there's already an active timer running
    const savedEndTime = localStorage.getItem('cbt_exam_endTime');
    if (savedEndTime) {
      const remaining = Math.floor((parseInt(savedEndTime) - Date.now()) / 1000);
      return remaining > 0 ? remaining : 0;
    }
    
    // If no active timer, create a new one and save the exact End Time
    const newEndTime = Date.now() + initialMinutes * 60 * 1000;
    localStorage.setItem('cbt_exam_endTime', newEndTime.toString());
    return initialMinutes * 60;
  });

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    
    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    
    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isDanger = timeLeft < 300;

  return (
    <div className={`font-mono text-sm sm:text-xl font-bold px-2 py-1 sm:px-4 sm:py-2 rounded flex items-center gap-1 sm:gap-2 border ${
      isDanger 
        ? 'bg-exam-danger/20 text-exam-danger border-exam-danger animate-pulse' 
        : 'bg-exam-secondary border-exam-border text-white'
    }`}>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
      </svg>
      {formatTime(timeLeft)}
    </div>
  );
}