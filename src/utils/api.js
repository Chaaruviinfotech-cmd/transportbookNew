import axios from 'axios';

const BASE_URL = 'https://raftaarlogistics.in/transbookapp/API/';

export const userlogin = (formData) => {

  return async (dispatch) => {
    try {
      const res = await axios.post(
       ` ${BASE_URL}/user_login.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      const payload = {
        status: res.status,
        message: res.msg,
        employee: res.data || null
      };
      
     dispatch({ type: "LOGIN_SUCC", payload: res.data });
     return res;
    } catch (error) {
      // console.log("login error", error);
      throw error;
    }
  };
};

export const UserRegister = data => {
// console.log('register data', data);
  var bodyFormData = new FormData();
  bodyFormData.append('mobile', data.mobile);
  bodyFormData.append('user_name', data.user_name);
  // bodyFormData.append('password', data.password);
  bodyFormData.append('tag', 'register');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}user_register.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const Updateprofile = data => {
  var bodyFormData = new FormData();
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('user_name', data.user_name);
  bodyFormData.append('password', data.password);
  bodyFormData.append('mobile_no', data.mobile_no);
  bodyFormData.append('updated_date', data.updated_date);
  bodyFormData.append('tag', 'editprofile');
  bodyFormData.append('token', 'TRANSPORT');
  bodyFormData.append('user_img', {
    uri: data.user_img,
    name: 'item_img.jpg',
    type: 'image/jpg',
  });

  return axios({
    method: 'post',
    url: `${BASE_URL}registration.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};


export const AddPartyName = (formData) => {
  console.log("Add Party formData", formData);
  return async (dispatch) => {
    try {
      const res = await axios.post(
       ` ${BASE_URL}/party_details.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Add Party response", res.data);
     return res;
    } catch (error) {
      console.log("Add Party error", error);
      throw error;
    }
  };
};



export const UpdateParty = (formData) => {
  console.log("update Party formData", formData);
  return async (dispatch) => {
    try {
      const res = await axios.post(
       ` ${BASE_URL}/party_details.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Update Party response", res.data);
     return res;
    } catch (error) {
      console.log("Update Party error", error);
      throw error;
    }
  };
};

export const DeletePartyEntry =(formData) => {
return async(dispatch) => {

  try {
      const res = await axios.post(
       ` ${BASE_URL}/party_details.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("delete Party response", res.data);
     return res;
  }
  catch(error) {
    console.log("Delete Party error", error);
   }

}
};


export const GetPartyName = async ({ pageParam = 1, queryKey }) => {
  const user_id = queryKey[1];
  const GetPartyName = await axios.get(
    `${BASE_URL}party_details.php?tag=party_name_list&token=TRANSPORT&user_id=${user_id}`,
  );
  return { GetPartyName };
};

export const GetTranspoterName = async ({ pageParam = 1, queryKey }) => {
  const user_id = queryKey[1];

  const response = await axios.get(
    `${BASE_URL}transpoter_data.php?tag=transpoter_name_list&token=TRANSPORT&user_id=${user_id}`,
  );
  return { GetTranspoterName: response };
};

// export const GetTranspoterName = async ({ pageParam = 1, queryKey }) => {
//   const user_id = queryKey[1];
//   const GetTranspoterName = await axios.get(
//     `${BASE_URL}transpoter_data.php?tag=transpoter_name_list&token=TRANSPORT&user_id=${user_id}`,
//   );
//   return { GetTranspoterName };
// };

export const GetVehicleNumber = async ({ pageParam = 1, queryKey }) => {
const user_id = queryKey[1];
console.log('user_id in api', user_id);
  const GetVehicleNumber = await axios.get(
    `${BASE_URL}vehicle_master.php?tag=truck_no_list&token=TRANSPORT&user_id=${user_id}`,
  );

  return { GetVehicleNumber };
};
export const GetCityName = async ({ pageParam = 1, queryKey }) => {

  const GetCityName = await axios.get(
    `${BASE_URL}place_master.php?tag=city_master_list&token=TRANSPORT`,
  );

  return { GetCityName };
};
export const GetStateName = async ({ pageParam = 1, queryKey }) => {

  const GetStateName = await axios.get(
    `${BASE_URL}state_master.php?tag=state_master_list&token=TRANSPORT`,
  );

  return { GetStateName };
};
export const GetDistrictName = async ({ pageParam = 1, queryKey }) => {
  const state_id = queryKey[1];
  const GetDistrictName = await axios.get(
    `${BASE_URL}district_master.php?tag=dis_master_list&token=TRANSPORT&state_id=${state_id}`,
  );

  return { GetDistrictName };
};
export const GetDistrictList = async ({ pageParam = 1, queryKey }) => {
  const GetDistrictList = await axios.get(
    `${BASE_URL}district_master.php?tag=district_list&token=TRANSPORT`,
  );
  return { GetDistrictList };
  
};
export const GetDriverName = async ({ pageParam = 1, queryKey }) => {
const user_id = queryKey[1];
  const GetDriverName = await axios.get(
    `${BASE_URL}driver_master.php?tag=driver_name_list&token=TRANSPORT&user_id=${user_id}`,
  );
  return { GetDriverName };
};
export const AddDriverMaster = (formdata) => {
  return async(dispatch) => {   
    const res = await axios.post( 
      ` ${BASE_URL}/driver_master.php?`,
formdata,{
  headers: {              
    "Content-Type": "multipart/form-data",
  },
}
)
    return res;
}
  var bodyFormData = new FormData();
  console.log('driver_name', data.driver_name, 'mobile_no', data.mobile_no, 'adhar_no', data.adhar_no, 'license_no', data.license_no, 'user_id', data.user_id, 'photo', data.photo)
  bodyFormData.append('driver_name', data.driver_name);
  bodyFormData.append('mobile_no', data.mobile_no);
  bodyFormData.append('adhar_no', data.adhar_no);
  bodyFormData.append('license_no', data.license_no);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('joing_date', data.joing_date);
  bodyFormData.append('tag', 'add_driver_master');
  bodyFormData.append('token', 'TRANSPORT');
   bodyFormData.append('photo', {
     uri: data.photo,
     name: 'lic.jpg',
    type: 'image/jpg',
   });
   
  bodyFormData.append('adhar_photo', {
    uri: data.adhar_photo,
    name: 'lic.jpg',
    type: 'image/jpg',
  });
  bodyFormData.append('licence_photo', {
    uri: data.licence_photo,
    name: 'lic.jpg',
    type: 'image/jpg',
  });
  return axios({
    method: 'post',
    url: `${BASE_URL}driver_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateDriverMaster = data => {

  var bodyFormData = new FormData();
  bodyFormData.append('driver_id', data.driver_id);
  bodyFormData.append('driver_name', data.driver_name);
  bodyFormData.append('mobile_no', data.mobile_no);
  bodyFormData.append('adhar_no', data.adhar_no);
  bodyFormData.append('license_no', data.license_no);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('tag', 'update_driver_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}driver_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteDriverMaster = data => {

  var bodyFormData = new FormData();
  bodyFormData.append('driver_id', data.driver_id);
  bodyFormData.append('tag', 'delete_driver_entry');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}driver_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const GetMaxTripNo = async ({ pageParam = 1, queryKey }) => {
  const vehicle_id = queryKey[1];
  const user_id = queryKey[2];

  const GetMaxTripNo = await axios.get(
    `${BASE_URL}trip_entry.php?tag=max_trip_no&token=TRANSPORT&vehicle_id=${vehicle_id}&user_id=${user_id}`,
  );
  return { GetMaxTripNo };
};
export const AddTrip = (data) => {
  var bodyFormData = new FormData();
  // Append all the fields required
  console.log('consigneeid', data.consigneeid, 'Owner_id', data.owner_id, 'transpoterid', data.transporter_id);

  bodyFormData.append('loding_date', data.loding_date);
  bodyFormData.append('vehicle_id', data.vehicle_id);
  bodyFormData.append('trip_no', data.trip_no);
  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('billing_type', data.billing_type);
  bodyFormData.append('fromplaceid', data.fromplaceid);
  bodyFormData.append('toplaceid', data.toplaceid);
  bodyFormData.append('frieght_amt', data.frieght_amt);
  bodyFormData.append('rate_per_tonne', data.rate_per_tonne);
  bodyFormData.append('total_tonne', data.total_tonne);
  bodyFormData.append('rate_per_kg', data.rate_per_kg);
  bodyFormData.append('total_kg', data.total_kg);
  bodyFormData.append('rate_per_km', data.rate_per_km);
  bodyFormData.append('total_km', data.total_km);
  bodyFormData.append('rate_per_trip', data.rate_per_trip);
  bodyFormData.append('total_trip', data.total_trip);
  bodyFormData.append('rate_per_day', data.rate_per_day);
  bodyFormData.append('total_days', data.total_days);
  bodyFormData.append('rate_per_hour', data.rate_per_hour);
  bodyFormData.append('total_hour', data.total_hour);
  bodyFormData.append('rate_per_litre', data.rate_per_litre);
  bodyFormData.append('total_litre', data.total_litre);
  bodyFormData.append('rate_per_bag', data.rate_per_bag);
  bodyFormData.append('total_bag', data.total_bag);
  bodyFormData.append('rate_per_box', data.rate_per_box);
  bodyFormData.append('total_boxes', data.total_boxes);
  bodyFormData.append('material', data.material);
  bodyFormData.append('trip_start_odometer_reading', data.trip_start_odometer_reading);
  bodyFormData.append('remark', data.remark);
  bodyFormData.append('driver_id', data.driver_id);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('supplier_id', data.supplier_id);
  bodyFormData.append('owner_id', data.owner_id);
  bodyFormData.append('type', data.type);
  bodyFormData.append('transpoter_id', data.transporter_id);
  bodyFormData.append('tag', 'truck_trip_entry');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}trip_entry.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};

export const AddSupTrip = (data) => {
  var bodyFormData = new FormData();
  // Append all the fields required
  console.log('consigneeid', data.consigneeid, 'Owner_id', data.owner_id);

  bodyFormData.append('loding_date', data.loding_date);
  bodyFormData.append('vehicle_id', data.vehicle_id);
  bodyFormData.append('trip_no', data.trip_no);
  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('billing_type', data.billing_type);
  bodyFormData.append('fromplaceid', data.fromplaceid);
  bodyFormData.append('toplaceid', data.toplaceid);
  bodyFormData.append('frieght_amt', data.frieght_amt);
  bodyFormData.append('rate_per_tonne', data.rate_per_tonne);
  bodyFormData.append('total_tonne', data.total_tonne);
  bodyFormData.append('rate_per_kg', data.rate_per_kg);
  bodyFormData.append('total_kg', data.total_kg);
  bodyFormData.append('rate_per_km', data.rate_per_km);
  bodyFormData.append('total_km', data.total_km);
  bodyFormData.append('rate_per_trip', data.rate_per_trip);
  bodyFormData.append('total_trip', data.total_trip);
  bodyFormData.append('rate_per_day', data.rate_per_day);
  bodyFormData.append('total_days', data.total_days);
  bodyFormData.append('rate_per_hour', data.rate_per_hour);
  bodyFormData.append('total_hour', data.total_hour);
  bodyFormData.append('rate_per_litre', data.rate_per_litre);
  bodyFormData.append('total_litre', data.total_litre);
  bodyFormData.append('rate_per_bag', data.rate_per_bag);
  bodyFormData.append('total_bag', data.total_bag);
  bodyFormData.append('rate_per_box', data.rate_per_box);
  bodyFormData.append('total_boxes', data.total_boxes);
  bodyFormData.append('material', data.material);
  bodyFormData.append('trip_start_odometer_reading', data.trip_start_odometer_reading);
  bodyFormData.append('remark', data.remark);
  bodyFormData.append('driver_id', data.driver_id);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('supplier_id', data.supplier_id);
  bodyFormData.append('owner_id', data.owner_id);
  bodyFormData.append('tag', 'truck_sup_trip_entry');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}supplier.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};
export const updateTrip = (data) => {
  var bodyFormData = new FormData();
  // Append all the fields required
  console.log('transporter_id', data.transporter_id);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('loding_date', data.loding_date);
  bodyFormData.append('vehicle_id', data.vehicle_id);
  bodyFormData.append('trip_no', data.trip_no);
  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('billing_type', data.billing_type);
  bodyFormData.append('fromplaceid', data.fromplaceid);
  bodyFormData.append('toplaceid', data.toplaceid);
  bodyFormData.append('frieght_amt', data.frieght_amt);
  bodyFormData.append('rate_per_tonne', data.rate_per_tonne);
  bodyFormData.append('total_tonne', data.total_tonne);
  bodyFormData.append('rate_per_kg', data.rate_per_kg);
  bodyFormData.append('total_kg', data.total_kg);
  bodyFormData.append('rate_per_km', data.rate_per_km);
  bodyFormData.append('total_km', data.total_km);
  bodyFormData.append('rate_per_trip', data.rate_per_trip);
  bodyFormData.append('total_trip', data.total_trip);
  bodyFormData.append('rate_per_day', data.rate_per_day);
  bodyFormData.append('total_days', data.total_days);
  bodyFormData.append('rate_per_hour', data.rate_per_hour);
  bodyFormData.append('total_hour', data.total_hour);
  bodyFormData.append('rate_per_litre', data.rate_per_litre);
  bodyFormData.append('total_litre', data.total_litre);
  bodyFormData.append('rate_per_bag', data.rate_per_bag);
  bodyFormData.append('total_bag', data.total_bag);
  bodyFormData.append('rate_per_box', data.rate_per_box);
  bodyFormData.append('total_boxes', data.total_boxes);
  bodyFormData.append('material', data.material);
  bodyFormData.append('trip_start_odometer_reading', data.trip_start_odometer_reading);
  bodyFormData.append('remark', data.remark);
  bodyFormData.append('driver_id', data.driver_id);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('transporter_id', data.transporter_id);
  bodyFormData.append('tag', 'update_trip_entry');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}trip_entry.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};
export const deleteTrip = (data) => {

  var bodyFormData = new FormData();
  // Append all the fields required
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('tag', 'delete_trip_entry');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}trip_entry.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};
export const TripLists = async ({ pageParam = 1, queryKey }) => {
  const fromdate = queryKey[1];
  const todate = queryKey[2];
  const vehicle_id = queryKey[3];
  const party_id = queryKey[4];
  const status = queryKey[5];
  const user_id = queryKey[6];
  // console.log('filter data', `${BASE_URL}trip_entry.php?tag=trip_details_list&token=TRANSPORT&fromdate=${fromdate}&todate=${todate}&vehicle_id=${vehicle_id}&party_id=${party_id}&status=${status}`,
  // );

  const TripLists = await axios.get(
    `${BASE_URL}trip_entry.php?tag=trip_details_list&token=TRANSPORT&fromdate=${fromdate}&todate=${todate}&vehicle_id=${vehicle_id}&party_id=${party_id}&status=${status}&user_id=${user_id}`,
  );
  console.log('trip list data', TripLists.data);
  return { TripLists };
};
export const TripDetailsList = async ({ pageParam = 1, queryKey }) => {
  const trip_id = queryKey[1];
  // console.log('filter data', `${BASE_URL}trip_entry.php?tag=trip_details_list&token=TRANSPORT&trip_id=${trip_id}`,
  // );
  const TripDetailsList = await axios.get(
    `${BASE_URL}trip_entry.php?tag=trip_details_list&token=TRANSPORT&trip_id=${trip_id}`,
  );
  return { TripDetailsList };
};

export const GetNetAmount = async ({ pageParam = 1, queryKey }) => {
  const trip_id = queryKey[1];
  const GetNetAmount = await axios.get(
    `${BASE_URL}add_adv_payment.php?tag=get_net_amount&token=TRANSPORT&trip_id=${trip_id}`,
  );

  return { GetNetAmount };
};

export const partydetails = async ({ pageParam = 1, queryKey }) => {
  const consigneeid = queryKey[1];
  const fromdate = queryKey[2];
  const todate = queryKey[3];
  // const vehicle_id = queryKey[4];
  // const party_id = queryKey[5];
  // const status = queryKey[6];

  // console.log('party trip data', `${BASE_URL}party_details.php?tag=party_trip_list&token=TRANSPORT&consigneeid=${consigneeid}&fromdate=${fromdate}&todate=${todate}`,
  // );
  const partydetails = await axios.get(
    `${BASE_URL}party_details.php?tag=party_trip_list&token=TRANSPORT&consigneeid=${consigneeid}&fromdate=${fromdate}&todate=${todate}`,
  );
  return { partydetails };
};

export const GetTripDetails = async ({ pageParam = 1, queryKey }) => {
  const trip_id = queryKey[1];

  // console.log('party trip data', `${BASE_URL}party_details.php?tag=party_trip_list&token=TRANSPORT&consigneeid=${consigneeid}`,
  // );
  const GetTripDetails = await axios.get(
    `${BASE_URL}party_details.php?tag=trip_list&token=TRANSPORT&trip_id=${trip_id}`,
  );
  return { GetTripDetails };
};
export const MarkTripComplete = data => {
  // console.log('tripid', data.trip_id);
  var bodyFormData = new FormData();
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('close_reading', data.close_reading);
  bodyFormData.append('unloading_date', data.unloading_date);
  bodyFormData.append('tag', 'mark_trip_completed');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}trip_entry.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const PartyMasterList = (user_id) => {
  console.log("PARTY  LIST Data", user_id);
  return async (dispatch) => {
    try {
      const res = await axios.get(
       ` ${BASE_URL}/party_details.php`,{
       params: {
          action: "party_master_list",
          user_id: user_id,  
        },
        headers: { "Content-Type": "application/json" }
        }
      );
      console.log("PARTY  LIST Data", res.data);
     dispatch({ type: "PARTY_MASTER_LIST", payload: res.data });
     return res.data;
    } catch (error) {
      console.log("PARTY  LIST Error", error);
      throw error;
    }
  };
};

export const VehicleMasterList =  (user_id) => {
 return async(dispatch) => {
  try{
    const res = await axios.get(
      ` ${BASE_URL}/vehicle_master.php`,{
      params: {
         action: "vehicle_master_list",
         user_id: user_id,  
       },
       headers: { "Content-Type": "application/json" }
       }
     );
     console.log("VEHICLE MASTER LIST Data", res.data);
    dispatch({ type: "VEHICLE_MASTER_LIST", payload: res.data });
    return res.data;
  }
  catch(error) {
    console.log("VEHICLE MASTER LIST Error", error);
    throw error;
  }
}
};

export const AddParty = data => {
  var bodyFormData = new FormData();
  bodyFormData.append('party_name', data.party_name);
  bodyFormData.append('mobile_no', data.mobile_no);
  bodyFormData.append('city_id', data.city_id);
  bodyFormData.append('opening_bal', data.opening_bal);
  bodyFormData.append('party_type', data.party_type);
  bodyFormData.append('opening_bal_date', data.opening_bal_date);
  bodyFormData.append('tag', 'add_party_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}party_details.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};




export const AddTranspoterName = data => {
  var bodyFormData = new FormData();
  console.log(data.transpoter_name, data.mobile_no, 'placeid', data.placeid);
  bodyFormData.append('transpoter_name', data.transpoter_name);
  bodyFormData.append('owner_name', data.owner_name);
  bodyFormData.append('mobile_no', data.mobile_no);
  bodyFormData.append('alertnative_no', data.alertnative_no);
  bodyFormData.append('place_id', data.placeid);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('tag', 'add_transport');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}transpoter_data.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const TransportMasterList = async ({ pageParam = 1, queryKey }) => {
  const user_id = queryKey[1];  
  const TransportMasterList = await axios.get(
    `${BASE_URL}transpoter_data.php?tag=transpoter_master_list&token=TRANSPORT&user_id=${user_id}`,
  );
  return { TransportMasterList };
};

export const UpdateTranspoter = data => {
  var bodyFormData = new FormData();
  console.log('trans_id', data.trans_id, 'transpoter_name', data.transpoter_name, 'mobile_no', data.mobile_no, 'user_id', data.user_id, 'place_id', data.placeid)
  bodyFormData.append('trans_id', data.trans_id);
  bodyFormData.append('transpoter_name', data.transpoter_name);
  bodyFormData.append('owner_name', data.owner_name);
  bodyFormData.append('mobile_no', data.mobile_no);
  bodyFormData.append('alertnative_no', data.alertnative_no);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('place_id', data.placeid);
  bodyFormData.append('tag', 'update_transpoter_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}transpoter_data.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const DeleteTranspoter = data => {

  var bodyFormData = new FormData();
  console.log(data.trans_id);
  bodyFormData.append('trans_id', data.trans_id);
  bodyFormData.append('tag', 'delete_transpoter_entry');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}transpoter_data.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};


export const AddOwnerMaster =(formdata) => {

  return async(dispatch) => {
    try{
      const res = await axios.post(
        ` ${BASE_URL}/vehicle_master.php?`,
        formdata,
        {
          headers: {
            "Content-Type": "multipart/form-data",    }
      });
      return res;
    }
    catch(error){
      console.log("Add Owner Master Error", error);
      throw error;
    }
  }
  
}

     
export const UpdateOwnerMaster = (formdata) => {
  return async(dispatch) => {
    try{
      const res = await axios.post(
        ` ${BASE_URL}/vehicle_master.php?`,
        formdata,
        {
          headers: {
            "Content-Type": "multipart/form-data",    }
        });
      return res;
    }
    catch(error){
      console.log("Update Owner Master Error", error);
      throw error;
    }
  }
 
};
  


export const DeleteOwnerMaster = (formdata) => {

  return async(dispatch) => {
    try{
      const res = await axios.post(
        ` ${BASE_URL}/vehicle_master.php?`,
        formdata,
        {
          headers: {
            "Content-Type": "multipart/form-data",    }
        });
      return res;
    }
    catch(error){
      console.log("Delete Owner Master Error", error);
      throw error;
    }
  }
  
}

  

export const MyTruckList = async ({ pageParam = 1, queryKey }) => {

  const MyTruckList = await axios.get(
    `${BASE_URL}my_trucks.php?tag=my_truck_list&token=TRANSPORT`,
  );

  return { MyTruckList };
};
export const MarketTruckList = async ({ pageParam = 1, queryKey }) => {

  const MarketTruckList = await axios.get(
    `${BASE_URL}my_trucks.php?tag=market_truck_list&token=TRANSPORT`,
  );

  return { MarketTruckList };
};
export const AddVehicleMaster = (formdata) => {
return async(dispatch) => {
  try{
    const res = await axios.post(
      ` ${BASE_URL}/vehicle_master.php?`,
      formdata,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return res;
  }
  catch(error){
    console.log("Add Vehicle Master Error", error);
    throw error;
  }
}
};


export const UpdateVehicleMaster = (formdata) => {
return async(dispatch) => {
  try{
    const res = await axios.post(
      ` ${BASE_URL}/vehicle_master.php?`,
      formdata,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return res;
  }
  catch(error){
    console.log("Update Vehicle Master Error", error);
    throw error;
  }
}
 
};
export const DeleteVehicleMaster = (formdata) => {
 return async(dispatch) => {
  try{
const res = await axios.post(
  ` ${BASE_URL}/vehicle_master.php?`,
  formdata,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res;
  }
  catch(error){
console.log("Delete Vehicle Master Error", error);
  }}
  
};

export const VehicleOwnerDetails = (user_id) => {
  return async(dispatch) => {
    try{
      const res= await axios.get(
        `${BASE_URL}vehicle_master.php`,{
   
          params: {
            action: "vehicle_owner_list",
            user_id: user_id,  
          },
          headers: { "Content-Type": "application/json"
        }}
      );
      console.log("Vehicle Owner Details", res.data);
      dispatch({ type: "VEHICLE_OWNER_LIST", payload: res.data });
      return res.data;
    }
    catch(error) {      console.log("Vehicle Owner Details Error", error);
      throw error;
    }
  }
}
  
export const AddCityMaster = data => {
  // console.log('vehicle', data.city_name, data.state_name);
  var bodyFormData = new FormData();
  bodyFormData.append('city_name', data.city_name);
  bodyFormData.append('state_id', data.state_id);
  bodyFormData.append('district_id', data.district_id);
  bodyFormData.append('tag', 'add_city_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}place_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateCityMaster = data => {
  // console.log('party', data.city_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('city_id', data.city_id);
  bodyFormData.append('city_name', data.city_name);
  bodyFormData.append('state_id', data.state_id);
  bodyFormData.append('district_id', data.district_id);
  bodyFormData.append('tag', 'update_city_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}place_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteCityMaster = data => {
  // console.log('truck', data.city_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('city_id', data.city_id);
  bodyFormData.append('tag', 'delete_city_entry');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}place_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const AddStateMaster = data => {
  // console.log('vehicle', data.state_name);
  var bodyFormData = new FormData();
  bodyFormData.append('state_name', data.state_name);
  bodyFormData.append('tag', 'add_state_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}state_master.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateStateMaster = data => {
  // console.log('party', data.state_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('state_id', data.state_id);
  bodyFormData.append('state_name', data.state_name);
  bodyFormData.append('tag', 'update_state_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}state_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteStateMaster = data => {
  // console.log('truck', data.state_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('state_id', data.state_id);
  bodyFormData.append('tag', 'delete_state_entry');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}state_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const AddDistrictMaster = data => {

  var bodyFormData = new FormData();
  bodyFormData.append('district_name', data.district_name);
  bodyFormData.append('state_id', data.state_id);
  bodyFormData.append('tag', 'add_dis_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}district_master.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateDistrictMaster = data => {

  var bodyFormData = new FormData();
  bodyFormData.append('district_id', data.district_id);
  bodyFormData.append('state_id', data.state_id);
  bodyFormData.append('district_name', data.district_name);
  bodyFormData.append('tag', 'update_dis_master');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}district_master.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteDistrictMaster = data => {
  // console.log('truck', data.district_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('district_id', data.district_id);
  bodyFormData.append('tag', 'delete_dis_entry');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}district_master.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const AddDeductionMaster = data => {
  // console.log('add dedu', data.deduction_type);
  var bodyFormData = new FormData();
  bodyFormData.append('deduction_type', data.deduction_type);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('tag', 'add_deduction_type');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateDeductionMaster = data => {
  // console.log('update dedu', data.deduction_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('deduction_id', data.deduction_id);
  bodyFormData.append('deduction_type', data.deduction_type);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('tag', 'update_deduction_type');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteDeductionMaster = data => {
  // console.log('truck', data.deduction_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('deduction_id', data.deduction_id);
  bodyFormData.append('tag', 'delete_deduction_type');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const GetDeductionList = async ({ pageParam = 1, queryKey }) => {
const user_id = queryKey[1];
  const GetDeductionList = await axios.get(
    `${BASE_URL}deduction_type_master.php?tag=deduction_type_list&token=TRANSPORT&user_id=${user_id}`,
  );

  return { GetDeductionList };
};
export const AddChargeMaster = data => {
  var bodyFormData = new FormData();
  bodyFormData.append('charge_type', data.charge_type);
  bodyFormData.append('user_id', data.user_id),
    bodyFormData.append('tag', 'add_charge_type');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateChargeMaster = data => {
  var bodyFormData = new FormData();
  bodyFormData.append('charge_id', data.charge_id);
  bodyFormData.append('charge_type', data.charge_type);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('tag', 'update_charge_type');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteChargeMaster = data => {
  // console.log('truck', data.charge_id,);
  var bodyFormData = new FormData();
  bodyFormData.append('charge_id', data.charge_id);
  bodyFormData.append('tag', 'delete_charge_type');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const GetChargesList = async ({ pageParam = 1, queryKey }) => {
const user_id = queryKey[1];
  const GetChargesList = await axios.get(
    `${BASE_URL}deduction_type_master.php?tag=charge_type_list&token=TRANSPORT&user_id=${user_id}`,
  );

  return { GetChargesList };
};
export const AddChargeDeduction = data => {
  // console.log('charge id', data.charge_id, data.charge_amount, data.deduction_id, data.deduction_amt, data.status);
  var bodyFormData = new FormData();
  bodyFormData.append('cd_date', data.cd_date);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('frieght_amt', data.frieght_amt);
  bodyFormData.append('net_amount', data.net_amount);
  bodyFormData.append('cd_amt', data.cd_amt);
  bodyFormData.append('charge_id', data.charge_id);
  bodyFormData.append('deduction_id', data.deduction_id);
  bodyFormData.append('charge_amount', data.charge_amount);
  bodyFormData.append('deduction_amt', data.deduction_amt);
  bodyFormData.append('note', data.note);
  bodyFormData.append('status', data.status);
  bodyFormData.append('tag', 'add_deduction_charge');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateChargeDeduction = data => {
  // console.log('updatechargeid', data.itemid, data.status, data.charge_id, data.charge_amount, data.cd_date, data.cd_amt, data.note);
  var bodyFormData = new FormData();
  bodyFormData.append('itemid', data.itemid);
  bodyFormData.append('cd_date', data.cd_date);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('frieght_amt', data.frieght_amt);
  bodyFormData.append('net_amount', data.net_amount);
  bodyFormData.append('cd_amt', data.cd_amt);
  bodyFormData.append('charge_id', data.charge_id);
  bodyFormData.append('deduction_id', data.deduction_id);
  bodyFormData.append('charge_amount', data.charge_amount);
  bodyFormData.append('deduction_amt', data.deduction_amt);
  bodyFormData.append('note', data.note);
  bodyFormData.append('status', data.status);
  bodyFormData.append('tag', 'update_deduction_charges');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteChargeAmtList = data => {
  // console.log('delete charges', data.id, data.add_deduct_charge, data.net_amount, data.tot_cd_amt, data.trip_id, data.status);
  var bodyFormData = new FormData();
  bodyFormData.append('id', data.id);
  bodyFormData.append('add_deduct_charge', data.add_deduct_charge);
  bodyFormData.append('net_amount', data.net_amount);
  bodyFormData.append('tot_cd_amt', data.tot_cd_amt);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('status', data.status);
  bodyFormData.append('tag', 'delete_charge_amount');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}deduction_type_master.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// export const GetChargesDeductList = async ({ pageParam = 1, queryKey }) => {
//   const trip_id = queryKey[1];
//   const GetChargesDeductList = await axios.get(
//     `${BASE_URL}deduction_type_master.php?tag=charge_deduction_list&token=TRANSPORT&trip_id=${trip_id}`,
//   );
//   console.log("GetChargesDeductList", GetChargesDeductList.data); 
//   return { GetChargesDeductList };
// };

// export const GetChargesDeductList = async (trip_id) => {
//   const res = await axios.get(
//     `${BASE_URL}deduction_type_master.php?tag=charge_deduction_list&token=TRANSPORT&trip_id=${trip_id}`
//   );

//   // console.log("GetChargesDeductList", res);

//   return res.data; // ✅ direct data return
// };

export const GetChargesDeductList = async (trip_id) => {
   console.log('trip_id:', trip_id);
  try {
  
    const res = await axios.get(
      `${BASE_URL}deduction_type_master.php?tag=charge_deduction_list&token=TRANSPORT&trip_id=${trip_id}`
    );
    console.log('get charge deduction', res.data);
    return res.data; // ✅ return clean data
  } catch (error) {
    console.log("API Error:", error);
    throw error;
  }
};

export const GetTripListInv = async (consigneeid,user_id) => {

  // console.log('passbook data', `${BASE_URL}invoice_bill.php?tag=trip_list_for_invoice&token=TRANSPORT&consigneeid=${consigneeid}`);
  const res = await axios.get(
    `${BASE_URL}invoice_bill.php?tag=trip_list_for_invoice&token=TRANSPORT&consigneeid=${consigneeid}&user_id=${user_id}`,
  );
  return res;
};

export const DeleteTripEntry = (data) => {
  console.log('delete', data.trip_id);
  var bodyFormData = new FormData();
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('tag', 'delete_trip');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}trip_entry.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};
export const GetUpdateTripListInv = async ({ pageParam = 1, queryKey }) => {
  const consigneeid = queryKey[1];
  // console.log('passbook data', `${BASE_URL}invoice_bill.php?tag=trip_list_for_invoice&token=TRANSPORT&consigneeid=${consigneeid}`);
  const GetUpdateTripListInv = await axios.get(
    `${BASE_URL}invoice_bill.php?tag=update_trip_list_for_invoice&token=TRANSPORT&consigneeid=${consigneeid}`,
  );

  return { GetUpdateTripListInv };
};


export const GetPassbookList = async (consigneeid,user_id) => {
 
  const response = await axios.get(
    `${BASE_URL}passbook.php?tag=passbook_list&token=TRANSPORT&consigneeid=${consigneeid}&user_id=${user_id}`,
  );

  // console.log('API Response:', response.data); // Log the response for debugging
  // Extract data from the nested "data" object
  return {
    addAdvancePaymentData: response.data.data?.add_advance_payment_data || [],
    tripEntryData: response.data.data?.trip_entry_data || [],
    invoiceData: response.data.data?.invoice_data || []
  };
};

export const AddAdvancePayment = data => {
  console.log('adv pay', 'receive', data.receive_by_driver, data.trip_id, data.party_name, data.net_amount, data.adv_amt, data.pay_date, data.pay_mode, data.note, data.pay_status, 'consigneeid', data.consigneeid);
  var bodyFormData = new FormData();
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('net_amount', data.net_amount);
  bodyFormData.append('adv_amt', data.adv_amt);
  bodyFormData.append('pay_date', data.pay_date);
  bodyFormData.append('pay_mode', data.pay_mode);
  bodyFormData.append('cheque_no', data.cheque_no);
  bodyFormData.append('upi_reference', data.upi_reference);
  bodyFormData.append('bank_reference', data.bank_reference);
  bodyFormData.append('note', data.note);
  bodyFormData.append('pay_status', data.pay_status);
  bodyFormData.append('party_name', data.party_name);
  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('receive_by_driver', data.receive_by_driver);
  bodyFormData.append('tag', 'add_adv_pay');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}add_adv_payment.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const AddAdvancePayment1 = data => {
  console.log('adv pay', 'receive', data.receive_by_driver, data.trip_id, data.party_name, data.net_amount, data.adv_amt, data.pay_date, data.pay_mode, data.note, data.pay_status, 'consigneeid', data.consigneeid);
  var bodyFormData = new FormData();

  bodyFormData.append('invoice_id', data.invoice_id);
  // bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('adv_amt', data.adv_amt);
  bodyFormData.append('pay_date', data.pay_date);
  bodyFormData.append('pay_mode', data.pay_mode);
  bodyFormData.append('cheque_no', data.cheque_no);
  bodyFormData.append('upi_reference', data.upi_reference);
  bodyFormData.append('bank_reference', data.bank_reference);
  bodyFormData.append('note', data.note);
  bodyFormData.append('pay_status', data.pay_status);

  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('receive_by_driver', data.receive_by_driver);

  bodyFormData.append('tag', 'add_adv_pay');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}add_adv_payment.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
// export const GetAdvanceList = async ({ pageParam = 1, queryKey }) => {
//   const trip_id = queryKey[1];
//   const GetAdvanceList = await axios.get(
//     `${BASE_URL}add_adv_payment.php?tag=advance_pay_list&token=TRANSPORT&trip_id=${trip_id}`,
//   );
//   return { GetAdvanceList };
// };

export const GetAdvanceList = async (trip_id) => {
  const res = await axios.get(
    `${BASE_URL}add_adv_payment.php?tag=advance_pay_list&token=TRANSPORT&trip_id=${trip_id}`
  );
  return res; // return full axios response
};

// export const GetPaymentList = async ({ pageParam = 1, queryKey }) => {
//   const trip_id = queryKey[1];
//   const GetPaymentList = await axios.get(
//     `${BASE_URL}add_adv_payment.php?tag=payment_list&token=TRANSPORT&trip_id=${trip_id}`,
//   );

//   return { GetPaymentList };
// };

export const GetPaymentList = async (trip_id) => {
  const res = await axios.get(
    `${BASE_URL}add_adv_payment.php?tag=payment_list&token=TRANSPORT&trip_id=${trip_id}`
  );
  return res; // return full axios response
};


export const GetProfitAmt = async ({ pageParam = 1, queryKey }) => {
  const trip_id = queryKey[1];
  const frieght_amt = queryKey[2];
  const GetProfitAmt = await axios.get(
    `${BASE_URL}trip_profit.php?tag=trip_profit_details&token=TRANSPORT&trip_id=${trip_id}&frieght_amt=${frieght_amt}`,
  );

  return { GetProfitAmt };
};
export const GetGaveReason = async ({ pageParam = 1, queryKey }) => {
  const GetGaveReason = await axios.get(
    `${BASE_URL}driver_gave_got.php?tag=driver_gave_reason_list&token=TRANSPORT`,
  );

  return { GetGaveReason };
};
export const GetGotReason = async ({ pageParam = 1, queryKey }) => {
  const GetGotReason = await axios.get(
    `${BASE_URL}driver_gave_got.php?tag=driver_got_reason_list&token=TRANSPORT`,
  );

  return { GetGotReason };
};
export const AddDriverGaveGot = data => {
  // console.log('add payment', data.trip_id, data.driver_amount, data.driver_gave_id, data.driver_got_id, data.reason_date, data.note, data.driver_status);
  var bodyFormData = new FormData();
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('driver_amount', data.driver_amount);
  bodyFormData.append('driver_gave_id', data.driver_gave_id);
  bodyFormData.append('driver_got_id', data.driver_got_id);
  bodyFormData.append('reason_date', data.reason_date);
  bodyFormData.append('note', data.note);
  bodyFormData.append('driver_status', data.driver_status);
  bodyFormData.append('tag', 'add_gave_got');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}driver_gave_got.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const UpdateDriverGaveGot = data => {
  console.log('update payment', data.driver_gave_got_id, data.trip_id, data.driver_amount, data.driver_gave_id, data.driver_got_id, data.reason_date, data.note, data.driver_status);
  var bodyFormData = new FormData();
  bodyFormData.append('driver_gave_got_id', data.driver_gave_got_id);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('driver_amount', data.driver_amount);
  bodyFormData.append('driver_gave_id', data.driver_gave_id);
  bodyFormData.append('driver_got_id', data.driver_got_id);
  bodyFormData.append('reason_date', data.reason_date);
  bodyFormData.append('note', data.note);
  bodyFormData.append('driver_status', data.driver_status);
  bodyFormData.append('tag', 'update_gave_got');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}driver_gave_got.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const DeleteDriverGaveGot = data => {
  // console.log('delete paymenet', data.gave_got_id);
  var bodyFormData = new FormData();
  bodyFormData.append('gave_got_id', data.gave_got_id);
  bodyFormData.append('tag', 'delete_gave_got');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}driver_gave_got.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const GetDriverGaveGotList = async ({ pageParam = 1, queryKey }) => {
  const trip_id = queryKey[1];
  const GetDriverGaveGotList = await axios.get(
    `${BASE_URL}driver_gave_got.php?tag=driver_gavegot_list&token=TRANSPORT&trip_id=${trip_id}`,
  );

  return { GetDriverGaveGotList };
};
export const DeleteAdvPayment = data => {
  console.log('delete adv id', data.advance_id, data.trip_id, 'adv', data.adv_amt, 'net', data.net_amount);
  var bodyFormData = new FormData();
  bodyFormData.append('advance_id', data.advance_id);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('adv_amt', data.adv_amt);
  bodyFormData.append('net_amount', data.net_amount);
  bodyFormData.append('tag', 'delete_adv_payment');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}add_adv_payment.php?`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const GetTodayCount = async ({ pageParam = 1, queryKey }) => {
  const userid = queryKey[1];
  // const stall_id = queryKey[2];

  const GetTodayCount = await axios.get(
    `${BASE_URL}dashboard.php?tag=todaycount&token=TRANSPORT&userid=${userid}`,
  );
  return { GetTodayCount };
};
export const GetConsignee = async ({ pageParam = 1, queryKey }) => {

  // const stall_id = queryKey[2];

  const GetConsignee = await axios.get(
    `${BASE_URL}party_details.php?tag=partylist&token=TRANSPORT`,
  );

  return { GetConsignee };
};
export const CreateInvoice = (data) => {
  var bodyFormData = new FormData();
  // Append all the fields required
  // console.log('trip id', data.trip_id, 'consignee', data.consigneeid, 'userid', data.user_id, 'inv no', data.invoice_no, 'days', data.days, 'invoice_date', data.invoice_date, 'due_date', data.due_date);
  bodyFormData.append('trip_id', data.trip_id);
  bodyFormData.append('invoice_no', data.invoice_no);
  bodyFormData.append('days', data.days);
  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('invoice_date', data.invoice_date);
  bodyFormData.append('due_date', data.due_date);
  bodyFormData.append('tag', 'party_invoice_entry');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}invoice_bill.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};
export const UpdateInvoice = (data) => {
  var bodyFormData = new FormData();
  // Append all the fields required
  // console.log('trip id', data.trip_id, 'consignee', data.consigneeid, 'userid', data.user_id, 'inv no', data.invoice_no, 'days', data.days, 'invoice_date', data.invoice_date, 'due_date', data.due_date);
  bodyFormData.append('invoice_id', data.invoice_id);
  bodyFormData.append('invoice_no', data.invoice_no);
  bodyFormData.append('days', data.days);
  bodyFormData.append('consigneeid', data.consigneeid);
  bodyFormData.append('user_id', data.user_id);
  bodyFormData.append('invoice_date', data.invoice_date);
  bodyFormData.append('due_date', data.due_date);
  bodyFormData.append('tag', 'party_update_invoice_entry');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}invoice_bill.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};
export const GetPartyInvoiceList = async ({ pageParam = 1, queryKey }) => {

  const consigneeid = queryKey[1];

  const GetPartyInvoiceList = await axios.get(
    `${BASE_URL}invoice_bill.php?tag=party_invoice_list&token=TRANSPORT&consigneeid=${consigneeid}`,
  );

  return { GetPartyInvoiceList };
};
export const GetInvoiceView = async ({ invoice_id,user_id }) => {
  const response = await axios.get(
    `${BASE_URL}invoice_bill.php?tag=invoice_view_list&token=TRANSPORT&invoice_id=${invoice_id}&user_id=${user_id}`,
  );
  return response;
};

export const GetUnpaidTrip = async (user_id) => {
  console.log('unpaid trip', user_id);
  const response = await axios.get( `${BASE_URL}unpaid_trip.php?tag=unpaid_trip_list&token=TRANSPORT&user_id=${user_id}`,
  );

  return response;
}

export const GetInvoiceNo = async (consigneeid) => {
  const res = await axios.get(
    `${BASE_URL}invoice_bill.php?tag=invoice_no&token=TRANSPORT&consigneeid=${consigneeid}`,
  );
  return  res;
}

export const GetPaymentData = async ({ invoice_id,user_id }) => {
console.log('payment data', invoice_id, user_id);
  const response = await axios.get(
`${BASE_URL}invoice_bill.php?tag=payment_data&token=TRANSPORT&invoice_id=${invoice_id}&user_id=${user_id} `,
  );

  return response;
}

export const DeleteInvoice = (data) => {
  console.log('delete', data.invoice_id);
  var bodyFormData = new FormData();
  bodyFormData.append('invoice_id', data.invoice_id);

  bodyFormData.append('tag', 'delete_inv');
  bodyFormData.append('token', 'TRANSPORT');

  // Make the API request
  return axios({
    method: 'post',
    url: `${BASE_URL}invoice_bill.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

};

export const GetPartyBalDet = async ({ pageParam = 1, queryKey }) => {
  console.log("inv no", `${BASE_URL}invoice_bill.php?tag=party_bal_list&token=TRANSPORT`);
  const GetPartyBalDet = await axios.get(
    `${BASE_URL}balance_report.php?tag=party_bal_list&token=TRANSPORT`,
  );
  return { GetPartyBalDet };
};

export const GetDigitalInvData = async (user_id) => {
  const response = await axios.get( `${BASE_URL}digital_invoice.php?tag=Inv_All_Data&token=TRANSPORT&user_id=${user_id}`,);
  return response;
};

export const GetDigPaidInvData = async (user_id) => {
  // console.log("paid", `${BASE_URL}digital_invoice.php?tag=Inv_Paid_Data&token=TRANSPORT`);
  const response = await axios.get( `${BASE_URL}digital_invoice.php?tag=Inv_Paid_Data&token=TRANSPORT&user_id=${user_id}`,);
  return response;
};


export const GetDigUnPaidInvData = async (user_id) => {
  // console.log("paid", `${BASE_URL}digital_invoice.php?tag=Inv_Unpaid_Data&token=TRANSPORT`);
  const response = await axios.get(`${BASE_URL}digital_invoice.php?tag=Inv_Unpaid_Data&token=TRANSPORT&user_id=${user_id}`,);
  return response;
};


export const GetSupplierData = async (user_id) => {
  const response = await axios.get(
    `${BASE_URL}supplier.php?tag=supplier_list&token=TRANSPORT&user_id=${user_id}`,
  );
  return response;
};

export const GetSupplierName = async ({ pageParam = 1, queryKey }) => {
  const vehicle_id = queryKey[1];
  const user_id = queryKey[2];
  // console.log("paid", `${BASE_URL}supplier.php?tag=supplier_name&token=TRANSPORT`);
  const GetSupplierName = await axios.get(
    `${BASE_URL}supplier.php?tag=supplier_name&token=TRANSPORT&vehicle_id=${vehicle_id}&user_id=${user_id}`,
  );
  return { GetSupplierName };
};
export const GetSupTrip = async (owner_id) => {
  const response = await axios.get( `${BASE_URL}supplier.php?tag=supplier_trip_list&token=TRANSPORT&owner_id=${owner_id}`,);
  return response;
};

export const genOtp = async(data) => {
  console.log(
    'mobile', data.mobile, 'usertype', data.usertype , 'comp_id', data.comp_id,'sessionid', data.sessionid
  );
  var bodyFormData = new FormData();
  bodyFormData.append('usertype', data.usertype);
  bodyFormData.append('mobile', data.mobile);
  bodyFormData.append('comp_id', data.comp_id);
  bodyFormData.append('sessionid', data.sessionid);
  bodyFormData.append('tag', 'genOtp');
  bodyFormData.append('token', 'TRANSPORT');
try {
  const res = await axios({
    method: 'post',
    url: `${BASE_URL}user_varification.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  console.log('genOtp response', res);
  return res;
} catch (error) {
  console.error('Error in genOtp:', error);
  throw error; // Re-throw the error for further handling
}
}

export const ResendOtp = data => {
  console.log(
    'mobile', data.mobile, 'user_name', data.user_name
  );
  var bodyFormData = new FormData();
  bodyFormData.append('mobile', data.mobile);
    bodyFormData.append('user_name', data.user_name);
  bodyFormData.append('tag', 'regenOtp');
  bodyFormData.append('token', 'TRANSPORT');

  return axios({
    method: 'post',
    url: `${BASE_URL}resend_otp.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const OtpVarification = data => {
  console.log(
    'otp', data.otp,
    "mobile", data.mobile,
  );
  var bodyFormData = new FormData();
  bodyFormData.append('otp', data.otp);
   bodyFormData.append('user_name', data.user_name);
   bodyFormData.append('mobile', data.mobile);
  bodyFormData.append('tag', 'varify_otp');
  bodyFormData.append('token', 'TRANSPORT');
  return axios({
    method: 'post',
    url: `${BASE_URL}user_register.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};


export const confimrole = data => {
  console.log(
    'otp', data.role,
    "mobile", data.mobile,
    'role', data.role
  );
  var bodyFormData = new FormData();
 
   bodyFormData.append('user_name', data.user_name);
   bodyFormData.append('mobile', data.mobile);
    bodyFormData.append('role', data.role);
     bodyFormData.append('tag', 'confirm_role');
    bodyFormData.append('token', 'TRANSPORT');
  return axios({
    method: 'post',
    url: `${BASE_URL}resend_otp.php`,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};




