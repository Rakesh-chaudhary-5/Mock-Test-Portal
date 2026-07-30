import WrongAnswers from "./WrongAnswers";

export default function ResultCard({ total, attempted, notAttempted, correct, wrong, percentage, isPass }) {
  const correctMarks = correct * 1;
const negativeMarks = wrong * 0.25;
const totalMarks = (correctMarks - negativeMarks).toFixed(2);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
        <h4 className="text-exam-muted text-sm font-bold uppercase tracking-wider mb-2">Total Questions</h4>
        <p className="text-4xl font-black text-white">{total}</p>
      </div>
      <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
        <h4 className="text-exam-muted text-sm font-bold uppercase tracking-wider mb-2">Attempted</h4>
        <p className="text-4xl font-black text-exam-primary">{attempted}</p>
        <p className="text-sm text-exam-muted mt-1">{notAttempted} Not Attempted</p>
      </div>
      <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
        <h4 className="text-exam-muted text-sm font-bold uppercase tracking-wider mb-2">Correct / Wrong</h4>
        <p className="text-4xl font-black text-exam-success">{correct} <span className="text-exam-muted text-2xl">/</span> <span className="text-exam-danger">{wrong}</span></p>
      </div>

      
      {/* <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
      </div> */}
      
            <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
            {/* <div className="flex items-center gap-4"> */}
              <h4 className="text-exam-muted text-sm font-bold uppercase tracking-wider ">Correct Marks</h4>
              <p className={"text-4xl font-black text-exam-success"}>
                {correctMarks}
              </p>
              {/* </div> */}
            </div>

            <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
             {/* <div className="flex items-center gap-4"> */}
              <h4 className="text-exam-muted text-sm font-bold uppercase tracking-wider ">Incorrect Marks</h4>
              <p className={"text-4xl font-black text-exam-danger"}>
                {negativeMarks}
              </p>
              {/* </div> */}
            </div>

            <div className="bg-exam-card p-6 rounded-lg border border-exam-border text-center">
             {/* <div className="flex items-center gap-4"> */}
              <h4 className="text-exam-muted text-sm font-bold uppercase tracking-wider ">Total Marks</h4>
              <p className={"text-4xl font-black text-yellow-500"}>
                {totalMarks}
              </p>
              {/* </div> */}
            </div>

    </div>
  );
}