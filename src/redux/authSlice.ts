import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface IUserState {
  userInfo: any;  // decoded data
  token: string;
  isLoggedIn: boolean;
}

const initialState: IUserState = {
  userInfo: null,
  token: '',
  isLoggedIn: false,
};

interface IPayload {
  userInfo: any;
  token: string;
  isLoggedIn: boolean;
}

export const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<IPayload>) => {
      state.userInfo = action.payload.userInfo;
      state.token = action.payload.token;
      state.isLoggedIn = action.payload.isLoggedIn;
    },
    logout: (state) => {
      state.userInfo = null;
      state.token = '';
      state.isLoggedIn = false;
    },
  },
});

export const { setCredentials, logout } = AuthSlice.actions;
export default AuthSlice.reducer;
