import { fetchItemsStart, fetchItemsSuccess, fetchItemsFailure, createItemStart, createItemSuccess, createItemFailure, updateItemStart, updateItemSuccess, updateItemFailure, deleteItemStart, deleteItemSuccess, deleteItemFailure } from "../store/itemsSlice";
import { fetchItemsAPI, createItemAPI, updateItemAPI, deleteItemAPI } from "../api/item.api";

// Thunk-like functions using dispatch
export const fetchItems = () => async (dispatch) => {
    dispatch(fetchItemsStart());
    try {
        const items = await fetchItemsAPI();
        dispatch(fetchItemsSuccess(items));
    } catch (error) {
        dispatch(fetchItemsFailure(error.message));
    }
};

export const createItem = (itemData) => async (dispatch) => {
    dispatch(createItemStart());
    try {
        const item = await createItemAPI(itemData);
        dispatch(createItemSuccess(item));
    } catch (error) {
        dispatch(createItemFailure(error.message));
    }
};

export const updateItem = (id, itemData) => async (dispatch) => {
    dispatch(updateItemStart());
    try {
        const item = await updateItemAPI(id, itemData);
        dispatch(updateItemSuccess(item));
    } catch (error) {
        dispatch(updateItemFailure(error.message));
    }
};

export const deleteItem = (id) => async (dispatch) => {
    dispatch(deleteItemStart());
    try {
        await deleteItemAPI(id);
        dispatch(deleteItemSuccess(id));
    } catch (error) {
        dispatch(deleteItemFailure(error.message));
    }
};
