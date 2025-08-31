export interface LoginResponseInterface {
  success: boolean;
  message: string;
  token?: string;
}

export const dummyLogin = async (
  username: string,
  password: string
): Promise<LoginResponseInterface> => {
  // Array of dummy credentials
  const dummyCredentials = [
    {
      username: "laibahashmi02@gmail.com",
      password: "laibahashmi02",
    },
    {
      username: "amnarauf03@gmail.com",
      password: "amnarauf03",
    },
  ];

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check if the provided credentials match any in the array
      const user = dummyCredentials.find(
        (cred) => cred.username === username && cred.password === password
      );

      if (user) {
        resolve({
          success: true,
          message: "Login successful!",
          token: "dummyToken12345", // You can generate a unique token if needed
        });
      } else {
        reject({
          success: false,
          message: "Invalid username or password.",
        });
      }
    }, 1000); // Simulate network delay
  });
};
