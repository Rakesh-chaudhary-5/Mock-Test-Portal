// import ResultCard from '../components/ResultCard';
// import CorrectAnswers from '../components/CorrectAnswers';
// import WrongAnswers from '../components/WrongAnswers';
// import ProgressBar from '../components/ProgressBar';

// export default function Result({ questions, answers, onRetry }) {
//   const total = questions.length;
//   const attempted = Object.keys(answers).length;
//   const notAttempted = total - attempted;
  
//   let correct = 0;
//   let wrong = 0;
//   const correctList = [];
//   const wrongList = [];

//   questions.forEach(q => {
//     const userAnswer = answers[q.id];
//     if (userAnswer === q.answer) {
//       correct++;
//       correctList.push({ ...q, userAnswer });
//     } else if (userAnswer !== undefined) {
//       wrong++;
//       wrongList.push({ ...q, userAnswer });
//     }
//   });

//   const percentage = ((correct / total) * 100).toFixed(2);
//   const isPass = percentage >= 40; // Example passing criteria

//   return (
//     <div className="min-h-screen p-6 md:p-12 overflow-y-auto">
//       <div className="max-w-5xl mx-auto space-y-8">
        
//         <div className="flex justify-between items-center">
//           <h1 className="text-3xl font-bold text-white">Examination Results</h1>
//           <button onClick={onRetry} className="px-6 py-2 bg-exam-primary hover:bg-blue-700 rounded text-white font-medium">
//             Retake Exam
//           </button>
//         </div>

//         <ResultCard 
//           total={total}
//           attempted={attempted}
//           notAttempted={notAttempted}
//           correct={correct}
//           wrong={wrong}
//           percentage={percentage}
//           isPass={isPass}
//         />

//         {/* <div className="bg-exam-card p-6 rounded-lg border border-exam-border">
//           <h3 className="text-xl font-semibold mb-4 text-white">Overall Performance</h3>
//           <ProgressBar percentage={percentage} color={isPass ? 'bg-exam-success' : 'bg-exam-danger'} />
//         </div> */}

//         <WrongAnswers list={wrongList} />
//         <CorrectAnswers list={correctList} />
        
//       </div>
//     </div>
//   );
// }

import ResultCard from '../components/ResultCard';
import CorrectAnswers from '../components/CorrectAnswers';
import WrongAnswers from '../components/WrongAnswers';
import ProgressBar from '../components/ProgressBar';

export default function Result({ questions, answers, onNavigate }) {
  // Safe fallback to prevent crashes if data is missing
  if (!questions || !answers) return null;

  const total = questions.length;
  const attempted = Object.keys(answers).length;
  const notAttempted = total - attempted;
  
  let correct = 0;
  let wrong = 0;
  const correctList = [];
  const wrongList = [];

  questions.forEach(q => {
    const userAnswer = answers[q.id];
    
    // We check for correctAnswer (from AI JSON) or answer (from old manual data)
    const actualAnswer = q.correctAnswer !== undefined ? q.correctAnswer : q.answer;

    if (userAnswer === actualAnswer) {
      correct++;
      correctList.push({ ...q, userAnswer, actualAnswer });
    } else if (userAnswer !== undefined) {
      wrong++;
      wrongList.push({ ...q, userAnswer, actualAnswer });
    }
  });

  const percentage = ((correct / total) * 100).toFixed(2);
  const isPass = percentage >= 40; // 40% passing criteria

  return (
    <div className="min-h-[100dvh] p-4 sm:p-6 md:p-12 overflow-y-auto bg-exam-bg">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 pb-10">
        
        {/* Mobile Responsive Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-4 sm:mt-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Examination Results</h1>
          <button 
            onClick={() => onNavigate('home')} 
            className="w-full sm:w-auto px-6 py-3 bg-exam-primary hover:bg-blue-700 rounded-lg text-white font-bold transition-colors shadow-lg"
          >
            Back to Dashboard
          </button>
        </div>

        <ResultCard 
          total={total}
          attempted={attempted}
          notAttempted={notAttempted}
          correct={correct}
          wrong={wrong}
          percentage={percentage}
          isPass={isPass}
        />

        {/* <div className="bg-exam-card p-4 sm:p-6 rounded-xl border border-exam-border shadow-lg">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-white">Overall Performance</h3>
          <ProgressBar percentage={percentage} color={isPass ? 'bg-exam-success' : 'bg-exam-danger'} />
        </div> */}

        {/* Detailed Breakdown */}
        <WrongAnswers list={wrongList} />
        <CorrectAnswers list={correctList} />
        
      </div>
    </div>
  );
}