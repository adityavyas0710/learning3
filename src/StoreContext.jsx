import { createContext, useContext, useSyncExternalStore } from 'react';

const StoreContext = createContext(null);

export const StoreProvider = ({ store, children }) => {
  return (
    <StoreContext.Provider value={store}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return store;
};

export const useSelector = (selector) => {
  const store = useStore();
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.getState())
  );
};

export const useDispatch = () => {
  const store = useStore();
  return store.dispatch;
};
