import React, { useEffect, useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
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
    AddOwnerMaster,
    DeleteOwnerMaster,
    UpdateOwnerMaster,
    VehicleOwnerDetails,
} from '../utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';

const VehicleOwnerMaster = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();
    const dispatch = useDispatch();

    const { user_id ,vehicleOwnerMasterList} = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
        vehicleOwnerMasterList: state?.auth?.vehicleOwnerMasterList || []
    }));


    const [isModalVisible, setModalVisible] = useState(false);
    const [operationMode, setOperationMode] = useState('add'); // 'add' or 'update'
    const [currentVehicleId, setcurrentVehicleId] = useState(null);


    // modal for delete user
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const[ownerdata,setOwnerData] = useState([]);
    const [isLoading, setLoading] = useState(false);

    const [data, setData] = useState({
        owner_name: '',
        mobile_number: '',
        user_id: user_id,
    });

    const { mutate: addOwner, isLoading: isAdding } = useMutation({
        mutationFn: AddOwnerMaster,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                queryClient.invalidateQueries('VehicleOwnerDetails');
            } else {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'error',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
            }
        }
    });

   const handeSubmit = () => {

    if(!data.owner_name || !data.mobile_number){
        SweetAlert.showAlertWithOptions({
            title: 'Please fill all the fields',
            style: 'error',
            confirmButtonTitle: 'OK',
            confirmButtonColor: '#000',
        });
        return;
    }
    const formdata = new FormData();
    formdata.append('owner_name', data.owner_name);
    formdata.append('mobile_number', data.mobile_number);
    formdata.append('user_id', user_id);

    let action;

    if (operationMode === 'add') {
        formdata.append('action', 'add_owner_master');
        action = AddOwnerMaster(formdata);
    } else if (operationMode === 'update') {
        formdata.append('owner_id', currentVehicleId);
             formdata.append('action', 'update_owner_master');
        action = UpdateOwnerMaster(formdata);
    }

    dispatch(action)
        .then((res) => {
            if (res.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: res.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });

                setModalVisible(false);
                dispatch(VehicleOwnerDetails(user_id))
            } else {
                SweetAlert.showAlertWithOptions({
                    title: res.data.msg,
                    style: 'error',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
            }
        })
        .catch((error) => {
            console.log(error);
        });
};

    const handledelete = () => {
        const formdata = new FormData();
        formdata.append('owner_id', selectedUserId);
        formdata.append('action', 'delete_owner_entry');
          console.log("delete formdata", formdata);
        dispatch(DeleteOwnerMaster(formdata))
            .then((res) => {
                if (res.data.success) {
                    SweetAlert.showAlertWithOptions(
                        {
                            title: res.data.msg,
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
                    dispatch(VehicleOwnerDetails(user_id))
                } else {
                    SweetAlert.showAlertWithOptions(
                        {
                            title: res.data.msg,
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
            })
            .catch((error) => {
                console.log(error);
            });
    }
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

    
   
    // const ownerdata = selectowner?.VehicleOwnerDetails?.data?.data || [];

    const toggleModal = (items = null) => {
        if (items) {
            setData({
                owner_id: items.owner_id,
                owner_name: items.owner_name,
                mobile_number: items.mobile_number,
                user_id: user_id,
            });
            setcurrentVehicleId(items.owner_id); // Set the current city ID for updates
            setOperationMode('update');
        } else {
            setData({
                owner_name: '',
                mobile_number: '',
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

    // queryClient.invalidateQueries('VehicleMasterList');
    console.log("vehicleOwnerMasterList", vehicleOwnerMasterList);
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />

            <View style={styles.footer}>
                <FlatList
                    keyExtractor={item => item.id}
                    data={vehicleOwnerMasterList}
                    renderItem={({ item }) => (
                        <View style={styles.vehicleuser}>
                            <View style={styles.mnguserdetails} flexDirection="row">
                                <View flexDirection='row' style={styles.reportview}>
                                    <LinearGradient
                                        colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                        <Feather name='truck' color='white' size={22} />
                                    </LinearGradient>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.stallname}>{item.owner_name}</Text>
                                        <Text style={styles.voucherno}>{item.mobile_number}</Text>

                                        {/* <Text style={styles.voucherno}>{item.v_type}/{item.v_name} - {item.meeter_reading}</Text> */}

                                    </View>
                                </View>

                                <View flexDirection='row' style={styles.vouchericon}>

                                    <View flexDirection='row'>
                                        <TouchableOpacity style={styles.viewicon} onPress={() => toggleModal(item)}>
                                            <AntDesign name='edit' color='#0aa00a' size={16} />
                                        </TouchableOpacity>

                                        <TouchableOpacity style={styles.dlticon} onPress={() => openModal(item.owner_id)}>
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
                            <Text style={styles.modalname}>{operationMode === 'add' ? 'Add Owner' : 'Update Owner'}</Text>
                        </View>
                        <View style={styles.stallscontent}>
                            <Text style={styles.vendorlabel}>Owner name</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholder="Enter owner name"
                                placeholderTextColor="gray"
                                value={data.owner_name}
                                onChangeText={val => setData({ ...data, owner_name: val })}
                            />
                            <Text style={styles.vendorlabel}>Owner Number</Text>
                            <TextInput
                                style={styles.userinput}
                                 placeholder="Enter  Mobile Number"
                                placeholderTextColor="gray"
                                value={data.mobile_number}
                                maxLength={10}
                                onChangeText={val => setData({ ...data, mobile_number: val })}
                            />

                            <View flexDirection='row' style={styles.vehiclebtn}>
                                <TouchableOpacity style={styles.addheadbtn} onPress={handeSubmit}>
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
                            <Text style={styles.registervendor}>add Owner master</Text>
                        </View>
                    </TouchableOpacity>
                    {/* <Text style={styles.registervendor}>₹ 65765656.99</Text> */}
                </LinearGradient>

            </View>
        </View >
    );
};

export default VehicleOwnerMaster;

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
        paddingBottom: 100,
        // paddingVertical: 10,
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
        textTransform: 'capitalize',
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
});
