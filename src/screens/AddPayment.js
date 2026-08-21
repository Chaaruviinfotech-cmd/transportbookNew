import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, TextInput } from 'react-native';
import Modal from 'react-native-modal';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { AddAdvancePayment, GetAdvanceList, GetChargesDeductList, GetNetAmount, GetPaymentList } from '../utils/api';
import SweetAlert from 'react-native-sweet-alert';
import ToggleSwitch from 'toggle-switch-react-native'

const { width } = Dimensions.get('window');

const AddPayment = ({ isModalVisibleAdv, setModalVisibleAdv, trip_id, frieght_amt, payStatus, net_amount, party_name, consigneeid }) => {
    const navigation = useNavigation();
    const queryClient = useQueryClient();

    const [isSwitchOn, setIsSwitchOn] = useState(false);

    // const handleToggle = (isOn) => {
    //     setIsSwitchOn(isOn);
    //     console.log('Updated initialData:', {
    //         ...initialData,
    //         receive_by_driver: isOn ? 'Yes' : 'No',
    //     });
    // };
    const getCurrentFormattedDate = () => {
        const today = new Date();
        return `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
    };

    const initialData = {
        pay_date: getCurrentFormattedDate(),
        trip_id,
        consigneeid,
        net_amount,
        adv_amt: '',
        pay_mode: '',
        cheque_no: '',
        upi_reference: '',
        bank_reference: '',
        pay_status: '',
        note: '',
        party_name,
        receive_by_driver: isSwitchOn ? 'Yes' : 'No',
    };

    const handleToggle = (isOn) => {
        setIsSwitchOn(isOn);
        console.log('Toggle switched:', isOn ? 'Yes' : 'No');
    };

    const [data, setData] = useState(initialData);
    const [payModeSelected, setModeSelected] = useState('');
    const [isToPickerVisible, setToPickerVisibility] = useState(false);

    const paymodedata = [
        { key: 'Cash', value: 'Cash' },
        { key: 'Cheque', value: 'Cheque' },
        { key: 'UPI', value: 'UPI' },
        { key: 'Bank Transfer', value: 'Bank Transfer' },
        { key: 'fuel', value: 'fuel' },
        { key: 'Others', value: 'Others' },
    ];

    const showUnloadingPicker = () => setToPickerVisibility(true);
    const hideUnloadPicker = () => setToPickerVisibility(false);

    const handleUnloadConfirm = (date) => {
        const selectedDate = date instanceof Date && !isNaN(date) ? date : new Date(); // Ensures it's a valid date
        const dateTimeString = `${selectedDate.getDate()}-${selectedDate.getMonth() + 1}-${selectedDate.getFullYear()}`;

        setData((prevData) => ({ ...prevData, pay_date: dateTimeString }));
        hideUnloadPicker();
    };

    
   const { mutate, isLoading: adding } = useMutation({
  mutationFn: AddAdvancePayment,

  onSuccess: (res) => {
    if (res.data.success) {

      const newItem = res.data.data; // 👈 new record from backend

      // ✅ Instant UI update
      queryClient.setQueryData(
        ['GetAdvanceList', trip_id],
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: [...(oldData.data || []), newItem], // 👈 push new item
          };
        }
      );

      // ❌ DO NOT invalidate here (will overwrite instant update)

      setModalVisibleAdv(false);
      setData(initialData);
    }
  },
});

 useEffect(() => {
  const fetchData = async (id) => {
    try {
      setLoading(true);

      const res = await GetAdvanceList(id);

      console.log("API RESPONSE:", res);

      const data = res?.data?.data || [];
      const total = res?.data?.data1?.[0] || {};

    //   setAdvData(data);
    //   setTotAdv(total);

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


    const registerationdata = () => {
        if (!data.pay_date) {
            setData((prevData) => ({ ...prevData, pay_date: getCurrentFormattedDate() }));
        }
        mutate({
            trip_id: data.trip_id,
            net_amount: data.net_amount,
            adv_amt: data.adv_amt,
            note: data.note,
            cheque_no: data.cheque_no,
            upi_reference: data.upi_reference,
            bank_reference: data.bank_reference,
            pay_date: data.pay_date || getCurrentFormattedDate(),
            pay_mode: data.pay_mode,
            pay_status: payStatus, // Use the passed status
            party_name: data.party_name,
            consigneeid: data.consigneeid,
            receive_by_driver: isSwitchOn ? 'Yes' : 'No',
        });
    };



    return (
        <Modal animationIn="slideInUp" isVisible={isModalVisibleAdv}>
            <View style={styles.deleteModel}>
                <View style={styles.borderstyle}>
                    <Text style={styles.deletecontent}>{payStatus === 'Advance' ? 'Add Advance' : 'Add Payment'}</Text>
                </View>
                <View style={styles.modelContent}>
                    {net_amount == "Advance" ? (
                        <View>
                            <Text style={styles.labelname}>Amount</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                // value={data.net_amount} // Bind the input to data
                                onChangeText={val => setData({ ...data, adv_amt: val })}
                            />
                        </View>
                    ) : (
                        <View>
                            <Text style={styles.labelname}>Amount</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                // value={net_amount} // Bind the input to data
                                onChangeText={val => setData({ ...data, adv_amt: val })}
                            />
                        </View>
                    )}
                    <View>
                        <Text style={styles.labelname}>payment date</Text>
                        <View flexDirection="row" style={styles.userinputrcr}>
                            <Text style={{ fontSize: 15, color: 'gray' }}>
                                {data.pay_date}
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
                        <Text style={styles.labelname}>payment mode</Text>
                        <SelectList
                            onSelect={() => setData({ ...data, pay_mode: payModeSelected })}
                            style={styles.selectuser}
                            setSelected={setModeSelected}
                            fontFamily='lato'
                            data={paymodedata}
                            arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                            searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                            search={true}
                            boxStyles={styles.selectuser}
                            inputStyles={{ color: 'gray', fontSize: 15 }}
                            searchPlaceholder='Search'
                            placeholder='-- Select --'
                            dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                            dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                            onChange={val => setData({ ...data, pay_mode: val })}
                        />
                    </View>
                    {data.pay_mode === 'Cheque' && (
                        <TextInput
                            style={styles.userinput}
                            placeholder='Cheque No.'
                            placeholderTextColor="gray"
                            value={data.cheque_no} // Bind the input to data
                            onChangeText={val => setData({ ...data, cheque_no: val })}
                        />
                    )}
                    {data.pay_mode === 'UPI' && (
                        <TextInput
                            style={styles.userinput}
                            placeholder='UPI'
                            placeholderTextColor="gray"
                            value={data.upi_reference} // Bind the input to data
                            onChangeText={val => setData({ ...data, upi_reference: val })}
                        />
                    )}
                    {data.pay_mode === 'Bank Transfer' && (
                        <TextInput
                            style={styles.userinput}
                            placeholder='Bank Transfer'
                            placeholderTextColor="gray"
                            value={data.bank_reference} // Bind the input to data
                            onChangeText={val => setData({ ...data, bank_reference: val })}
                        />
                    )}
                    <View flexDirection='row' style={{ justifyContent: 'space-between' }}>

                        <Text style={styles.labelname}>
                            recieved by driver
                        </Text>
                        <ToggleSwitch
                            isOn={isSwitchOn}
                            onColor="green"
                            offColor="#d6d5d5"
                            // label="Receive by Driver"
                            labelStyle={styles.labelStyle}
                            size="small"
                            onToggle={handleToggle}
                        />
                    </View>
                    <View>
                        <Text style={styles.labelname}>Note</Text>
                        <TextInput
                            style={styles.userinput}
                            placeholderTextColor="gray"
                            value={data.note} // Bind the input to data
                            onChangeText={val => setData({ ...data, note: val })}
                        />
                    </View>
                    <View style={styles.projectbtn} flexDirection='row'>
                        <TouchableOpacity style={styles.addheadbtn} onPress={registerationdata}>
                            {/* {isLoading ? ( */}
                                {/* <Text style={[styles.textSign, { color: 'gray' }]}>Loading...</Text> */}
                            {/* // ) : ( */}
                                <Text style={styles.canceltext}>Save</Text>
                            {/* // )} */}
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisibleAdv(false)}>
                            <Text style={styles.canceltext}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};



export default AddPayment;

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
    }
});

