import CryptoJS from "crypto-js";

export const generateEncryption = ({ plaintext = "", signature = "ex-secret" } = {}) => {
  const encryption = CryptoJS.AES.encrypt(plaintext, signature).toString();
  return encryption;
}


export const decodeEncryption = ({ ciphertext = "", signature = process.env.ENCRYPTION_SIGNATURE } = {}) => {
  const decryption = CryptoJS.AES.decrypt(ciphertext, signature).toString(CryptoJS.enc.Utf8);
  return decryption;
}

// export const generateEncryption = ({ plaintext = "", signature = "secret" } = {}) => {
//   const key = CryptoJS.PBKDF2(signature, CryptoJS.enc.Hex.parse("0000000000000000"), {
//     keySize: 256 / 32,
//     iterations: 1000,
//   });

//   const iv = CryptoJS.enc.Hex.parse("00000000000000000000000000000000"); 

//   const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
//     iv,
//     mode: CryptoJS.mode.CBC,
//     padding: CryptoJS.pad.Pkcs7,
//   });

//   return encrypted.toString(); 
// };