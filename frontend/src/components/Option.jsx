export default function Option({ text, label, isSelected, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center p-4 rounded cursor-pointer border transition-all ${
        isSelected 
          ? 'bg-exam-primary/20 border-exam-primary' 
          : 'bg-exam-bg border-exam-border hover:border-exam-muted'
      }`}
    >
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 ${
        isSelected ? 'border-exam-primary' : 'border-exam-muted'
      }`}>
        {isSelected && <div className="w-3 h-3 rounded-full bg-exam-primary" />}
      </div>
      <span className="font-bold mr-4 text-exam-muted">{label}.</span>
      <span className="text-white text-lg">{text}</span>
    </div>
  );
}