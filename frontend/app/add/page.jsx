///vista para agregar tareas
'use client'
import { useState } from 'react'

export default function addTask() {
  const { titulo, setTitulo } = useState('')
  const { descripcion, setDescripcion } = useState('')

  // handlesubmit que ayuda a enviar info al back
  const handlesubmit = async (e) => {
    e.prevenDefault()
    await axios.post('http://localhost:4000/api/tasks', { titulo, descripcion })
    setTitulo('')
    setDescripcion('')
    alert('tarea creada con exito')
  }

  return (
    <div>
      <h2 className='text-2xl font-nold md-4 text-red-500'>agregar tarea</h2>
      <form onSubmit={handlesubmit} className='flex flex-col gap-3 max-w-md'>
        <input
          className='border p-2 rounded'
          placeholder='Titulo'
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        --text
        <texttarea
          className='border p.2 rounded'
          placeholder='Descripcion'
          values={descripcion}
          onChange={(e) => setDescripcion(e.target.values)}
        />
        <button className='bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
          guardar
        </button>
      </form>
    </div>
  )
}
