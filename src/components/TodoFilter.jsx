function TodoFilter({ currentFilter, onFilterChange }) {
  const filters = [
    { id: "all", label: "Все" },
    { id: "active", label: "Активные" },
    { id: "completed", label: "Выполненные" },
  ];

  return (
    <div className="todo-filters">
      {filters.map((f) => (
        <button
          key={f.id}
          className={`filter-btn ${currentFilter === f.id ? "active" : ""}`}
          onClick={() => onFilterChange(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;