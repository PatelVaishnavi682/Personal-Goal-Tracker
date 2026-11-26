import './index.css'

const GoalItem = ({goal, onDeleteGoal, onUpdateGoal, onEditGoal}) => {
  const handleProgressChange = event => {
    const progress = Number(event.target.value)

    onUpdateGoal({
      ...goal,
      progress: progress,
      status: progress === 100 ? 'Completed' : 'In Progress',
    })
  }

  const handleComplete = () => {
    const newProgress = goal.progress === 100 ? 0 : 100

    onUpdateGoal({
      ...goal,
      progress: newProgress,
      status: newProgress === 100 ? 'Completed' : 'In Progress',
    })
  }

  return (
    <div className="goal-item-container">
      <div className="goal-item-header">
        <h3 className="goal-item-title">{goal.title}</h3>

        <span
          className={
            goal.status === 'Completed'
              ? 'goal-status completed'
              : 'goal-status in-progress'
          }
        >
          {goal.status}
        </span>
      </div>

      <p className="goal-item-description">{goal.description}</p>

      <p className="goal-target-date">
        Target Date: {goal.targetDate}
      </p>

      <div className="goal-progress-section">
        <div className="goal-progress-text">
          <span>Progress</span>
          <span>{goal.progress}%</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={goal.progress}
          onChange={handleProgressChange}
          className="goal-progress-slider"
        />
      </div>

      <div className="goal-item-buttons">
        <button
          type="button"
          className="edit-goal-button"
          onClick={() => onEditGoal(goal)}
        >
          Edit
        </button>

        <button
          type="button"
          className="complete-goal-button"
          onClick={handleComplete}
        >
          {goal.status === 'Completed'
            ? 'Mark In Progress'
            : 'Mark Completed'}
        </button>

        <button
          type="button"
          className="delete-goal-button"
          onClick={() => onDeleteGoal(goal.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default GoalItem