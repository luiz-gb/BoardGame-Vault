import jwt from "jsonwebtoken";

const SECRET = "raimundo11093189747140120472-4-0149720=12194-0239402";

const tokenService = {
    generateToken: (user) => {
        return jwt.sign(
            {
                id: user.id,
                email: user.email,
                name: user.name
            },
            SECRET,
            { expiresIn: "1h" }
        );
    }
}

export default tokenService;