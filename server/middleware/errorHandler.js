import config from '../config/config.js'

// Express recognises an error handler by its 4 parameters 
const errorHandler = (err, req, res, next)=>{
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode

    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: config.nodeEnv === 'production' ? undefined : err.stack,
    })
}

export default errorHandler