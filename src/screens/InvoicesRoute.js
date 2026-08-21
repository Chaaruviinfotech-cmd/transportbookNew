import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView, Image } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/core';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import PartyInvoice from './PartyInvoice';
import TripEntry from './TripEntry';
import InvoiceCreate from './InvoiceCreate';
import { DeleteInvoice, GetPartyInvoiceList } from '../utils/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import InvoiceView from './InvoiceView';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
// import InvoiceUpdate from './InvoiceUpdate';

// New route component
const InvoicesRoute = ({ consigneeid, party_name, party_tot_amt }) => {
    const navigation = useNavigation(); // Get the navigation object
    const queryClient = useQueryClient();

    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    const openModal = (invoice) => {
        setSelectedId(invoice);
        setModalVisibled(true);
    };


    const { mutate, isLoading } = useMutation({
        mutationFn: DeleteInvoice,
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
                // queryClient.invalidateQueries('TripLists');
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
     queryKey: ['GetPartyInvoiceList', consigneeid], 
     queryFn:  GetPartyInvoiceList});
    if (statestatus === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    let tripdata = selectdata?.GetPartyInvoiceList?.data?.data || [];
    queryClient.invalidateQueries('GetPartyInvoiceList');

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();

    var currentdate = cdate + '-' + month + '-' + year
    // alert(currentdate);

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            {/* <ScrollView> */}
            <FlatList
                keyExtractor={item => item.id}
                data={tripdata}
                renderItem={({ item, index }) => (

                    <View style={styles.tripview}>
                        <TouchableOpacity onPress={() => navigation.navigate('InvoiceView', {
                            invoice_id: item.invoice_id,
                            invoice_no: item.invoice_no,
                            consigneeid: consigneeid,
                            party_name: party_name,
                            inv_date: item.inv_date,
                            party_tot_amt: party_tot_amt,
                            trip_id : item.trip_id,

                        })}>
                            <View flexDirection='row' style={styles.delete}>
                                <Text style={{ textTransform: 'uppercase', color: '#2c3961', fontWeight: 'bold', fontSize: 13 }}>yog-{item.invoice_no} - {party_name}</Text>
                                <View flexDirection='row' >
                                    <TouchableOpacity onPress={() => {
                                        navigation.navigate('InvoiceUpdate',
                                            {
                                                invoice_id: item.invoice_id, invoice_no: item.invoice_no, inv_date: item.inv_date, due_date: item.due_date,
                                                consigneeid: consigneeid,
                                                party_name: party_name,
                                                days: item.days,
                                            })
                                    }}>
                                        <AntDesign name="edit" color="#007a5c" size={17} marginRight={12} />
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => openModal(item.invoice_id)}>
                                        <AntDesign name="delete" color="red" size={17} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View style={styles.viewinvoice} flexDirection='row'>
                                <View>
                                    <Text style={styles.datetext}>{item.inv_date}</Text>
                                    <Text style={styles.datetext}>due in {item.day} days</Text>
                                    
                                </View>
                               
                                <View>
                                    <Text style={styles.invoiceamt}>₹ {item.net_amt}</Text>
                                    {item.invoice_status === "Paid" ? (
                                        <Text style={styles.paidbtn}>Paid</Text>
                                    ) : (
                                        new Date(item.due_date.split('-').reverse().join('-')) > new Date() ? (
                                            <Text style={styles.balancebtn}>Balance</Text>
                                        ) : (
                                            item.invoice_status === "Paid" ? (
                                                <Text style={styles.overduebtn}>Due is Completed</Text>
                                            ) : (
                                                <Text style={styles.overduebtn}>Overdue</Text>
                                            )
                                        )
                                    )}
                                </View>


                            </View>
                        </TouchableOpacity>
                    </View>
                )} />
            <View>
                <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                    <View style={styles.deleteModel}>
                        <View style={styles.modelContent}>
                            <View style={styles.cancelview}>
                                <Image source={require('../../assets/Images/cancelcard.png')} style={styles.cancelimg} />
                            </View>
                            <Text style={styles.deletecontent}>Do You want to Delete this record ?</Text>

                            <View flexDirection='row' style={styles.projectbtn}>
                                <TouchableOpacity style={styles.headcancel}
                                    onPress={() =>
                                        mutate({
                                            invoice_id: selectedUserId, // Pass the ID here
                                        })
                                    }
                                >
                                    <Text style={styles.canceltext}>ok</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                    <Text style={styles.canceltext}>cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </View>
            {/* </ScrollView> */}
            <View style={styles.createtripbtn} flexDirection='row'>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate('TripEntry')}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add trip</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#21dba3', '#222222']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate('InvoiceCreate', {
                        consigneeid: consigneeid,
                        party_name: party_name,
                        party_tot_amt: party_tot_amt,
                    })}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add invoice </Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

            </View>
        </View>
    )
};

export default InvoicesRoute;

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
    vtext: {
        fontSize: 15,
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    viewinvoice: {
        borderWidth: 1,
        borderColor: '#bcbbbb',
        borderRadius: 5,
        padding: 10,
        marginTop: 8,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    overduetext: {
        color: '#f5275a',
    },
    overduebtn: {
        color: '#f5275a',
        backgroundColor: '#f1d5e1',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        padding: 4,
        fontWeight: "bold",
    },
    balancebtn: {
        color: 'darkblue',
        backgroundColor: '#d0dcf8',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        padding: 4,
        fontWeight: "bold",
    },
    paidbtn: {
        color: 'darkgreen',
        backgroundColor: '#b6fbe6',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        padding: 4,
        fontWeight: "bold",
    },
    invoiceamt: {
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 14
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
    delete: {
        justifyContent: 'space-between'
    },
    datetext:{
        color:'#808080f5',
    },
    deleteModel: {
        width: '100%',
        height: 'auto',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    cancelview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    cancelimg: {
        width: 50,
        height: 50
    },
    modelContent: {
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
    deletecontent: {
        fontWeight: 'bold',
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15
    },
    projectbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4
    },
    headcancel: {
        width: '48%',
        backgroundColor: '#222222',
        borderRadius: 40,
        padding: 10,
    },
    addheadbtn: {
        width: '48%',
        backgroundColor: '#9a0707',
        borderRadius: 40,
        padding: 10,
    },
    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
});