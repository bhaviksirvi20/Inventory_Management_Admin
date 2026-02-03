import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const loginAdmin = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/auth/login', { ...credentials, role: 'admin' });
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminData', JSON.stringify(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
});

export const registerAdmin = createAsyncThunk('auth/register', async (credentials, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/auth/register-admin', credentials);
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminData', JSON.stringify(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        admin: JSON.parse(localStorage.getItem('adminData')) || null,
        loading: false,
        error: null,
    },
    reducers: {
        logout: (state) => {
            state.admin = null;
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminData');
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginAdmin.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(loginAdmin.fulfilled, (state, action) => { state.loading = false; state.admin = action.payload; })
            .addCase(loginAdmin.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            .addCase(registerAdmin.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(registerAdmin.fulfilled, (state, action) => { state.loading = false; state.admin = action.payload; })
            .addCase(registerAdmin.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
