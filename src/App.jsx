import React, { useState, useEffect } from 'react'
import * as XLSX from 'xlsx'
import { Loader2 } from 'lucide-react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import StudentForm from './components/StudentForm'

const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "Rashmi Pandey", email: "rashmi@rashmi.com", age: 20 },
    { id: 2, name: "Mayank Kumar", email: "mayank@mayank.com", age: 22 }
  ])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const handleAddOrEdit = (data) => {
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...data, id: s.id } : s))
    } else {
      setStudents([...students, { ...data, id: Date.now() }])
    }
    setIsModalOpen(false)
    setEditingStudent(null)
  }

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student record?")) {
      setStudents(students.filter(s => s.id !== id))
    }
  }

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(students)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Students")
    XLSX.writeFile(wb, "Student_Database.xlsx")
  }

  if (loading) return (
    <div className="grid h-screen place-items-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin size-12 text-blue-600" />
        <span className="text-slate-500 font-medium">Syncing Records...</span>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="mx-auto max-w-6xl">
        <Header 
          onAddClick={() => { setEditingStudent(null); setIsModalOpen(true); }} 
          onExport={exportToExcel} 
        />
        
        <StudentTable 
          students={students} 
          onEdit={(s) => { setEditingStudent(s); setIsModalOpen(true); }} 
          onDelete={handleDelete} 
        />

        <StudentForm 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={handleAddOrEdit} 
          editingStudent={editingStudent} 
        />
      </div>
    </div>
  )
}

export default App