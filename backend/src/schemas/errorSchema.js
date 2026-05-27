export default function returnErrorSchema (status, message, errors) {
    return {
        status: status,
        message: message,
        errors: errors
    }
}