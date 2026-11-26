import {useState, useEffect} from 'react'

import Header from './components/Header'
import Dashboard from './components/Dashboard'
import GoalForm from './components/GoalForm'
import GoalList from './components/GoalList'
import FilterSection from './components/FilterSection'

import './App.css'

const App = () => {
  // Get saved goals from localStorage
  const [goals, setGoals] = useState(() => {
    const savedGoals = localStorage.getItem('personalGoals')

    return savedGoals !== null ? JSON.parse(savedGoals) : []
  })

  const [editingGoal, setEditingGoal] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  // Save goals to localStorage whenever goals change
  useEffect(() => {
    localStorage.setItem('personalGoals', JSON.stringify(goals))
  }, [goals])

  // Add Goal
  const addGoal = newGoal => {
    setGoals(prevGoals => [...prevGoals, newGoal])
  }

  // Delete Goal
  const deleteGoal = goalId => {
    setGoals(prevGoals =>
      prevGoals.filter(eachGoal => eachGoal.id !== goalId),
    )

    if (editingGoal && editingGoal.id === goalId) {
      setEditingGoal(null)
    }
  }

  // Update Goal
  const updateGoal = updatedGoal => {
    setGoals(prevGoals =>
      prevGoals.map(eachGoal =>
        eachGoal.id === updatedGoal.id ? updatedGoal : eachGoal,
      ),
    )

    setEditingGoal(null)
  }

  // Edit Goal
  const editGoal = goal => {
    setEditingGoal(goal)
  }

  // Cancel Edit
  const cancelEdit = () => {
    setEditingGoal(null)
  }

  // Search and Filter
  const filteredGoals = goals.filter(eachGoal => {
    const matchesSearch = eachGoal.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      filterStatus === 'All' || eachGoal.status === filterStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="app-container">
      <Header />

      <Dashboard goals={goals} />

      <GoalForm
        onAddGoal={addGoal}
        editingGoal={editingGoal}
        onUpdateGoal={updateGoal}
        onCancelEdit={cancelEdit}
      />

      <FilterSection
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      <GoalList
        goals={filteredGoals}
        onDeleteGoal={deleteGoal}
        onUpdateGoal={updateGoal}
        onEditGoal={editGoal}
      />
    </div>
  )
}

export default App