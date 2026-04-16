// // src/redux/store.tsx
// import { configureStore } from "@reduxjs/toolkit";
// import authReducer from "./slice/authSlice";

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//   },
// });

// export type RootState   = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

// src/redux/store.tsx
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/authSlice";

import {
  persistStore,
  persistReducer,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

// Persist config
const persistConfig = {
  key: "auth",
  storage,
};

// Wrap reducer
const persistedAuthReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    }),
});

// Persistor
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;