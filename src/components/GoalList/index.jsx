import GoalItem from '../GoalItem'
import './index.css'

const GoalList = ({
  goals,
  onDeleteGoal,
  onUpdateGoal,
  onEditGoal,
}) => {
  return (
    <div className="goal-list-container">
      <h2 className="goal-list-heading">Your Goals</h2>

      {goals.length === 0 ? (
        <div className="empty-goals">
          <h3>No Goals Yet!</h3>
          <p>Start by creating your first personal goal.</p>
        </div>
      ) : (
        <div className="goals-list">
          {goals.map(eachGoal => (
            <GoalItem
              key={eachGoal.id}
              goal={eachGoal}
              onDeleteGoal={onDeleteGoal}
              onUpdateGoal={onUpdateGoal}
              onEditGoal={onEditGoal}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default GoalList