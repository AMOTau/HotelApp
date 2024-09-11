
import validator from "validator";

const validateForm = (username, password, confirmPassword) => {
  let valid = true;
  let errors = { username: "", password: "", confirmPassword: "" };

  const usernameRegex = /^[a-zA-Z0-9]+$/;

  if (username === "") {
    errors.username = "Username is required.";
    valid = false;
  } else if (!usernameRegex.test(username)) {
    errors.username = "Username can only contain letters and numbers.";
    valid = false;
  }

  if (password === "") {
    errors.password = "Password is required.";
    valid = false;
  }

  if (confirmPassword === "") {
    errors.password = "Please confirm your password.";
    valid = false;
  }

  if (
    validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    errors.password = "Strong Password";
  } else {
    errors.password = "Password must contain minimum of 8 characters, 1 uppercase, 1 lowercase, 1 number and 1 special character.";
    valid = false;
  }

  if (confirmPassword !== password) {
    errors.password = "Your password does not match. Please try again.";
    valid = false;
  }
  
  return { valid, errors };
};

export default validateForm;

