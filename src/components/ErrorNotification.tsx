'use client';

import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Toast, ToastContainer } from 'react-bootstrap';
import { clearError } from '../store/itemsSlice';

export const ErrorNotification = () => {
    const error = useSelector((state: any) => state.items.error);
    const state = useSelector((state: any) => state);
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const stateRef = useRef(state);

    useEffect(() => {
        stateRef.current = state;
    }, [state]);

    useEffect(() => {
        if (error) {
            setShow(true);
            const timer = setTimeout(() => {
                setShow(false);
                dispatch(clearError());
                console.log('Whole state:', stateRef.current);
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [error, dispatch]);

    if (!error) return null;

    return (
        <ToastContainer position="top-end" className="p-3">
            <Toast show={show} onClose={() => setShow(false)} autohide={false}>
                <Toast.Header>
                    <strong className="me-auto">Error</strong>
                </Toast.Header>
                <Toast.Body>{error}</Toast.Body>
            </Toast>
        </ToastContainer>
    );
};