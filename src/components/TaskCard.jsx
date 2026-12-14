import { humanizeTaskDueDate, isTaskExpired, isTaskRepeating } from "../utils/date"

function TaskCard({ task }) {
  const { color, description, dueDate, repeating, isArchive, isFavorite } = task

  const date = humanizeTaskDueDate(dueDate)

  const deadlineClassName = isTaskExpired(dueDate) ? 'card--deadline' : ''
  const repeatClassName = isTaskRepeating(repeating) ? 'card--repeat' : ''

  const archiveClassName = isArchive ? 'card__btn--archive card__btn--disabled' : 'card__btn--archive'
  const favoriteClassName = isFavorite ? 'card__btn--favorites card__btn--disabled' : 'card__btn--favorites'

    return (
        <article className={`card card--${color} ${deadlineClassName} ${repeatClassName}`}>
            <div className="card__form">
              <div className="card__inner">
                <div className="card__control">
                  <button type="button" className="card__btn card__btn--edit">
                    edit
                  </button>
                  <button type="button" className={`card__btn ${archiveClassName}`}>
                    archive
                  </button>
                  <button type="button" className={`card__btn ${favoriteClassName}`}>
                    favorites
                  </button>
                </div>

                <div className="card__color-bar">
                  <svg className="card__color-bar-wave" width="100%" height="10">
                    <use href="#wave"></use>
                  </svg>
                </div>

                <div className="card__textarea-wrap">
                  <p className="card__text">
                    {description}
                  </p>
                </div>

                <div className="card__settings">
                  <div className="card__details">
                    {dueDate && (
                      <div className="card__dates">
                        <div className="card__date-deadline">
                          <p className="card__input-deadline-wrap">
                            <span className="card__date">{date}</span>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
        </article>
    )
}

export default TaskCard