import reducer from './reducer';

function createStore(reducer) {
  let state;
  let listeners = [];

  function getState() {
    return state;
  }

  function subscribe(listener) {
    listeners.push(listener);
  }

  function dispatch(action) {
    // Call reducer to get new state
    state = reducer(state, action);

    // Notify subscribers
    for (let i = 0; i < listeners.length; i++) {
      listeners[i]();
    }
  }

  return {
    subscribe,
    getState,
    dispatch,
  };
}

export default createStore(reducer);
