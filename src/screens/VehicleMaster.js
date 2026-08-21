import React, { useEffect, useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
    FlatList,
    TextInput
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    AddVehicleMaster,
    DeleteVehicleMaster,
    GetVehicleNumber,
    UpdateVehicleMaster,
    VehicleMasterList, VehicleOwnerDetails,
} from '../utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { RadioButton } from 'react-native-paper';
import Modal from 'react-native-modal';
import { SelectList } from 'react-native-dropdown-select-list';
import SweetAlert from 'react-native-sweet-alert';

const VehicleMaster = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();
        const dispatch = useDispatch();

    const { user_id,vehicleMasterList } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
        vehicleMasterList: state?.auth?.vehicleMasterList,
    }));

    const [ownerSelected, setOwnerSelected] = useState("");
    const [isModalVisible, setModalVisible] = useState(false);
    const [operationMode, setOperationMode] = useState('add'); // 'add' or 'update'
    const [currentVehicleId, setcurrentVehicleId] = useState(null);
    const [selectedValue, setSelectedValue] = useState('Mytruck');
    const [loading, setLoading] = useState(false);
    const[vehicledata,setVehicleData] = useState([]);
    const[ownerdata,setOwnerData] = useState([]);

    // modal for delete user
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    const [data, setData] = useState({
        vehicle_no: '',
        owner_id: '',
        status: selectedValue,
        user_id: user_id,
    });

  

     const handleSubmit = (tag) => {
            const formData = new FormData();
            formData.append("vehicle_no", data.vehicle_no);
            formData.append("owner_id", data.owner_id);
            formData.append("status", selectedValue);
            formData.append("user_id", user_id);
            formData.append("action", "add_vehicle_master");
    
            // ---- Dispatch API -----
            dispatch(AddVehicleMaster(formData))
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
                        dispatch(VehicleMasterList(user_id));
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

    

   const  handleUpdate=()=>{
        const  formData = new FormData();
        formData.append("vehicle_id", currentVehicleId);
        formData.append("vehicle_no", data.vehicle_no);
        formData.append("owner_id", data.owner_id);
        formData.append("status", data.status);
        formData.append("user_id", user_id);
        formData.append("action", "update_vehicle_master");
        dispatch (UpdateVehicleMaster(formData))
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
                dispatch(VehicleMasterList(user_id));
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
    }

    const handleDelete = (vehicle_id) => {
        const formData = new FormData();
        formData.append("vehicle_id", selectedUserId);
        formData.append("action", "delete_vehicle_entry");
        dispatch(DeleteVehicleMaster(formData))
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
                    dispatch(VehicleMasterList(user_id));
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
    };
   


    const registerationdata = () => {
          if(
            data.vehicle_no === '' ||
            data.owner_id === ''    
         ){
            alert('Please fill all fields');
            return;
         }  
          
        if (operationMode === 'add') {
            handleSubmit(); 
        } else if (operationMode === 'update') {
            handleUpdate();
        }
    };

   
    useEffect(() => {
            setLoading(true);
            dispatch(VehicleMasterList(user_id))
                .then((res) => {
                    setLoading(false);
                    const rawData = res.data || [];
                    console.log("vehicle data", rawData);
                    // setPartyData(rawData);
                })
                .catch((error) => {
                    console.log(error);
                    setLoading(false);
                });
        }, [dispatch, user_id]);   // 👈 dependency array
    
    
        useEffect(() => {
            if (vehicleMasterList) {
                setVehicleData(vehicleMasterList);
            }
        }, [vehicleMasterList]);

        useEffect(() => {
            setLoading(true);
            dispatch(VehicleOwnerDetails(user_id))
                .then((res) => {
                    const rawData = res.data || [];
                    setOwnerData(rawData);
                })
                .catch((error) => {
                    console.log(error);
                    setLoading(false);
                });
        }, [dispatch, user_id]);

   


    const data1 = [...ownerdata].map(el => ({
        key: el.owner_id,
        value: el.owner_name,
    }));

   const toggleModal = (items = null) => {
    if (items) {
        setData({
            vehicle_id: items.vehicle_id,
            vehicle_no: items.vehicle_no,
            owner_id: items.owner_id,
            status: items.status,
            user_id: user_id,
        });

        setOwnerSelected(items.owner_id); // ✅ Important

        setcurrentVehicleId(items.vehicle_id);
        setOperationMode('update');
    } else {
        setData({
            vehicle_no: '',
            owner_id: '',
            status: '',
            user_id: user_id,
        });

        setOwnerSelected(''); // reset

        setOperationMode('add');
    }

    setModalVisible(!isModalVisible);
};

    const openModal = (vehicleid) => {
        setSelectedId(vehicleid);
        setModalVisibled(true);
    };

    // queryClient.invalidateQueries('VehicleMasterList');
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />

            <View style={styles.footer}>
                <FlatList
                    keyExtractor={item => item.id}
                    data={vehicledata}
                    renderItem={({ item }) => (
                        <View style={styles.vehicleuser}>
                            <View style={styles.mnguserdetails} flexDirection="row">
                                <View flexDirection='row' style={styles.reportview}>
                                    <LinearGradient
                                        colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                        <Feather name='truck' color='white' size={22} />
                                    </LinearGradient>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.stallname}>{item.vehicle_no}</Text>
                                        <Text style={styles.voucherno}>{item.o_name}</Text>

                                        {/* <Text style={styles.voucherno}>{item.v_type}/{item.v_name} - {item.meeter_reading}</Text> */}

                                    </View>
                                </View>
                                <View style={styles.vendorstatus}>
                                    {item.trip_status == '0' ? (
                                        <Text style={styles.active}>Available</Text>
                                    ) : (
                                        <Text style={styles.inactive}>On Trip</Text>
                                    )}
                                </View>
                            </View>
                            <View style={styles.stallscontent}>
                                <View flexDirection='row' style={styles.vouchericon}>

                                    <View flexDirection='row'>
                                        <TouchableOpacity style={styles.viewicon} onPress={() => toggleModal(item)}>
                                            <AntDesign name='edit' color='#0aa00a' size={16} />
                                        </TouchableOpacity>

                                        <TouchableOpacity style={styles.dlticon} onPress={() => openModal(item.vehicle_id)}>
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
                                       handleDelete()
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
                            <Text style={styles.modalname}>{operationMode === 'add' ? 'Add Vehicle' : 'Update Vehicle'}</Text>
                        </View>
                        <View style={styles.stallscontent}>
                            <Text style={styles.vendorlabel}>Vehicle No. <Text style={{color: 'red'}}>*</Text></Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.vehicle_no}
                                onChangeText={val => setData({ ...data, vehicle_no: val })}
                            />
                            <Text style={styles.vendorlabel}>Owner name <Text style={{color: 'red'}}>*</Text> </Text>
                           
                             <SelectList
                                                            data={data1}
                                                            search={true}
                                                            placeholder="-- Select --"
                                                            searchPlaceholder="Search"
                                                            setSelected={(val) => {
                                                                setOwnerSelected(val);
                                                                setData(prev => ({
                                                                    ...prev,
                                                                    owner_id: val,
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
                                                                        key: data.owner_id,
                                                                        value: data.owner_name,
                                                                    }
                                                                    : undefined
                                                            }
                                                        />

                            <View style={styles.radioGroup}>
                                <View style={styles.radioButton}>
                                    <RadioButton
                                        value="Mytruck"
                                        status={
                                            selectedValue === 'Mytruck' ? 'checked' : 'unchecked'
                                        }
                                        onValueChange={val => setData({ ...data, status: val })}
                                        onPress={() => {
                                            setSelectedValue('Mytruck');
                                            setData({ ...data, status: 'Mytruck' });
                                        }}
                                        color="#2c3961"
                                    />
                                    <Text style={styles.radioLabel}>My truck</Text>
                                </View>

                                <View style={styles.radioButton}>
                                    <RadioButton
                                        value="Markettruck"
                                        status={
                                            selectedValue === 'Markettruck' ? 'checked' : 'unchecked'
                                        }
                                        onPress={() => {
                                            setSelectedValue('Markettruck');
                                            setData({ ...data, status: '0' });
                                        }}
                                        color="#2c3961"
                                    />
                                    <Text style={styles.radioLabel}>Market truck</Text>
                                </View>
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
                            <Text style={styles.registervendor}>add vehicle master</Text>
                        </View>
                    </TouchableOpacity>
                    {/* <Text style={styles.registervendor}>₹ 65765656.99</Text> */}
                </LinearGradient>

            </View>
        </View >
    );
};

export default VehicleMaster;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#efefef',
        //borderWidth: 1,
        //backgroundColor: "whitesmoke",
        //borderColor: "#9f1353",
        // height: "100%",
    },
    footer: {
        // flex: 2,
        // borderWidth: 1,
        //borderColor: "gray",
        // backgroundColor: "whitesmoke",
        // margin: 10,
        // borderTopLeftRadius: 30,
        // borderTopRightRadius: 30,
        // padding: 10,
        // paddingBottom: '45%',
        // paddingVertical: 10,
        paddingBottom:100,
    },

    vehicleuser: {
        backgroundColor: 'white',
        // padding: 12,
        marginBottom: 8,
        margin: 10,
        width: '95%',
        borderRadius: 10,
        // borderWidth: 1,
        // borderColor: "#b21c60",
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
        textTransform: 'uppercase',
    },
    voucherno: {
        fontSize: 15,
        color: '#808080f5',
        textTransform: 'capitalize',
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
        color: '#05a981',
        borderWidth: 1,
        borderColor: "#05a981",
        // backgroundColor: '#05a981',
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
        backgroundColor: '#2c3961',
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
        textTransform: 'uppercase'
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
});
