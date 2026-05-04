import React from 'react';
import AdminPanel from '../components/AdminPanel';

const Admin = ({ user }) => {
    return (
        <div>
            <AdminPanel user={user} />
        </div>
    );
};

export default Admin;