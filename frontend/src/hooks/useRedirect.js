import { useEffect, useState } from "react";
import { isTokenExpired } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export const useRedirect = (isAuthenticated, token, to = "/user_profile", delay = 500) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (isAuthenticated && !isTokenExpired(token)) {
        navigate(to, { replace: true });
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isAuthenticated, token, navigate, to]);

  return loading;
};
