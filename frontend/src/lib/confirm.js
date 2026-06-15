let confirmCallback = null;

export const appConfirm = (message) => {
  return new Promise((resolve) => {
    if (confirmCallback) {
      confirmCallback(message, resolve);
    } else {
      // Fallback if provider not mounted
      // eslint-disable-next-line
      resolve(window.confirm(message));
    }
  });
};

export const setConfirmCallback = (cb) => {
  confirmCallback = cb;
};