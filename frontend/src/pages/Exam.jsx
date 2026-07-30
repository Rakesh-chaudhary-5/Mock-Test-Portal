// import { useState, useEffect } from 'react';
// import Navbar from '../components/Navbar';
// import QuestionCard from '../components/QuestionCard';
// import QuestionPalette from '../components/QuestionPalette';
// import ConfirmSubmitModal from '../components/ConfirmSubmitModal';

// export default function Exam({ questions, topic, duration, onSubmitComplete, onNavigate }) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [visited, setVisited] = useState(new Set([0]));
//   const [showModal, setShowModal] = useState(false);

//   // Safe fallback if questions array is empty
//   if (!questions || questions.length === 0) {
//     return (
//       <div className="p-8 text-white flex flex-col items-center justify-center h-screen bg-exam-bg">
//         <p className="mb-4">No questions loaded.</p>
//         <button onClick={() => onNavigate('home')} className="px-4 py-2 bg-exam-primary rounded">Go Home</button>
//       </div>
//     );
//   }

//   const currentQuestion = questions[currentIndex];
//   const totalQuestions = questions.length;

//   // Keyboard Navigation
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (showModal) return;
//       if (e.key === 'ArrowRight') handleNext();
//       if (e.key === 'ArrowLeft') handlePrev();
//     };
//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, [currentIndex, showModal]);

//   const handleSelectOption = (optionIndex) => {
//     setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionIndex }));
//   };

//   const handleClearResponse = () => {
//     const newAnswers = { ...answers };
//     delete newAnswers[currentQuestion.id];
//     setAnswers(newAnswers);
//   };

//   const jumpToQuestion = (index) => {
//     setCurrentIndex(index);
//     setVisited(prev => new Set(prev).add(index));
//   };

//   const handleNext = () => {
//     if (currentIndex < totalQuestions - 1) {
//       jumpToQuestion(currentIndex + 1);
//     }
//   };

//   const handlePrev = () => {
//     if (currentIndex > 0) {
//       jumpToQuestion(currentIndex - 1);
//     }
//   };

//   // Safe scoring logic for both AI and Manual questions
//   const calculateFinalScore = () => {
//     let score = 0;
//     questions.forEach(q => {
//       const actualAnswer = q.correctAnswer !== undefined ? q.correctAnswer : q.answer;
//       if (answers[q.id] === actualAnswer) score++;
//     });
//     return score;
//   };

//   const handleConfirmSubmit = () => {
//     setShowModal(false);
//     onSubmitComplete({ score: calculateFinalScore(), answers });
//   };

//   const handleTimeUp = () => {
//     setShowModal(false);
//     alert("Time is up! Your exam has been automatically submitted.");
//     onSubmitComplete({ score: calculateFinalScore(), answers });
//   };

//   return (
//     /* fixed inset-0 locks the app to the screen edges, stopping double scrollbars */
//     <div className="fixed inset-0 flex flex-col bg-exam-bg overflow-hidden text-white">
      
//       <Navbar 
//         examName={topic || "Government CBT"} 
//         candidateName="Candidate" 
//         duration={duration || 60}
//         onSubmit={() => setShowModal(true)} 
//         onTimeUp={handleTimeUp}
//       />
      
//       <div className="flex flex-col lg:flex-row flex-1 overflow-hidden relative w-full h-full">
        
//         {/* Main Question Area (Scrollable internally) */}
//         <div className="flex-1 flex flex-col p-4 sm:p-6 overflow-y-auto pb-32 lg:pb-6 scroll-smooth">
//           <div className="flex justify-between items-center mb-4">
//             <span className="text-exam-muted font-semibold text-sm sm:text-base">
//               Question {currentIndex + 1} of {totalQuestions}
//             </span>
//             <button 
//               onClick={handleClearResponse}
//               className="hidden lg:block text-exam-danger hover:text-red-400 text-sm font-semibold"
//             >
//               Clear Response
//             </button>
//           </div>

//           <QuestionCard 
//             question={currentQuestion} 
//             selectedAnswer={answers[currentQuestion.id]} 
//             onSelect={handleSelectOption} 
//           />
          
//           {/* Desktop Bottom Controls (Hidden on mobile) */}
//           <div className="hidden lg:flex mt-auto pt-6 justify-between gap-4">
//             <button 
//               onClick={handlePrev} 
//               disabled={currentIndex === 0}
//               className="px-6 py-2 bg-exam-secondary hover:bg-slate-600 disabled:opacity-50 text-white rounded font-medium transition-colors"
//             >
//               Previous
//             </button>
//             <button 
//               onClick={handleNext} 
//               disabled={currentIndex === totalQuestions - 1}
//               className="px-6 py-2 bg-exam-secondary hover:bg-slate-600 disabled:opacity-50 text-white rounded font-medium transition-colors"
//             >
//               Next
//             </button>
//           </div>
//         </div>

//         {/* Right Sidebar Palette */}
//         <div className="w-full lg:w-80 bg-exam-sidebar p-4 border-t lg:border-t-0 lg:border-l border-exam-border flex flex-col shrink-0 lg:h-full z-10 pb-28 lg:pb-4 overflow-y-auto">
//           <QuestionPalette 
//             total={totalQuestions} 
//             currentIndex={currentIndex} 
//             answers={answers} 
//             visited={visited} 
//             questions={questions}
//             onJump={jumpToQuestion} 
//           />
//         </div>
//       </div>

//       {/* MOBILE FIXED BOTTOM BAR */}
//       {/* fixed bottom-0 z-[999] ensures it stays purely at the bottom of the glass */}
//       <div className="fixed bottom-0 left-0 w-full lg:hidden pt-3 pb-3 px-4 bg-exam-bg/95 backdrop-blur-md border-t border-exam-border flex justify-between gap-2 z-[999] shadow-[0_-10px_20px_rgba(0,0,0,0.3)]">
//         <button 
//           onClick={handlePrev} 
//           disabled={currentIndex === 0}
//           className="flex-1 px-2 py-3 bg-exam-secondary hover:bg-slate-600 disabled:opacity-50 text-white rounded text-sm font-bold transition-colors"
//         >
//           ← Prev
//         </button>
        
//         <button 
//           onClick={handleClearResponse}
//           className="flex-1 px-2 py-3 bg-exam-danger/20 text-exam-danger hover:bg-exam-danger hover:text-white border border-exam-danger rounded text-sm font-bold transition-colors"
//         >
//           Clear
//         </button>

//         <button 
//           onClick={handleNext} 
//           disabled={currentIndex === totalQuestions - 1}
//           className="flex-1 px-2 py-3 bg-exam-primary hover:bg-blue-700 disabled:opacity-50 text-white rounded text-sm font-bold transition-colors"
//         >
//           Next →
//         </button>
//       </div>

//       {showModal && (
//         <ConfirmSubmitModal 
//           onConfirm={handleConfirmSubmit} 
//           onCancel={() => setShowModal(false)} 
//         />
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import QuestionCard from '../components/QuestionCard';
import QuestionPalette from '../components/QuestionPalette';
import ConfirmSubmitModal from '../components/ConfirmSubmitModal';

export default function Exam({ questions, topic, duration, onSubmitComplete, onNavigate }) {
  // 1. All useState Hooks at the top
  const [currentIndex, setCurrentIndex] = useState(() => parseInt(localStorage.getItem('cbt_exam_index')) || 0);
  const [answers, setAnswers] = useState(() => JSON.parse(localStorage.getItem('cbt_exam_answers')) || {});
  const [visited, setVisited] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('cbt_exam_visited'));
    return saved ? new Set(saved) : new Set([0]);
  });
  const [showModal, setShowModal] = useState(false);

  // 2. First useEffect Hook
  useEffect(() => {
    localStorage.setItem('cbt_exam_index', currentIndex);
    localStorage.setItem('cbt_exam_answers', JSON.stringify(answers));
    localStorage.setItem('cbt_exam_visited', JSON.stringify([...visited]));
  }, [currentIndex, answers, visited]);

  // Safely define variables BEFORE the next hooks using optional chaining (?.)
  const totalQuestions = questions?.length || 0;
  const currentQuestion = questions?.[currentIndex];

  const jumpToQuestion = (index) => {
    setCurrentIndex(index);
    setVisited(prev => new Set(prev).add(index));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      jumpToQuestion(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      jumpToQuestion(currentIndex - 1);
    }
  };

  // 3. Second useEffect Hook (Keyboard Navigation) MUST be above the early return
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showModal || totalQuestions === 0) return; // Ignore if modal is open or no questions
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, showModal, totalQuestions]); 

  // ==========================================
  // ALL HOOKS ARE DONE. Safe to early return!
  // ==========================================
  
  if (!questions || questions.length === 0) {
    return (
      <div className="p-8 text-white flex flex-col items-center justify-center h-screen bg-exam-bg">
        <p className="mb-4">No questions loaded.</p>
        <button onClick={() => onNavigate('home')} className="px-4 py-2 bg-exam-primary rounded">Go Home</button>
      </div>
    );
  }

  // Action handlers
  const handleSelectOption = (optionIndex) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleClearResponse = () => {
    const newAnswers = { ...answers };
    delete newAnswers[currentQuestion.id];
    setAnswers(newAnswers);
  };

  const clearExamSession = () => {
    localStorage.removeItem('cbt_exam_answers');
    localStorage.removeItem('cbt_exam_index');
    localStorage.removeItem('cbt_exam_visited');
    localStorage.removeItem('cbt_exam_endTime');
  };

  const calculateFinalScore = () => {
    let score = 0;
    questions.forEach(q => {
      const actualAnswer = q.correctAnswer !== undefined ? q.correctAnswer : q.answer;
      if (answers[q.id] === actualAnswer) score++;
    });
    return score;
  };

  const handleConfirmSubmit = () => {
    setShowModal(false);
    clearExamSession();
    onSubmitComplete({ score: calculateFinalScore(), answers });
  };

  const handleTimeUp = () => {
    setShowModal(false);
    clearExamSession();
    alert("Time is up! Your exam has been automatically submitted.");
    onSubmitComplete({ score: calculateFinalScore(), answers });
  };

  // Standard Render
  return (
    <div className="fixed inset-0 flex flex-col bg-exam-bg overflow-hidden text-white">
      
      <Navbar 
        examName={topic || "Government CBT"} 
        candidateName="Candidate" 
        duration={duration || 60}
        onSubmit={() => setShowModal(true)} 
        onTimeUp={handleTimeUp}
      />
      
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden relative w-full h-full">
        
        <div className="flex-1 flex flex-col p-4 sm:p-6 overflow-y-auto pb-32 lg:pb-6 scroll-smooth">
          <div className="flex justify-between items-center mb-4">
            <span className="text-exam-muted font-semibold text-sm sm:text-base">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <button 
              onClick={handleClearResponse}
              className="hidden lg:block text-exam-danger hover:text-red-400 text-sm font-semibold"
            >
              Clear Response
            </button>
          </div>

          <QuestionCard 
            question={currentQuestion} 
            selectedAnswer={answers[currentQuestion.id]} 
            onSelect={handleSelectOption} 
          />
          
          <div className="hidden lg:flex mt-auto pt-6 justify-between gap-4">
            <button 
              onClick={handlePrev} 
              disabled={currentIndex === 0}
              className="px-6 py-2 bg-exam-secondary hover:bg-slate-600 disabled:opacity-50 text-white rounded font-medium transition-colors"
            >
              Previous
            </button>
            <button 
              onClick={handleNext} 
              disabled={currentIndex === totalQuestions - 1}
              className="px-6 py-2 bg-exam-secondary hover:bg-slate-600 disabled:opacity-50 text-white rounded font-medium transition-colors"
            >
              Next
            </button>
          </div>
        </div>

        <div className="w-full lg:w-80 bg-exam-sidebar p-4 border-t lg:border-t-0 lg:border-l border-exam-border flex flex-col shrink-0 lg:h-full z-10 pb-28 lg:pb-4 overflow-y-auto">
          <QuestionPalette 
            total={totalQuestions} 
            currentIndex={currentIndex} 
            answers={answers} 
            visited={visited} 
            questions={questions}
            onJump={jumpToQuestion} 
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full lg:hidden pt-3 pb-3 px-4 bg-exam-bg/95 backdrop-blur-md border-t border-exam-border flex justify-between gap-2 z-[999] shadow-[0_-10px_20px_rgba(0,0,0,0.3)]">
        <button 
          onClick={handlePrev} 
          disabled={currentIndex === 0}
          className="flex-1 px-2 py-3 bg-exam-secondary hover:bg-slate-600 disabled:opacity-50 text-white rounded text-sm font-bold transition-colors"
        >
          ← Prev
        </button>
        
        <button 
          onClick={handleClearResponse}
          className="flex-1 px-2 py-3 bg-exam-danger/20 text-exam-danger hover:bg-exam-danger hover:text-white border border-exam-danger rounded text-sm font-bold transition-colors"
        >
          Clear
        </button>

        <button 
          onClick={handleNext} 
          disabled={currentIndex === totalQuestions - 1}
          className="flex-1 px-2 py-3 bg-exam-primary hover:bg-blue-700 disabled:opacity-50 text-white rounded text-sm font-bold transition-colors"
        >
          Next →
        </button>
      </div>

      {showModal && (
        <ConfirmSubmitModal 
          onConfirm={handleConfirmSubmit} 
          onCancel={() => setShowModal(false)} 
        />
      )}
    </div>
  );
}