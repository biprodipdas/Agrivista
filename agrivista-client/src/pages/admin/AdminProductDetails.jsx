import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { getProductById } from '@/services/adminProductService';
import { 
  ArrowLeft, 
  Tag, 
  User, 
  Mail, 
  IndianRupee, 
  Package, 
  Activity, 
  Loader2,
  Image as ImageIcon
} from 'lucide-react';

const AdminProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    const data = await getProductById(id);
    setProduct(data);
  };

  if (!product) {
    return (
      <AdminLayout>
        <div className='flex flex-col items-center justify-center min-h-[400px] text-slate-400 gap-3'>
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <p className='text-sm font-medium'>Loading product details...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className='max-w-4xl mx-auto space-y-6'>
        
        {/* Back Link */}
        <div>
          <Link 
            to="/admin/products" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> Back to Products
          </Link>
        </div>

        {/* Product Details Card */}
        <div className='bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 text-white shadow-xl'>
          <div className='flex flex-col md:flex-row gap-8 items-start'>

            {/* Product Image Preview */}
            <div className="w-full md:w-80 shrink-0 space-y-2">
              <div className="relative group overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/50 aspect-square flex items-center justify-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-600">
                    <ImageIcon size={32} />
                    <span className="text-xs font-medium">No Image Available</span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Metadata Section */}
            <div className='flex-1 space-y-6 w-full'>
              
              {/* Title & Status */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <h1 className='text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight'>
                    {product.name}
                  </h1>
                  <p className='text-sm text-slate-400 mt-2 leading-relaxed'>
                    {product.description || 'No description provided.'}
                  </p>
                </div>
                
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${
                  product.status?.toLowerCase() === 'active' || product.status?.toLowerCase() === 'approved'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  {product.status}
                </span>
              </div>

              {/* Grid Information */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>

                {/* Price */}
                <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
                  <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                    <IndianRupee size={14} className="text-amber-500" /> Price
                  </p>
                  <p className="text-lg font-bold text-amber-400">₹{product.price}</p>
                </div>

                {/* Stock */}
                <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
                  <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                    <Package size={14} className="text-slate-500" /> Stock
                  </p>
                  <p className="text-sm font-medium text-slate-200">{product.stock} units</p>
                </div>

                {/* Category */}
                <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
                  <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                    <Tag size={14} className="text-slate-500" /> Category
                  </p>
                  <p className="text-sm font-medium text-slate-200">{product.category_name || 'N/A'}</p>
                </div>

                {/* Status */}
                <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
                  <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                    <Activity size={14} className="text-slate-500" /> Status
                  </p>
                  <p className="text-sm font-medium text-slate-200 capitalize">{product.status}</p>
                </div>

                {/* Farmer Info - Full Width */}
                <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-3 sm:col-span-2">
                  <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800/60 pb-2'>
                    Farmer Details
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-slate-200 font-medium">
                      <User size={15} className="text-slate-400" />
                      <span>{product.farmer_name || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Mail size={15} className="text-slate-400" />
                      <span>{product.farmer_email || 'N/A'}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </AdminLayout>
  );
};

export default AdminProductDetails;