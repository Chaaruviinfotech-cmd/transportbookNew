import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import LinearGradient from 'react-native-linear-gradient';
import { useRoute } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import PartyInvoice from './PartyInvoice';
import { DeleteDriverGaveGot, GetDriverGaveGotList } from '../utils/api';
// import DriverGaveGot from './DriverGaveGot';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
import AddDriverPayment from './AddDriverPayment';
import { Button } from 'react-native-paper';
import TripDetails from './TripDetails';
import PartyRoute from './PartyRoute';
import Entypo from 'react-native-vector-icons/Entypo';

const { width } = Dimensions.get('window');

// New route component
const DriverRoute = () => {
    const navigation = useNavigation(); // Get the navigation object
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
        load_date,
        consignee_party,
        frieght_amt,      
        from_place,
        to_place,      
        unload_date,
        net_amount,
        tot_cd_amt,
        consigneeid,
        owner_id,
        vehicle_no,
        drivername,
    } = route.params || {};
    
    console.log("Selected Item ID:", selectedItem?.id);
    const handlePress = () => {
        navigation.navigate(PartyInvoice); // Replace 'PartyInvoice' with your target screen name
    };
    // alert(trip_id);
    // for update 

    const [isModalVisibleGave, setModalVisibleGave] = useState(false);
    const [gaveStatus, setGaveStatus] = useState(''); // New state for payment status
    const [selectedItem, setSelectedItem] = useState(null);


    // for add
    const [isModalVisibleAdd, setModalVisibleAdd] = useState(false);
    const [gaveStatusAdd, setGaveStatusAdd] = useState(''); // New state for payment status

    // modal for delete user
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    //modal for details show
    const [isModalVisibledDetails, setModalVisibledDetails] = useState(false);
    const [isTripId, setTripId] = useState(null);
    const [isPartName, setPartyName] = useState(null);
    const [isVehicleNo, setVehicleNo] = useState(null);
    const [isToPlace, setToPlace] = useState(null);
    const [isFromPlace, setFromPlace] = useState(null);
    const [isTripDate, setTripDate] = useState(null);
    const [isDriverAmount, setDriverAmount] = useState(null);
    const [isGgDate, setGgDate] = useState(null);
    const [isNote, setNote] = useState(null);
    const [isGaveReason, setGaveReason] = useState(null);
    const [isGotReason, setGotReason] = useState(null);
    const [isDriverStatus, setDriverStatus] = useState(null);
    const [isGaveGotID, setGaveGotID] = useState(null);
    const openDetailsModal = (trip_id, party_name, vehicle_no, toplace, fromplace, loading_date, driver_amount, gg_date, note, gave_reason, got_reason, driver_status, gave_got_id) => {
        setTripId(trip_id);
        setPartyName(party_name);
        setVehicleNo(vehicle_no);
        setToPlace(toplace);
        setFromPlace(fromplace);
        setTripDate(loading_date);
        setDriverAmount(driver_amount);
        setGgDate(gg_date);
        setNote(note);
        setGaveReason(gave_reason);
        setGotReason(got_reason);
        setDriverStatus(driver_status);
        setGaveGotID(gave_got_id)
        setModalVisibledDetails(true);
    };

    // for update payment
    const openDriverModal = (items, dstatus) => {
        setSelectedItem(items); // Set the clicked item or null for "Add" functionality
        setGaveStatus(dstatus);
        setModalVisibleGave(true);
    };

    // for add payment
    const addDriverModal = (dstatus) => {
        setGaveStatusAdd(dstatus);
        setModalVisibleAdd(true);
    };

    const { mutate: deletePayment, isLoading: isDeleting } = useMutation({
        mutationFn: DeleteDriverGaveGot,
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
                setModalVisibled(false);
                queryClient.invalidateQueries('GetDriverGaveGotList');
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

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
    } = useQuery({
    queryKey:    ['GetDriverGaveGotList', trip_id], 
    queryFn: GetDriverGaveGotList});
    
    if (statestatus === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    const gavegot = selectdata?.GetDriverGaveGotList?.data?.data || [];
    const finalamt = selectdata?.GetDriverGaveGotList?.data?.data1[0] || [];

    const openModal = (itemid) => {
        setSelectedId(itemid);
        setModalVisibled(true);
    };


    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View flexDirection='row' style={styles.driverview}>
                <View>
                     <Text style={styles.collecttext}>Collect From driver</Text>
                     <Text style={styles.collecttext}>₹ {finalamt.tot_amt}</Text> 
                </View>
                <View style={styles.completebtn}>
                    <TouchableOpacity >
                        <Text style={styles.vtext}>settle amount</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView>
                {gavegot.map((item, index) => {
                    return (
                        <View >
                            <View style={styles.driverrouteview} key={index}>
                                <TouchableOpacity onPress={() => openDetailsModal(item.trip_id, item.party_name, item.vehicle_no, item.toplace, item.fromplace, item.loading_date, item.driver_amount, item.gg_date, item.note, item.gave_reason, item.got_reason, item.driver_status, item.gave_got_id)}>
                                    <View style={styles.viewinvoice} flexDirection='row'>
                                        <View>
                                            {item.driver_status == 'Drivergave' ? (
                                                <Text style={styles.vtext}>{item.gave_reason}</Text>
                                            ) : (
                                                
                                                <Text style={styles.vtext}>{item.got_reason}</Text>
                                               
                                           
                                            )}
                                            <Text style={styles.datecolor}>{item.gg_date}</Text>
                                        </View>
                                        <View>
                                            {item.driver_status == 'Drivergave' ? (
                                                <Text style={styles.gavetext}>- ₹ {item.driver_amount}</Text>
                                            ) : (<Text style={styles.gottext}>₹ {item.driver_amount}</Text>)}

                                            <Text style={styles.overduebtn}>{item.note}</Text>
                                            {/* <TouchableOpacity onPress={()=> navigation.navigate('DriverGaveGot')}>
                                            <Text style={styles.edit}> <Entypo name='edit' color='#00a276' size={20} /> </Text>
                                            </TouchableOpacity> */}
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </View>
                            <TouchableOpacity style={styles.deletepay} onPress={() => openModal(item.gave_got_id)}>
                                <AntDesign name='closecircleo' color='red' size={25} />
                            </TouchableOpacity>
                        </View>
                    )
                })}
                <View>
                    <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                        <View style={styles.viewModal}>


                            <View style={styles.modelContainer}>
                                <View style={styles.cancelview}>
                                    <Image source={require('../../assets/Images/cancelcard.png')} style={styles.cancelimg} />
                                </View>
                                <Text style={styles.modaltext}>Do You want to Delete this record ?</Text>

                                <View flexDirection='row' style={styles.vehiclebtn}>
                                    <TouchableOpacity style={styles.headcancel} onPress={() =>
                                        deletePayment({
                                            gave_got_id: selectedUserId, // Pass the ID here
                                        })
                                    }>
                                        <Text style={styles.canceltext}>ok</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                        <Text style={styles.canceltext}>cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>

                    <Modal animationIn="slideInUp" isVisible={isModalVisibledDetails}>
                        <View style={styles.deleteModel}>
                            <View style={styles.modelContent}>
                                <View style={styles.borderstyle}>
                                    {isDriverStatus == 'Drivergave' ? (
                                        <View style={{flexDirection:'row'}}>
                                        <Text style={styles.deletecontent}>{isGaveReason}</Text>
                                        <Text> <Entypo name='location-pin' color='#00a276' size={20} /> </Text>
                                        </View>
                                    ) : (
                                        <View style={{ flexDirection: 'row',justifyContent:'space-between' }}>
                                        <Text style={styles.deletecontent}>{isGotReason}</Text>
                                      <TouchableOpacity onPress={() => openDriverModal()}>
                                            <Text style={styles.edit}> <Entypo name='edit' color='#00a276' size={20} /> </Text>
                                       </TouchableOpacity>
                                        </View>
                                    )}
                                </View>
                                <View style={styles.paymode}>
                                    <View style={styles.dettailview}>
                                        <View>
                                            <Text style={styles.placename}>Party</Text>
                                            <Text style={styles.vehiclenumber}>{isPartName}</Text>
                                        </View>
                                       
                                    </View>
                                    <View style={styles.dettailview1}>
                                        <View>
                                            <Text style={styles.placename}>Truck No.</Text>
                                            <Text style={styles.vehiclenumber}>{isVehicleNo}</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.tripBtn}>View Truck</Text>
                                        </View>
                                    </View>
                                    <View style={styles.dettailview1}>
                                        <View>
                                            <Text style={styles.placename}>{isToPlace} - {isFromPlace}</Text>
                                        </View>
                                        <View>
                                            <TouchableOpacity onPress={()=>{
                                                navigation.navigate('TripDetails', {
                                                      screen:"party",
                                                     trip_id: trip_id,
                                                      vehicle_no: vehicle_no,
                                                      drivername: drivername,
                                                     from_place: from_place,
                                                    load_date: load_date,
                                                    to_place: to_place,
                                                     unload_date: unload_date,
                                                    consignee_party: consignee_party,
                                                    frieght_amt: frieght_amt,
                                                     net_amount: net_amount,
                                                 tot_cd_amt: tot_cd_amt,
                                                    owner_id: owner_id,
                                                     consigneeid: consigneeid,
                                                     
})
                                            }} >
                                
                                                <Text style={styles.tripBtn}> View Trip</Text>
                                                
                                                </TouchableOpacity>
                                                
                                        </View>
                                    </View>
                                    <View style={styles.dettailview2}>
                                        <Text style={styles.vehiclenumber}>{isTripDate}</Text>
                                    </View>
                                </View>
                                
                                <View style={styles.invoicedata}>
                                    <View>
                                        <View style={{ marginTop: 2 }}>
                                            <Text style={styles.invoiceHeading}>Date</Text>
                                            <Text style={styles.invoiceText}>{isGgDate}</Text>
                                        </View>
                                        <View style={{ marginTop: 2 }}>
                                            <Text style={styles.invoiceHeading}>Note</Text>
                                            <Text style={styles.invoiceText}>{isNote}</Text>
                                        </View>

                                    </View>
                                    <View style={{ marginTop: 2 }}>
                                        <Text style={styles.invoiceHeading}>Amount</Text>
                                        <Text style={styles.invoiceText}>{isDriverAmount}</Text>
                                    </View>

                                </View>
                                

                                <View style={styles.projectbtn}>
                                    <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibledDetails(false)}>
                                        <Text style={styles.canceltext}>Cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
            </ScrollView>
            {/* <DriverGaveGot
                isModalVisibleGave={isModalVisibleGave}
                setModalVisibleGave={setModalVisibleGave}
                trip_id={isTripId}
                driver_amt={isDriverAmount}
                gaveStatus={isDriverStatus}
                gavegotid={isGaveGotID}
                gave_reason_id={isGaveReason}
                got_reason_id={isGotReason}
                selectedItem={selectedItem}

                setSelectedItem={setSelectedItem} // Correctly passed
            /> */}

            <View style={styles.createtripbtn} flexDirection='row'>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => addDriverModal('Drivergave')}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='minuscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>driver gave</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#21dba3', '#222222']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => addDriverModal('Drivergot')}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>driver got</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
            <AddDriverPayment
                isModalVisibleAdd={isModalVisibleAdd}
                setModalVisibleAdd={setModalVisibleAdd}
                trip_id={trip_id}
                frieght_amt={frieght_amt}
                gaveStatusAdd={gaveStatusAdd}
            />

        </View>
    )
};

export default DriverRoute;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    driverrouteview: {

        backgroundColor: 'white',
        shadowColor: '#000',
        borderRadius: 10,
        padding: 10,
        margin: 10,
        // marginBottom: 80,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    deletepay: {
        position: 'absolute',
        left: 10,
        top: 5
    },
    vtext: {
        fontSize: 15,
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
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
        color: 'black',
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
    completebtn: {
        borderWidth: 1,
        borderColor: '#2c3961',
        borderRadius: 10,
        padding: 8,
        marginTop: 5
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

    viewModal: {
        width: '100%',
        height: 'auto',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    modelContainer: {
        width: '85%',
        padding: 22,
        borderRadius: 10,
        backgroundColor: 'white',

        //borderBottomRightRadius: 20,
        // padding: 4,
        //alignItems: "center",
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    cancelview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    modaltext: {
        fontWeight: 'bold',
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15
    },
    cancelimg: {
        width: 50,
        height: 50
    },

    vehiclebtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4
    },
    headcancel: {
        width: '48%',
        backgroundColor: '#d84949',
        borderRadius: 40,
        padding: 10,
    },

    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    addheadbtn: {
        width: '48%',
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
    },
    deleteModel: {
        width: 370,
        alignSelf: 'center',
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        backgroundColor: '#f2f3f6',
    },
    cancelview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    cancelimg: {
        width: 50,
        height: 50,
    },
    modelContent: {
        paddingHorizontal: 12,
        borderRadius: 10,
        backgroundColor: 'white',
    },
    borderstyle: {
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        paddingBottom: 10,
        marginBottom: 10,
    },
    paymode: {
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        padding: 10,
        paddingBottom: 20

    },
    dettailview: {
        flexDirection: 'row',
        justifyContent: 'space-between',

        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 7,
        marginBottom: 0,
        borderRadius: 10,
        paddingTop: 10,
    },
    dettailview1: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 10,
        marginBottom: 0,
        borderRadius: 10,
        paddingBottom: 7,
    },
    dettailview2: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 10,
        marginBottom: 0,
        borderRadius: 10,
        paddingBottom: 7,
        marginTop:0,
    },
    vehiclenumber: {
        fontSize: 13,
        textTransform: 'uppercase',
        color: 'black',
        marginTop:0,


    },
tripBtn: {
        fontSize: 13,  
        color: 'darkblue',
        marginTop: 0,
        fontWeight:'bold',
        // borderWidth:1,
        // borderColor:'blue',
        // padding:6,
        // borderRadius:10,
        marginRight:12,
    },
    deletecontent: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#2c3961',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15,
    },
    invoicedata: {
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        marginTop: 20,
        padding: 20,
        color: 'black'

    },
    invoiceHeading: {
        color: 'gray',
    },
    invoiceText: {
        color: 'black',
        fontSize: 15
    },
    projectbtn: {
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    edit:{
        marginRight:10,
        marginTop:10,
    }
});

