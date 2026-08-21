import React, { useEffect, useState } from 'react';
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
import SupplierDetails from './SupplierDetails';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GetSupplierData } from '../utils/api';
import SupplierTrip from './SupplierTrip';
import { useSelector } from 'react-redux';

const Suppliers = () => {
    const navigation = useNavigation();
    const queryClient = useQueryClient();

     const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    const [data, setData] = useState({
        supplier_id: '',
        search: '',
    });

    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const[supplier_data,setsupplier_data] = useState([]);
    const [loading, setLoading] = useState(false);
    const openModal = (tripid) => {
        setSelectedId(tripid);
        setModalVisible(true);
    };

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetSupplierData'], GetSupplierData);


    useEffect(() => {
    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await GetSupplierData(user_id);
            const data = response?.data?.data || [];
            setsupplier_data(data);
        } catch (error) {
            console.error('Error fetching supplier data:', error);
        } finally {
            setLoading(false);
        }
    };
     if(user_id){
        fetchData();
     }
}, []);

    if (loading === 'true') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // const supplier_data = selectdata?.GetSupplierData?.data?.data || [];
    queryClient.invalidateQueries('GetPartyInvoiceList');

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="light-content" />
            <View style={styles.payfilter}>
                <View style={styles.takeorderone}>
                    <View>
                        <Text style={styles.balanceText}>total supplier Balance</Text>
                        <Text style={styles.balanceAmount}></Text>
                    </View>
                    <TouchableOpacity>
                        <LinearGradient colors={['#21dba3', '#222222']} style={styles.pdfview}>
                            <Text style={styles.pdfText}><AntDesign name='pdffile1' color='white' size={15} /> View report</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
                <TextInput
                    style={styles.userinput}
                    placeholder="Search By Supplier Name..."
                    onChangeText={val => setData({ ...data, search: val })}
                    placeholderTextColor="gray"
                />
            </View>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.footer}>
                    {supplier_data.map((item,index) => {
                        return (
                            <View style={styles.tripuser}>
                                <TouchableOpacity onPress={() => navigation.navigate('SupplierDetails', { owner_id: item.owner_id, owner_name: item.owner_name })}>
                                    <View style={styles.mnguserdetails}>
                                        <View style={styles.reportview}>
                                            <LinearGradient
                                                colors={['#21dba3', '#222222']}
                                                style={styles.cardimg}
                                            >
                                                <Image
                                                    style={styles.truckImage}
                                                    source={require('../../assets/Images/truck.png')}
                                                />
                                            </LinearGradient>
                                            <View style={styles.reportmargin}>
                                                <Text style={styles.truckno}>{item.owner_name}-{item.owner_id}</Text>
                                                <Text style={styles.voucherno}>₹ 3,20,29,466</Text>
                                            </View>
                                        </View>
                                        <View style={styles.active}>
                                            <AntDesign name='right' size={20} color='#2c3961' />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        )
                    })}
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
                        onPress={() => navigation.navigate('SupplierTrip')} // Example navigation
                    >
                        <View style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} style={styles.plusIcon} />
                            <Text style={styles.registervendor}>Add trip</Text>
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
        padding: 12,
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
        textTransform: 'capitalize',
    },
    active: {
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#dedbdb',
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
});

export default Suppliers;
