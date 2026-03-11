import React from 'react'
import { Download, Plus } from 'lucide-react'

const Header = ({ onAddClick, onExport }) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Student Registry</h1>
        <p className="text-slate-500">Manage student records and exports.</p>
      </div>
      <div className="flex gap-3">
        <button 
          onClick={onExport} 
          className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 transition cursor-pointer"
        >
          <Download className="size-4" /> Export Excel
        </button>
        <button 
          onClick={onAddClick} 
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition cursor-pointer"
        >
          <Plus className="size-4" /> Add Student
        </button>
      </div>
    </header>
  )
}

export default Header