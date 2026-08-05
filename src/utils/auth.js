// SHA-256 hash of the password "hosne@lil"
const PASSWORD_HASH = "68888f4e3d3b47215d4c0abb14ab0e1ccea9953c86d7a6d4e0a4bfe081a9cb68";
const USERNAME = "hosnelil";

/**
 * Hashes a string using SHA-256.
 * @param {string} string 
 * @returns {Promise<string>}
 */
async function sha256(string) {
  const utf8 = new TextEncoder().encode(string);
  const hashBuffer = await crypto.subtle.digest('SHA-256', utf8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(bytes => bytes.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Verifies if the entered username and password match.
 * @param {string} username 
 * @param {string} password 
 * @returns {Promise<boolean>}
 */
export async function verifyCredentials(username, password) {
  if (username.toLowerCase().trim() !== USERNAME) {
    return false;
  }
  const inputHash = await sha256(password);
  return inputHash === PASSWORD_HASH;
}
