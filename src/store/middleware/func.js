const funct =
  ({ dispatch, getState }) =>
  (next) =>
  (action) => {
    if (typeof action === 'function') {
      action(dispatch, getState);
      console.log(getState());
    } else {
      next(action);
    }
  };

export default funct;
