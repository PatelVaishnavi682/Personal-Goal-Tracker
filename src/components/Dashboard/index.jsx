import './index.css'

const Dashboard = ({goals}) => {
  const totalGoals = goals.length

  const completedGoals = goals.filter(
    eachGoal => eachGoal.status === 'Completed',
  ).length

  const inProgressGoals = goals.filter(
    eachGoal => eachGoal.status === 'In Progress',
  ).length

  const overallProgress =
    totalGoals === 0
      ? 0
      : Math.round(
          goals.reduce(
            (total, eachGoal) => total + eachGoal.progress,
            0,
          ) / totalGoals,
        )

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-heading">Your Progress</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Goals</h3>
          <p>{totalGoals}</p>
        </div>

        <div className="dashboard-card">
          <h3>Completed</h3>
          <p>{completedGoals}</p>
        </div>

        <div className="dashboard-card">
          <h3>In Progress</h3>
          <p>{inProgressGoals}</p>
        </div>

        <div className="dashboard-card">
          <h3>Overall Progress</h3>
          <p>{overallProgress}%</p>
        </div>
      </div>

      <div className="overall-progress-container">
        <div className="progress-text">
          <span>Overall Completion</span>
          <span>{overallProgress}%</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{width: `${overallProgress}%`}}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard