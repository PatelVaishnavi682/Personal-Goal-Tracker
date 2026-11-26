import {useState, useEffect} from 'react'
import './index.css'

const GoalForm = ({
  onAddGoal,
  editingGoal,
  onUpdateGoal,
  onCancelEdit,
}) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [targetDate, setTargetDate] = useState('')

  useEffect(() => {
    if (editingGoal) {
      setTitle(editingGoal.title)
      setDescription(editingGoal.description)
      setTargetDate(editingGoal.targetDate)
    } else {
      setTitle('')
      setDescription('')
      setTargetDate('')
    }
  }, [editingGoal])

  const handleSubmit = event => {
    event.preventDefault()

    if (
      title.trim() === '' ||
      description.trim() === '' ||
      targetDate === ''
    ) {
      return
    }

    if (editingGoal) {
      const updatedGoal = {
        ...editingGoal,
        title: title.trim(),
        description: description.trim(),
        targetDate: targetDate,
      }

      onUpdateGoal(updatedGoal)
    } else {
      const newGoal = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        targetDate: targetDate,
        progress: 0,
        status: 'In Progress',
      }

      onAddGoal(newGoal)
    }

    setTitle('')
    setDescription('')
    setTargetDate('')
  }

  const handleCancel = () => {
    setTitle('')
    setDescription('')
    setTargetDate('')
    onCancelEdit()
  }

  return (
    <div className="goal-form-container">
      <h2 className="goal-form-heading">
        {editingGoal ? 'Edit Your Goal' : 'Create a New Goal'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="goalTitle">Goal Title</label>
          <input
            id="goalTitle"
            type="text"
            placeholder="Enter your goal title"
            value={title}
            onChange={event => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="goalDescription">Description</label>
          <textarea
            id="goalDescription"
            placeholder="Describe your goal"
            value={description}
            onChange={event => setDescription(event.target.value)}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="targetDate">Target Date</label>
          <input
            id="targetDate"
            type="date"
            value={targetDate}
            onChange={event => setTargetDate(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="add-goal-button">
          {editingGoal ? 'Update Goal' : '+ Add Goal'}
        </button>

        {editingGoal && (
          <button
            type="button"
            className="cancel-edit-button"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  )
}

export default GoalForm