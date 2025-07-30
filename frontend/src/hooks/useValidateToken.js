import { isTokenExpired } from "../utils/tokenUtils.js";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../contexts/authContext.js";

// Checks every minute if the token has expired
const CHECK_INTERVAL = 60000;

export function useValidateToken() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!token) {
      return;
    }

    const validatingInterval = setInterval(() => {
      if (isTokenExpired(token)) {
        console.log('Token expired. Loggin out')
        dispatch(logout);
      }
    }, CHECK_INTERVAL)

    return () => clearInterval(validatingInterval);

  }, [token, dispatch])
}
