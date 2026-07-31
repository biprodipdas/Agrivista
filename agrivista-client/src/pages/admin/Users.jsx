import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  getUsers,
  changeUserStatus,
  changeUserRole,
  deleteUser,
} from '@/services/adminUserService';

const Users = () => {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    loadUsers();
  }, [search, role]);

const loadUsers = async () => {
  try {
    const data = await getUsers(search, role);
    setUsers(data || []);
  } catch (error) {
    console.error(error);
    setUsers([]);
  }
};

  const toggleStatus = async (user) => {
    await changeUserStatus(user.id, !user.is_active);
    loadUsers();
  };

  const updateRole = async (userId, newRole) => {
    await changeUserRole(userId, newRole);
    loadUsers();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await deleteUser(id);
    loadUsers();
  };

  return (
    <AdminLayout>

      <div className='flex flex-col md:flex-row gap-4 mb-6'>

        <input
          type='text'
          placeholder='Search users'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className='rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        >

          <option value=''>All Roles</option>
          <option value='farmer'>Farmer</option>
          <option value='buyer'>Buyer</option>
          <option value='consumer'>Consumer</option>
          <option value='admin'>Admin</option>

        </select>

      </div>

      <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

        <table className='min-w-full text-sm text-slate-200'>

          <thead className='bg-slate-800/70 text-slate-300'>

            <tr>

              <th className='px-4 py-3 text-left'>ID</th>
              <th className='px-4 py-3 text-left'>Name</th>
              <th className='px-4 py-3 text-left'>Email</th>
              <th className='px-4 py-3 text-left'>Role</th>
              <th className='px-4 py-3 text-left'>Status</th>
              <th className='px-4 py-3 text-left'>Actions</th>

            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id} className='border-t border-slate-800'>

                <td className='px-4 py-3'>{user.id}</td>

                <td className='px-4 py-3'>{user.name}</td>

                <td className='px-4 py-3'>{user.email}</td>

                <td className='px-4 py-3'>

                  <select
                    value={user.role}
                    onChange={(e) => updateRole(user.id, e.target.value)}
                    className='rounded-lg bg-slate-800 border border-slate-700 px-2 py-1 text-white'
                  >

                    <option value='farmer'>farmer</option>
                    <option value='buyer'>buyer</option>
                    <option value='consumer'>consumer</option>
                    <option value='admin'>admin</option>

                  </select>

                </td>

                <td className='px-4 py-3'>

                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.is_active
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400'
                    }`}
                  >
                    {user.is_active ? 'Active' : 'Suspended'}
                  </span>

                </td>

                <td className='px-4 py-3'>

                  <div className='flex gap-2 flex-wrap'>

                    <Link
                      to={`/admin/users/${user.id}`}
                      className='px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold'
                    >
                      View
                    </Link>

                    <button
                      onClick={() => toggleStatus(user)}
                      className='px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold'
                    >
                      {user.is_active ? 'Suspend' : 'Activate'}
                    </button>

                    <button
                      onClick={() => remove(user.id)}
                      className='px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold'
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

export default Users;