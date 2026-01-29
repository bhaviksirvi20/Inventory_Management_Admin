import React, { useEffect, useState } from 'react';
import {
    Package,
    ShoppingCart,
    TrendingUp,
    AlertTriangle,
    Plus,
    Loader2,
    Users,
    ArrowUpRight,
    ArrowDownRight,
    Calendar,
    Activity,
    Shield,
    Globe,
    Cpu
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, ComposedChart, Line, PieChart, Pie, Cell
} from 'recharts';
import api from '../services/api';
import { motion } from 'framer-motion';

const data = [
    { name: '00:00', sales: 4000, products: 2400, uptime: 99.8 },
    { name: '04:00', sales: 3000, products: 1398, uptime: 99.9 },
    { name: '08:00', sales: 2000, products: 9800, uptime: 98.5 },
    { name: '12:00', sales: 2780, products: 3908, uptime: 99.1 },
    { name: '16:00', sales: 1890, products: 4800, uptime: 99.9 },
    { name: '20:00', sales: 2390, products: 3800, uptime: 99.4 },
    { name: '23:59', sales: 3490, products: 4300, uptime: 99.7 },
];

const pieData = [
    { name: 'Electronics', value: 400 },
    { name: 'Tech', value: 300 },
    { name: 'Networking', value: 300 },
    { name: 'Critical', value: 200 },
];

const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e'];

const Dashboard = () => {
    const [stats, setStats] = useState({ productCount: 0, lowStockCount: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/admin/stats');
                setStats(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { title: 'Global Inventory', value: stats.productCount, icon: <Package size={20} />, trend: '+12.5%', color: 'from-indigo-600 to-blue-600', sub: 'Active Nodes' },
        { title: 'Security Alerts', value: stats.lowStockCount, icon: <Shield size={20} />, trend: '-2.1%', color: 'from-rose-500 to-orange-600', sub: 'Low Stock Nodes' },
        { title: 'Network Load', value: '84%', icon: <Activity size={20} />, trend: '+5.4%', color: 'from-emerald-500 to-teal-600', sub: 'System Capacity' },
        { title: 'Unit Revenue', value: '$42.5K', icon: <TrendingUp size={20} />, trend: '+18.2%', color: 'from-amber-400 to-orange-500', sub: 'Target: $50K' },
    ];

    if (loading) return <div className="h-full flex items-center justify-center bg-slate-50"><Loader2 className="animate-spin text-indigo-600" size={48} /></div>;

    return (
        <div className="space-y-10 p-2 relative">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Operations <span className="text-indigo-600">Command</span></h1>
                    <div className="flex items-center gap-4 text-slate-400 mt-2 font-black text-[10px] uppercase tracking-[0.2em]">
                        <span className="flex items-center gap-1.5"><Globe size={12} className="text-emerald-500" /> System Online</span>
                        <span className="flex items-center gap-1.5"><Cpu size={12} className="text-indigo-500" /> Latency: 12ms</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="bg-white text-slate-900 border-2 border-slate-100 p-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-slate-900 transition-all">
                        Sync Data
                    </button>
                    <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center shadow-2xl hover:bg-indigo-600 transition-all group">
                        <Plus size={18} className="mr-2 group-hover:rotate-90 transition-transform" /> Initialize Entry
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {cards.map((card, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-8 rounded-[3rem] border-2 border-slate-50 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden group"
                    >
                        <div className={`w-12 h-12 bg-gradient-to-br ${card.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-xl`}>
                            {card.icon}
                        </div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{card.title}</p>
                        <div className="flex justify-between items-end">
                            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">{card.value}</h2>
                            <div className={`text-[10px] font-black px-3 py-1 rounded-full ${card.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                {card.trend}
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400">
                            <span>{card.sub}</span>
                            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Composed Chart */}
                <div className="lg:col-span-2 bg-white rounded-[3.5rem] border-2 border-slate-50 p-10 shadow-sm overflow-hidden h-[550px]">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h3 className="text-2xl font-black tracking-tight uppercase">Performance <span className="text-indigo-600 text-outline-dark">Metrics</span></h3>
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Real-time Traffic & Inventory Flow</p>
                        </div>
                    </div>
                    <div className="h-[380px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={data}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={10} />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', padding: '20px', fontWeight: '900' }}
                                />
                                <Area type="monotone" dataKey="sales" fill="#6366f1" fillOpacity={0.05} stroke="none" />
                                <Bar dataKey="products" fill="#6366f1" radius={[8, 8, 8, 8]} barSize={30} opacity={0.2} />
                                <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={5} dot={false} />
                                <Line type="monotone" dataKey="uptime" stroke="#10b981" strokeWidth={3} dot={false} strokeDasharray="5 5" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Vertical Distribution & System Status */}
                <div className="space-y-8">
                    {/* Category Dist */}
                    <div className="bg-slate-900 rounded-[3.5rem] p-10 text-white shadow-2xl h-[280px]">
                        <h3 className="text-lg font-black uppercase tracking-tighter mb-4">Category <span className="text-indigo-400">Nodes</span></h3>
                        <div className="h-[140px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={pieData} innerRadius={40} outerRadius={60} paddingAngle={8} dataKey="value">
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex justify-center gap-4 mt-2">
                            {COLORS.map((c, i) => <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: c }}></div>)}
                        </div>
                    </div>

                    {/* Quick System Actions */}
                    <div className="bg-indigo-600 rounded-[3.5rem] p-10 text-white shadow-xl h-[240px] flex flex-col justify-between group overflow-hidden relative">
                        <div className="relative z-10">
                            <h4 className="text-xl font-black uppercase tracking-tighter">System Health</h4>
                            <p className="text-indigo-100 text-xs font-bold mt-2">All protocols are operating within optimal parameters.</p>
                        </div>
                        <div className="flex items-end justify-between relative z-10">
                            <div className="text-4xl font-black">99.9%</div>
                            <div className="p-3 bg-white text-indigo-600 rounded-2xl group-hover:bg-slate-900 group-hover:text-white transition-all cursor-pointer">
                                <Activity size={24} />
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
                            <Shield size={120} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Industrial Overlay Ticker */}
            <div className="fixed bottom-0 left-0 w-full h-8 bg-slate-950 border-t border-slate-900 z-50 overflow-hidden flex items-center">
                <div className="whitespace-nowrap flex gap-10 animate-marquee text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <span>• System Initialized: 2026.01.27 • Encryption: AES-256 • Database: MongoDB Active • Terminal Identity: Admin v4.0 • Node Status: 24/24 Online • Traffic: 12.4 GB/s • Latency: 4ms •</span>
                    <span>• System Initialized: 2026.01.27 • Encryption: AES-256 • Database: MongoDB Active • Terminal Identity: Admin v4.0 • Node Status: 24/24 Online • Traffic: 12.4 GB/s • Latency: 4ms •</span>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 20s linear infinite;
                }
                .text-outline-dark {
                    -webkit-text-stroke: 1px #64748b;
                    color: transparent;
                }
            ` }} />
        </div>
    );
};

export default Dashboard;
