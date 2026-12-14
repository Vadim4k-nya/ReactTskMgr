import { Fragment, useEffect, useState } from "react"

import { getTasks } from "./api.js"
import TaskCard from "./components/TaskCard.jsx"
import { filterTasks } from "./utils/filters.js"

const FILTERS = [
  {type: 'all', label: 'All'},
  {type: 'overdue', label: 'Overdue'},
  {type: 'today', label: 'Today'},
  {type: 'favorites', label: 'Favorites'},
  {type: 'repeating', label: 'Repeating'},
  {type: 'archive', label: 'Archive'}
]

function App() {

  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentFilter, setCurrentFilter] = useState('all')

  const filteredTasks = filterTasks(tasks, currentFilter)
  const filterCounts = FILTERS.reduce((acc, item) => {
    acc[item.type] = filterTasks(tasks, item.type).length
    return acc
  }, {})

  useEffect(() => {
    getTasks()
      .then((tasks) => setTasks(tasks))
      .catch((error) => console.error('Ошибка загрузки задач:', error))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <main className="main">
      <section className="main__control control container">
        <h1 className="control__title">TASKMANAGER</h1>
        <button className="control__button" type="button">
          + ADD NEW TASK
        </button>
      </section>

      <section className="main__filter filter container">
        {FILTERS.map((item) => (
          <Fragment key={item.type}>
            <input type="radio"
              id={`filter__${item.type}`}
              className="filter__input visually-hidden"
              name="filter"
              checked={currentFilter === item.type ? true : false}
              disabled={filterCounts[item.type] === 0 ? true : false}
              onChange={() => setCurrentFilter(item.type)}
            />
            <label htmlFor={`filter__${item.type}`} className="filter__label">
              {item.label} <span className={`filter__${item.type}-count`}>{filterCounts[item.type]}</span>
            </label>
          </Fragment>
        ))}
      </section>

      <section className="board container">
        <div className="board__sort-list">
          <a
            href="#"
            className="board__sort-item board__sort-item--active"
            onClick={(event) => event.preventDefault()}
          >
            SORT BY DEFAULT
          </a>
          <a
            href="#"
            className="board__sort-item"
            onClick={(event) => event.preventDefault()}
          >
            SORT BY DATE up
          </a>
          <a
            href="#"
            className="board__sort-item"
            onClick={(event) => event.preventDefault()}
          >
            SORT BY DATE down
          </a>
        </div>

        {isLoading && (
          <p className="board__no-tasks">Loading...</p>
        )}

        {!isLoading && filteredTasks.length === 0 && (
          <p className="board__no-tasks">
            Click «ADD NEW TASK» in menu to create your first task
          </p>
        )}

        {!isLoading && filteredTasks.length > 0 && (
          <div className="board__tasks">
            {filteredTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}

        <button className="load-more" type="button">
          load more
        </button>
      </section>
    </main>
  )
}

export default App
