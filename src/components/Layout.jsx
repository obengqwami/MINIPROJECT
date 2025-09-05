import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';

export default function Layout() {
const location = useLocation();

return (
<>
<Sidebar />
<div className="main-content">
<div className="fixed-header">
<Header />
</div>
<div className="content-area">
{/* Key by location.key so each navigation fades in */}
<div key={location.key} className="route-fade">
<Outlet />
</div>
</div>
</div>
</>
);
}