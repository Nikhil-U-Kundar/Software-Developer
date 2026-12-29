const persistent = document.body.dataset.storage === 'local'
const form = document.querySelector('form')
const key = 'nikhil-tasks-v1'
let tasks = []
const storage = () => persistent ? localStorage : sessionStorage
try {
    tasks = JSON.parse(storage().getItem(key) || '[]')
} catch { /* In-memory mode when storage is unavailable. */ }

function save() {
    try {
        storage().setItem(key, JSON.stringify(tasks))
    } catch {
        document.querySelector('footer').textContent = 'Storage unavailable. Changes last until you reload.'
    }
}

function display(task) {
    const row = document.createElement('div')
    row.className = 'item'
    const check = document.createElement('input')
    check.type = 'checkbox'
    check.checked = task.done
    check.setAttribute('aria-label', (persistent ? 'Delete ' : 'Complete ') + task.text)
    const label = document.createElement('p')
    label.textContent = task.text
    check.onchange = () => {
        if (persistent) {
            tasks = tasks.filter(item => item !== task)
            row.remove()
        } else task.done = check.checked
        save()
    }
    row.append(check, label)
    form.before(row)
}

tasks.forEach(display)
form.onsubmit = event => {
    event.preventDefault()
    const text = form.elements.task.value.trim()
    if (!text) return
    const task = { text, done: false }
    tasks.push(task)
    display(task)
    save()
    form.reset()
    form.elements.task.focus()
}
