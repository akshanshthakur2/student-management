import React from 'react'
import { Edit, Trash2 } from 'lucide-react'

const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-50/50 text-slate-600 uppercase font-bold text-xs">
          <tr>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Email</th>
            <th className="px-6 py-4">Age</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-900">{student.name}</td>
              <td className="px-6 py-4 text-slate-600">{student.email}</td>
              <td className="px-6 py-4 text-slate-600">{student.age}</td>
              <td className="px-6 py-4 text-right space-x-2">
                <button 
                  onClick={() => onEdit(student)} 
                  className="p-2 text-slate-400 hover:text-blue-600 transition cursor-pointer"
                >
                  <Edit className="size-4" />
                </button>
                <button 
                  onClick={() => onDelete(student.id)} 
                  className="p-2 text-slate-400 hover:text-red-600 transition cursor-pointer"
                >
                  <Trash2 className="size-4" />
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="4" className="px-6 py-10 text-center text-slate-400 font-medium">
                No student records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable