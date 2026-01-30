export const DUMMY_USER = {
    email: "test@example.com",
    password: "123456",
};

export function fakeSignIn(email: string, password: string) {
  if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
    return { success: true };
  }
  return { success: false, message: "Invalid email or password" };
}
