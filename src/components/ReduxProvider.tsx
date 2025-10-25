'use client';

import { Provider } from 'react-redux';
import { store } from '@/store/store';
import { LoadingIndicator } from './LoadingIndicator';
import { ErrorNotification } from './ErrorNotification';

export const ReduxProvider = ({ children }) => {
    return (
        <Provider store={store}>
            <LoadingIndicator />
            <ErrorNotification />
            {children}
        </Provider>
    );
};
