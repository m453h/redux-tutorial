const toastify = (store) => (next) => (action) => {
  if (typeof action === 'object' && action.type === 'error') {
    console.log('Toastify:', action.payload.message);
  } else {
    next(action);
  }
};

export default toastify;
