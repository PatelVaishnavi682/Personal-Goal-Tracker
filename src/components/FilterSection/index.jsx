import './index.css'

const FilterSection = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
}) => {
  return (
    <div className="filter-section-container">
      <h2 className="filter-heading">Find Your Goals</h2>

      <div className="filter-controls">
        <input
          type="search"
          className="search-input"
          placeholder="Search goals by title..."
          value={searchTerm}
          onChange={event => setSearchTerm(event.target.value)}
        />

        <select
          className="filter-select"
          value={filterStatus}
          onChange={event => setFilterStatus(event.target.value)}
        >
          <option value="All">All Goals</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
        </select>
      </div>
    </div>
  )
}

export default FilterSection