export default class RegisterAlreadyExistis extends Error {
    constructor(message) {
        super(message)
    }
}