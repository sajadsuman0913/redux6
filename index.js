import { createStore } from "redux";

// 1️⃣ Define Action Types
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";

// 2️⃣ Define Action Creators (Functions that return actions)
const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });

// 3️⃣ Define Reducer (Pure Function)
const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
};

// 4️⃣ Create Store
const store = createStore(counterReducer);

// 5️⃣ Subscribe to Store Changes
store.subscribe(() => {
  console.log("Current State:", store.getState());
});

// 6️⃣ Dispatch Actions
store.dispatch(increment()); // count = 1
store.dispatch(increment()); // count = 2
store.dispatch(decrement()); // count = 1
