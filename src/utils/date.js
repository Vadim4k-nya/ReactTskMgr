import dayjs from "dayjs";

const DATE_FORMAT = 'D MMMM'

export function humanizeTaskDueDate(dueDate) {
    return dueDate ? dayjs(dueDate).format(DATE_FORMAT) : ''
}

export function isTaskExpired(dueDate) {
    return dueDate ? dayjs().isAfter(dueDate, 'D') : false
}

export function isTaskRepeating(repeating) {
    return Object.values(repeating ?? {}).some(Boolean)
}

export function isTaskExpiringToday(dueDate) {
    return dueDate ? dayjs().isSame(dueDate, 'D') : false
}
