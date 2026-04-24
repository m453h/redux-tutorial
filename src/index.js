import configureStore from './store/configureStore';
import * as projectActions from './store/projects';
import {
  bugAdded,
  bugRemoved,
  bugResolved,
  getUnresolvedBugs,
} from './store/bugs';

const store = configureStore();

store.dispatch((dispatch, getState) => {
  // Call an API
  // When the promise is resolved => dispatch an action that contains result of the API call
  // If promise is reejected => dispatch another action that contains some error
  dispatch({ type: 'bugsReceived', bugs: [1, 2, 3] });
});
