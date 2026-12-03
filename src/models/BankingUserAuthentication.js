import bcrypt from "bcryptjs";

// Checks whether the password has the required character length.
export function isValidPassword(password){
    return password.length >= 6;
}

// Hashes a password before storing it in the database.
export function hashPassword(password){
    return bcrypt.hashSync(password, 10);
}


// Checks whether the entered password matches the stored hash.
export function verifyPassword(password, hashedPassword){
    return bcrypt.compareSync(password, hashedPassword);
}