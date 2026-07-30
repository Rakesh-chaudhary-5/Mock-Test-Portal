export default function ProgressBar({ percentage, color = "bg-exam-primary" }) {
  return (
    <div className="w-full bg-exam-bg rounded-full h-4 mb-2 overflow-hidden border border-exam-border">
      <div 
        className={`${color} h-4 rounded-full transition-all duration-500`} 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}