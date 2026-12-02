function success(res, data = {}, message = 'Operation successful', statusCode = 200) { return res.status(statusCode).json({ success: true, message, data }); }
function failure(res, message = 'Request failed', errors = [], statusCode = 400) { return res.status(statusCode).json({ success: false, message, errors }); }
module.exports = { success, failure };
