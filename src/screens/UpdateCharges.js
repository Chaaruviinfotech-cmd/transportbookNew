import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, TextInput } from 'react-native';
import Modal from 'react-native-modal';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { AddChargeDeduction, GetChargesList, GetDeductionList, UpdateChargeDeduction } from '../utils/api';
import { RadioButton } from 'react-native-paper';
import SweetAlert from 'react-native-sweet-alert';

const { width } = Dimensions.get('window');

const UpdateCharges = ({ isModalUpdate, setModalUpdate, trip_id, frieght_amt, net_amount, tot_cd_amt, selectedItem, setSelectedItem = () => { }, }) => {
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const [selectedValue, setSelectedValue] = useState('Add');

    const [data, setData] = useState({
        cd_date: new Date().toLocaleDateString(),
        trip_id,
        frieght_amt,
        charge_id: '',
        deduction_id: '',
        charge_amount: '',
        deduction_amt: '',
        note: '',
        status: '1',
        net_amount,
        tot_cd_amt,
    });

    useEffect(() => {
        if (selectedItem) {
            setData({
                ...data,
                charge_id: selectedItem.charge_id || '',
                deduction_id: selectedItem.deduction_id || '',
                charge_amount: selectedItem.charge_ded_amt || '',
                deduction_amt: selectedItem.charge_ded_amt || '',
                note: selectedItem.note || '',
                cd_date: selectedItem.cd_date || new Date().toLocaleDateString(),
                status: selectedItem.status || '1',  // Default status could be 'Add'
            });
        }
    }, [selectedItem]);  // This will update the data whenever selectedItem changes


    const [cateSelected, setCateSelected] = useState('');
    const [deductSelected, setDeductSelected] = useState('');
    const [isToPickerVisible, setToPickerVisibility] = useState(false);

    const showUnloadingPicker = () => setToPickerVisibility(true);
    const hideUnloadPicker = () => setToPickerVisibility(false);

    const handleUnloadConfirm = date => {
        const dateTimeString = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
        setData({ ...data, cd_date: dateTimeString });
        hideUnloadPicker();
    };

    const { mutate, isLoading } = useMutation({
        mutationFn: UpdateChargeDeduction,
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
                setModalUpdate(false);
                queryClient.invalidateQueries('GetChargesDeductList');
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

    const registerationdata = () => {
        const payload = {
            trip_id: data.trip_id,
            frieght_amt: data.frieght_amt,
            note: data.note,
            status: data.status,
            cd_date: data.cd_date,
            net_amount: data.net_amount,
            cd_amt: cd_amt,  // This is computed above
        };

        // Conditionally add fields based on the selected radio button (Add/Reduce)
        if (selectedValue === 'Add') {
            payload.charge_id = data.charge_id;
            payload.charge_amount = data.charge_amount;
        } else if (selectedValue === 'Reduce') {
            payload.deduction_id = data.deduction_id;
            payload.deduction_amt = data.deduction_amt;
        }

        // Call mutate function to send the payload to the backend
        // mutate(payload);
        if (selectedItem) {
            // Update payment
            mutate({ ...payload, itemid: selectedItem?.id });
        }

        // Reset data after mutation
        setData({
            ...data,
            charge_amount: '',
            deduction_amt: '',
        });
    };

    // console.log("Selected Item ID:", selectedItem?.id, data.deduction_amt);

    const cd_amt = selectedValue === 'Add'
        ? (parseFloat(tot_cd_amt) || 0) + (parseFloat(data.charge_amount) || 0)
        : (parseFloat(tot_cd_amt) || 0) - (parseFloat(data.deduction_amt) || 0);


    const handleRadioChange = (value) => {
        setSelectedValue(value);
        setData(prevData => ({
            ...prevData,
            status: value === 'Add' ? '1' : '0', // Set status based on selection
        }));
    };

    const { data: selectdata, status: statestatus } = 
    useQuery({
        queryKey: ['GetChargesList'],
        queryFn: GetChargesList
    });
    const { data: selectdeduct, status: statestatusd } = useQuery({
        queryKey: ['GetDeductionList'],
        queryFn: GetDeductionList
    });

    if (statestatus === 'loading' && statestatusd === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }

    const chargedata = selectdata?.GetChargesList?.data?.data || [];
    const deductdata = selectdeduct?.GetDeductionList?.data?.data || [];

    const data1 = [...chargedata].map(el => ({
        key: el.charge_id,  // Ensure this is a string
        value: el.charge_type, // Ensure this is a string
    }));

    const data2 = [...deductdata].map(el => ({
        key: el.deduction_id, // Ensure this is a string
        value: el.deduction_type, // Ensure this is a string
    }));

    return (
        <Modal animationIn="slideInUp" isVisible={isModalUpdate}>
            <View style={styles.deleteModel}>
                <View style={styles.borderstyle}>
                    <Text style={styles.deletecontent}>update Charges{selectedItem?.id}</Text>
                </View>
                <View style={styles.modelContent}>
                    {/* <View style={styles.radioGroup}>
                        <View style={styles.radioButton}>
                            <RadioButton
                                value="Add"
                                status={selectedValue === 'Add' ? 'checked' : 'unchecked'}
                                onPress={() => handleRadioChange('Add')}
                                color="#08c108"
                            />
                            <Text style={styles.radioLabel}>Add to bill</Text>
                        </View>

                        <View style={styles.radioButton}>
                            <RadioButton
                                value="Reduce"
                                status={selectedValue === 'Reduce' ? 'checked' : 'unchecked'}
                                onPress={() => handleRadioChange('Reduce')}
                                color="red"
                            />
                            <Text style={styles.radioLabel}>reduce for bill</Text>
                        </View>
                    </View> */}
                    {selectedValue === 'Add' && (
                        <View>
                            <Text style={styles.labelname}>Charge Type</Text>
                            <SelectList
                                onSelect={() => setData({ ...data, charge_id: cateSelected })}
                                style={styles.selectuser}
                                setSelected={setCateSelected}
                                fontFamily='lato'
                                data={data1}
                                arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                search={true}
                                boxStyles={styles.selectuser} //override default styles
                                inputStyles={{ color: 'gray', fontSize: 15 }}
                                searchPlaceholder='Search'
                                placeholder='-- Select --'
                                dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                onChange={val => setData({ ...data, charge_id: val })}
                            />
                        </View>
                    )}

                    {selectedValue === 'Reduce' && (
                        <View>
                            <Text style={styles.labelname}>Deduction Type</Text>
                            <SelectList
                                onSelect={() => setData({ ...data, deduction_id: deductSelected })}
                                style={styles.selectuser}
                                setSelected={setDeductSelected}
                                fontFamily='lato'
                                data={data2}
                                arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                search={true}
                                boxStyles={styles.selectuser} //override default styles
                                inputStyles={{ color: 'gray', fontSize: 15 }}
                                searchPlaceholder='Search'
                                placeholder='-- Select --'
                                dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                onChange={val => setData({ ...data, deduction_id: val })}
                            />
                        </View>
                    )}
                    {selectedValue === 'Add' && (
                        <View>
                            <Text style={styles.labelname}>Charge Amount</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.charge_amount}
                                onChangeText={val => setData({ ...data, charge_amount: val })}
                            />
                        </View>
                    )}

                    {selectedValue === 'Reduce' && (
                        <View>
                            <Text style={styles.labelname}>Deduction Amount</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.deduction_amt}
                                onChangeText={val => setData({ ...data, deduction_amt: val })}
                            />
                        </View>
                    )}

                    <View>
                        <Text style={styles.labelname}>date</Text>

                        <View flexDirection="row" style={styles.userinputrcr}>
                            <Text style={{ fontSize: 15, color: 'gray' }}>
                                {data.cd_date}
                            </Text>
                            <TouchableOpacity onPress={showUnloadingPicker}>
                                <Image
                                    style={styles.dateimg}
                                    source={require('../../assets/Images/month.png')}
                                />
                            </TouchableOpacity>
                            {/* <Button title="Show Date Picker" /> */}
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
                            value={data.note}
                            onChangeText={val => setData({ ...data, note: val })}
                        />
                    </View>
                    <View flexDirection='row' style={styles.frieghtview}>
                        {cd_amt == '' ? (
                            <View>
                                <Text>profit</Text>
                                <Text>₹ {frieght_amt}</Text>
                            </View>
                        ) : (
                            <View>
                                <Text>profit</Text>
                                <Text>₹ {cd_amt}</Text>
                            </View>
                        )}
                        <View>
                            {selectedItem?.charge_ded_amt == data.charge_amount ? (
                                <View>
                                    {selectedValue === 'Add' && (
                                        <Text>
                                            Charge Amount: ₹ {data.charge_amount ? (parseFloat(data.net_amount) || 0) : net_amount}
                                        </Text>
                                    )}
                                </View>
                            ) : (
                                <View>
                                    {selectedValue === 'Add' && (
                                        <Text>
                                            Charge Amount: ₹ {data.charge_amount ? (parseFloat(data.net_amount) + parseFloat(data.charge_amount) || 0) : net_amount}
                                        </Text>
                                    )}
                                </View>
                            )}
                            {selectedItem?.charge_ded_amt == data.deduction_amt ? (
                                <View>
                                    {selectedValue === 'Reduce' && (
                                        <Text>
                                            Deduction Amount: ₹ {data.deduction_amt ? (parseFloat(data.net_amount) || 0) : net_amount}
                                        </Text>
                                    )}
                                </View>
                            ) : (
                                <View>
                                    {selectedValue === 'Reduce' && (
                                        <Text>
                                            Deduction Amount: ₹ {data.deduction_amt ? (parseFloat(data.net_amount) - parseFloat(data.deduction_amt) || 0) : net_amount}
                                        </Text>
                                    )}
                                </View>
                            )}
                        </View>

                    </View>
                    <View style={styles.projectbtn} flexDirection='row'>
                        <TouchableOpacity style={styles.addheadbtn} onPress={registerationdata}>
                            <Text style={styles.canceltext}>update</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalUpdate(false)}>
                            <Text style={styles.canceltext}>cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};
export default UpdateCharges;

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

