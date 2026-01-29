import React, { useState, useEffect, useRef } from 'react';
import { Bell } from 'lucide-react';
import notificationService from '../../services/notificationService';
import { useNavigate } from 'react-router-dom';

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const fetchNotifications = async () => {
        try {
            const response = await notificationService.getMyNotifications();
            const list = response.data.data; // Assuming ApiResponse structure
            setNotifications(list);

            const countResponse = await notificationService.getUnreadCount();
            setUnreadCount(countResponse.data.data);
        } catch (error) {
            console.error("Failed to fetch notifications", error);
        }
    };

    useEffect(() => {
        fetchNotifications();
        // Poll every 30 seconds for new notifications
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            // Refresh when opening
            fetchNotifications();
        }
    };

    const handleMarkAsRead = async (id, e) => {
        e.stopPropagation();
        try {
            await notificationService.markAsRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (err) {
            console.error(err);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            setLoading(true);
            await notificationService.markAllAsRead();
            setNotifications(prev => prev.map(n => ({ ...n, read: true })));
            setUnreadCount(0);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Close click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    const getIconColor = (type) => {
        if (type === 'APPOINTMENT_APPROVED') return 'text-green-500';
        if (type === 'APPOINTMENT_REJECTED' || type === 'APPOINTMENT_CANCELLED') return 'text-red-500';
        return 'text-blue-500';
    }

    return (
        <div className="relative" ref={dropdownRef} style={{ position: 'relative' }}>
            <button
                onClick={toggleDropdown}
                className="p-2 rounded-full hover:bg-gray-100 relative focus:outline-none"
                style={{ padding: '0.5rem', borderRadius: '9999px', border: 'none', background: 'transparent', cursor: 'pointer' }}
            >
                <Bell size={24} color="#4b5563" />
                {unreadCount > 0 && (
                    <span
                        className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5"
                        style={{
                            position: 'absolute',
                            top: '-2px',
                            right: '-2px',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            fontSize: '0.70rem',
                            borderRadius: '9999px',
                            padding: '0.1rem 0.4rem'
                        }}
                    >
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div
                    className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-50 border border-gray-200"
                    style={{
                        position: 'absolute',
                        right: '0',
                        top: '100%',
                        marginTop: '0.5rem',
                        width: '320px',
                        backgroundColor: 'white',
                        borderRadius: '0.5rem',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                        border: '1px solid #e5e7eb',
                        zIndex: 50
                    }}
                >
                    <div className="p-3 border-b flex justify-between items-center bg-gray-50" style={{ padding: '0.75rem', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9fafb' }}>
                        <h3 className="font-semibold text-gray-700" style={{ fontWeight: 600, color: '#374151', margin: 0 }}>Notifications</h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={handleMarkAllRead}
                                className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                                style={{ fontSize: '0.75rem', color: '#2563eb', cursor: 'pointer', border: 'none', background: 'none' }}
                                disabled={loading}
                            >
                                Mark all read
                            </button>
                        )}
                    </div>

                    <div className="max-h-96 overflow-y-auto" style={{ maxHeight: '24rem', overflowY: 'auto' }}>
                        {notifications.length === 0 ? (
                            <div className="p-4 text-center text-gray-500 text-sm" style={{ padding: '1rem', textAlign: 'center', color: '#6b7280', fontSize: '0.875rem' }}>
                                No notifications yet
                            </div>
                        ) : (
                            notifications.map(notification => (
                                <div
                                    key={notification.id}
                                    className={`p-3 border-b hover:bg-gray-50 transition duration-150 ${!notification.read ? 'bg-blue-50' : ''}`}
                                    style={{
                                        padding: '0.75rem',
                                        borderBottom: '1px solid #f3f4f6',
                                        backgroundColor: !notification.read ? '#eff6ff' : 'white',
                                        cursor: 'default'
                                    }}
                                >
                                    <div className="flex justify-between items-start" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div style={{ flex: 1 }}>
                                            <p className={`text-sm font-medium ${getIconColor(notification.type)}`} style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>
                                                {notification.title}
                                            </p>
                                            <p className="text-gray-600 text-sm mt-1" style={{ color: '#4b5563', fontSize: '0.875rem', margin: 0 }}>{notification.message}</p>
                                            <p className="text-gray-400 text-xs mt-1" style={{ color: '#9ca3af', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                                                {new Date(notification.createdAt).toLocaleString()}
                                            </p>
                                        </div>
                                        {!notification.read && (
                                            <button
                                                onClick={(e) => handleMarkAsRead(notification.id, e)}
                                                title="Mark as read"
                                                style={{ marginLeft: '0.5rem', color: '#9ca3af', border: 'none', background: 'transparent', cursor: 'pointer' }}
                                            >
                                                <div style={{ width: '8px', height: '8px', backgroundColor: '#2563eb', borderRadius: '50%' }}></div>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
