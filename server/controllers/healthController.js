export const getHealth = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        data: {
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
        },
    })
}