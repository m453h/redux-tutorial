import configureStore from './store/configureStore';
import * as projectActions from './store/projects';
import * as userActions from './store/users';

import {
  bugAdded,
  bugAssignedToUser,
  bugRemoved,
  bugResolved,
  getUnresolvedBugs,
  getBugsByUser,
  getBugsByUserId,
} from './store/bugs';

const store = configureStore();

store.subscribe(() => {
  console.log('Store change');
});

store.dispatch(bugAdded({ description: 'Bug 1' }));
store.dispatch(bugAdded({ description: 'Bug 2' }));
store.dispatch(bugAdded({ description: 'Bug 3' }));
store.dispatch(bugResolved({ id: 1 }));

store.dispatch(projectActions.projectAdded({ name: 'Project 1' }));
store.dispatch(projectActions.projectAdded({ name: 'Project 2' }));
store.dispatch(projectActions.projectAdded({ name: 'Project 3' }));
store.dispatch(projectActions.projectRemoved({ id: 1 }));

store.dispatch(userActions.userAdded({ name: 'John Doe' }));
store.dispatch(userActions.userAdded({ name: 'Jane Doe' }));
store.dispatch(userActions.userAdded({ name: 'James Doe' }));
store.dispatch(bugAssignedToUser({ bugId: 1, userId: 1 }));
store.dispatch(bugAssignedToUser({ bugId: 2, userId: 3 }));

const bugs = getBugsByUser(1)(store.getState());

const bugx = getBugsByUserId(store.getState(), 1);

console.log(bugx);
