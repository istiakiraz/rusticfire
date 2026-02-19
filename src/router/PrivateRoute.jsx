import { Navigate, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { setUser } from "../redux/userSlice";
import { setUserToken } from "../redux/userTokenSlice";

const PrivateRoute = ({ children }) => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state?.userToken?.value);
  const location = useLocation();

  const isTokenValid = (token) => {
    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;

      return decoded?.exp > currentTime;
    } catch {
      return false;
    }
  };

  //  if no token or invalid token, redirect to login
  if (!token || !isTokenValid(token)) {
    Cookies.remove("accessToken");
    Cookies.remove("user")
    
    dispatch(setUserToken(null));
    dispatch(setUser(null));

    return (
      <Navigate to="/auth/log-in" replace state={{ from: location.pathname }} />
    );
  }

  return children;
};

export default PrivateRoute;

