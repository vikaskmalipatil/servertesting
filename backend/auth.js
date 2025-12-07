import {jwt} from "jsonwebtoken";
const secret='key'
export function generateToken(email,role){
    const token=sign({email:email,role:role},secret,{expiresIn:'1m'});
    return token;
}
function verifyToken(token){
    const data=JsonWebTokenError.verify(token,secret);
    return data;
}
module.exports={
    generateToken,
    verifyToken
};