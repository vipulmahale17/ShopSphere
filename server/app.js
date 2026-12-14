import express from 'express'
import cors from 'cors'
import config from './config/config.js'
import routes from './routes/index.js'
import notFound from './middleware/notFound.js'
import errorHandler from './middleware/errorHandler.js'

const app = express()

// Middleware
app.use(cors({ origin: config.clientUrl }))
app.use(express.json())

// Routes
app.use('/api', routes)

// Error handling (must come last)
app.use(notFound)
app.use(errorHandler)

export default app