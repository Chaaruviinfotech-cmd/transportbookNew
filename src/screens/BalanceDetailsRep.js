import React, { use, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { GetPassbookList } from '../utils/api';
import { QueryClient, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRoute } from '@react-navigation/native';
import BalanceReport from './BalanceReport';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Entypo from 'react-native-vector-icons/Entypo';
import { useSelector } from 'react-redux';


const BalanceDetailsRep = ({ navigation }) => {
    const route = useRoute();
    const QueryClient = useQueryClient();
    const { consigneeid, party_name, party_tot_amt } = route.params;
      const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));
    // alert(consigneeid);
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const [selectedVehicalNo, setSelectedVehicalNo] = useState(null);
    const [selectedFromPlace, setSelectedFromPlace] = useState(null);
    const [selectedToPlace, setSelectedToPlace] = useState(null);
    const [selectedLoadDate, setSelectedLoadDate] = useState(null);
    const [selectedFrieghtAmt, setSelectedFrieghtAmt] = useState(null);
    const [selectedChargeAmt, setSelectedChargeAmt] = useState(null);
    const [selectedDeductAmt, setSelectedDeductAmt] = useState(null);
    const [selectedAdvAmt, setSelectedAdvAmt] = useState(null);
    const [selectedPaymentAmt, setSelectedPaymentAmt] = useState(null);
    const [selectedTotalAmt, setSelectedTotalAmt] = useState(null);
    const[selectdata, setSelectData] = useState(null);
    const[loading, setLoading] = useState(true);

    const openModal = (tripid, vehicle_no, from_place, to_place, load_date, frieght_amt, charge_amt, deduct_amt, adv_amt, payment_amt, tot_bal) => {
        setSelectedId(tripid);
        setSelectedVehicalNo(vehicle_no);
        setSelectedFromPlace(from_place);
        setSelectedToPlace(to_place);
        setSelectedLoadDate(load_date);
        setSelectedFrieghtAmt(frieght_amt);
        setSelectedChargeAmt(charge_amt);
        setSelectedDeductAmt(deduct_amt);
        setSelectedAdvAmt(adv_amt);
        setSelectedPaymentAmt(payment_amt);
        setSelectedTotalAmt(tot_bal);
        setModalVisibled(true);
    };

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetPassbookList', consigneeid], GetPassbookList);

     useEffect(() => {
    const fetchData = async () => {
        try {
            setLoading(true);

            const res = await GetPassbookList(consigneeid, user_id);

            // ✅ Directly use returned data
            setSelectData({
                addAdvancePaymentData: res.addAdvancePaymentData,
                tripEntryData: res.tripEntryData,
                invoiceData: res.invoiceData
            });

            setTotPay(res); // or remove if not needed

        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    fetchData();
}, [consigneeid, user_id]);
                

    if (loading === true) {
        return (
            <View style={styles.center}>
                <Text>Loading...</Text>
            </View>
        );
    }


    // if (stateerror) {
    //     return (
    //         <View style={styles.center}>
    //             <Text>Error fetching data</Text>
    //         </View>
    //     );
    // }

    // Access both datasets
    // const addAdvancePaymentData = selectdata?.addAdvancePaymentData || [];
    // const tripEntryData = selectdata?.tripEntryData || [];

    QueryClient.invalidateQueries(GetPassbookList)

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View style={styles.topview} flexDirection='row'>
                <View flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate(BalanceReport)}>
                        <AntDesign name='arrowleft' color='white' size={22} marginRight={15} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>{party_name}</Text>
                </View>
                {/* <Text style={styles.partyamt}>₹ {party_tot_amt}</Text> */}
            </View>
            <View style={styles.balview}>
                <View>
                    <Text style={styles.balheader}>Balance Base On Trips</Text>
                    <Text style={styles.bal}>₹ {party_tot_amt}</Text>
                </View>
                <View style={styles.viewbtn}>
                    <Button>View PDF</Button>
                </View>
            </View>
            <ScrollView>

                <View style={styles.passbookView}>
                    {/* {addAdvancePaymentData.map((item, index) => (
                        <View style={styles.tripview} key={`advance-${index}`}>
                            <TouchableOpacity>

                                <View style={styles.tripdetails} flexDirection='row'>

                                    <View style={{ marginLeft: 5 }}>
                                        <Text style={styles.trucknumber}>trip {item.pay_status}</Text>
                                        <Text style={styles.voucherno}>{item.paydate}</Text>
                                    </View>
                                </View>
                                <View style={styles.tripdate}>
                                    <Text style={styles.active}>₹ {item.adv_amt}</Text>
                                </View>

                            </TouchableOpacity>
                        </View >
                    ))} */}
                    {selectdata.tripEntryData.map((item, index) => (
                        <View style={styles.tripview} key={`trip-${index}`}>
                            <TouchableOpacity onPress={() => openModal(item.trip_id, item.vehicle_no, item.from_place, item.to_place, item.load_date, item.frieght_amt, item.charge_amt, item.deduct_amt, item.adv_amt, item.payment_amt, item.tot_bal)}>
                                <View style={styles.tripdetails} flexDirection='row'>
                                    <View style={{ marginLeft: 5 }}>
                                        <Text style={styles.trucknumber}>{item.from_place} - {item.to_place} </Text>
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
                <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                    <View style={styles.deleteModel}>
                        <View style={styles.modelContent}>
                            <View style={styles.borderstyle}>
                                <Text style={styles.deletecontent}>Amount Details</Text>
                            </View>
                            <View style={styles.dettailview}>
                                <Text style={styles.placename}>{selectedFromPlace} <Entypo name='triangle-right' />  - {selectedToPlace}</Text>
                                <Text style={styles.vehiclenumber}>{selectedVehicalNo} - {selectedLoadDate}</Text>
                            </View>
                            <View style={styles.balancedetails}>
                                <View>
                                    <Text style={styles.modaltext}>Frieght Amount</Text>
                                    <Text style={styles.modaltext}>Charges Amount</Text>
                                    <Text style={styles.modaltext}>Deduction</Text>
                                    <Text style={styles.modaltext}>Advance amt</Text>
                                    <Text style={styles.modaltext}>Payment amt</Text>
                                </View>
                                <View>
                                    <Text style={styles.modaltextone}>{selectedFrieghtAmt}</Text>
                                    <Text style={styles.modaltextone}>{selectedChargeAmt}</Text>
                                    <Text style={styles.modaltextone}>- ₹ {selectedDeductAmt}</Text>
                                    <Text style={styles.modaltextone}>- ₹ {selectedAdvAmt}</Text>
                                    <Text style={styles.modaltextone}>- ₹ {selectedPaymentAmt}</Text>
                                </View>
                            </View>
                            <View style={styles.amountview}>
                                <Text style={styles.amttext}>Balance</Text>
                                <Text style={styles.amttext}>₹ {selectedTotalAmt}</Text>
                            </View>
                            <View style={styles.projectbtn}>
                                <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                    <Text style={styles.canceltext}>Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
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
        </View >
    )
};

export default BalanceDetailsRep;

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
        textTransform: 'uppercase'
    },
    passbookView: {
        paddingBottom: 10
    },
    topview: {
        width: '100%',
        backgroundColor: '#2c3961',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        // margin: 10
    },
    toptext: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        width: '70%'
    },
    partyamt: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        width: '24%',
    },
    balview: {
        backgroundColor: 'white',
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10
    },
    balheader: {
        fontWeight: 'bold',
        color: 'black'
    },
    bal: {
        fontWeight: 'bold',
    },

    viewbtn: {
        borderWidth: 1,
        borderRadius: 10,
        backgroundColor: 'whitesmoke'

    },
    deleteModel: {
        width: 350,
        alignSelf: 'center',
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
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
    dettailview: {
        backgroundColor: '#f2f3f6',
        padding: 12,
        marginBottom: 10,
        borderRadius: 10,
    },
    vehiclenumber: {
        fontSize: 15,
        textTransform: 'uppercase',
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