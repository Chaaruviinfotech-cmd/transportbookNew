import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
    ScrollView,
    TextInput
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Modal from 'react-native-modal';
import { useNavigation } from '@react-navigation/core';
import PartiesDetails from './PartiesDetails';

const PartyInvoice = () => {
    const navigation = useNavigation();

    const [data, setData] = useState({
        supplier_id: '',
        search: '',
    });

    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);


    const openModal = (tripid) => {
        setSelectedId(tripid);
        setModalVisible(true);
    };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="light-content" />
            <View style={styles.payfilter}>
                <View style={styles.takeorderone}>
                    <View>
                        <Text style={styles.partytext}>yog-006 | 07-09-2024</Text>
                        {/* <Text style={styles.balanceAmount}>₹ 19753,955</Text> */}
                    </View>
                    <TouchableOpacity>
                        <LinearGradient colors={['#21dba3', '#222222']} style={styles.pdfview}>
                            <Text style={styles.pdfText}>send reminder</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.footer}>
                    <View style={styles.tripuser}>
                        <TouchableOpacity onPress={() => navigation.navigate(PartiesDetails)}>
                            <View style={styles.mnguserdetails}>
                                <View style={styles.reportview}>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.truckno}>sorai <AntDesign name='caretright' /> raipur</Text>
                                        <Text style={styles.voucherno}>cg04nt9009 - (07-09-2024)</Text>
                                    </View>
                                </View>
                                <View style={styles.active}>
                                    <Text style={styles.invoiceamount}>₹ 753,955</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.tripuser}>
                        <TouchableOpacity onPress={() => navigation.navigate(PartiesDetails)}>
                            <View style={styles.mnguserdetails}>
                                <View style={styles.reportview}>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.truckno}>sorai <AntDesign name='caretright' /> raipur</Text>
                                        <Text style={styles.voucherno}>cg04nt9009 - (07-09-2024)</Text>
                                    </View>
                                </View>
                                <View style={styles.active}>
                                    <Text style={styles.invoiceamount}>₹ 753,955</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.finalview} flexDirection='row'>
                        <Text style={styles.finaltext}>taxable amount</Text>
                        <Text style={styles.finaltext}>₹ 753,955</Text>
                    </View>
                    <View style={styles.invoicebill}>
                        <View style={styles.billview} flexDirection='row'>
                            <Text style={styles.invoicetext}>total invoice value</Text>
                            <Text style={styles.invoicetext}>₹ 753,955</Text>
                        </View>
                        <View flexDirection='row' style={styles.totalinvoice}>
                            <View>
                                <Text style={styles.advancedate}>Advance - 07-09-2024</Text>
                                <Text style={styles.advancedate}>Advance - 07-09-2024</Text>
                                <Text style={styles.advancedate}>Advance - 07-09-2024</Text>
                                <Text style={styles.advancedate}>Advance - 07-09-2024</Text>
                            </View>
                            <View>
                                <Text style={styles.advancedate}>₹ 753,955</Text>
                                <Text style={styles.advancedate}>₹ 753,955</Text>
                                <Text style={styles.advancedate}>₹ 753,955</Text>
                                <Text style={styles.advancedate}>₹ 753,955</Text>
                            </View>
                        </View>

                        <View flexDirection='row' style={styles.finalview}>
                            <Text style={styles.finaltext}>total balance</Text>
                            <Text style={styles.finaltext}>₹ 753,9554</Text>
                        </View>
                    </View>
                    <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                        <View style={styles.deleteModel}>
                            <View style={styles.modelContent}>
                                <View style={styles.cancelview}>
                                    <Image
                                        source={require('../../assets/Images/cancelcard.png')}
                                        style={styles.cancelimg}
                                    />
                                </View>
                                <Text style={styles.deletecontent}>Do you want to delete this record?</Text>
                                <View style={styles.projectbtn}>
                                    <TouchableOpacity
                                        style={styles.headcancel}
                                        onPress={() => {
                                            // Handle delete action here
                                            setModalVisible(false);
                                        }}
                                    >
                                        <Text style={styles.canceltext}>OK</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={styles.addheadbtn}
                                        onPress={() => setModalVisible(false)}
                                    >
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
                    style={styles.vendorbtn}
                >
                    <TouchableOpacity
                        onPress={() => navigation.navigate('TripEntry')} // Example navigation
                    >
                        <View style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} style={styles.plusIcon} />
                            <Text style={styles.registervendor}>Add payment</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View>
    );
};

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
        borderBottomWidth: 1,
        borderTopWidth: 1,
        borderColor: '#21dba35c',
        padding: 10,
    },
    partytext: {
        color: 'white',
        textTransform: 'uppercase',
        fontWeight: 'bold'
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
    userinput: {
        backgroundColor: 'white',
        width: '95%',
        height: 50,
        margin: 10,
        fontSize: 15,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    scrollContainer: {
        paddingBottom: 70, // Space for the floating button
        paddingTop: 12
    },
    footer: {
        paddingBottom: 10,
    },
    tripuser: {
        backgroundColor: 'white',
        marginBottom: 8,
        marginHorizontal: 10,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    mnguserdetails: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#dedbdb',
    },
    reportview: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardimg: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        padding: 12,
    },
    truckImage: {
        width: 30,
        height: 30,
    },
    reportmargin: {
        marginLeft: 5,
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
        textTransform: 'uppercase',
    },
    active: {
        padding: 5,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#dedbdb',
    },
    invoiceamount: {
        color: 'gray'
    },
    deleteModel: {
        width: '100%',
        margin: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modelContent: {
        width: '85%',
        padding: 22,
        borderRadius: 10,
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    cancelview: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    cancelimg: {
        width: 50,
        height: 50,
    },
    deletecontent: {
        fontWeight: 'bold',
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15,
    },
    projectbtn: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 4,
    },
    headcancel: {
        width: '48%',
        backgroundColor: '#222222',
        borderRadius: 40,
        padding: 10,
    },
    addheadbtn: {
        width: '48%',
        backgroundColor: '#f2704c',
        borderRadius: 40,
        padding: 10,
    },
    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    createtripbtn: {
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    vendorbtn: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        width: '95%',
        padding: 8,
        margin: 10,
    },
    moneyt: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    plusIcon: {
        marginRight: 8,
    },
    registervendor: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
    invoicebill: {
        backgroundColor: 'white',
        marginBottom: 8,
        marginHorizontal: 10,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    billview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#00a276',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        padding: 10
    },
    invoicetext: {
        color: 'white',
        fontWeight: 'bold',
    },
    totalinvoice: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        paddingBottom: 0
    },
    advancedate: {
        paddingBottom: 8,
        color: 'gray',
        textTransform: 'capitalize'
    },
    finalview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        paddingLeft: 0,
        paddingRight: 0,
        margin: 10,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#dedbdb'
    },
    finaltext: {
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    }
});

export default PartyInvoice;
