// function Header() {
//     return(
// <>
//  <header className="bg-white shadow-md border-b border-gray-200">
//     <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//       <h1 className="text-xl font-semibold text-gray-900">Student Attendance</h1>
//       <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
//         Add New Attendance
//       </button>
//     </div>
//   </header>
// </>
//     );
// }
// export default Header;

import { useState } from "react";
import AddAttendanceModal from "./AddAttendanceModal";

function Header() {
  const [open, setOpen] = useState(false); // 👈 MUST be false

  return (
    <>
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-900">
            Student Attendance
          </h1>

          <button
            onClick={() => setOpen(true)} // 👈 ONLY opens on click
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Add New Attendance
          </button>
        </div>
      </header>

      {/* 👇 Modal renders ONLY when open=true */}
      {open && <AddAttendanceModal onClose={() => setOpen(false)} />}
    </>
  );
}

export default Header;
