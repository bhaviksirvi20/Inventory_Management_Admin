import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../redux/slices/productSlice';
import { Plus, Trash2, Edit3, Package, Loader2, ArrowLeft } from 'lucide-react';

const Products = () => {
    const dispatch = useDispatch();
    const { items, loading } = useSelector(state => state.products);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
        image: null,
        imageUrl: ''
    });

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            dispatch(updateProduct({ id: editingId, updates: formData }));
        } else {
            dispatch(addProduct(formData));
        }
        setShowForm(false);
        setEditingId(null);
        setFormData({
            name: '',
            price: '',
            category: '',
            stock: '',
            description: '',
            image: null,
            imageUrl: ''
        });
    };

    const startEdit = (item) => {
        setEditingId(item._id);
        setFormData({
            name: item.name || '',
            price: item.price || '',
            category: item.category || '',
            stock: item.stock || '',
            description: item.description || '',
            image: null,
            imageUrl: item.image || ''
        });
        setShowForm(true);
    };

    const cancelForm = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({
            name: '',
            price: '',
            category: '',
            stock: '',
            description: '',
            image: null,
            imageUrl: ''
        });
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Manage Products</h1>
                    <p className="text-slate-500 mt-1">Total {items.length} items in your inventory</p>
                </div>
                <button
                    onClick={() => (showForm && !editingId ? cancelForm() : setShowForm(!showForm))}
                    className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold flex items-center shadow-lg hover:shadow-indigo-200 transition-all active:scale-95 text-sm"
                >
                    {showForm
                        ? <><ArrowLeft size={18} className="mr-2" /> Back to Table</>
                        : <><Plus size={18} className="mr-2" /> New Product</>}
                </button>
            </div>

            {showForm ? (
                <div className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm max-w-2xl mx-auto">
                    <h2 className="text-2xl font-black text-slate-900 mb-8">
                        {editingId ? 'Update Product' : 'New Product'}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                <input
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                                    placeholder="iPhone 15 Pro Max"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Price ($)</label>
                                <input
                                    type="number"
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                                    placeholder="999"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Stock Level</label>
                                <input
                                    type="number"
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                                    placeholder="50"
                                    value={formData.stock}
                                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                    onChange={(e) =>
                                        setFormData({ ...formData, image: e.target.files && e.target.files[0] ? e.target.files[0] : null })
                                    }
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Image URL (optional)</label>
                                <input
                                    type="url"
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                                    placeholder="https://images.pexels.com/..."
                                    value={formData.imageUrl}
                                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                                <textarea
                                    rows="3"
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all resize-none"
                                    placeholder="Short summary of the product..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                                <select
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Furniture">Furniture</option>
                                    <option value="Fashion">Fashion</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-4 mt-4">
                            <button
                                type="submit"
                                className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-indigo-600 transition-all shadow-lg active:scale-95"
                            >
                                {editingId ? 'Save Changes' : 'Add Product To Inventory'}
                            </button>
                            <button
                                type="button"
                                onClick={cancelForm}
                                className="px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200 text-slate-500 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                                <tr>
                                    <th className="px-8 py-6">Product Item</th>
                                    <th className="px-8 py-6">Category</th>
                                    <th className="px-8 py-6">Price</th>
                                    <th className="px-8 py-6">Inventory</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {items.map((item) => (
                                    <tr key={item._id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                                                    <Package size={20} />
                                                </div>
                                                <span className="font-bold text-slate-900 line-clamp-1">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-sm text-slate-500 font-medium">{item.category}</td>
                                        <td className="px-8 py-6 font-black text-slate-900">${item.price}</td>
                                        <td className="px-8 py-6">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase 
                                                ${item.stock > 10 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                                {item.stock} in stock
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => startEdit(item)}
                                                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                                >
                                                    <Edit3 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => dispatch(deleteProduct(item._id))}
                                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                                                ><Trash2 size={18} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {items.length === 0 && !loading && (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-20 text-center">
                                            <Package size={48} className="mx-auto text-slate-200 mb-4" />
                                            <p className="text-slate-400 font-bold">Your inventory is empty</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
