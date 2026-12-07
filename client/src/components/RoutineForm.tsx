import { useState } from 'react'

type RoutineFormProps = {
  onAdd: (name: string) => void
}

function RoutineForm({ onAdd }: RoutineFormProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(name)
    setName('')
  }

  return (
    <form className="routine-form" onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New routine"
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default RoutineForm