import { deleteMessage, listMessages, updateMessage } from '../services/messages.service.js'

export async function list(_req, res, next) {
  try {
    res.json({ status: true, data: await listMessages() })
  } catch (err) {
    next(err)
  }
}

export async function update(req, res, next) {
  try {
    const item = await updateMessage(req.params.id, req.body ?? {})
    if (!item) return res.status(404).json({ status: false, message: 'Message not found.' })
    res.json({ status: true, data: item })
  } catch (err) {
    next(err)
  }
}

export async function remove(req, res, next) {
  try {
    if (!(await deleteMessage(req.params.id))) {
      return res.status(404).json({ status: false, message: 'Message not found.' })
    }
    res.json({ status: true, message: 'Deleted.' })
  } catch (err) {
    next(err)
  }
}
