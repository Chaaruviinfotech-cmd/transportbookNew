import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, TextInput, ScrollView } from 'react-native';

import { useNavigation } from '@react-navigation/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import LinearGradient from 'react-native-linear-gradient';
import { useRoute } from '@react-navigation/core';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Modal from 'react-native-modal';
import TripEntry from './TripEntry';
import { GetAdvanceList, GetChargesDeductList, GetNetAmount, GetPaymentList, MarkTripComplete } from '../utils/api';
import SweetAlert from 'react-native-sweet-alert';
import AddCharges from './AddCharges';
import UpdateCharges from './UpdateCharges';
import AddPayment from './AddPayment';
import DeleteChargeAmt from './DeleteChargeAmt';

// import AddCharges from './AddCharges';
// import AddPayment from './AddPayment';
import DeleteAdvPay from './DeleteAdvPay';
import { isPending } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
// import UpdateCharges from './UpdateCharges';
// import DeleteChargeAmt from './DeleteChargeAmt';



const { width } = Dimensions.get('window');

const PartyRoute = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const route = useRoute();
   const [params, setParams] = useState(route.params);
     useEffect(() => {
            // If params change (or become undefined), update state
            if (route.params) {
                setParams(route.params);
            }
        }, [route.params]);
    const {
        trip_id,
        from_place,
        to_place,
        load_date,
        unload_date,
        consignee_party,
        frieght_amt,
        // net_amount,
        tot_cd_amt,
        consigneeid,
        owner_id,
        vehicle_no,
        drivername
    } = route.params || {};


    // alert(trip_id);
    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();

    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [data, setData] = React.useState({
        unloading_date: todatedate,
        trip_id: trip_id,
        close_reading: '',
    })

    const [isToPickerVisible, setToPickerVisibility] = useState(false);

    const showUnloadingPicker = () => {
        setToPickerVisibility(true);
    };

    const hideUnloadPicker = () => {
        setToPickerVisibility(false);
    };

    const handleUnloadConfirm = date => {
        // console.warn('A date has been picked: ', date);
        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, unloading_date: dateTimeString });
        //setData({...data, recharge_date: date.toDateString()});
        hideDatePicker();
    };


    const [isModalVisibleOne, setModalVisibleOne] = useState(false);
    const [isModalVisibleAdv, setModalVisibleAdv] = useState(false);
    const [payStatus, setPayStatus] = useState(''); // New state for payment status

    // for complete trip
    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    // for update charges
    const [isModalUpdate, setModalUpdate] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);


    const openPaymentModal = (status) => {
        setPayStatus(status);
        setModalVisibleAdv(true);
    };

    // for complete trip
    const openModal = (tripId) => {
        setSelectedId(tripId);
        setModalVisible(true);
    };

    // for update charge item
    const openUpdateModal = (items) => {
        setSelectedItem(items);  // Set the selected item for update
        setModalUpdate(true);  // Open the modal
    };
    // console.log("Selected Item ID:", selectedItem?.id);

    // modal for delete trip
    const [isModalVisibledel, setModalVisibledDel] = useState(false);
    const [selectedDelID, setSelectedDelID] = useState(null);
    const [selectedAdvAmt, setSelectedAdvAmt] = useState(null);
    const [netAmount, setNetAmount] = useState(null);
    const [selectedPaydate, setSelectedPaydate] = useState(null);
    const [selectedPaymode, setSelectedPaymode] = useState(null);
    const [selectedNote, setSelectedNote] = useState(null);

    const openModalDelete = (advanceid, advAmt, netAmt, payDate, payMode, note, status) => {
        setSelectedDelID(advanceid);
        setSelectedAdvAmt(advAmt);
        setNetAmount(netAmt); // New state for net_amount
        setSelectedPaydate(payDate);
        setSelectedPaymode(payMode);
        setSelectedNote(note)
        setPayStatus(status);
        setModalVisibledDel(true);
    };

    // delete charge amt
    const [selectedChargeId, setSelectedChargeId] = useState(null);
    const [chargeDedAmt, setChargeDedAmt] = useState(0);
    const [payStatusId, setpayStatusId] = useState(0);
    const [chargemodalVisibled, setChargeModalVisibled] = useState(false);
    const [finalamt, setFinalAmt] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [cddata, setCddata ] = useState([]);
    const[advdata, setAdvData] = useState([]);
    const[totadv, setTotAdv] = useState({});
     const[paydata, setPayData] = useState([]);
    const[totpay, setTotPay] = useState({});

    const deleteChargesModal = (id, chargeDedAmt, paystatus) => {
        setSelectedChargeId(id); // Store the selected id
        setChargeDedAmt(chargeDedAmt); // Store the charge deduction amount
        setpayStatusId(paystatus);
        setChargeModalVisibled(true); // Show the modal
    };



    const { mutate, isLoading } = useMutation({
        mutationFn: MarkTripComplete,
        onSuccess: async data => {
            if (data.data.success == true) {
                SweetAlert.showAlertWithOptions(
                    {
                        title: data.data.msg,
                        subTitle: '',
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#000',
                        otherButtonTitle: 'Cancel',
                        otherButtonColor: '#dedede',
                        style: 'success',
                        cancellable: true,
                    },
                    callback => console.log('callback'),
                );
                setModalVisible(false);
                // navigation.navigate('TripDetails');
                queryClient.invalidateQueries('PartyRoute');
            } else {
                SweetAlert.showAlertWithOptions(
                    {
                        title: data.data.msg,
                        subTitle: '',
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#000',
                        otherButtonTitle: 'Cancel',
                        otherButtonColor: '#dedede',
                        style: 'error',
                        cancellable: true,
                    },
                    callback => console.log('callback'),
                );
            }
        },
    });
    const completedata = () => {
        mutate({
            trip_id: data.trip_id,
            close_reading: data.close_reading,
            unloading_date: data.unloading_date,
        });

    };
    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery({
    //  queryKey:   ['GetChargesDeductList', data.trip_id], 
    //   queryFn: GetChargesDeductList});

    // useEffect(() => {
    //     const fetchData = async () => {
    //     const res = await GetChargesDeductList(data.trip_id);
    //     console.log('----->>>>>>',res);
    //   };   
    //    if (data.trip_id) fetchData();
    // }, [data.trip_id]);


     useEffect(() => {
      const fetchData = async (id) => {
          console.log(">>>>>");
        try {
          setLoading(true);
           console.time("API_TIME");
          const res = await GetChargesDeductList(id);
           console.timeEnd("API_TIME");
          const data = res?.data || [];
          const total = res?.data1?.[0] || {};
    
          setCddata(data);
          setFinalAmt(total);
    
        } catch (err) {

             console.log(">>>>>false",err);
          setError(err);
        } finally {
          setLoading(false);
        }
      };
    
      if (data.trip_id) {
       
        
        fetchData(data.trip_id);
      }
    }, [data.trip_id]);


     const {
            data: selectnetamt,
            error: stateerror1,
            status: statestatus1,
     } = useQuery({
    queryKey:   ['GetNetAmount', trip_id], 
     queryFn: GetNetAmount});




    // const { data: selectadv, status: statestatusa } = 
    // useQuery({
    // queryKey:   ['GetAdvanceList', data.trip_id], 
    //  queryFn: GetAdvanceList});


     useEffect(() => {
  const fetchData = async (id) => {
    try {
      setLoading(true);

      const res = await GetAdvanceList(id);

      console.log("API RESPONSE:", res);

      const data = res?.data?.data || [];
      const total = res?.data?.data1?.[0] || {};

      setAdvData(data);
      setTotAdv(total);

    } catch (err) {
      console.log("ERROR:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  if (data?.trip_id) {
    fetchData(data.trip_id);
  }
}, [data?.trip_id]);



useEffect(() => {
    const fetchData = async (id) => {
        try {
            setLoading(true);
            const res = await GetPaymentList(id);
            console.log("API RESPONSE:", res);
            const data = res?.data?.data || [];
            const total = res?.data?.data1?.[0] || {};
            setPayData(data);   
            setTotPay(total);

        } catch (err) {
            console.log("ERROR:", err);
            setError(err);
        } finally {
            setLoading(false);
        }
    };
    if (data?.trip_id) {
    fetchData(data.trip_id);
  }
},[data?.trip_id]);


    // const { data: selectpay, status: statestatusp } = 
    // useQuery({
    // queryKey:    ['GetPaymentList', data.trip_id], 
    // queryFn:  GetPaymentList});

    // if (statestatus === 'loading' && statestatusa === 'loading' && statestatusp === 'loading') {
    //     return (
    //         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //             <Text>Loading ....</Text>
    //         </View>
    //     );
    // }

    
    // const cddata = selectdata?.GetChargesDeductList?.data?.data || [];
    // const finalamt = selectdata?.GetChargesDeductList?.data?.data1[0] || [];

    // const advdata = selectadv?.GetAdvanceList?.data?.data || [];
    // const totadv = selectadv?.GetAdvanceList?.data?.data1[0] || [];
    // const paydata = selectpay?.GetPaymentList?.data?.data || [];
    // const totpay = selectpay?.GetPaymentList?.data?.data1[0] || [];
    const net = selectnetamt?.GetNetAmount?.data?.data1[0] || [];
    const nettotal = Number(net.net_amount);
    const pendingamt =  nettotal;

   

    // queryClient.invalidateQueries('GetChargesDeductList');
    queryClient.invalidateQueries('GetNetAmount');
    queryClient.invalidateQueries('GetAdvanceList');
    queryClient.invalidateQueries('GetNetAmount');
    queryClient.invalidateQueries('GetPaymentList');
    queryClient.invalidateQueries('GetNetAmount');
   
    
    console.log(advdata.pay_status);

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <ScrollView>
                <View style={styles.tripview}>
                    <View flexDirection='row' style={styles.tripdetails}>
                        <View style={{ marginLeft: 5 }}>
                            <Text style={styles.trucknumber}>{consignee_party}</Text>
                        </View>
                    </View>
                    <View style={styles.tripdate}>
                        <Text style={styles.active}>₹ {nettotal}</Text>
                    </View>
                    <View style={styles.locationview}>
                        <View style={styles.tripcontent} flexDirection='row'>
                            <View>
                                <Text style={styles.vtext}>{from_place}</Text>
                                <Text style={styles.datecolor}>{load_date}</Text>
                            </View>
                            <View>
                                <Text style={{ color: '#00a276' }}>------ <Entypo name='location-pin' color='#00a276' size={20} /> ------</Text>
                            </View>
                            <View>
                                <Text style={styles.vtext}>{to_place}</Text>
                                <Text style={styles.datecolor}>{unload_date}</Text>
                            </View>
                        </View>
                        <View style={styles.tripcontent} flexDirection='row'>
                            {net.net_amount > 0  ? (
                                <View style={styles.completebtn}>

                                    <TouchableOpacity onPress={() => openModal('trip_id')}>
                                        <Text style={styles.vtext}>complete trip</Text>
                                    </TouchableOpacity>

                                </View>
                            ) : (null)}
                            {/* <View>
                            <Text style={styles.vtext}>View pdf</Text>

                        </View> */}
                        </View>
                        <View style={styles.frieghtview} flexDirection='row'>
                            <View>
                                <Text style={styles.vtext}>Freight Amount</Text>

                            </View>
                            {/* <TouchableOpacity style={styles.editicon}> */}
                            <Text
                                style={styles.vtext}>
                                ₹ {frieght_amt}
                            </Text>
                            {/* </TouchableOpacity> */}
                        </View>
                        <View style={styles.advances}>
                            <View flexDirection='row' style={styles.biltyview}>
                                <Text style={styles.datecolor}>(-) advance</Text>
                                <Text style={styles.datecolor}> ₹ {totadv.advamt}</Text>
                            </View>
                            <View style={styles.viewexpense} >
                                {advdata.map((citem, index) => {
                                    return (
                                        <View key={index} flexDirection='row' style={styles.biltyview}>
                                            <Text style={styles.biltytext}>{citem.paydate} - {citem.pay_mode}</Text>
                                            {isLoading ? (
                                                 <ActivityIndicator color="#fff" />
                                            ) : (
                                            <TouchableOpacity style={styles.partyview} onPress={() => openModalDelete(citem.advance_id, citem.adv_amt, net.net_amount)}>
                                                <Text style={styles.biltytext}>₹ {citem.adv_amt}</Text>
                                                <AntDesign name='delete' color='#f5275a' marginLeft={3} />
                                            </TouchableOpacity>
                                            )}
                                        </View>
                                    )
                                })}
                                {net.net_amount > 0 && totadv.invoice_id == 0 ? (
                                    <TouchableOpacity onPress={() => openPaymentModal('Advance')}>
                                        <Text style={styles.vtext}>Add Advance</Text>
                                    </TouchableOpacity>
                                ) : (null)}
                            </View>
                        </View>
                        <View style={styles.advances}>
                            <View flexDirection='row' style={styles.biltyview}>
                                <Text style={styles.datecolor}>(+) charges</Text>
                                <Text style={styles.datecolor}> ₹ {finalamt.tot_amt}</Text>
                            </View>

                            <View style={styles.viewexpense} >

                                {cddata.map((citem, index) => {
                                    // const displayType = citem.c_type ? citem.c_type : citem.d_type;
                                    // const displayAmount = citem.charge_amount ? citem.charge_amount : citem.deduction_amt;

                                    return (
                                        <TouchableOpacity onPress={() => openUpdateModal(citem)}>
                                            <View key={index} flexDirection='row' style={styles.biltyview}>
                                                {citem.status == '1' ? (
                                                    <Text style={styles.biltytext}>{citem.date_cd} - {citem.c_type}</Text>
                                                ) : (
                                                    <Text style={styles.biltytext}>{citem.date_cd} - {citem.d_type}</Text>
                                                )}
                                                <TouchableOpacity onPress={() => deleteChargesModal(citem.id, citem.charge_ded_amt, citem.status)}>
                                                    {citem.status != '0' ? (
                                                        <View flexDirection='row'>
                                                            <Text style={styles.biltytext}>₹ {citem.charge_ded_amt}</Text>
                                                            <AntDesign name='delete' color='#f5275a' marginLeft={3} />
                                                        </View>
                                                    ) : (
                                                        <View flexDirection='row'>
                                                            <Text style={styles.biltytext}>- ₹ {citem.charge_ded_amt}</Text>
                                                            <AntDesign name='delete' color='#f5275a' marginLeft={3} />
                                                        </View>
                                                    )}
                                                </TouchableOpacity>
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                                {net.net_amount > 0 && totadv.invoice_id == 0 ? (
                                    <TouchableOpacity onPress={() => setModalVisibleOne(true)}>
                                        <Text style={styles.vtext}>Add charges</Text>
                                    </TouchableOpacity>
                                ) : (null)}
                            </View>

                        </View>
                        <View style={styles.advances}>
                            <View flexDirection='row' style={styles.biltyview}>
                                <Text style={styles.datecolor}>(-) payments</Text>
                                <Text style={styles.datecolor}>₹ {totpay.advamt}</Text>
                            </View>
                            <View style={styles.viewexpense} >
                                {paydata.map((citem, index) => {

                                    return (
                                        <View key={index} flexDirection='row' style={styles.biltyview}>
                                            <Text style={styles.biltytext}>{citem.paydate} - {citem.pay_mode}</Text>
                                            <TouchableOpacity style={styles.partyview} onPress={() => openModalDelete(citem.advance_id, citem.adv_amt, net.net_amount)}>
                                                <Text style={styles.biltytext}>₹ {citem.adv_amt}</Text>
                                                <AntDesign name='delete' color='#f5275a' marginLeft={3} />
                                            </TouchableOpacity>
                                        </View>
                                    )
                                })}
                                {net.net_amount > 0 && totadv.invoice_id == 0 ? (
                                    <TouchableOpacity onPress={() => openPaymentModal('Payment')}>
                                        <Text style={styles.vtext}>Add Payment</Text>
                                    </TouchableOpacity>
                                ) : (null)}
                            </View>
                        </View>
                        <View style={styles.pendingbalance} flexDirection='row'>
                            <Text style={styles.vtext}>pending balance</Text>
                            <Text style={styles.vtext}>₹ {pendingamt}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                <View style={styles.deleteModel}>
                    <View style={styles.borderstyle}>
                        <Text style={styles.deletecontent}>mark completed</Text>
                    </View>
                    <View style={styles.modelContent}>
                        <View>
                            <Text style={styles.labelname}>trip end date </Text>

                            <View flexDirection="row" style={styles.userinputrcr}>
                                <Text style={{ fontSize: 15, color: 'gray' }}>
                                    {data.unloading_date}
                                </Text>
                                <TouchableOpacity onPress={showUnloadingPicker}>
                                    <Image
                                        style={styles.dateimg}
                                        source={require('../../assets/Images/month.png')}
                                    />
                                </TouchableOpacity>
                            </View>
                            <DateTimePickerModal
                                isVisible={isToPickerVisible}
                                mode="date"
                                onConfirm={handleUnloadConfirm}
                                onCancel={hideUnloadPicker}
                            />
                        </View>
                        <View>
                            <Text style={styles.labelname}>end km reading</Text>
                            <TextInput
                                style={styles.userinput}
                                // value={String(frieght_amt)}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, close_reading: val })}
                            />
                        </View>
                        <View style={styles.projectbtn} flexDirection='row'>
                            <TouchableOpacity style={styles.addheadbtn} onPress={completedata}>
                                <Text style={styles.canceltext}>confirm</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisible(false)}>
                                <Text style={styles.canceltext}>cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            <AddCharges
                isModalVisibleOne={isModalVisibleOne}
                setModalVisibleOne={setModalVisibleOne}
                trip_id={trip_id} // Pass trip_id here
                frieght_amt={frieght_amt}
                net_amount={net.net_amount}
                tot_cd_amt={tot_cd_amt}
                consigneeid ={consigneeid}
                owner_id ={owner_id}
                consignee_party={consignee_party}
                from_place={from_place}
                to_place={to_place}
                vehicle_no={vehicle_no}
            drivername={drivername}
            />
            <UpdateCharges
                isModalUpdate={isModalUpdate}
                setModalUpdate={setModalUpdate}
                trip_id={trip_id} // Pass trip_id here
                frieght_amt={frieght_amt}
                net_amount={net.net_amount}
                tot_cd_amt={tot_cd_amt}
                selectedItem={selectedItem}
                setSelectedItem={setSelectedItem}
            />
            <DeleteChargeAmt
                chargemodalVisibled={chargemodalVisibled}
                setChargeModalVisibled={setChargeModalVisibled}
                trip_id={trip_id} // Pass trip_id here
                net_amount={net.net_amount}
                tot_cd_amt={tot_cd_amt}
                selectedChargeId={selectedChargeId}
                setSelectedChargeId={setSelectedChargeId}
                chargeDedAmt={chargeDedAmt}
                payStatusId={payStatusId}

            />
            <AddPayment
                isModalVisibleAdv={isModalVisibleAdv}
                setModalVisibleAdv={setModalVisibleAdv}
                trip_id={trip_id}
                frieght_amt={frieght_amt}
                net_amount={net.net_amount}
                payStatus={payStatus} // Pass the status here
                party_name={consignee_party}
                consigneeid={consigneeid}
            />
            <DeleteAdvPay
                isModalVisibledel={isModalVisibledel}
                setModalVisibledDel={setModalVisibledDel}
                trip_id={trip_id}
                advance_id={selectedDelID} // Pass the selected advance_id here
                adv_amt={selectedAdvAmt} // Pass adv_amt here
                net_amount={net.net_amount} // Pass net_amount here
                paydate={selectedPaydate}
                pay_mode={selectedPaymode}
                note={selectedNote}
                payStatus={payStatus}
                isPending={isLoading} 
            />

            {/* <View style={styles.createtripbtn} flexDirection='row'>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate(TripEntry)}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add trip</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#21dba3', '#222222']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add payment</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

            </View> */}
        </View >
    );
};

export default PartyRoute;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tabBarContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff', // Background color of tab bar container
        borderBottomWidth: 1,
        borderBottomColor: '#dedbdb',
    },
    tabBarItem: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabBarLabel: {
        fontWeight: 'bold',
        fontSize: 16,
    },

    tabBar: {
        backgroundColor: '#00a276',
    },
    indicator: {
        backgroundColor: 'white',
    },
    label: {
        color: '#fff',
        fontWeight: 'bold',
    },
    tripview: {
        backgroundColor: 'white',
        shadowColor: '#000',
        borderRadius: 10,
        padding: 10,
        margin: 10,
        marginBottom: 80,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    tripdetails: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    trucknumber: {
        textTransform: 'uppercase',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 15
    },
    tripdate: {
        position: 'absolute',
        right: 8,
        top: 8
    },
    active: {
        fontSize: 14,
        fontWeight: 'bold',
        paddingLeft: 9,
        paddingRight: 9,
        padding: 2,
        borderRadius: 10,
        color: '#2c3961',
        textTransform: 'capitalize',
        borderWidth: 1,
        borderColor: '#dedbdb'
    },

    vtext: {
        fontSize: 15,
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    locationview: {
        borderTopWidth: 1,
        borderColor: '#dedbdb',
        marginTop: 8,
    },
    tripcontent: {
        paddingTop: 5,
        borderRadius: 5,
        display: 'flex',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        paddingBottom: 10
    },
    editicon: {
        borderRadius: 5,
        padding: 4,
        borderWidth: 1,
        borderColor: '#2c3961'
    },
    datecolor: {
        color: 'gray',
        textTransform: 'capitalize',
    },
    gavetext: {
        color: '#f5275a',
        textTransform: 'capitalize',
        textAlign: 'right',
    },
    gottext: {
        color: 'green',
        textTransform: 'capitalize',
        fontWeight: '500',
        textAlign: 'right'
    },
    textright: {
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'right'
    },
    viewinvoice: {
        borderWidth: 1,
        borderColor: '#bcbbbb',
        borderRadius: 5,
        padding: 10,
        // marginTop: 8,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    overduebtn: {
        color: '#f5275a',
        backgroundColor: '#f1d5e1',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        paddingLeft: 8,
        paddingRight: 8
    },
    createtripbtn: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    savebtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        width: '46%',
        //backgroundColor: '#08c108',
        padding: 8,
        textAlign: 'center',
        color: '#fff',
        margin: 10,
        //position: 'absolute',
        // bottom: 0,
    },
    moneyt: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    registervendor: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'capitalize'
    },
    topview: {
        backgroundColor: '#2c3961',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10
    },
    toptext: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'uppercase'
    },
    advances: {
        // display: 'flex',
        // alignItems: 'center',
        // justifyContent: 'space-between',
        marginTop: 10
    },
    frieghtview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10
    },
    pendingbalance: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        paddingTop: 10,
        paddingBottom: 10,
        marginTop: 8
    },
    revenue: {
        backgroundColor: '#f1f1f1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        marginTop: 10,
        marginBottom: 10
    },
    completebtn: {
        borderWidth: 1,
        borderColor: '#2c3961',
        borderRadius: 10,
        padding: 8,
        marginTop: 5
    },
    deleteModel: {
        width: width * 0.9,
        alignSelf: 'center',
        borderRadius: 10,
        backgroundColor: 'white',
        // padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modelContent: {
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 15
    },
    borderstyle: {
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        padding: 8,
        marginBottom: 10,
        backgroundColor: '#2c3961',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10
    },

    deletecontent: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#fff',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'gray',
    },
    dateimg: {
        width: 30,
        height: 30,
    },
    labelname: {
        color: '#757373',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    userinput: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
    },
    projectbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4,
        marginTop: 8,
    },
    addheadbtn: {
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
        width: '48%',
    },
    cancelbtn: {
        backgroundColor: '#980a0a',
        borderRadius: 40,
        padding: 10,
        width: '48%',
    },
    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    driverview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#00a276',
        marginTop: 5,
        padding: 10
    },
    collecttext: {
        color: 'white',
        fontWeight: 'bold',
        textTransform: 'capitalize'
    },
    viewexpense: {
        backgroundColor: '#e9e8e8',
        padding: 10,
        borderRadius: 5,
        gap: 8,
        marginBottom: 10,
        marginTop: 10

    },
    biltyview: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',

    },
    biltytext: {
        color: '#494747',
        fontSize: 13,
        textTransform: 'capitalize'
    },
    partyview: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center'
    }
});