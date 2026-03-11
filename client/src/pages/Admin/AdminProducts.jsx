import { useState, useEffect } from 'react';
import { FiPackage, FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [uploadingImage, setUploadingImage] = useState(false);
    const [uploadingGalleryIdx, setUploadingGalleryIdx] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        originalPrice: '',
        category: 'cases',
        brand: '',
        image: '',
        images: [''],
        stock: '',
        featured: false,
        bestseller: false
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products?limit=100');
            setProducts(response.data.products);
        } catch (error) {
            toast.error('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (name === 'stock' || name === 'price' || name === 'originalPrice' ? Number(value) : value)
        }));
    };

    const handleImageChange = (index, value) => {
        const updatedImages = [...formData.images];
        updatedImages[index] = value;
        setFormData(prev => ({
            ...prev,
            images: updatedImages,
            // Automatically set main image to the first one if it's empty
            image: prev.image || updatedImages[0]
        }));
    };

    const addImageField = () => {
        setFormData(prev => ({
            ...prev,
            images: [...prev.images, '']
        }));
    };

    const removeImageField = (index) => {
        if (formData.images.length <= 1) return;
        const updatedImages = formData.images.filter((_, i) => i !== index);
        setFormData(prev => ({
            ...prev,
            images: updatedImages
        }));
    };
    const uploadFileHandler = async (e, isMain = true, index = null) => {
        const file = e.target.files[0];
        if (!file) return;

        const bodyFormData = new FormData();
        bodyFormData.append('image', file);
        
        try {
            if (isMain) setUploadingImage(true);
            else setUploadingGalleryIdx(index);

            const { data } = await api.post('/upload', bodyFormData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (data.success) {
                if (isMain) {
                    setFormData(prev => ({
                        ...prev,
                        image: data.image
                    }));
                } else {
                    handleImageChange(index, data.image);
                }
                toast.success('Image uploaded successfully');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to upload image');
        } finally {
            if (isMain) setUploadingImage(false);
            else setUploadingGalleryIdx(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingProduct) {
                await api.put(`/products/${editingProduct._id}`, formData);
                toast.success('Product updated successfully!');
            } else {
                await api.post('/products', formData);
                toast.success('Product created successfully!');
            }

            setShowModal(false);
            resetForm();
            fetchProducts();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: Number(product.price),
            originalPrice: product.originalPrice ? Number(product.originalPrice) : '',
            category: product.category,
            brand: product.brand,
            image: product.image,
            images: product.images && product.images.length > 0 ? product.images : [product.image],
            stock: Number(product.stock),
            featured: product.featured,
            bestseller: product.bestseller
        });
        setShowModal(true);
    };

    const handleDelete = async (productId) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;

        try {
            await api.delete(`/products/${productId}`);
            toast.success('Product deleted successfully!');
            fetchProducts();
        } catch (error) {
            toast.error('Failed to delete product');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            price: '',
            originalPrice: '',
            category: 'cases',
            brand: '',
            image: '',
            images: [''],
            stock: 0,
            featured: false,
            bestseller: false
        });
        setEditingProduct(null);
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <AdminLayout>
            <div className="animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white">Product Inventory</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">Manage your catalog, stock, and pricing details.</p>
                    </div>

                    <button
                        onClick={() => {
                            resetForm();
                            setShowModal(true);
                        }}
                        className="btn btn-primary h-14 px-8 rounded-2xl flex items-center gap-2 shadow-xl shadow-blue-500/30"
                    >
                        <FiPlus /> Add New Product
                    </button>
                </div>

                <div className="bg-white dark:bg-gray-800 p-4 rounded-[2rem] shadow-xl mb-8 border border-gray-100 dark:border-gray-700">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search by product name, brand or SKU..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                        />
                        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20"><div className="spinner"></div></div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 dark:bg-gray-900/50">
                                    <tr className="text-xs font-black text-gray-400 uppercase tracking-widest">
                                        <th className="px-8 py-5">Product</th>
                                        <th className="px-8 py-5">Details</th>
                                        <th className="px-8 py-5">Category</th>
                                        <th className="px-8 py-5">Price</th>
                                        <th className="px-8 py-5">Stock</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {filteredProducts.map((product) => (
                                        <tr key={product._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                                            <td className="px-8 py-6 w-32">
                                                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900 p-2 shadow-sm border border-gray-100 dark:border-gray-700">
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="text-sm font-black text-gray-900 dark:text-white leading-tight">{product.name}</div>
                                                <div className="text-xs text-blue-600 dark:text-blue-400 font-bold mt-1 uppercase tracking-tighter">{product.brand}</div>
                                                <div className="flex gap-1.5 mt-2">
                                                    {product.featured && <span className="px-2 py-0.5 rounded bg-green-50 text-green-600 text-[10px] font-black uppercase">Featured</span>}
                                                    {product.bestseller && <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-600 text-[10px] font-black uppercase">Best</span>}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[10px] font-black uppercase tracking-wider">{product.category}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="text-base font-black text-gray-900 dark:text-white">PKR {product.price.toLocaleString()}</div>
                                                {product.originalPrice && (
                                                    <div className="text-xs text-gray-400 line-through font-bold">PKR {product.originalPrice.toLocaleString()}</div>
                                                )}
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center">
                                                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap ${product.stock > 10 ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                        product.stock > 0 ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                            'bg-rose-50 text-rose-600 border border-rose-100'
                                                        }`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${product.stock > 10 ? 'bg-emerald-500' :
                                                            product.stock > 0 ? 'bg-amber-500' :
                                                                'bg-rose-500'
                                                            }`}></span>
                                                        {product.stock} {product.stock === 1 ? 'Unit' : 'Units'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex justify-end gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => handleEdit(product)}
                                                        className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm"
                                                    >
                                                        <FiEdit2 size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(product._id)}
                                                        className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm"
                                                    >
                                                        <FiTrash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="p-8 border-b border-gray-100 dark:border-gray-700">
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white">{editingProduct ? 'Update Product' : 'Add New Product'}</h2>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="form-group">
                                        <label className="form-label">Product Name</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="form-input" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Brand</label>
                                        <input type="text" name="brand" value={formData.brand} onChange={handleInputChange} className="form-input" required />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Description</label>
                                    <textarea name="description" value={formData.description} onChange={handleInputChange} className="form-textarea min-h-[100px]" required />
                                </div>

                                <div className="grid sm:grid-cols-3 gap-6">
                                    <div className="form-group">
                                        <label className="form-label">Price</label>
                                        <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="form-input" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Original Price</label>
                                        <input type="number" name="originalPrice" value={formData.originalPrice} onChange={handleInputChange} className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Stock Units</label>
                                        <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} className="form-input" required />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="form-group">
                                        <label className="form-label">Category</label>
                                        <select name="category" value={formData.category} onChange={handleInputChange} className="form-select">
                                            <option value="cases">Cases</option>
                                            <option value="chargers">Chargers</option>
                                            <option value="headphones">Headphones</option>
                                            <option value="screen-protectors">Screen Protectors</option>
                                            <option value="cables">Cables</option>
                                            <option value="power-banks">Power Banks</option>
                                            <option value="holders">Holders</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Main Image</label>
                                        <div className="flex flex-col gap-2">
                                            <input type="text" name="image" value={formData.image} onChange={handleInputChange} className="form-input" placeholder="Main thumbnail image URL" required />
                                            <div className="relative">
                                                <input 
                                                    type="file" 
                                                    onChange={(e) => uploadFileHandler(e, true)}
                                                    className="w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/50 dark:file:text-blue-300 transition-colors cursor-pointer"
                                                    accept="image/*"
                                                />
                                                {uploadingImage && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-500 font-bold animate-pulse">Uploading...</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <label className="form-label mb-0">Product Gallery Images</label>
                                        <button
                                            type="button"
                                            onClick={addImageField}
                                            className="text-xs font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 flex items-center gap-1"
                                        >
                                            <FiPlus size={14} /> Add Image
                                        </button>
                                    </div>
                                    <div className="grid gap-3">
                                        {formData.images.map((url, index) => (
                                            <div key={index} className="flex gap-2 items-start">
                                                <div className="flex flex-col gap-2 flex-1">
                                                    <input
                                                        type="text"
                                                        value={url}
                                                        onChange={(e) => handleImageChange(index, e.target.value)}
                                                        className="form-input"
                                                        placeholder={`Image URL ${index + 1}`}
                                                    />
                                                    <div className="relative">
                                                        <input 
                                                            type="file" 
                                                            onChange={(e) => uploadFileHandler(e, false, index)}
                                                            className="w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/50 dark:file:text-blue-300 transition-colors cursor-pointer"
                                                            accept="image/*"
                                                        />
                                                        {uploadingGalleryIdx === index && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-500 font-bold animate-pulse">Uploading...</span>}
                                                    </div>
                                                </div>
                                                {formData.images.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImageField(index)}
                                                        className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-1"
                                                    >
                                                        <FiTrash2 size={18} />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-8 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" name="featured" checked={formData.featured} onChange={handleInputChange} className="w-5 h-5 rounded-lg border-2" />
                                        <span className="font-bold text-sm">Featured</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" name="bestseller" checked={formData.bestseller} onChange={handleInputChange} className="w-5 h-5 rounded-lg border-2" />
                                        <span className="font-bold text-sm">Bestseller</span>
                                    </label>
                                </div>

                                <div className="flex justify-end gap-4 pt-4">
                                    <button type="button" onClick={() => setShowModal(false)} className="px-8 py-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-white rounded-xl font-bold">Cancel</button>
                                    <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30">{editingProduct ? 'Update Product' : 'Create Product'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminProducts;


