import axios from 'axios';
import { useState } from 'react';

export default function Instructions({ onNavigate, onSaveExam }) {
  const [examName, setExamName] = useState('GSRTC');
  const [topicName, setTopicName] = useState('');
  const [questionCount, setQuestionCount] = useState(40);
  const [examDuration, setExamDuration] = useState(60); // Default 60 minutes
    const [userData, setUserData] = useState({
      testName: "GSRTC",
      topicName: "",
    });

  
  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState('');

  const generatePrompt = () => {
    const safeExam = examName.trim() || 'Government';
    const safeTopic = topicName.trim() || '[YOUR TOPIC]';
    const safeCount = Math.min(Math.max(parseInt(questionCount) || 1, 1), 50);

    return `Act as an expert Chief Examiner and Paper Setter for ${safeExam}  with deep experience analyzing previous GPSC, GSSSB,  ${safeExam}, and Gujarat Government recruitment exams.

I have completed the following topic:
Topic: ${safeTopic}

Your task is to create a highly realistic, competitive-level mock test based ONLY on this specific topic.

Create a REAL EXAM LEVEL mock test based ONLY on this topic.

Requirements:
• Total Questions: ${safeCount}
• Language: Gujarati
• Difficulty:
  - Easy: 20%
  - Moderate: 50%
  - Difficult: 30%

Question Style:
- Similar to actual ${safeExam} exams.
- Avoid obvious or direct questions.
- Include conceptual, statement-based, matching, application-based, and elimination questions.
- Include tricky options that test understanding instead of memorization.
- Use scientific names wherever appropriate.
- Include questions from previous Gujarat Government exam patterns whenever possible (without copying exactly).

Question Distribution:
- 25% Concept-based
- 25% Fact-based
- 20% Statement (સાચું/ખોટું પ્રકાર)
- 15% Assertion-Reason or Application-based
- 15% Higher-level tricky MCQs

At the end provide ONLY a valid raw JSON array containing objects with the exact structure shown below. Do not use emojis. Keep the paper exactly like an actual competitive exam. Do not include any markdown code blocks, introductory text, or concluding explanations.

[
  {
    "id": 1,
    "question": "પ્રશ્ન અહીં લખો...",
    "options": ["વિકલ્પ A", "વિકલ્પ B", "વિકલ્પ C", "વિકલ્પ D"],
    "correctAnswer": 0
  }
]`;
  };

        const put = async () => {
        try {
          const res = await axios.post("https://mock-test-portal-2vm0.onrender.com/userData",userData);

          console.log(res.data);
        } catch (err) {
          console.log(err);
        }
    };  

  const handleBuildTest = async () => {
    setError('');
    if (!topicName.trim()) {
      setError('Please provide a Topic Name for your test.');
      return;
    }
    try {
      const parsedData = JSON.parse(jsonInput.trim());
      if (!Array.isArray(parsedData) || parsedData.length === 0) {
        throw new Error('Data must be a non-empty array of questions.');
      }
      
      if (!parsedData[0].question || !Array.isArray(parsedData[0].options)) {
        throw new Error('Invalid JSON format. Please ensure the AI followed the exact structure.');
      }

      const formattedData = parsedData.map((q, index) => ({
        ...q,
        id: index + 1
      }));

      const fullExamTitle = `${examName} - ${topicName}`;
      
      // Pass the customized duration along with data
      const finalDuration = parseInt(examDuration) || 60;
      onSaveExam(formattedData, fullExamTitle, finalDuration);

    put();
    
      onNavigate('exam');
    } catch (err) {
      setError('Invalid JSON format. Make sure you copied ONLY the array [ ... ] from the AI response, without any extra text like "Here is your JSON".');
    }
  };

  const handleCountChange = (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) val = '';
    else if (val > 50) val = 50;
    else if (val < 1) val = 1;
    setQuestionCount(val);
  };

  const handleDurationChange = (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) val = '';
    else if (val < 1) val = 1;
    setExamDuration(val);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8 flex-1 w-full pb-20">
      <button 
        onClick={() => onNavigate('home')}
        className="text-exam-muted hover:text-white mb-6 text-sm flex items-center gap-1 transition-colors bg-exam-card/50 px-3 py-2 rounded-lg sm:bg-transparent sm:p-0"
      >
        ← Back to Dashboard
      </button>

      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 leading-tight">
        Test Configuration Engine
      </h2>
      
      <div className="space-y-4 sm:space-y-6">
        
        <div className="bg-exam-card border border-exam-border rounded-xl p-4 sm:p-5 shadow-lg">
          <h3 className="block text-base font-bold text-white mb-4 border-b border-exam-border pb-2">
            1. Define Exam Parameters
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-exam-muted mb-1">Target Exam Name</label>
              <input 
                type="text" 
                value={examName}
                  onChange={(e) => {
                    setExamName(e.target.value);
                    setUserData({
                      ...userData,
                      testName: e.target.value,
                    });
                  }}               
                   placeholder="e.g., Gujarat Forest Guard (વનરક્ષક)"
                className="w-full bg-exam-bg border border-exam-border text-white px-3 py-2 rounded focus:outline-none focus:border-exam-primary text-sm sm:text-base transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              <div className="sm:col-span-3">
                <label className="block text-sm font-semibold text-exam-muted mb-1">Topic / Syllabus Module</label>
                <input 
                  type="text" 
                  value={topicName}
                  onChange={(e) => {
                    setTopicName(e.target.value);
                    setUserData({
                      ...userData,
                      topicName: e.target.value,
                    });
                  }}
                  placeholder="e.g., રોડ સેફટી"
                  className="w-full bg-exam-bg border border-exam-border text-white px-3 py-2 rounded focus:outline-none focus:border-exam-primary text-sm sm:text-base transition-colors"
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-sm font-semibold text-exam-muted mb-1">Questions</label>
                <div className="relative">
                  <input 
                    type="number" 
                    min="1" 
                    max="50"
                    value={questionCount}
                    onChange={handleCountChange}
                    className="w-full bg-exam-bg border border-exam-border text-white px-3 py-2 rounded focus:outline-none focus:border-exam-primary text-sm sm:text-base transition-colors pr-8"
                  />
                  <span className="absolute right-3 top-2 text-exam-muted text-sm font-bold opacity-50">/50</span>
                </div>
              </div>

              <div className="sm:col-span-1">
                <label className="block text-sm font-semibold text-exam-muted mb-1">Time (Min)</label>
                <input 
                  type="number" 
                  min="1"
                  value={examDuration}
                  onChange={handleDurationChange}
                  className="w-full bg-exam-bg border border-exam-border text-white px-3 py-2 rounded focus:outline-none focus:border-exam-primary text-sm sm:text-base transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-exam-card border border-exam-border rounded-xl p-4 sm:p-5 shadow-lg space-y-3">
          <div className="flex justify-between items-end border-b border-exam-border pb-2 mb-2">
            <h3 className="text-base font-bold text-white">2. AI Generation Prompt</h3>
            <button 
              onClick={() => navigator.clipboard.writeText(generatePrompt())}
              className="text-xs bg-exam-primary/20 hover:bg-exam-primary text-exam-primary hover:text-white px-3 py-1 rounded transition-colors font-semibold"
            >
              COPY PROMPT
            </button>
          </div>
          <p className="text-xs sm:text-sm text-exam-muted mb-2">
            નીચે આપેલ પ્રોમ્પ્ટને કૉપી કરીને ChatGPT, Gemini અથવા Claude માં પેસ્ટ કરો.
          </p>
          <div className="relative bg-[#040d17] border border-exam-border rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-exam-muted max-h-48 overflow-y-auto whitespace-pre-wrap select-all leading-relaxed shadow-inner">
            {generatePrompt()}
          </div>
        </div>

        <div className="bg-exam-card border border-exam-border rounded-xl p-4 sm:p-5 shadow-lg space-y-3">
          <h3 className="block text-base font-bold text-white mb-2 border-b border-exam-border pb-2">
            3. AI પરિણામ પેસ્ટ કરો અને ટેસ્ટ શરૂ કરો
          </h3>
          <p className="text-xs sm:text-sm text-exam-muted mb-2">
            Paste the raw JSON array <code>[ ... ]</code> below:
          </p>
          <textarea 
            rows={5}
            placeholder='[\n  {\n    "id": 1,\n    "question": "...", \n    "options": ["A", "B", "C", "D"],\n    "correctAnswer": 0\n  }\n]'
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="w-full bg-[#040d17] border border-exam-border text-white px-3 py-3 rounded-lg font-mono text-xs sm:text-sm focus:outline-none focus:border-exam-primary shadow-inner resize-y"
          />
          {error && (
            <div className="bg-exam-danger/10 border border-exam-danger/50 text-exam-danger p-3 rounded text-xs sm:text-sm font-semibold flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}
          
          <button
            onClick={handleBuildTest}
            className="w-full mt-4 py-4 bg-exam-success hover:bg-emerald-600 text-white font-black text-sm sm:text-base rounded-lg transition-colors shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] flex justify-center items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            START EXAM
          </button>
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