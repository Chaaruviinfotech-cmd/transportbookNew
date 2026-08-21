import React, { useState } from 'react';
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
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
import { AddPartyName, AddTranspoterName, DeletePartyEntry, DeleteTranspoter, GetCityName, GetPartyName, GetTranspoterName, PartyMasterList, TransportMasterList, UpdateParty, UpdateTranspoter } from '../utils/api';
import { SelectList } from 'react-native-dropdown-select-list';

const TranspoterMaster = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    const [isModalVisible, setModalVisible] = useState(false);
    const [operationMode, setOperationMode] = useState('add'); // 'add' or 'update'
    const [currentPartyid, setPartyid] = useState(null);
    const [ToPlaceSelected, setToSelected] = React.useState("");


    // modal for delete user
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    const [data, setData] = useState({
        transpoter_name: '',
        owner_name:'',
        mobile_no: '',
        alertnative_no:'',
        placeid:'',
        user_id: user_id,
    });

    const { mutate: addParty, isLoading: isAdding } = useMutation({
        mutationFn: AddTranspoterName,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);

                queryClient.invalidateQueries('TransportMasterList');
                queryClient.invalidateQueries(GetTranspoterName);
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

    const { mutate: updatePartyName, isLoading: isUpdating } = useMutation({
        mutationFn: UpdateTranspoter,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                queryClient.invalidateQueries('TransportMasterList');
                queryClient.invalidateQueries(GetTranspoterName);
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

    const { mutate: deleteParty, isLoading: isDeleting } = useMutation({
        mutationFn: DeleteTranspoter,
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
                queryClient.invalidateQueries('TransportMasterList');
                queryClient.invalidateQueries(GetTranspoterName);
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
        if (operationMode === 'add') {
            addParty({
                transpoter_name: data.transpoter_name,
                owner_name:data.owner_name,
                mobile_no: data.mobile_no,
                alertnative_no:data.alertnative_no,
                placeid:data.placeid,
                user_id: user_id,
            });
        } else if (operationMode === 'update') {
            updatePartyName({
                trans_id: currentPartyid,
                transpoter_name: data.transpoter_name,
                owner_name:data.owner_name,
                mobile_no: data.mobile_no,
                alertnative_no:data.alertnative_no,
                placeid: ToPlaceSelected,
                user_id: user_id,
            });
        }
    };

    const {
        data: selectowner,
        error: stateerrors,
        status: statestatuss,
    } = useQuery({
    queryKey:    ['TransportMasterList', user_id], 
     queryFn: TransportMasterList});

    const {
            data: selectcity,
            error: stateerrorc,
            status: statestatusc,
        } = useQuery({
         queryKey:   ['GetCityName'], 
         queryFn: GetCityName});

    if (statestatuss === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    const partydata = selectowner?.TransportMasterList?.data?.data || [];
    const citydata = selectcity?.GetCityName?.data?.data || [];

    const data3 = [...citydata].map(el => ({
        key: el.city_id,
        value: el.city_name,
    }));

    const toggleModal = (items = null) => {
        if (items) {
            setData({
                trans_id: items.trans_id,
                transpoter_name: items.transpoter_name,
                owner_name :items.owner_name,
                mobile_no: items.mobile,
                alertnative_no:items.mobile1,
                placeid:items.city_id,
                city_name:items.city_name,
                user_id: user_id,
            });
            setPartyid(items.trans_id); // Set the current city ID for updates
            setOperationMode('update');
        } else {
            setData({
                transpoter_name: '',
                mobile_no: '',
                user_id: user_id,
            });
            setOperationMode('add');
        }
        setModalVisible(!isModalVisible);
    };


    const openModal = (trans_id) => {
        setSelectedId(trans_id);
        setModalVisibled(true);
    };

    // queryClient.invalidateQueries('VehicleMasterList');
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
                                        <Text style={styles.stallname}>{item.transpoter_name}</Text>
                                        <Text style={styles.stallname}> Owner : {item.owner_name}</Text>
                                        <View flexDirection='row'>
                                        <Text style={styles.voucherno}> Mobile : {item.mobile} </Text>
                                            <TouchableOpacity onPress={() => item.mobile ? Linking.openURL(`tel:${item.mobile}`) : alert('No phone number available')}>
                                                <AntDesign name="phone" color="#0aa00a" size={16} />
                                            </TouchableOpacity>
                                        </View>
                                        <View flexDirection='row'>
                                            <Text style={styles.voucherno}> Alertnative No: {item.mobile1}</Text>
                                            <TouchableOpacity onPress={() => item.mobile1 ? Linking.openURL(`tel:${item.mobile1}`) : alert('No phone number available')}>
                                                <AntDesign name="phone" color="#0aa00a" size={16} />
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

                                        <TouchableOpacity style={styles.dlticon} onPress={() => openModal(item.trans_id)}>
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
                                        deleteParty({
                                            trans_id: selectedUserId, // Pass the ID here
                                        })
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
                            <Text style={styles.modalname}>{operationMode === 'add' ? 'Add  Transpoter' : 'Update Transpoter'}</Text>
                        </View>
                        <View style={styles.stallscontent}>
                            <Text style={styles.vendorlabel}>Transporter name</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.transpoter_name}
                                onChangeText={val => setData({ ...data, transpoter_name: val })}
                            />
                            <Text style={styles.vendorlabel}>Owner name</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.owner_name}
                                onChangeText={val => setData({ ...data, owner_name: val })}
                            />
                            <Text style={styles.vendorlabel}>mobile Number</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.mobile_no}
                                maxLength={10}
                                onChangeText={val => setData({ ...data, mobile_no: val })}
                            />
                            <Text style={styles.vendorlabel}>Alternative Mobil Number</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.alertnative_no}
                                maxLength={10}
                                onChangeText={val => setData({ ...data, alertnative_no: val })}
                            />
                            <Text style={styles.vendorlabel}>City</Text>
                            <SelectList
                                onSelect={() => setData({ ...data, placeid: ToPlaceSelected })}
                                style={styles.selectuser}
                                setSelected={setToSelected}
                                fontFamily='lato'
                                data={data3}
                                arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                search={true}
                                boxStyles={styles.selectuser} //override default styles
                                inputStyles={{ color: 'gray', fontSize: 15 }}
                                searchPlaceholder='Search'
                                placeholder='-- Select --'
                                dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                defaultOption={operationMode !== 'add' ? { key: data.placeid, value: data.city_name } : undefined}
                                onChange={val => setData({ ...data, placeid: val })}
                            />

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

export default TranspoterMaster;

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
        color:'gray'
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
