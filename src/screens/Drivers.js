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
    TextInput,
    Dimensions,
    FlatList
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Modal from 'react-native-modal';
import { useNavigation } from '@react-navigation/core';
import { RadioButton } from 'react-native-paper';
import PartiesDetails from './PartiesDetails';
import DriverDetails from './DriverDetails';
import { GetDriverName } from '../utils/api';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';

const { width } = Dimensions.get('window');

const Drivers = () => {
    const navigation = useNavigation();

    const [data, setData] = useState({
        supplier_id: '',
        search: '',
        status: '',
    });

     const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));
    const [selectedValue, setSelectedValue] = useState('Inactive');
    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);


    const openModal = (tripid) => {
        setSelectedId(tripid);
        setModalVisible(true);
    };


     const {
        data: selectowner,
        error: stateerrors,
        status: statestatuss,
    } = useQuery({
     queryKey: ['GetDriverName',user_id], 
     queryFn: GetDriverName});

    if (statestatuss === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    
    const driverdata = selectowner?.GetDriverName?.data?.data || [];
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="light-content" />
            <View style={styles.payfilter}>
                <View style={styles.takeorderone}>
                    <LinearGradient colors={['#21dba3', '#222222']} style={styles.pdfview}>
                        <AntDesign name='user' color='white' size={18} />
                    </LinearGradient>
                    <View>
                        <Text style={styles.balanceText}>total Drivers Balance</Text>
                        <Text style={styles.balanceAmount}>₹ 19753,955</Text>
                    </View>
                </View>
                <TextInput
                    style={styles.userinput}
                    placeholder="Search By Party Name..."
                    onChangeText={val => setData({ ...data, search: val })}
                    placeholderTextColor="gray"
                />
            </View>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {driverdata?.map((item, index) => (
                <View style={styles.footer}>
                    <View style={styles.tripuser}>
                        
                        <TouchableOpacity onPress={() => navigation.navigate(DriverDetails)}>
                            <View style={styles.mnguserdetails}>
                                <View style={styles.reportview}>
                                    <LinearGradient
                                        colors={['#21dba3', '#222222']}
                                        style={styles.cardimg}
                                    >
                                        <AntDesign name='user' color='white' size={18} />
                                    </LinearGradient>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.truckno}>{item.driver_name}</Text>
                                        <Text style={styles.voucherno}>₹ 3,20,29,466</Text>
                                    </View>
                                </View>
                                <View style={styles.active}>
                                    <AntDesign name='right' size={24} color='#2c3961' />
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
                ))}
            </ScrollView>
            <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                <View style={styles.deleteModel}>
                    <View style={styles.borderstyle}>
                        <Text style={styles.deletecontent}>create driver</Text>
                    </View>
                    <View style={styles.modelContent}>
                        <View>
                            <Text style={styles.labelname}>driver name</Text>
                            <TextInput
                                style={styles.partyinput}
                                // value={String(frieght_amt)}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, frieght_amt: val })}
                            />
                        </View>
                        <View>
                            <Text style={styles.labelname}>Mobile number</Text>
                            <TextInput
                                style={styles.partyinput}
                                // value={String(frieght_amt)}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, frieght_amt: val })}
                            />
                        </View>
                        <Text style={styles.labelname}>opening balance</Text>
                        <View style={styles.radioGroup}>
                            <View style={styles.radioButton}>
                                <RadioButton
                                    value="Active"
                                    status={
                                        selectedValue === 'Active' ? 'checked' : 'unchecked'
                                    }
                                    onValueChange={val => setData({ ...data, status: val })}
                                    onPress={() => {
                                        setSelectedValue('Active');
                                        setData({ ...data, status: '1' });
                                    }}
                                    color="#2c3961"
                                />
                                <Text style={styles.radioLabel}>Driver has to pay</Text>
                            </View>

                            <View style={styles.radioButton}>
                                <RadioButton
                                    value="Inactive"
                                    status={
                                        selectedValue === 'Inactive' ? 'checked' : 'unchecked'
                                    }
                                    onPress={() => {
                                        setSelectedValue('Inactive');
                                        setData({ ...data, status: '0' });
                                    }}
                                    color="#2c3961"
                                />
                                <Text style={styles.radioLabel}>Driver has to get</Text>
                            </View>
                        </View>
                        <View>
                            <Text style={styles.labelname}>amount</Text>
                            <TextInput
                                style={styles.partyinput}
                                // value={String(frieght_amt)}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, frieght_amt: val })}
                            />
                        </View>
                        <View style={styles.projectbtn} flexDirection='row'>
                            <TouchableOpacity style={styles.addheadbtn}>
                                <Text style={styles.canceltext}>save</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisible(false)}>
                                <Text style={styles.canceltext}>cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            <View style={styles.createtripbtn}>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn}
                >
                    <TouchableOpacity
                        onPress={openModal} // Example navigation
                    >
                        <View style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} style={styles.plusIcon} />
                            <Text style={styles.registervendor}>Add Driver</Text>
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
        // justifyContent: 'center',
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
        borderRadius: 50,
        padding: 12,
        marginRight: 10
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
    borderstyle: {
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        padding: 8,
        marginBottom: 10,
        backgroundColor: '#2c3961',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10
    },
    modelContent: {
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 15
    },
    labelname: {
        color: '#757373',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    partyinput: {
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
        fontSize: 18,
        color: '#fff',
        textTransform: 'capitalize',
        textAlign: 'center',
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
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 1,
        // backgroundColor: "white",
        borderRadius: 8,
        marginBottom: 8,
        height: 50,
    },
    vehicleuser: {
        backgroundColor: 'white',
        marginBottom: 8,
        margin: 5,
        width: '98%',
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
});

export default Drivers;
