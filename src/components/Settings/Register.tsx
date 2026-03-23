import { Fragment, useEffect, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { EmailIcon } from "../../assets";
import { validateEmail } from "../../utils/utils";

const roles = [
  { id: 2, name: "user" },
  { id: 1, name: "admin" },
];
interface IUser {
  email: string;
  role: string;
}


export const Register = () => {
  const [email, setEmail] = useState("");
  const [selectedRole, setSelectedRole] = useState(roles[0]);

  const [users, setUsers] = useState<IUser[]>([]);

  const handleEmailInput = (value: any) => {
    setEmail(value);
  };
  const handleUserRegister = async () => {
    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    try {
      const res = await api.post("auth/register", {
        email,
        role: selectedRole.name,
      });

      if (res.status === 201) {
        toast.success("User registered successfully");
        await fetchData();
      }
    } catch (error: any) {
      if (error.response) {
        switch (error.response.status) {
          case 400:
            toast.error("Email already registered");
            break;
          case 401:
            toast.error("Not authorized to register");
            break;
          case 500:
            toast.error(error.response.data.message || "Registration failed");
            break;
          default:
            toast.error("Registration failed");
        }
      } else {
        toast.error("Network error occurred");
      }
    }
  };

  const handleUserRemove = async (email: string) => {
    try {
      const res = await api.post("auth/delete", { email });
      
      if (res.status === 200) {
        toast.success("User removed successfully");
        // Refresh the user list
        fetchData();
      }
    } catch (error: any) {
      if (error.response) {
        switch (error.response.status) {
          case 401:
            toast.error("Not authorized to remove users");
            break;
          case 404:
            toast.error("User not found");
            break;
          default:
            toast.error("Failed to remove user");
        }
      } else {
        toast.error("Network error occurred");
      }
    }
  };
  const fetchData = async () => {
    try {
      const response = await api.get("auth/get-users");
      const tmpUsers: IUser[] = response.data.users && response.data.users.map((user: IUser) => ({
        email: user.email,
        role: user.role,
      }));
      setUsers(tmpUsers);
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const UserItem = ({ user }: { user: IUser }) => {
    return (
      <div className="flex flex-row items-center p-2 border-b border-bg_gray_light hover:bg-secondary_dark_500 transition-all duration-200 h-[46px]">
        <p className="w-[300px] text-start text-sm">{user.email}</p>
        <p className="w-[100px] text-center text-sm">
          <span
            className={`px-3 py-1 rounded-full ${
              user.role === "root" ? "bg-red-700" : (user.role === "admin"
                ? "bg-primary_dark_700"
                : "bg-secondary_dark_600")
            }`}
          >
            {user.role}
          </span>
        </p>
        {user.role !== "root" && (
          <div className="flex justify-center w-[180px]">
            <div className="w-[80px] py-1 text-sm bg-bg_black rounded-md hover:bg-bg_gray_light transition-all duration-200 hover:cursor-pointer" onClick={() => handleUserRemove(user.email)}>
              Delete
            </div>
          </div>
        )}
      </div>
    );
  };
  return (
    <>
      <div className="gap-[24px] p-[24px] border-t-[1px] border-bg_gray_light  w-full flex flex-row">
        <div className="relative">
          <input
            type="email"
            placeholder="Enter new user email address"
            className="account-input-style !w-[300px] text-right !pr-2"
            value={email}
            onChange={(e) => handleEmailInput(e.target.value)}
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <EmailIcon />
          </div>
        </div>
        <div className="relative w-[100px]">
          <Listbox value={selectedRole} onChange={setSelectedRole}>
            <div className="relative ">
              <Listbox.Button className="w-full bg-secondary_dark_500 border border-secondary_dark_600 rounded-md p-2 text-left text-sm flex items-center justify-between focus:outline-none h-[46px]">
                <span>{selectedRole.name}</span>
                <span className="pointer-events-none">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </Listbox.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Listbox.Options className="absolute z-10 w-full mt-1 bg-secondary_dark_500 border border-secondary_dark_600 rounded-md shadow-lg">
                  {roles && roles.map((role) => (
                    <Listbox.Option
                      key={role.id}
                      value={role}
                      className={({ active }) =>
                        `${active ? "bg-primary_dark_700" : ""}
                          cursor-pointer select-none relative py-2 pl-4 pr-4 h-[46px]`
                      }
                    >
                      {({ selected }) => (
                        <span
                          className={`${
                            selected ? "font-medium" : "font-normal"
                          } block truncate`}
                        >
                          {role.name}
                        </span>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          </Listbox>
        </div>
        <div
          className="flex items-center justify-center rounded-md bg-primary_dark_700 shadow-[inset_0_-3px_5px_1px_#F6F7FA33] p-2 h-[46px] w-[120px] hover:cursor-pointer hover:bg-primary_dark_800 transition duration-300 ease-in-out"
          onClick={handleUserRegister}
        >
          Register
        </div>
      </div>
      <div className="p-[24px]">
        <div className="flex flex-row items-center p-4 bg-secondary_dark_600 rounded-t-md font-medium">
          <p className="w-[300px] text-start">Email</p>
          <p className="w-[100px] text-center">Role</p>
          <p className="w-[180px] text-center">Actions</p>
        </div>
        <div className="bg-secondary_dark_500 rounded-b-md">
          {users && users.length > 0 ? (
            users.map((user: IUser) => (
              <UserItem user={user} key={user.email} />
            ))
          ) : (
            <div className="text-center py-8 text-secondary_light_300">
              No users found
            </div>
          )}
        </div>
      </div>
    </>
  );
};
