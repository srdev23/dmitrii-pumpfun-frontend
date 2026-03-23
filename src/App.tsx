import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
  redirect,
} from "react-router-dom";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { useState, useEffect } from "react";
import { Provider as ReduxProvider, useDispatch } from "react-redux";
import Loading from "./components/Loading/Loading";
import Header from "./components/Header";
import { Signin } from "./page/Signin";
import { Notfound } from "./page/Notfound";
import { ProtectedRouteArray } from "./context/Route";
import { AuthProvider, useAuth } from "./context/Auth";
import { store } from "./store";
import { setUserData } from "./store/reducers/userSlice";
import { addAlert } from "./store/reducers/alertSlice";
import { setError } from "./store/reducers/tokenSlice";
import api from "./utils/api";
import { IAlertMsg } from "./types";

const LOADINGTIME = 2000;

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  return children;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, LOADINGTIME);
    const interval = setInterval(() => {
      if( isAuthenticated ) {
        api
        .get("/transactions/new-alerts")
        .then((response) => {
          const newAlerts:IAlertMsg[] = response.data;
          dispatch(addAlert(newAlerts));

          // Check for insufficient balance alert
          // if(newAlerts.some(alert => alert.title === "Insufficient Wallet Balance")) {
          //   toast.error("Insufficient Wallet Balance, bot stopped...", {
          //     position: "top-center",
          //     autoClose: 10000,
          //   });
          // }  
        })
        .catch((err: any) => {
          dispatch(setError(err.message));
        });
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col relative select-none w-full pb-6 px-[30px] bg-bg_black text-[#acb5bb]">
      {isAuthenticated && <Header />}
      <div
        className={`w-full h-full ${
          isAuthenticated
            ? "rounded-2xl border-[1px] border-bg_gray_light overflow-y-auto"
            : ""
        }`}
      >
        <Routes>
          <Route
            path="/signin"
            element={isAuthenticated ? <Navigate to="/" replace /> : <Signin />}
          />

          {ProtectedRouteArray && ProtectedRouteArray.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<ProtectedRoute>{route.element}</ProtectedRoute>}
            >
              {route.children && route.children.map((child) => (
                <Route
                  key={child.path}
                  path={child.path}
                  element={child.element}
                />
              ))}
            </Route>
          ))}
          <Route path="/404" element={<Notfound />} />
          <Route path="*" element={<Navigate to="/transactions" replace />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <ReduxProvider store={store}>
      <AppWithDispatch />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </ReduxProvider>
  );
}

function AppWithDispatch() {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedData = localStorage.getItem("userData");

    if (storedData) {
      const userData = JSON.parse(storedData);
      dispatch(setUserData(userData));
    } else {
      redirect("/signin");
    }
  }, [dispatch]);

  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
