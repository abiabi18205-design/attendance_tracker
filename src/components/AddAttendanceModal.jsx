function AddAttendanceModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md rounded-xl shadow-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          Add Attendance
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Roll Number"
            className="w-full border px-3 py-2 rounded-lg"
          />

          <input
            type="text"
            placeholder="Student Name"
            className="w-full border px-3 py-2 rounded-lg"
          />

          <select className="w-full border px-3 py-2 rounded-lg">
            <option>Present</option>
            <option>Absent</option>
          </select>

          <textarea
            placeholder="Remarks"
            className="w-full border px-3 py-2 rounded-lg"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAttendanceModal;
