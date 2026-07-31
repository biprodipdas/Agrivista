import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  getProducts,
  changeProductStatus,
  deleteProduct,
} from '@/services/adminProductService';

const Products = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadProducts();
  }, [search]);

  const loadProducts = async () => {
    const data = await getProducts(search);
    setProducts(data);
  };

  const updateStatus = async (id, status) => {
    await changeProductStatus(id, status);
    loadProducts();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <AdminLayout>

      <div className='flex flex-col md:flex-row gap-4 mb-6'>

        <input
          type='text'
          placeholder='Search products'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        />

      </div>

      <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

        <table className='min-w-full text-sm text-slate-200'>

          <thead className='bg-slate-800/70 text-slate-300'>

            <tr>

              <th className='px-4 py-3 text-left'>Product</th>
              <th className='px-4 py-3 text-left'>Farmer</th>
              <th className='px-4 py-3 text-left'>Price</th>
              <th className='px-4 py-3 text-left'>Stock</th>
              <th className='px-4 py-3 text-left'>Status</th>
              <th className='px-4 py-3 text-left'>Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr key={product.id} className='border-t border-slate-800'>

                <td className='px-4 py-3 flex items-center gap-3'>

                  <img
                    src={product.image}
                    alt={product.name}
                    className='w-12 h-12 rounded-lg object-cover'
                  />

                  <div>

                    <p className='font-semibold'>{product.name}</p>

                    <p className='text-xs text-slate-400'>
                      {product.category_name}
                    </p>

                  </div>

                </td>

                <td className='px-4 py-3'>{product.farmer_name}</td>

                <td className='px-4 py-3'>₹{product.price}</td>

                <td className='px-4 py-3'>{product.stock}</td>

                <td className='px-4 py-3'>

                  <span className='px-2 py-1 rounded-full text-xs bg-slate-700'>
                    {product.status}
                  </span>

                </td>

                <td className='px-4 py-3'>

                  <div className='flex gap-2 flex-wrap'>

                    <Link
                      to={`/admin/products/${product.id}`}
                      className='px-3 py-1 rounded-lg bg-blue-600 text-white text-xs'
                    >
                      View
                    </Link>

                    <button
                      onClick={() => updateStatus(product.id, 'active')}
                      className='px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs'
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(product.id, 'rejected')}
                      className='px-3 py-1 rounded-lg bg-amber-600 text-white text-xs'
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => updateStatus(product.id, 'suspended')}
                      className='px-3 py-1 rounded-lg bg-slate-600 text-white text-xs'
                    >
                      Suspend
                    </button>

                    <button
                      onClick={() => remove(product.id)}
                      className='px-3 py-1 rounded-lg bg-rose-600 text-white text-xs'
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
};

export default Products;