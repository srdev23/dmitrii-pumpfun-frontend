import React, { useState } from "react";
import api from "../utils/api";
import { useAuth } from "../context/Auth";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUserData } from "../store/reducers/userSlice";
import { PUMPFUN_IMG } from "../config";

export const Signin: React.FC = () => {
  const { login } = useAuth();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [isEmailInput, setIsEmailInput] = useState(true);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      email: email,
      otp: pwd,
    };
    if (isEmailInput) {
      api
        .post("/auth/sendcode", {
          email: email,
        })
        .then(() => {
          toast.success("Code sent successfully");
          setIsEmailInput(false);
        })
        .catch((err: any) => {
          toast.error(err.response.data.message);
        });
      return;
    } else {
      api
        .post("/auth/login", body)
        .then((res) => {
          if (res.status === 200) {
            const { token, walletAddress, role } = res.data;
            const userData = {
              fullName: "John Doe",
              email: email,
              walletAddress: walletAddress,
              role: role
            };

            localStorage.setItem("token", token);
            localStorage.setItem("userData", JSON.stringify(userData));

            login(token, userData);
            dispatch(setUserData(userData));
          }
        })
        .catch((err: any) => {
          if (err.response.status === 400) {
            toast.error(err.response.data.message);
          } else {
            toast.error("Unknown error has occurred");
          }
        });

      setPwd("");
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py">
        <a
          href="#"
          className="flex items-center mb-6 text-2xl font-semibold text-white"
        >
          <img
            className="w-8 h-8 mr-2"
            src={PUMPFUN_IMG}
            alt="logo"
          />
          Solana Pumpfun
        </a>

        <div className="w-full rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-gray-800 border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-lg font-bold leading-tight tracking-tight md:text-2xl text-white">
              Welcome!
            </h1>

            {isEmailInput && (
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-white text-start"
                >
                  Your email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={email}
                  onChange={(e: any) => setEmail(e.target.value)}
                  className="border rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400  focus:ring-blue-500 focus:border-blue-500"
                  placeholder="name@company.com"
                  required
                />
              </div>
            )}

            {!isEmailInput && (
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-white text-start"
                >
                  Code
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  value={pwd}
                  onChange={(e: any) => setPwd(e.target.value)}
                  placeholder="••••••"
                  className="border rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            )}

            <div>
              <div
                className="w-full bg-primary-600 bg-primary_dark_600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center hover:cursor-pointer hover:bg-primary-700 hover:text-white"
                onClick={handleSubmit}
              >
                {isEmailInput ? "Send Code" : "Sign In"}
              </div>
              {!isEmailInput && (
                <p
                  className="text-xs text-start pt-2 hover:cursor-pointer hover:bg-primary-700 hover:text-white"
                  onClick={() => setIsEmailInput(true)}
                >
                  back
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
