const intialState = {
    user : '',
    isLoggedIn : false,

}

const reducer = (state = intialState, action) => {
    console.log("Reducer action", action.payload);
    switch (action.type) {
         case "LOGIN_SUCC":
      return {
        ...state,
        isLoggedIn: true,
       user: action.payload.data[0]|| null
      };
      case "LOGOUT_SUCCESS":
      return {
        ...state,
         isLoggedIn: false,
         user: null
        // attResponse: null,
      };
      case "PARTY_MASTER_LIST":
      return {
        ...state,
        partyMasterList: action.payload.data || []
      };
case "VEHICLE_MASTER_LIST":
      return {
        ...state,
        vehicleMasterList: action.payload.data || []
      };  
      case "VEHICLE_OWNER_LIST":
      return {
        ...state,
        vehicleOwnerMasterList: action.payload.data || []
      };
        default:
            return state;
    }
}

export default reducer