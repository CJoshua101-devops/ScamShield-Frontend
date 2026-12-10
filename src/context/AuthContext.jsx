import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null);

const API_BASE_URL = "https://scamshield-backend-adfb.onrender.com/api/auth";

const USER_KEY = "scamshield_user";
const TOKEN_KEY = "scamshield_token";

// Read and validate backend responses.
async function readResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.success === false) {
    throw new Error(
      data.message || "Something went wrong. Please try again."
    );
  }

  return data;
}

// Extract authentication token.
function getToken(data) {
  return (
    data?.token ||
    data?.accessToken ||
    data?.data?.token ||
    data?.data?.accessToken ||
    null
  );
}

// Extract user information.
function getUser(data, fallback = {}) {
  const backendUser =
    data?.user ||
    data?.data?.user ||
    null;

  if (!backendUser) {
    return null;
  }

  return {
    ...backendUser,
    fullName:
      backendUser.fullName ||
      backendUser.name ||
      fallback.fullName ||
      "",
    email:
      backendUser.email ||
      fallback.email ||
      "",
  };
}

export function AuthProvider({ children }) {
  // RESTORE SAVED SESSION
  const [token, setToken] = useState(() =>
    sessionStorage.getItem(TOKEN_KEY)
  );

  const [user, setUser] = useState(() => {
    try {
      const savedToken = sessionStorage.getItem(TOKEN_KEY);
      const savedUser = sessionStorage.getItem(USER_KEY);

      return savedToken && savedUser
        ? JSON.parse(savedUser)
        : null;
    } catch {
      return null;
    }
  });

  const [authNotice, setAuthNotice] = useState(null);

  // SAVE OR CLEAR SESSION
  useEffect(() => {
    try {
      if (user && token) {
        sessionStorage.setItem(
          USER_KEY,
          JSON.stringify(user)
        );

        sessionStorage.setItem(TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(USER_KEY);
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch (error) {
      console.error("Session storage error:", error);
    }
  }, [user, token]);

  // REGISTER
  const register = async ({
    fullName,
    name,
    email,
    password,
  }) => {
    try {
      // Accept fullName from the frontend.
      // Also support name for compatibility.
      const normalizedName = String(
        fullName || name || ""
      ).trim();

      const normalizedEmail = String(
        email || ""
      ).trim().toLowerCase();

      if (!normalizedName || !normalizedEmail || !password) {
        return {
          success: false,
          message: "Please complete all required fields.",
        };
      }

      if (password.length < 8) {
        return {
          success: false,
          message: "Password must contain at least 8 characters.",
        };
      }

      // Backend expects the property name "name".
      const response = await fetch(
        `${API_BASE_URL}/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: normalizedName,
            email: normalizedEmail,
            password,
          }),
        }
      );

      const data = await readResponse(response);

      const newToken = getToken(data);

      const newUser = getUser(data, {
        fullName: normalizedName,
        email: normalizedEmail,
      });

      // Save session if backend returns a token and user.
      if (newToken && newUser) {
        setToken(newToken);
        setUser(newUser);
      }

      setAuthNotice({
        type: "registration",
        title: "Registration Successful!",
        message:
          data.message ||
          "Your ScamShield account has been created successfully.",
      });

      return {
        success: true,
        message: data.message,
        token: newToken,
        user: newUser,
        requiresLogin: !newToken || !newUser,
      };
    } catch (error) {
      console.error("Registration error:", error);

      return {
        success: false,
        message:
          error.message ||
          "Registration failed. Please try again.",
      };
    }
  };

  // LOGIN
  const login = async ({ email, password }) => {
    try {
      const normalizedEmail = String(
        email || ""
      ).trim().toLowerCase();

      if (!normalizedEmail || !password) {
        return {
          success: false,
          message: "Please enter your email and password.",
        };
      }

      const response = await fetch(
        `${API_BASE_URL}/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: normalizedEmail,
            password,
          }),
        }
      );

      const data = await readResponse(response);

      const receivedToken = getToken(data);

      const loggedInUser = getUser(data, {
        email: normalizedEmail,
      });

      if (!receivedToken || !loggedInUser) {
        throw new Error(
          "Login response did not contain the required authentication information."
        );
      }

      setToken(receivedToken);
      setUser(loggedInUser);

      setAuthNotice({
        type: "login",
        title: "Login Successful!",
        message: `Welcome back, ${loggedInUser.fullName}`,
      });

      return {
        success: true,
        user: loggedInUser,
        token: receivedToken,
      };
    } catch (error) {
      console.error("Login error:", error);

      return {
        success: false,
        message:
          error.message ||
          "Unable to sign in. Please try again.",
      };
    }
  };

  // CLEAR AUTHENTICATION NOTIFICATION
  const clearAuthNotice = () => {
    setAuthNotice(null);
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    setToken(null);
    setAuthNotice(null);

    sessionStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  };

  // CONTEXT VALUES
  const value = {
    user,
    token,
    authNotice,
    isAuthenticated: Boolean(user && token),
    register,
    login,
    logout,
    clearAuthNotice,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// CUSTOM AUTHENTICATION HOOK
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
}