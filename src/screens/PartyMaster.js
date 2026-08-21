import React, { use, useEffect, useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
    FlatList,
    TextInput,
    Linking
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
import { AddPartyName, DeletePartyEntry, GetCityName, GetPartyName, PartyMasterList, UpdateParty } from '../utils/api';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const PartyMaster = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();
    const dispatch = useDispatch();

    const { user_id, partyMasterList } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
        partyMasterList: state?.auth?.partyMasterList,
    }));
    console.log("partyMasterList", partyMasterList);
    const [isModalVisible, setModalVisible] = useState(false);
    const [operationMode, setOperationMode] = useState('add'); // 'add' or 'update'
    const [currentPartyid, setPartyid] = useState(null);
    const [ToPlaceSelected, setToSelected] = React.useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [partydata, setPartyData] = useState([]);
    const [total, setTotbal] = useState({});





    // modal for delete user
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const [isFromDatePickerVisible, setFromDatePickerVisibility] = useState(false);
    const today = new Date();
    const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const [data, setData] = useState({
        party_name: '',
        owner_name: '',
        mobile_no: '',
        placeid: '',
        user_id: user_id,
        open_balance: '',
        opening_date: formattedDate,
    });


 

    const handleSubmit = (tag) => {
        const formData = new FormData();
        formData.append("party_name", data.party_name);
        formData.append("owner_name", data.owner_name);
        formData.append("mobile_no", data.mobile_no);
        formData.append("placeid", data.placeid);
        formData.append("opening_date", data.opening_date);
        formData.append("user_id", data.user_id);
        formData.append("open_balance", data.open_balance);
        formData.append("action", "add_party_master");

        // ---- Dispatch API -----
        dispatch(AddPartyName(formData))
            .then((res) => {
                const isSuccess = res?.data?.success === true;
                const title = isSuccess ? "Success" : "Error";
                const message = res.data.msg || "Something went wrong";
                if (isSuccess === true || isSuccess === "true") {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#4CAF50',
                        style: 'success',
                    },
                    );
                    dispatch(PartyMasterList(user_id));
                    setModalVisible(false);
                } else {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#E53935',
                        style: 'error',
                    });
                }
            })
            .catch((error) => {
                // setLoading(false);
                // console.log("error in CreateActivity", error);
                SweetAlert.showAlertWithOptions({
                    title: "Error",
                    subTitle: "Request failed",
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#E53935',
                    style: 'error',
                });
            })
        // .finally(()=>setLoading(false));
    };
    const handleUpdate = (tag) => {
        const formData = new FormData();
        formData.append("party_name", data.party_name);
        formData.append("owner_name", data.owner_name);
        formData.append("mobile_no", data.mobile_no);
        formData.append("placeid", data.placeid);
        formData.append("opening_date", data.opening_date);
        formData.append("user_id", data.user_id);
        formData.append("open_balance", data.open_balance);
        formData.append("action", "update_party_master");
        formData.append("supplier_id", currentPartyid);

        // ---- Dispatch API -----
        dispatch(UpdateParty(formData))
            .then((res) => {
                const isSuccess = res?.data?.success === true;
                const title = isSuccess ? "Success" : "Error";
                const message = res.data.msg || "Something went wrong";
                if (isSuccess === true || isSuccess === "true") {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#4CAF50',
                        style: 'success',
                    },
                    );
                    dispatch(PartyMasterList(user_id));
                    setModalVisible(false);
                } else {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#E53935',
                        style: 'error',
                    });
                }
            })
            .catch((error) => {
                setLoading(false);
                // console.log("error in CreateActivity", error);
                SweetAlert.showAlertWithOptions({
                    title: "Error",
                    subTitle: "Request failed",
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#E53935',
                    style: 'error',
                });
            })
            .finally(() => setLoading(false));
    };

    const handledelete = (tag) => {
        const formData = new FormData();
        formData.append("supplier_id", selectedUserId);
        formData.append("action", "delete_party_entry");
        // ---- Dispatch API -----
        dispatch(DeletePartyEntry(formData))
            .then((res) => {
                const isSuccess = res?.data?.success === true;
                const title = isSuccess ? "Success" : "Error";
                const message = res.data.msg || "Something went wrong";
                if (isSuccess === true || isSuccess === "true") {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#4CAF50',
                        style: 'success',
                    },
                    );
                    dispatch(PartyMasterList(user_id));
                    setModalVisibled(false);
                } else {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#E53935',
                        style: 'error',
                    });
                }
            })
            .catch((error) => {
                setLoading(false);
                // console.log("error in CreateActivity", error);
                SweetAlert.showAlertWithOptions({
                    title: "Error",
                    subTitle: "Request failed",
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#E53935',
                    style: 'error',
                });
            })
            .finally(() => setLoading(false));
    };


    const registerationdata = () => {
        if (
            !data.party_name ||
            !data.owner_name ||
            !data.mobile_no ||
            !data.placeid ||
            !data.opening_date ||
            data.open_balance === ''
        ) {
            SweetAlert.showAlertWithOptions({
                title: 'Please fill all fields',
                style: 'error',
                confirmButtonTitle: 'OK',
            });
            return;
        }

        if (operationMode === 'add') {
            handleSubmit(); // Add API
        } else {
            handleUpdate(); // Update API
        }
    };

    useEffect(() => {
        setLoading(true);
        dispatch(PartyMasterList(user_id))
            .then((res) => {
                setLoading(false);
                const rawData = res.data || [];
                console.log("party data", rawData);
                // setPartyData(rawData);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            });
    }, [dispatch, user_id]);   // 👈 dependency array


    useEffect(() => {
        if (partyMasterList) {
            setPartyData(partyMasterList);
        }
    }, [partyMasterList]);

    const {
        data: selectcity,
        error: stateerrorc,
        status: statestatusc,
    } = useQuery({
        queryKey: ['GetCityName'],
        queryFn: GetCityName
    });


    if (loading === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // const partydata = selectowner?.PartyMasterList?.data?.data || [];
    const citydata = selectcity?.GetCityName?.data?.data || [];
    const data3 = [...citydata].map(el => ({
        key: el.city_id,
        value: el.city_name,
    }));

    const toggleModal = (items = null) => {
        if (items) {
            setData({
                supplier_id: items.supplier_id,
                party_name: items.party_name,
                owner_name: items.owner_name,
                mobile_no: items.mobile_no,
                placeid: items.city_id,
                city_name: items.city_name,
                open_balance: items.opening_bal,
                opening_date: items.opening_bal_date,
                user_id: user_id,
            });
            setPartyid(items.supplier_id); // Set the current city ID for updates
            setOperationMode('update');
        } else {
            setData({
                party_name: '',
                mobile_no: '',
                user_id: user_id,
            });
            setOperationMode('add');
        }
        setModalVisible(!isModalVisible);
    };


    const openModal = (ownid) => {
        setSelectedId(ownid);
        setModalVisibled(true);
    };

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
        setData({ ...data, opening_date: dateTimeString });
        // alert();
        hideFromDatePicker();
    };

    // queryClient.invalidateQueries('VehicleMasterList');
    console.log('   partydata', partydata);

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />

            <View style={styles.footer}>
                <FlatList
                    keyExtractor={item => item.id}
                    data={partydata}
                    renderItem={({ item }) => (
                        <View style={styles.vehicleuser}>
                            <View style={styles.mnguserdetails} flexDirection="row">
                                <View flexDirection='row' style={styles.reportview}>
                                    <LinearGradient
                                        colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                        <Feather name='truck' color='white' size={22} />
                                    </LinearGradient>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.stallname}>{item.party_name}</Text>
                                        <Text style={styles.stallname}> Owner : {item.owner_name}</Text>
                                        <View flexDirection="row">
                                            <Text style={styles.voucherno}>{item.mobile_no}</Text>
                                            <TouchableOpacity onPress={() => item.mobile_no ? Linking.openURL(`tel:${item.mobile_no}`) : alert('No phone number available')}>
                                                <AntDesign name="phone" color="#0aa00a" size={16} style={{ marginLeft: 10 }} />
                                            </TouchableOpacity>
                                        </View>
                                        <Text style={styles.voucherno}> City : {item.city_name}</Text>
                                    </View>
                                </View>

                                <View flexDirection='row' style={styles.vouchericon}>

                                    <View flexDirection='row'>
                                        <TouchableOpacity style={styles.viewicon} onPress={() => toggleModal(item)}>
                                            <AntDesign name='edit' color='#0aa00a' size={16} />
                                        </TouchableOpacity>

                                        <TouchableOpacity style={styles.dlticon} onPress={() => openModal(item.supplier_id)}>
                                            <AntDesign name='delete' color='red' size={16} />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                            </View>

                        </View>
                    )}
                />
                <View>
                    <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                        <View style={styles.deleteModel}>
                            <View style={styles.modelContent}>
                                <View style={styles.cancelview}>
                                    <Image source={require('../../assets/Images/cancelcard.png')} style={styles.cancelimg} />
                                </View>
                                <Text style={styles.deletecontent}>Do You want to Delete this record ?</Text>

                                <View flexDirection='row' style={styles.vehiclebtn}>
                                    <TouchableOpacity style={styles.headcancel} onPress={() =>
                                        handledelete()
                                    }>
                                        <Text style={styles.vtext}>ok</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                        <Text style={styles.vtext}>cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
            </View>
            <View>
                <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                    <View style={styles.modalView}>
                        <View style={styles.modaldetails} flexDirection="row">
                            <Text style={styles.modalname}>{operationMode === 'add' ? 'Add Party' : 'Update Party'}</Text>
                        </View>
                        <View style={styles.stallscontent}>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.vendorlabel}>Party name</Text>

                            </View>
                            <TextInput
                                style={styles.userinput}
                                placeholder='Enter party name'
                                placeholderTextColor="gray"
                                value={data.party_name}
                                onChangeText={val => setData({ ...data, party_name: val })}
                            />
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.vendorlabel}>Owner name</Text>
                                <Text style={styles.textrequire}>*</Text>

                            </View>
                            <TextInput
                                style={styles.userinput}
                                placeholder='Enter owner name'
                                placeholderTextColor="gray"
                                value={data.owner_name}
                                onChangeText={val => setData({ ...data, owner_name: val })}
                            />
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.vendorlabel}>mobile Number</Text>
                                <Text style={styles.textrequire}>*</Text>
                            </View>
                            <TextInput
                                style={styles.userinput}
                                placeholder='Enter mobile number'
                                placeholderTextColor="gray"
                                value={data.mobile_no}
                                maxLength={10}
                                onChangeText={val => setData({ ...data, mobile_no: val })}
                            />

                            <Text style={styles.vendorlabel}>City</Text>
                            <SelectList
                                data={data3}
                                search={true}
                                placeholder="-- Select --"
                                searchPlaceholder="Search"
                                setSelected={(val) => {
                                    setToSelected(val);
                                    setData(prev => ({
                                        ...prev,
                                        placeid: val,
                                    }));
                                }}
                                arrowicon={
                                    <AntDesign
                                        name="caretdown"
                                        size={10}
                                        color="gray"
                                    />
                                }
                                searchicon={
                                    <FontAwesome
                                        name="search"
                                        size={10}
                                        color="gray"
                                        marginRight={5}
                                    />
                                }
                                boxStyles={styles.selectuser}
                                inputStyles={{
                                    color: "gray",
                                    fontSize: 15,
                                }}
                                dropdownTextStyles={{
                                    color: "#080c2f",
                                    fontSize: 15,
                                    textTransform: "capitalize",
                                }}
                                dropdownStyles={{
                                    borderColor: "#80808070",
                                    backgroundColor: "white",
                                }}
                                defaultOption={
                                    operationMode !== "add"
                                        ? {
                                            key: data.placeid,
                                            value: data.city_name,
                                        }
                                        : undefined
                                }
                            />

                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.vendorlabel}>Opening Balance</Text>
                                <Text style={styles.textrequire}>*</Text>
                            </View>

                            <TextInput
                                style={styles.userinput}
                                placeholder='Enter opening balance'
                                placeholderTextColor="gray"
                                value={data.open_balance}
                                keyboardType="numeric"
                                onChangeText={val => setData({ ...data, open_balance: val })}
                            />

                            <View>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.vendorlabel}>Opening  Date</Text>
                                    <Text style={styles.textrequire}>*</Text>
                                </View>
                                <View flexDirection="row" style={styles.userinputrcr}>
                                    <Text style={{ fontSize: 15, color: 'gray' }}>
                                        {data.opening_date || 'Select Opening Date'}
                                    </Text>
                                    <TouchableOpacity onPress={showFromDatePicker}>
                                        <Image
                                            style={styles.dateimg}
                                            source={require('../../assets/Images/month.png')}
                                        />
                                    </TouchableOpacity>
                                    {/* <Button title="Show Date Picker" /> */}
                                </View>
                                <DateTimePickerModal
                                    isVisible={isFromDatePickerVisible}
                                    mode="date"
                                    onConfirm={handlefromConfirm}
                                    onCancel={hideFromDatePicker}
                                />
                            </View>

                            <View flexDirection='row' style={styles.vehiclebtn}>
                                <TouchableOpacity style={styles.addheadbtn} onPress={registerationdata}>
                                    <Text style={styles.vtext}>{operationMode === 'add' ? 'Save' : 'Update'}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.headcancel} onPress={toggleModal}>
                                    <Text style={styles.vtext}>Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </View>

            <View style={styles.createstallbtn}>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => toggleModal()}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <View style={styles.toticon}>
                                <AntDesign name='plus' color='#2c3961' size={20} />
                            </View>
                            <Text style={styles.registervendor}>add Party master</Text>
                        </View>
                    </TouchableOpacity>

                </LinearGradient>

            </View>
        </View >
    );
};

export default PartyMaster;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#efefef',
    },
    footer: {
        paddingBottom: 100,
    },

    vehicleuser: {
        backgroundColor: 'white',
        marginBottom: 8,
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
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#dedbdb',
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
        padding: 8,
        textAlign: 'center',
        color: '#fff',
        margin: 10,
    },
    toticon: {
        backgroundColor: 'white',
        width: 35,
        height: 35,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 60,
        marginRight: 8
    },
    moneyt: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    registervendor: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'capitalize'
    },
    stallscontent: {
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
        justifyContent: 'flex-end',
        paddingTop: 4
    },
    adhhar: {
        borderWidth: 1,
        borderColor: '#dedbdb',
        borderRadius: 10,
        padding: 4,
        paddingLeft: 8,
        paddingRight: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 5
    },
    voucherstyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#dedbdb',
        // padding: 10,
        borderRadius: 60,
        // padding: 4,
        width: 35,
        height: 35,
        marginRight: 5
    },
    vtext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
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
    stallname: {
        fontWeight: 'bold',
        fontSize: 15,
        color: '#4a4a4a',
        textTransform: 'capitalize',
    },
    voucherno: {
        fontSize: 15,
        color: '#808080f5',
        textTransform: 'capitalize',
        color: 'gray'
    },
    rcbook: {
        fontSize: 15,
        color: '#808080f5',
        // textTransform: 'capitalize',
    },
    createstallbtn: {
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
    vendorstatus: {
        position: 'absolute',
        right: 8,
        top: 8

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
    },
    inactive: {
        fontSize: 14,
        fontWeight: 'bold',
        paddingLeft: 14,
        paddingRight: 14,
        paddingBottom: 2,
        paddingTop: 2,
        borderRadius: 10,
        color: 'white',
        backgroundColor: 'red',
        textTransform: 'capitalize',
    },
    cardimg: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        padding: 12,
        // borderWidth: 1,
        // borderColor: '#ff8e6fc2',
    },
    reportmargin: {
        marginLeft: 5
    },
    modalView: {
        width: '100%',
        height: 'auto',
        margin: 0,
        backgroundColor: 'white',
        borderRadius: 20,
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
    modaldetails: {
        display: 'flex',
        marginBottom: 5,
        backgroundColor: '#2c3961',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#dedbdb',
        // borderStyle: "double",
        padding: 12,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20
    },
    modalname: {
        fontWeight: 'bold',
        fontSize: 15,
        color: '#fff',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    vendorlabel: {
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
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
        textTransform: 'capitalize'
    },
    selectuser: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        //padding: 8,
    },
    addheadbtn: {
        width: '48%',
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
    },
    headcancel: {
        width: '48%',
        backgroundColor: '#d84949',
        borderRadius: 40,
        padding: 10,
    },
    deletecontent: {
        fontWeight: 'bold',
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15
    },
    cancelimg: {
        width: 50,
        height: 50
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
    vehiclebtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4
    },
    radioLabel: {
        marginLeft: 1,
        marginRight: 5,
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    labelname: {
        color: '#757373',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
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
    textrequire: {
        color: 'red',
    }
});
