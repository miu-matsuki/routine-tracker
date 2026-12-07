import type { Routine } from '../types'

type RoutineItemProps = {
  routine: Routine
  onToggle: (routine: Routine) => void
  onDelete: (id: number) => void
}

function RoutineItem({ routine, onToggle, onDelete }: RoutineItemProps) {
  return (
    <li className={routine.doneToday ? 'routine done' : 'routine'}>
      <label>
        <input
          type="checkbox"
          checked={routine.doneToday}
          onChange={() => onToggle(routine)}
        />
        {routine.name}
      </label>
      <span className="streak">🔥 {routine.streak} days</span>
      <button onClick={() => onDelete(routine.id)}>Delete</button>
    </li>
  )
}

export default RoutineItem