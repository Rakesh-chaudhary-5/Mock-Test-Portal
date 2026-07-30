export default function ConfirmSubmitModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-exam-card border border-exam-border p-8 rounded-lg max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Submit Assessment</h2>
        <p className="text-exam-muted mb-8">
          Are you sure you want to submit your test? You will not be able to change your answers after submission.
        </p>
        <div className="flex justify-end gap-4">
          <button 
            onClick={onCancel}
            className="px-6 py-2 bg-exam-secondary hover:bg-slate-600 text-white rounded font-medium transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="px-6 py-2 bg-exam-primary hover:bg-blue-700 text-white rounded font-medium transition-colors"
          >
            Yes, Submit
          </button>
        </div>
      </div>
    </div>
  );
}