import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'

const StudentForm = ({ isOpen, onClose, onSubmit, editingStudent }) => {
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    if (editingStudent) {
      setValue("name", editingStudent.name)
      setValue("email", editingStudent.email)
      setValue("age", editingStudent.age)
    } else {
      reset()
    }
  }, [editingStudent, setValue, reset])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl animate-in zoom-in duration-200">
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {editingStudent ? 'Edit Student Details' : 'Add New Student'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="size-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Full Name</label>
            <input 
              {...register("name", { required: "Name is required" })} 
              className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 focus:ring-2 focus:ring-blue-500 focus:bg-white transition outline-none" 
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Email</label>
            <input 
              {...register("email", { 
                required: "Email is required", 
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" } 
              })} 
              className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 focus:ring-2 focus:ring-blue-500 focus:bg-white transition outline-none" 
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Age</label>
            <input 
              type="number" 
              {...register("age", { required: "Age is required", min: { value: 5, message: "Min age is 5" } })} 
              className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 focus:ring-2 focus:ring-blue-500 focus:bg-white transition outline-none" 
            />
            {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
          </div>
          <button 
            type="submit" 
            className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 transition shadow-lg shadow-blue-200 cursor-pointer"
          >
            {editingStudent ? 'Update Record' : 'Save Record'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default StudentForm