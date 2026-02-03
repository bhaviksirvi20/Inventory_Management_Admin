import React from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Key, Globe, LogOut } from 'lucide-react';

const Settings = () => {
    return (
        <div className="space-y-8 animate-fade-in pb-12 max-w-5xl mx-auto">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Settings</h1>
                    <p className="text-slate-500 mt-1">Manage your account preferences</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Settings Sidebar */}
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm h-fit">
                    <nav className="space-y-2">
                        <button className="w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold bg-indigo-50 text-indigo-600 transition-all">
                            <User size={20} /> Profile
                        </button>
                        <button className="w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all">
                            <Shield size={20} /> Security
                        </button>
                        <button className="w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all">
                            <Bell size={20} /> Notifications
                        </button>
                        <button className="w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all">
                            <Globe size={20} /> Language
                        </button>
                    </nav>
                </div>

                {/* Settings Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Profile Section */}
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                        <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                            <User className="text-indigo-600" size={24} /> 
                            Profile Information
                        </h2>
                        <form className="space-y-6">
                            <div className="flex items-center gap-6 mb-8">
                                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                    <User size={40} />
                                </div>
                                <button type="button" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all">
                                    Change Photo
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium" defaultValue="Admin" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium" defaultValue="User" />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-5 py-3.5 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all font-medium" defaultValue="admin@example.com" />
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-indigo-700 transition-all">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Security Section */}
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                        <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                            <Key className="text-indigo-600" size={24} /> 
                            Password & Security
                        </h2>
                        <div className="space-y-4">
                            <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                                        <Key size={20} />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-bold text-slate-900">Change Password</p>
                                        <p className="text-sm text-slate-500">Update your account password</p>
                                    </div>
                                </div>
                                <span className="text-indigo-600 font-bold text-sm">Update</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
