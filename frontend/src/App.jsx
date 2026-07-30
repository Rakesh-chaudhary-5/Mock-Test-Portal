
// import { useState, useEffect } from 'react';
// import Home from './pages/Home';
// import Instructions from './pages/Instructions';
// import Exam from './pages/Exam';
// import Result from './pages/Result';

// export default function App() {
//   // Initialize state directly from LocalStorage to survive refreshes
//   const [currentPage, setCurrentPage] = useState(() => localStorage.getItem('cbt_current_page') || 'home');
//   const [questions, setQuestions] = useState([]);
//   const [currentTopic, setCurrentTopic] = useState('');
//   const [currentDuration, setCurrentDuration] = useState(60);
//   const [lastExamResult, setLastExamResult] = useState(() => JSON.parse(localStorage.getItem('cbt_last_result') || 'null'));

//   useEffect(() => {
//     const saved = localStorage.getItem('cbt_active_questions');
//     const topic = localStorage.getItem('cbt_active_topic');
//     const duration = localStorage.getItem('cbt_active_duration');
    
//     if (saved && topic) {
//       setQuestions(JSON.parse(saved));
//       setCurrentTopic(topic);
//       if (duration) setCurrentDuration(parseInt(duration));
//     }
//   }, []);

//   // Custom navigation handler to keep localStorage in sync
//   const handleNavigate = (page) => {
//     setCurrentPage(page);
//     localStorage.setItem('cbt_current_page', page);

//     // If leaving the exam flow voluntarily, clear the active exam session memory
//     if (page === 'home' || page === 'instructions') {
//       localStorage.removeItem('cbt_exam_answers');
//       localStorage.removeItem('cbt_exam_index');
//       localStorage.removeItem('cbt_exam_visited');
//       localStorage.removeItem('cbt_exam_endTime');
//       localStorage.removeItem('cbt_last_result');
//     }
//   };

//   const handleSaveExam = (compiledQuestions, topicName, duration) => {
//     setQuestions(compiledQuestions);
//     setCurrentTopic(topicName);
//     setCurrentDuration(duration);
    
//     localStorage.setItem('cbt_active_questions', JSON.stringify(compiledQuestions));
//     localStorage.setItem('cbt_active_topic', topicName);
//     localStorage.setItem('cbt_active_duration', duration.toString());
//   };

//   const handleExamSubmit = (finalScoreSummary) => {
//     const currentHistory = JSON.parse(localStorage.getItem('cbt_exam_history') || '[]');
//     const completeEntry = {
//       topic: currentTopic,
//       score: finalScoreSummary.score,
//       total: questions.length,
//       date: new Date().toLocaleDateString()
//     };
//     localStorage.setItem('cbt_exam_history', JSON.stringify([...currentHistory, completeEntry]));
    
//     setLastExamResult(finalScoreSummary);
//     localStorage.setItem('cbt_last_result', JSON.stringify(finalScoreSummary));
    
//     handleNavigate('results');
//   };

//   return (
//     <div className="min-h-screen bg-exam-bg flex flex-col text-white font-sans selection:bg-exam-primary/30">
//       {currentPage === 'home' && (
//         <Home onNavigate={handleNavigate} hasSavedExam={questions.length > 0} />
//       )}
//       {currentPage === 'instructions' && (
//         <Instructions onNavigate={handleNavigate} onSaveExam={handleSaveExam} />
//       )}
//       {currentPage === 'exam' && (
//         <Exam 
//           questions={questions} 
//           topic={currentTopic} 
//           duration={currentDuration}
//           onSubmitComplete={handleExamSubmit} 
//           onNavigate={handleNavigate} 
//         />
//       )}
//       {currentPage === 'results' && (
//         <Result 
//           questions={questions} 
//           answers={lastExamResult?.answers || {}} 
//           onNavigate={handleNavigate} 
//         />
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Instructions from './pages/Instructions';
import Exam from './pages/Exam';
import Result from './pages/Result';

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => localStorage.getItem('cbt_current_page') || 'home');
  const [questions, setQuestions] = useState([]);
  const [currentTopic, setCurrentTopic] = useState('');
  const [currentDuration, setCurrentDuration] = useState(60);
  const [lastExamResult, setLastExamResult] = useState(() => JSON.parse(localStorage.getItem('cbt_last_result') || 'null'));
  
  // NEW: State to hold historical test data when viewing from dashboard
  const [viewingPastResult, setViewingPastResult] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('cbt_active_questions');
    const topic = localStorage.getItem('cbt_active_topic');
    const duration = localStorage.getItem('cbt_active_duration');
    
    if (saved && topic) {
      setQuestions(JSON.parse(saved));
      setCurrentTopic(topic);
      if (duration) setCurrentDuration(parseInt(duration));
    }
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    localStorage.setItem('cbt_current_page', page);

    // Clear past viewing state if we go home
    if (page === 'home') {
      setViewingPastResult(null);
    }

    if (page === 'home' || page === 'instructions') {
      localStorage.removeItem('cbt_exam_answers');
      localStorage.removeItem('cbt_exam_index');
      localStorage.removeItem('cbt_exam_visited');
      localStorage.removeItem('cbt_exam_endTime');
      // We do NOT remove cbt_last_result so they can still see it if needed
    }
  };

  const handleSaveExam = (compiledQuestions, topicName, duration) => {
    setQuestions(compiledQuestions);
    setCurrentTopic(topicName);
    setCurrentDuration(duration);
    
    localStorage.setItem('cbt_active_questions', JSON.stringify(compiledQuestions));
    localStorage.setItem('cbt_active_topic', topicName);
    localStorage.setItem('cbt_active_duration', duration.toString());
  };

  // const handleExamSubmit = (finalScoreSummary) => {
  //   const currentHistory = JSON.parse(localStorage.getItem('cbt_exam_history') || '[]');
    
  //   // NEW: We now save the FULL questions array and the user's answers into history
  //   const completeEntry = {
  //     id: Date.now().toString(),
  //     topic: currentTopic,
  //     score: finalScoreSummary.score,
  //     total: questions.length,
  //     date: new Date().toLocaleDateString(),
  //     time: new Date().toLocaleTimeString(), // Added time for better tracking
  //     questions: questions,
  //     answers: finalScoreSummary.answers
  //   };
    
  //   localStorage.setItem('cbt_exam_history', JSON.stringify([...currentHistory, completeEntry]));
    
  //   setLastExamResult(finalScoreSummary);
  //   localStorage.setItem('cbt_last_result', JSON.stringify(finalScoreSummary));
    
  //   handleNavigate('results');
  // };

  const handleExamSubmit = (finalScoreSummary) => {
    let currentHistory = JSON.parse(localStorage.getItem('cbt_exam_history') || '[]');
    
    const completeEntry = {
      id: Date.now().toString(),
      topic: currentTopic,
      score: finalScoreSummary.score,
      total: questions.length,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(), 
      questions: questions,
      answers: finalScoreSummary.answers
    };
    
    // NAYA LOGIC: History array mein naya test add karo
    currentHistory.push(completeEntry);

    // AUTO-CLEANUP: Agar history mein 50 se zyada tests ho jayein, toh sabse purana (index 0) delete kar do
    if (currentHistory.length > 50) {
      // .shift() removes the first (oldest) item from the array
      currentHistory.shift(); 
    }

    localStorage.setItem('cbt_exam_history', JSON.stringify(currentHistory));
    
    setLastExamResult(finalScoreSummary);
    localStorage.setItem('cbt_last_result', JSON.stringify(finalScoreSummary));
    
    handleNavigate('results');
  };

  // NEW: Handler to open a past test
  const handleViewPastResult = (historyItem) => {
    setViewingPastResult(historyItem);
    handleNavigate('results');
  };

  return (
    <div className="min-h-screen bg-exam-bg flex flex-col text-white font-sans selection:bg-exam-primary/30">
      {currentPage === 'home' && (
        <Home 
          onNavigate={handleNavigate} 
          hasSavedExam={questions.length > 0} 
          onViewPastResult={handleViewPastResult} 
        />
      )}
      {currentPage === 'instructions' && (
        <Instructions onNavigate={handleNavigate} onSaveExam={handleSaveExam} />
      )}
      {currentPage === 'exam' && (
        <Exam 
          questions={questions} 
          topic={currentTopic} 
          duration={currentDuration}
          onSubmitComplete={handleExamSubmit} 
          onNavigate={handleNavigate} 
        />
      )}
      {currentPage === 'results' && (
        <Result 
          // NEW: If viewing a past result, pass its data. Otherwise, pass active test data.
          questions={viewingPastResult ? viewingPastResult.questions : questions} 
          answers={viewingPastResult ? viewingPastResult.answers : (lastExamResult?.answers || {})} 
          onNavigate={handleNavigate} 
        />
      )}
    </div>
  );
}