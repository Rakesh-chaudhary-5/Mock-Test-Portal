export default function WrongAnswers({ list }) {
  if (list.length === 0) return null;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-exam-danger mb-4 flex items-center gap-2">
        Wrong Answers ({list.length})
      </h2>
      <div className="space-y-4">
        {list.map((item, index) => (
          
          <div key={index} className="bg-exam-card border border-red-900/50 p-6 rounded-lg relative overflow-hidden">
            {console.log(item)}
            <div className="absolute top-0 left-0 w-1 h-full bg-exam-danger"></div>
            <p className="text-lg text-white mb-4"><span className="text-exam-muted mr-2">Q:</span>{item.question}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-900/20 p-3 rounded border border-red-900/30">
                <p className="text-exam-danger font-bold text-sm mb-1">Your Answer</p>
                <p className="text-white line-through opacity-80">{item.options[item.userAnswer]}</p>
              </div>
              <div className="bg-green-900/20 p-3 rounded border border-green-900/30">
                <p className="text-exam-success font-bold text-sm mb-1">Correct Answer</p>
                <p className="text-white">{item.options[item.correctAnswer]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}