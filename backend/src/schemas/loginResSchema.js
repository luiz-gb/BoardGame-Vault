export default function returnLoginResSchema (token) {
    return {
        token: token,
        tokenType: "Bearer",
        expiresIn: 3600
    }
}