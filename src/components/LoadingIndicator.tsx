'use client';

import { useSelector } from 'react-redux';

export const LoadingIndicator = () => {
    const loading = useSelector((state: any) => state.items.loading);

    if (!loading) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            backgroundColor: '#e0e0e0',
            zIndex: 9999,
        }}>
            <div style={{
                height: '100%',
                backgroundColor: '#007bff',
                animation: 'loading 1.5s ease-in-out infinite',
            }}></div>
        </div>
    );
};