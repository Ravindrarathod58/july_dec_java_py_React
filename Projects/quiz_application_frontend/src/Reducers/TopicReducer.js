const initialState = [];
function TopicReducer(state, action) {
  switch (action.type) {
    case "GETALL":
      state = action.payload;
      return state;
    case "GET":
      const filtered = state.filter((topic) => topic.id === action.payload)[0];
      state = filtered;
      return state;
  }
}
export { initialState, TopicReducer };
