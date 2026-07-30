import Option from './Option';

export default function QuestionCard({ question, selectedAnswer, onSelect }) {
  return (
    <div className="bg-exam-card p-6 rounded-lg border border-exam-border flex-1">
      <h2 className="text-xl font-medium text-white mb-6 leading-relaxed">
        {question.question}
      </h2>
      
      <div className="space-y-4">
        {question.options.map((opt, index) => (
          <Option 
            key={index}
            text={opt}
            label={String.fromCharCode(65 + index)} // A, B, C, D
            isSelected={selectedAnswer === index}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
    </div>
  );
}