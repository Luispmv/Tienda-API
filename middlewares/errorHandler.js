function logErrors(err, req, res, next){
    console.error(err);
    next(err)
}

function errorHandler(err, req, res, next){
    const status = err.status || 500;
    res.status(status).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    })
}

module.exports = { logErrors, errorHandler };
