export const authRole = {
  Admin: ["admin"],
  User: ["user", "admin"],
};

export const defaultUser = {
  uid: "john-alex",
  displayName: "John Alex",
  email: "demo@example.com",
  token: "access-token",
  role: "user",
  photoURL: "/assets/images/avatar/A11.jpg",
};
export const allowMultiLanguage = import.meta.env.VITE__MULTILINGUAL === "true";
export const fileStackKey = import.meta.env.VITE__FILESTACK_KEY as string;
export const initialUrl = import.meta.env.VITE__INITIAL_URL as string; // this url will open after login
export const baseURL =
  import.meta.env.VITE__BASE_URL ?? ("http://localhost:3000/api/v1" as string);
export const clientId = import.meta.env.VITE__CLIENT_ID as string;
