import React from 'react';
import { ShoppingBag, Search, Filter, MoreHorizontal, CheckCircle, XCircle, Clock } from 'lucide-react';

const Orders = () => {
    // Mock data for orders
    const orders = [
        { id: '#ORD-7234', customer: 'Alex Morgan', date: 'Oct 24, 2023', total: '$124.50', status: 'Completed', items: 3 },
        { id: '#ORD-7235', customer: 'Sarah Jones', date: 'Oct 24, 2023', total: '$45.00', status: 'Pending', items: 1 },
        { id: '#ORD-7236', customer: 'Michael Brown', date: 'Oct 23, 2023', total: '$289.99', status: 'Processing', items: 5 },
        { id: '#ORD-7237', customer: 'Emily Davis', date: 'Oct 23, 2023', total: '$89.00', status: 'Cancelled', items: 2 },
        { id: '#ORD-7238', customer: 'James Wilson', date: 'Oct 22, 2023', total: '$12.99', status: 'Completed', items: 1 },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'bg-emerald-100 text-emerald-700';
            case 'Pending': return 'bg-amber-100 text-amber-700';
            case 'Processing': return 'bg-blue-100 text-blue-700';
            case 'Cancelled': return 'bg-rose-100 text-rose-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Completed': return <CheckCircle size={14} className="mr-1" />;
            case 'Pending': return <Clock size={14} className="mr-1" />;
            case 'Processing': return <Clock size={14} className="mr-1" />;
            case 'Cancelled': return <XCircle size={14} className="mr-1" />;
            default: return null;
        }
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Orders</h1>
                    <p className="text-slate-500 mt-1">Manage customer orders and transactions</p>
                </div>
                <div className="flex gap-4">
                    <button className="bg-white border border-slate-200 text-slate-600 px-6 py-3 rounded-2xl font-bold flex items-center hover:bg-slate-50 transition-all">
                        <Filter size={18} className="mr-2" /> Filter
                    </button>
                    <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center shadow-lg hover:bg-slate-800 transition-all">
                        Export Report
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                        />
                    </div>
                </div>
                
                <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Order ID</th>
                            <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Customer</th>
                            <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                            <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Items</th>
                            <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Total</th>
                            <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                            <th className="px-8 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-8 py-5 font-bold text-indigo-600">{order.id}</td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-xs">
                                            {order.customer.charAt(0)}
                                        </div>
                                        <span className="font-bold text-slate-700">{order.customer}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5 font-medium text-slate-500">{order.date}</td>
                                <td className="px-8 py-5 font-medium text-slate-700">{order.items} items</td>
                                <td className="px-8 py-5 font-black text-slate-900">{order.total}</td>
                                <td className="px-8 py-5">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                                        {getStatusIcon(order.status)}
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
