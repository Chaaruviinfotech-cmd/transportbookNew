import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, TextInput, } from 'react-native';
import Modal from 'react-native-modal';
import Feather from 'react-native-vector-icons/Feather';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { AddDriverGaveGot, GetDriverGaveGotList, GetGaveReason, GetGotReason, UpdateDriverGaveGot } from '../utils/api';
import SweetAlert from 'react-native-sweet-alert';
import { Alert } from '../../node_modules/react-native/types/index';

const { width } = Dimensions.get('window');

const AddDriverPayment = ({ isModalVisibleAdd, setModalVisibleAdd, trip_id, frieght_amt, gaveStatusAdd }) => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const initialData = {
        reason_date: new Date().toLocaleDateString('en-GB').split('/').join('-'),
        trip_id,
        driver_amount: '',
        driver_status: '',
        note: '',
        driver_gave_id: '',
        driver_got_id: '',
    };

    const [data, setData] = useState(initialData);
    const [payModeSelected, setModeSelected] = useState('');
    const [gotSelected, setGotSelected] = useState('');
    const [isToPickerVisible, setToPickerVisibility] = useState(false);




    const showUnloadingPicker = () => setToPickerVisibility(true);
    const hideUnloadPicker = () => setToPickerVisibility(false);

    const handleUnloadConfirm = date => {
        const dateTimeString = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
        setData({ ...data, reason_date: dateTimeString });
        hideUnloadPicker();
    };

    const { mutate, isLoading } = useMutation({
        mutationFn: AddDriverGaveGot,
        onSuccess: async response => {
            if (response.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: response.data.msg,
                    confirmButtonTitle: 'OK',
                    style: 'success',
                });
                queryClient.invalidateQueries('GetDriverGaveGotList');
                closeModal();
            } else {
                SweetAlert.showAlertWithOptions({
                    title: response.data.msg,
                    confirmButtonTitle: 'OK',
                    style: 'error',
                });
            }
        },
    });


    const registerationdata = () => {
        mutate({
            trip_id: data.trip_id,
            driver_amount: data.driver_amount,
            note: data.note,
            reason_date: data.reason_date,
            driver_gave_id: data.driver_gave_id,
            driver_got_id: data.driver_got_id,
            driver_status: gaveStatusAdd,
        });

    };

    // console.log("Selected Item:", selectedItem); // Check the item here
    // console.log("Selected Item ID:", selectedItem?.gave_got_id); // Access ID specifically

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
    } = useQuery({
    queryKey:    ['GetGaveReason'], 
    queryFn: GetGaveReason});

    const {
        data: selectgot,
        error: stateerrorgot,
        status: statestatusgot,
    } = useQuery({
    queryKey:   ['GetGotReason'], 
  queryFn:   GetGotReason});
  
    if (statestatus === 'loading' && statestatusgot === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    const gavedata = selectdata?.GetGaveReason?.data?.data || [];
    const gotdata = selectgot?.GetGotReason?.data?.data || [];
    queryClient.invalidateQueries('GetGaveReason');
    queryClient.invalidateQueries('GetGotReason');

    const data1 = [...gavedata].map(el => ({
        key: el.driver_gave_id,  // Ensure this is a string
        value: el.driver_gave_reason, // Ensure this is a string
    }));
    const data2 = [...gotdata].map(el => ({
        key: el.driver_got_id,  // Ensure this is a string
        value: el.driver_got_reason, // Ensure this is a string
    }));

    const closeModal = () => {

        setData(initialData); // Reset form
        setModalVisibleAdd(false); // Close modal
    };


    return (
        <View>
            <Modal animationIn="slideInUp" isVisible={isModalVisibleAdd}>
                <View style={styles.deleteModel}>
                    <View style={styles.borderstyle}>
                        <Text style={styles.deletecontent}>{gaveStatusAdd === 'Drivergave' ? 'Reduce Driver Balance (-)' : 'Add Driver Balance (+)'}</Text>
                    </View>
                    <View style={styles.modelContent}>
                        <View>
                            <Text style={styles.labelname}>Amount</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                            //   value={frieght_amt}
                                onChangeText={val => setData({ ...data, driver_amount: val })}
                            />
                        </View>
                        {gaveStatusAdd === 'Drivergave' ? (
                            <View>
                                <Text style={styles.labelname}>reason</Text>
                                <SelectList
                                    onSelect={() => setData({ ...data, driver_gave_id: payModeSelected })}
                                    style={styles.selectuser}
                                    setSelected={setModeSelected}
                                    fontFamily='lato'
                                    data={data1}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser}
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    value={data.gave_reason}
                                    onChange={val => setData({ ...data, driver_gave_id: val })}
                                />
                            </View>
                        ) : (null)}
                        {gaveStatusAdd === 'Drivergot' ? (
                            <View>
                                <Text style={styles.labelname}>reason</Text>
                                <SelectList
                                    onSelect={() => setData({ ...data, driver_got_id: gotSelected })}
                                    style={styles.selectuser}
                                    setSelected={setGotSelected}
                                    fontFamily='lato'
                                    data={data2}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser}
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    onChange={val => setData({ ...data, driver_got_id: val })}
                                />
                            </View>
                        ) : (null)}
                        <View>
                            <Text style={styles.labelname}>date</Text>
                            <View flexDirection="row" style={styles.userinputrcr}>
                                <Text style={{ fontSize: 15, color: 'gray' }}>
                                    {data.reason_date}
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
                            <Text style={styles.labelname}>Note</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, note: val })}
                            />
                        </View>
                        <View style={styles.projectbtn} flexDirection='row'>
                            <TouchableOpacity style={styles.addheadbtn} onPress={registerationdata}>
                                {isLoading ? (
                                    <Text style={[styles.textSign, { color: 'gray' }]}>Loading...</Text>
                                ) : (
                                    <Text style={styles.canceltext}>Save</Text>
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisibleAdd(false)}>
                                <Text style={styles.canceltext}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>


        </View>
    );
};



export default AddDriverPayment;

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
        marginBottom: 0,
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
        marginTop: 5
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
        fontSize: 15,
        color: '#fff',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    deletepay: {
        position: 'absolute',
        right: 0,
        top: 8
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
    selectuser: {
        width: '100%',
        //height: 50,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 8,
        //padding: 8,
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // marginTop: 1,
        // backgroundColor: "white",
        // borderWidth: 1,
        // borderColor: '#c9c9c9',
        // borderRadius: 8,
        // padding: 1,
        marginBottom: 15,
        // height: 50,
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioLabel: {
        // marginLeft: 1,
        // marginRight: 5,
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    frieghtview: {
        display: 'flex',
        // alignItems: 'center',
        justifyContent: 'space-between'
    },

    cancelimg: {
        width: 50,
        height: 50
    },
    viewModal: {
        width: '100%',
        height: 'auto',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
});

