export function generateOTP(){
    const otp = Math.floor(Math.random()*90000 + 10000)
    const otpExpire = Date.now() + 15 * 60 * 1000;

    return{otp,otpExpire}

}