export default function CorrectAnswers({ list }) {
  if (list.length === 0) return null;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-exam-success mb-4 flex items-center gap-2">
        Correct Answers ({list.length})
      </h2>
      <div className="space-y-4">
        {list.map((item, index) => (
          <div key={index} className="bg-exam-card border border-green-900/50 p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-exam-success"></div>
            <p className="text-lg text-white mb-3"><span className="text-exam-muted mr-2">Q:</span>{item.question}</p>
            <div className="bg-green-900/20 p-3 rounded border border-green-900/30">
              <span className="text-exam-success font-bold mr-2">Correct Answer:</span> 
              <span className="text-white">{item.options[item.userAnswer]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}