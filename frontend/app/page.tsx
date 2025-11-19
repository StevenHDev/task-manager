'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

interface Task {
  id: number
  titulo: string
  descripcion: string
  estado?: boolean
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]) // ✅ se define el tipo del estado

  useEffect(() => {
    axios
      .get('http://localhost:4000/api/tasks')
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className='p-6'>
      <h2 className='text-2xl font-bold mb-4'>Lista de tareas</h2>

      <div className='grid gap-4'>
        {tasks.map((t) => (
          <div key={t.id} className='p-4 border rounded-lg shadow bg-white'>
            <h3 className='font-semibold text-lg'>{t.titulo}</h3>
            <p>{t.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
