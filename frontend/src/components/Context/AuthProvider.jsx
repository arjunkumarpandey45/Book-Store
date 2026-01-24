import { useState } from "react";
import AuthContext from "./AuthContext";

const AuthProvider = ({ children }) => {
  const initialUser = localStorage.getItem("NewUser");

  const [authUser, setAuthUser] = useState(
    initialUser ? JSON.parse(initialUser) : null
  );

  return (
    <AuthContext.Provider value={[authUser, setAuthUser]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
