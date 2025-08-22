import { ADD_TO_CART } from "../Constant";

const initialState = {
    cardData: []
}

export default function cardItem(initialState, action) {
    switch (action.type) {
        case ADD_TO_CART:
            return {
                ...State,
            cardData: action.data
            }
            break;
            default:
                return state
    }
}