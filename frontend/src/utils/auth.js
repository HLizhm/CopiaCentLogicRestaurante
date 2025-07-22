import { jwtDecode } from "jwt-decode";

export function isTokenExpired(token) {
  if (!token) {
    return true;
  }

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (typeof decoded.exp !== "number") {
      return true;
    }
    return decoded.exp < currentTime;
  } catch (error) {
    console.error("Invalid Token", error);
    return true;
  }
}
