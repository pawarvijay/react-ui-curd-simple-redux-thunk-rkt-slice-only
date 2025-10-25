### createSlice only from redux tool kit

```typescript
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    loading: false,
    error: null,
};

// Slice only from redux tool kit

const itemsSlice = createSlice({
    name: 'items',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        fetchItemsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchItemsSuccess: (state, action) => {
            state.loading = false;
            state.items = action.payload;
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        fetchItemsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
```
export const { clearError, fetchItemsStart, fetchItemsSuccess, fetchItemsFailure, createItemStart, createItemSuccess, createItemFailure, updateItemStart, updateItemSuccess, updateItemFailure, deleteItemStart, deleteItemSuccess, deleteItemFailure } = itemsSlice.actions;
export default itemsSlice.reducer;
