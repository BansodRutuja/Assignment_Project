// Validation helpers per assignment rules
const nameValid = (name) => typeof name === 'string' && name.trim().length >= 20 && name.trim().length <= 60;
const addressValid = (addr) => !addr || (typeof addr === 'string' && addr.trim().length <= 400);
const passwordValid = (pwd) => {
  if (!pwd || typeof pwd !== 'string') return false;
  if (pwd.length < 8 || pwd.length > 16) return false;
  if (!/[A-Z]/.test(pwd)) return false;
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) return false;
  return true;
};
const emailValid = (email) => typeof email === 'string' && /\S+@\S+\.\S+/.test(email);

module.exports = { nameValid, addressValid, passwordValid, emailValid };
