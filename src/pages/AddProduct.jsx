import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProduct } from '../redux/slices/productSlice';
import { Loader2, Save, ArrowLeft, UploadCloud, AlertCircle } from 'lucide-react';

const AddProduct = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector(state => state.products);
    
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
        image: null,
        imageUrl: ''
    });

    const [previewUrl, setPreviewUrl] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await dispatch(addProduct(formData));
        if (result.meta.requestStatus === 'fulfilled') {
            navigate('/products');
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12 max-w-4xl mx-auto">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Add New Product</h1>
                    <p className="text-slate-500 mt-1">Create a new item for your inventory</p>
                </div>
                <button
                    onClick={() => navigate('/products')}
                    className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold flex items-center hover:bg-slate-200 transition-all"
                >
                    <ArrowLeft size={18} className="mr-2" /> Back to List
                </button>
            </div>

            <div className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm">
                {error && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-600 px-6 py-4 rounded-xl flex items-center gap-3 mb-8">
                        <AlertCircle size={24} />
                        <p className="font-bold">{error}</p>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Left Column - Image Upload */}
                        <div className="space-y-4">
                            <label className="block text-sm font-bold text-slate-700">Product Image</label>
                            <div className="relative group cursor-pointer border-2 border-dashed border-slate-200 rounded-3xl h-80 flex flex-col items-center justify-center bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition-all overflow-hidden">
                                <input 
                                    type="file" 
                                    onChange={handleImageChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    accept="image/*"
                                />
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="text-center p-6">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-indigo-500">
                                            <UploadCloud size={32} />
                                        </div>
                                        <p className="font-bold text-slate-600">Click to upload image</p>
                                        <p className="text-sm text-slate-400 mt-2">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column - Basic Info */}
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Product Name</label>
                                <input
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium"
                                    placeholder="e.g. Wireless Headphones"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Price ($)</label>
                                    <input
                                        type="number"
                                        className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium"
                                        placeholder="0.00"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Stock Qty</label>
                                    <input
                                        type="number"
                                        className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium"
                                        placeholder="0"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                                <select
                                    className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium text-slate-600"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Clothing">Clothing</option>
                                    <option value="Home">Home & Garden</option>
                                    <option value="Books">Books</option>
                                    <option value="Toys">Toys & Games</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Full Width - Description */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                        <textarea
                            className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all min-h-[150px] font-medium resize-none"
                            placeholder="Detailed product description..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold flex items-center shadow-lg hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-70"
                        >
                            {loading ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2" size={20} />}
                            Save Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProduct;
