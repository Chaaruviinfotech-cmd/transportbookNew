import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { GetPassbookList } from '../utils/api';
import { useQuery } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';
import TripDetails from './TripDetails';
import Modal from 'react-native-modal';
import Entypo from 'react-native-vector-icons/Entypo';
import { Button } from 'react-native-paper';
import { useSelector } from 'react-redux';


const PassbookRoute = ({ consigneeid, party_name }) => {
    const navigation = useNavigation();
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));


    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const [selectedPayDate, setSelectedPayDate] = useState(null);
    const [selectedPayMode, setSelectedPayMode] = useState(null);
    const [selectedAdvAmt, setSelectedAdvAmt] = useState(null);
    const [selectedNote, setSelectedNote] = useState(null);


    const openModal = (advance_id, pay_mode, paydate, adv_amt, note) => {
        setSelectedId(advance_id);
        setSelectedPayDate(paydate);
        setSelectedPayMode(pay_mode);
        setSelectedAdvAmt(adv_amt);
        setSelectedNote(note);
        setModalVisibled(true);
    };

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
    } = useQuery({
    queryKey:  ['GetPassbookList', consigneeid,user_id], 
     queryFn: GetPassbookList});

    if (statestatus === 'loading') {
        return (
            <View style={styles.center}>
                <Text>Loading...</Text>
            </View>
        );
    }

    if (stateerror) {
        return (
            <View style={styles.center}>
                <Text>Error fetching data</Text>
            </View>
        );
    }


    // Access both datasets
    const addAdvancePaymentData = selectdata?.addAdvancePaymentData || [];
    const tripEntryData = selectdata?.tripEntryData || [];
    const invoiceData = selectdata?.invoiceData || [];

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <ScrollView>
                <View style={styles.passbookView}>
                    {addAdvancePaymentData.map((item, index) => (
                        <View>
                        {item.pay_status == 'Payment' ?(
                        <View style={styles.tripview} key={`advance-${index}`}>
                            <TouchableOpacity onPress={() => openModal(item.advance_id, item.pay_mode, item.paydate, item.adv_amt, item.note)}>

                                <View style={styles.tripdetails} flexDirection='row'>

                                    <View style={{ marginLeft: 5 }}>
                                        <Text style={styles.trucknumber}>trip {item.pay_status}</Text>
                                        <View style={{flexDirection:'row'}}>
                                        <Text style={styles.voucherno}>{item.paydate}</Text>
                                        <Text style={{ marginLeft: 10, color:'#808080f5'}}>{item.tripcount} trips</Text>
                                       </View>
                                    </View>
                                </View>
                                <View style={styles.tripdate}>
                                    <Text style={styles.active}>₹ {item.adv_amt}</Text>
                                </View>

                            </TouchableOpacity>
                        </View >
                        ) : (null)
                        }
                        </View>
                    ))}
                    {tripEntryData.map((item, index) => (
                        <View style={styles.tripview} key={`trip-${index}`}>
                            <TouchableOpacity onPress={() => {
                                navigation.navigate('TripDetails', {
                                    trip_id: item.trip_id,
                                    vehicle_no: item.vehicle_no,
                                    drivername: item.driver_name,
                                    from_place: item.from_place,
                                    load_date: item.load_date,
                                    to_place: item.to_place,
                                    unload_date: item.unload_date,
                                    consignee_party: item.consignee_party,
                                    frieght_amt: item.frieght_amt,
                                    net_amount: item.net_amount,
                                    consigneeid: item.consigneeid,
                                    tot_cd_amt: item.tot_cd_amt,

                                })
                            }}>

                                <View style={styles.tripdetails} flexDirection='row'>
                                    <View style={{ marginLeft: 5 }}>
                                        <Text style={styles.trucknumber}>{item.from_place} - {item.to_place}</Text>
                                        <Text style={styles.voucherno}>{item.load_date} - {item.vehicle_no}</Text>
                                    </View>
                                </View>
                                <View style={styles.tripdate}>
                                    <Text style={styles.active}>₹ {item.net_amount}</Text>
                                </View>
                            </TouchableOpacity>
                        </View >
                    ))}
                </View>
            </ScrollView>
            {/* <View style={styles.createtripbtn} flexDirection='row'>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add trip</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#21dba3', '#222222']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add payment</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

            </View> */}
            <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                <View style={styles.deleteModel}>
                    <View style={styles.modelContent}>
                        <View style={styles.borderstyle}>
                            <Text style={styles.deletecontent}>Trip Payment</Text>
                        </View>
                        <View style={styles.paymode}>
                            <View style={styles.dettailview}>
                                <View>
                                    <Text style={styles.placename}>Payment Date</Text>
                                    <Text style={styles.vehiclenumber}>{selectedPayDate}</Text>
                                </View>
                                <View>
                                    <Text style={styles.placename}>Amount</Text>
                                    <Text style={styles.vehiclenumber}>{selectedAdvAmt}</Text>
                                </View>
                            </View>
                            <View style={styles.dettailview1}>
                                <Text style={styles.placename}> Payment Mode</Text>
                                <Text style={styles.vehiclenumber}>{selectedPayMode}</Text>

                            </View>
                            <View style={styles.dettailview1}>
                                <Text style={styles.placename}> Note</Text>
                                <Text style={styles.vehiclenumber}>{selectedNote}</Text>
                            </View>
                        </View>
                        {invoiceData.map((item, index) => (
                            <View style={styles.invoicedata}>
                                <View>
                                    <Text style={styles.invoiceText}>{item.vehicleno}</Text>
                                    <Text style={styles.invoiceText}>{item.loading_dates}</Text>
                                    <Text style={styles.invoiceText}>{item.fromplace} - {item.toplace}</Text>
                                </View>
                                <View>
                                    <Text style={styles.invoiceText}>{item.frieght_amt}</Text>
                                  
                                    <Button>View</Button>
                                </View>
                            </View>
                        ))}
                       
                        <View style={styles.projectbtn}>
                            <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                <Text style={styles.canceltext}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View >
    )
};

export default PassbookRoute;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    tripview: {
        backgroundColor: 'white',
        shadowColor: '#000',
        borderRadius: 10,
        padding: 10,
        margin: 10,
        marginBottom: 0,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    tripdetails: {
        display: 'flex',
        alignItems: 'center',
    },
    trucknumber: {
        textTransform: 'capitalize',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 14
    },
    cardimg: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        padding: 12,
    },
    tripdate: {
        position: 'absolute',
        right: 3,
        top: 10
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
    vendorbtn: {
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
    voucherno: {
        fontSize: 13,
        textTransform: 'uppercase',
        color:'#808080f5',
    },
    placename:{
      color:'gray',
    },
    passbookView: {
        paddingBottom: 10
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
        paddingLeft: 10,
        marginBottom: 0,
        borderRadius: 10,
        paddingBottom: 7,
    },
    vehiclenumber: {
        fontSize: 13,
        textTransform: 'uppercase',
        color: 'black',


    },
    balancedetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        borderTopWidth: 1,
        borderColor: '#dedbdb',
        paddingTop: 8,
        paddingBottom: 8,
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
        padding: 10,
        color: 'black'

    },
    invoiceText:{
      color:'black',
    },
    modaltext: {
        textTransform: 'capitalize',
        color: 'gray',
        fontSize: 14,
        marginBottom: 8,
    },
    modaltextone: {
        textTransform: 'capitalize',
        color: 'gray',
        fontSize: 14,
        marginBottom: 8,
        textAlign: 'right',
    },
    amountview: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        paddingVertical: 8,
    },
    amttext: {
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold',
        fontSize: 15,
    },
    deletecontent: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#2c3961',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15,
    },
    projectbtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingTop: 4,
        marginTop: 8,
    },

    headcancel: {
        width: '48%',
        backgroundColor: '#222222',
        borderRadius: 40,
        padding: 10,
    },
    addheadbtn: {
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
        width: '50%'
    },
    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
        fontWeight: 'bold',
    },
});