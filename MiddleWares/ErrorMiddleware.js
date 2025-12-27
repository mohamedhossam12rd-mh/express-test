function ErrorHandling(error, req, res, next) {
    console.error(error.stack);

    res.status(500).json({
        status: "error",
        message: error.message
    });
}

module.exports = ErrorHandling;
