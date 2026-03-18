import { createDoc } from '../lib/frappe-crud'

interface ToDo {
  description: string
  status: 'Open' | 'Closed' | 'Cancelled'
  priority: 'Low' | 'Medium' | 'High'
}

export const createToDo = (description: string) =>
  createDoc<ToDo>('ToDo', { description, status: 'Open', priority: 'Medium' })
