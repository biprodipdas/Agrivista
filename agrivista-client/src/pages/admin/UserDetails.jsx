import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { getUserById } from '@/services/adminUserService';
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Activity, 
  ArrowLeft, 
  Hash,
  Loader2 
} from 'lucide-react';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await getUserById(id);
    setUser(data);
  };

  if (!user) {
    return (
      <AdminLayout>
        <div className='flex flex-col items-center justify-center min-h-[400px] text-slate-400 gap-3'>
          <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
          <p className='text-sm font-medium'>Loading user details...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className='max-w-3xl mx-auto space-y-6'>
        
        {/* Back Link */}
        <div>
          <Link 
            to="/admin/users" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> Back to Users
          </Link>
        </div>

        {/* User Card */}
        <div className='bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 text-white shadow-xl space-y-6'>
          
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xl uppercase shadow-inner">
                {user.name ? user.name.charAt(0) : 'U'}
              </div>
              <div>
                <h1 className='text-xl sm:text-2xl font-bold text-slate-100 tracking-tight'>
                  {user.name}
                </h1>
                <p className="text-xs font-medium text-slate-400 mt-0.5">User Details Profile</p>
              </div>
            </div>

            <div className="self-start sm:self-center">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                user.is_active 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
              }`}>
                <span className={`w-2 h-2 rounded-full ${user.is_active ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
                {user.is_active ? 'Active' : 'Suspended'}
              </span>
            </div>
          </div>

          {/* Details Grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2'>

            {/* User ID */}
            <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
              <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                <Hash size={14} className="text-slate-500" /> ID
              </p>
              <p className="text-sm font-medium text-slate-200">{user.id}</p>
            </div>

            {/* Role */}
            <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
              <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                <ShieldCheck size={14} className="text-slate-500" /> Role
              </p>
              <p className="text-sm font-medium text-slate-200 capitalize">{user.role}</p>
            </div>

            {/* Email */}
            <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1 sm:col-span-2">
              <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                <Mail size={14} className="text-slate-500" /> Email Address
              </p>
              <p className="text-sm font-medium text-slate-200">{user.email}</p>
            </div>

            {/* Phone */}
            <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
              <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                <Phone size={14} className="text-slate-500" /> Phone
              </p>
              <p className="text-sm font-medium text-slate-200">{user.phone || 'N/A'}</p>
            </div>

            {/* Status */}
            <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1">
              <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                <Activity size={14} className="text-slate-500" /> Status
              </p>
              <p className="text-sm font-medium text-slate-200">{user.is_active ? 'Active' : 'Suspended'}</p>
            </div>

            {/* Address */}
            <div className="bg-slate-800/30 border border-slate-800/60 p-4 rounded-xl space-y-1 sm:col-span-2">
              <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5'>
                <MapPin size={14} className="text-slate-500" /> Address
              </p>
              <p className="text-sm font-medium text-slate-200 leading-relaxed">{user.address || 'N/A'}</p>
            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
};

export default UserDetails;