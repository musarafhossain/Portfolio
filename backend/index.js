import 'dotenv/config'
import app from './src/app.js'

const PORT = process.env.PORT || 3336

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Portfolio API running at http://localhost:${PORT}`)
})
