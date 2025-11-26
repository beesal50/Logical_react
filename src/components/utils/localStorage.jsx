const admin = {
  id: 1,
  name: "admin",
  password: "admin",
};

const employees = [
  { id: 2, name: "bishal", password: "123" },
  { id: 3, name: "binit", password: "123" },
  { id: 4, name: "beesal", password: "123" },
  { id: 5, name: "sara", password: "123" },
  { id: 6, name: "ishan", password: "123" },
];

export const setLocalStorage = () => {
  localStorage.setItem("admin", JSON.stringify(admin));
  localStorage.setItem("employees", JSON.stringify(employees));
};

export const getLocalStorage = () => {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const employees = JSON.parse(localStorage.getItem("employees"));
  return { admin, employees };
};
