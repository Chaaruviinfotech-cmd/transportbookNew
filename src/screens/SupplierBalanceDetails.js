import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    TouchableOpacity,
    ScrollView,
    Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';

import { useQueryClient } from '@tanstack/react-query';

import { useNavigation } from '@react-navigation/core';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
import TripEntry from './TripEntry';

const { width } = Dimensions.get('window');

const SupplierBalanceDetails = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();

    function getFirstDayOfMonth() {
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1); // Create a new date object for the 1st day of the month
        return formatDate(firstDay); // Format the date as 'YYYY-MM-DD'
    }

    // Function to format date as 'YYYY-MM-DD'
    function formatDate(date) {
        const year = date.getFullYear();
        const month = ('0' + (date.getMonth() + 1)).slice(-2); // Adding 1 because getMonth() returns zero-based index
        const day = ('0' + date.getDate()).slice(-2);
        return `${day}-${month}-${year}`;
    }

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [data, setData] = React.useState({
        fromdate: getFirstDayOfMonth(),
        todate: todatedate,
        supplier_id: '',
    });

    const [isFromDatePickerVisible, setFromDatePickerVisibility] =
        useState(false);

    const showFromDatePicker = () => {
        setFromDatePickerVisibility(true);
    };

    const hideFromDatePicker = () => {
        setFromDatePickerVisibility(false);
    };

    const handlefromConfirm = date => {
        console.warn('A date has been picked: ', date);

        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, fromdate: dateTimeString });
        // alert();
        hideFromDatePicker();
    };

    const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);

    const showToDatePicker = () => {
        setToDatePickerVisibility(true);
    };

    const hideToDatePicker = () => {
        setToDatePickerVisibility(false);
    };

    const handletoConfirm = date => {
        console.warn('A date has been picked: ', date);
        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, todate: dateTimeString });
        hideToDatePicker();
    };

    // modal for delete trip
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    const openModal = (tripid) => {
        setSelectedId(tripid);
        setModalVisibled(true);
    };


    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />
            <View style={styles.payfilter}>
                <View style={styles.takeorderone}>
                    <View>
                        <Text style={styles.balanceText}>balance based on trip</Text>
                        <Text style={styles.balanceAmount}>₹ 19753,955</Text>
                    </View>
                    <TouchableOpacity>
                        <LinearGradient colors={['#21dba3', '#222222']} style={styles.pdfview}>
                            <Text style={styles.pdfText}><AntDesign name='pdffile1' color='white' size={15} /> View report</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

            </View>
            <ScrollView>
                <View style={styles.footer}>

                    <View style={styles.tripuser}>
                        <TouchableOpacity onPress={openModal}>
                            <View style={styles.mnguserdetails} flexDirection="row">
                                <View flexDirection='row' style={styles.reportview}>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.truckno}>cg04nt9008</Text>
                                        <Text style={styles.voucherno}>₹ 753,955</Text>
                                    </View>
                                </View>

                                <View style={styles.tripdate}>
                                    <Text style={styles.active}>09-09-2024</Text>
                                </View>

                            </View>

                            <View style={styles.tripcontent}>
                                <View flexDirection='row' style={styles.vouchericon}>
                                    <Text style={styles.vtext}>shree cement ltd </Text>
                                    <AntDesign name='caretright' color='#2c3961' />

                                    <Text style={styles.vtext}>silwani </Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>


                    <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                        <View style={styles.deleteModel}>
                            <View style={styles.modelContent}>
                                <View style={styles.borderstyle}>
                                    <Text style={styles.deletecontent}>Amount Details</Text>
                                </View>
                                <View style={styles.dettailview}>
                                    <Text style={styles.placename}>soari <Entypo name='triangle-right' /> Ambikapur - ramanujganj</Text>
                                    <Text style={styles.vehiclenumber}>cg04nt9008 - (03-09-2024)</Text>
                                </View>
                                <View style={styles.balancedetails}>
                                    <View>
                                        <Text style={styles.modaltext}>truck hire cost</Text>
                                        <Text style={styles.modaltext}>Supplier Charge</Text>
                                        <Text style={styles.modaltext}>Supplier Deductions</Text>
                                        <Text style={styles.modaltext}>Supplier Payment</Text>
                                    </View>
                                    <View>
                                        <Text style={styles.modaltextone}>₹ 1193,955</Text>
                                        <Text style={styles.modaltextone}>₹ 119955</Text>
                                        <Text style={styles.modaltextone}>₹ 119</Text>
                                        <Text style={styles.modaltextone}>₹ 0</Text>
                                    </View>
                                </View>
                                <View style={styles.amountview}>
                                    <Text style={styles.amttext}>Balance</Text>
                                    <Text style={styles.amttext}>₹ 1193,955</Text>
                                </View>
                                <View style={styles.projectbtn}>
                                    <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                        <Text style={styles.canceltext}>Cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
            </ScrollView>
            <View style={styles.createtripbtn}>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('TripEntry')}
                    >
                        <View flexDirection='row' style={styles.moneyt}>

                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />

                            <Text style={styles.registervendor}>add trip</Text>
                        </View>
                    </TouchableOpacity>

                </LinearGradient>

            </View>
        </View >
    );
};

export default SupplierBalanceDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#efefef',
    },
    payfilter: {
        backgroundColor: '#2c3961',

    },
    takeorderone: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // borderBottomWidth: 1,
        borderTopWidth: 1,
        borderColor: '#21dba35c',
        padding: 10,
    },
    datefilter: {
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'whitesmoke',
        borderRadius: 10,
        width: '49%',
        height: 50,
        textAlign: 'center',
    },
    balanceText: {
        color: 'white',
        textTransform: 'capitalize',

    },
    balanceAmount: {
        color: 'white',
        textTransform: 'capitalize',
        fontWeight: 'bold',
        fontSize: 15,
    },
    pdfview: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 10,
        padding: 12,
    },

    pdfText: {
        color: 'white',
        textTransform: 'capitalize',
        fontWeight: 'bold',
    },
    orderimg: {
        width: 25,
        height: 25,
    },
    footer: {
        // paddingBottom: '45%',
        // paddingVertical: 10,
    },
    tripview: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#afaaaac2'
    },
    tripuser: {
        backgroundColor: 'white',
        margin: 10,
        width: '95%',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    mnguserdetails: {
        display: 'flex',
        padding: 12,
        // flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#dedbdb',
        // borderStyle: "double",
        paddingBottom: 10,
    },
    reportview: {
        display: 'flex',
        alignItems: 'center',
    },
    vendorbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        width: '95%',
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
    tripcontent: {
        //backgroundColor: '#e9e7e7',
        paddingTop: 6,
        padding: 12,
        borderRadius: 5,
        // display: 'flex',
        // alignItems: 'center',
    },
    vouchericon: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4
    },
    vtext: {
        fontSize: 15,
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    paydir: {
        display: 'flex',
        // alignItems: 'center',
        justifyContent: 'flex-start'
    },
    editicon: {
        // backgroundColor: '#ffdcd3',
        marginRight: 8,
        borderRadius: 5,
        padding: 4,
        borderWidth: 1,
        borderColor: '#e5785a'
    },
    viewicon: {
        // backgroundColor: '#0fc70f8f',
        marginRight: 8,
        borderRadius: 5,
        padding: 4,
        borderWidth: 1,
        borderColor: '#0aa00a'
    },
    dlticon: {
        // backgroundColor: '#f4433687',
        // marginRight: 8,
        borderRadius: 5,
        padding: 4,
        borderWidth: 1,
        borderColor: 'red'
    },
    truckno: {
        fontWeight: 'bold',
        fontSize: 15,
        color: '#4a4a4a',
        textTransform: 'uppercase',
    },
    voucherno: {
        fontSize: 15,
        color: '#808080f5',
        textTransform: 'capitalize',
    },
    createtripbtn: {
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
    tripdate: {
        position: 'absolute',
        right: 8,
        top: 8,
    },
    active: {
        fontSize: 14,
        fontWeight: 'bold',
        paddingLeft: 9,
        paddingRight: 9,
        padding: 2,
        borderRadius: 10,
        color: '#fff',
        backgroundColor: '#393939',
        textTransform: 'capitalize',
        borderWidth: 1,
        borderColor: '#dedbdb'
    },

    cardimg: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        width: 40,
        height: 40
    },
    reportmargin: {
        marginLeft: 5
    },
    deleteModel: {
        width: width * 0.9,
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
    sss: {
        borderLeftWidth: 1,
        marginLeft: 20,
    },
    childview: {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
    },
    placename: {
        fontWeight: 'bold',
        fontSize: 15,
        color: '#2c3961',
        textTransform: 'capitalize',
    },
});
