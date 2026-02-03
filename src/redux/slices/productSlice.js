import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
    const { data } = await api.get('/products');
    return data;
});

export const addProduct = createAsyncThunk('products/add', async (productData) => {
    const formData = new FormData();
    formData.append('name', productData.name);
    if (productData.description) formData.append('description', productData.description);
    formData.append('price', productData.price);
    formData.append('category', productData.category);
    formData.append('stock', productData.stock);
    if (productData.imageUrl) formData.append('imageUrl', productData.imageUrl);
    if (productData.image instanceof File) {
        formData.append('image', productData.image);
    }

    const { data } = await api.post('/admin/products', formData);
    return data;
});

export const updateProduct = createAsyncThunk('products/update', async ({ id, updates }) => {
    const formData = new FormData();
    if (updates.name) formData.append('name', updates.name);
    if (updates.description) formData.append('description', updates.description);
    if (updates.price !== undefined) formData.append('price', updates.price);
    if (updates.category) formData.append('category', updates.category);
    if (updates.stock !== undefined) formData.append('stock', updates.stock);
    if (updates.imageUrl) formData.append('imageUrl', updates.imageUrl);
    if (updates.image instanceof File) {
        formData.append('image', updates.image);
    }

    const { data } = await api.put(`/admin/products/${id}`, formData);
    return data;
});

export const deleteProduct = createAsyncThunk('products/delete', async (id) => {
    await api.delete(`/admin/products/${id}`);
    return id;
});

const productSlice = createSlice({
    name: 'products',
    initialState: { items: [], loading: false, error: null },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
            .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
            .addCase(addProduct.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.items.push(action.payload);
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(updateProduct.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false;
                const idx = state.items.findIndex(p => p._id === action.payload._id);
                if (idx !== -1) {
                    state.items[idx] = action.payload;
                }
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.items = state.items.filter(p => p._id !== action.payload);
            });
    }
});

export default productSlice.reducer;
