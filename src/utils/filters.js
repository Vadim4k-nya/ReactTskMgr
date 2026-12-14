import { isTaskExpired, isTaskExpiringToday, isTaskRepeating } from './date.js'

export function filterTasks(tasks, filterType) {
  switch (filterType) {
    case 'all':
      return tasks.filter((task) => !task.isArchive)
    case 'overdue':
      return tasks.filter((task) => !task.isArchive && isTaskExpired(task.dueDate))
    case 'today':
      return tasks.filter((task) => !task.isArchive && isTaskExpiringToday(task.dueDate))
    case 'favorites':
      return tasks.filter((task) => !task.isArchive && task.isFavorite)
    case 'repeating':
      return tasks.filter((task) => !task.isArchive && isTaskRepeating(task.repeating))
    case 'archive':
      return tasks.filter((task) => task.isArchive)
    default:
      return []
  }
}
