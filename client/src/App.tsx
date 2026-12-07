import { useEffect, useState } from 'react'
import {
  addRoutine,
  checkRoutine,
  deleteRoutine,
  fetchRoutines,
  getToday,
  uncheckRoutine,
} from './api'
import RoutineForm from './components/RoutineForm'
import RoutineItem from './components/RoutineItem'
import type { Routine } from './types'

function App() {
  const [routines, setRoutines] = useState<Routine[]>([])

  const loadRoutines = async () => {
    setRoutines(await fetchRoutines())
  }

  useEffect(() => {
    fetchRoutines().then(setRoutines)
  }, [])

  const handleAdd = async (name: string) => {
    await addRoutine(name)
    loadRoutines()
  }

  const handleToggle = async (routine: Routine) => {
    if (routine.doneToday) {
      await uncheckRoutine(routine.id)
    } else {
      await checkRoutine(routine.id)
    }
    loadRoutines()
  }

  const handleDelete = async (id: number) => {
    await deleteRoutine(id)
    loadRoutines()
  }

  const doneCount = routines.filter((routine) => routine.doneToday).length

  return (
    <main className="app">
      <h1>Daily Routine</h1>
      <p>
        {getToday()} : {doneCount} / {routines.length} done
      </p>

      <RoutineForm onAdd={handleAdd} />

      <ul className="routine-list">
        {routines.map((routine) => (
          <RoutineItem
            key={routine.id}
            routine={routine}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </main>
  )
}

export default App