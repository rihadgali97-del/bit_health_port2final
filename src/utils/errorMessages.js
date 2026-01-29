export const ERROR_MESSAGES = {
  EMAIL_ALREADY_EXISTS: 'This email is already registered.',
  INVALID_CREDENTIALS: 'Email or password is incorrect.',
  ACCESS_DENIED: 'You are not allowed to perform this action.',
  TOKEN_EXPIRED: 'Session expired. Please login again.',
  USER_NOT_FOUND: 'User does not exist.',
  DEFAULT: 'Something went wrong. Please try again.'
};

export const getErrorMessage = (code) => {
  return ERROR_MESSAGES[code] || ERROR_MESSAGES.DEFAULT;
};
