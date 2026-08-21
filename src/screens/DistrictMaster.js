import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
    ScrollView,
    FlatList,
    TextInput
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import * as Animatable from 'react-native-animatable';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    AddDistrictMaster,
    DeleteDistrictMaster,
    GetDistrictList,
    GetStateName,
    UpdateDistrictMaster,
} from '../utils/api';

import { useNavigation } from '@react-navigation/core';
import Modal from 'react-native-modal';
import { SelectList } from 'react-native-dropdown-select-list';
import SweetAlert from 'react-native-sweet-alert';

const DistrictMaster = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();

    const [placeselected, setplaceSelected] = useState("");
    const [isModalVisible, setModalVisible] = useState(false);
    const [operationMode, setOperationMode] = useState('add'); // 'add' or 'update'
    const [currentDistrictID, setStateId] = useState(null);

    // modal for delete user
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    const [data, setData] = useState({
        state_id: '',
        district_name: '',
    });

    const { mutate: addDistrict, isLoading: isAdding } = useMutation({
        mutationFn: AddDistrictMaster,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                queryClient.invalidateQueries('GetDistrictList');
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

    const { mutate: updateDistrict, isLoading: isUpdating } = useMutation({
          mutationFn: UpdateDistrictMaster,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                queryClient.invalidateQueries('GetDistrictList');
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

    const { mutate: deleteDistrict, isLoading: isDeleting } = useMutation({
        mutationFn: DeleteDistrictMaster,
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
                queryClient.invalidateQueries('GetDistrictList');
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
            addDistrict({
                district_name: data.district_name,
                state_id: data.state_id,
            });
        } else if (operationMode === 'update') {
            updateDistrict({
                district_id: currentDistrictID,
                district_name: data.district_name,
                state_id: data.state_id,
            });
        }
    };

    const {
        data: selectstate,
        status: statestatuss,
    } = useQuery({
     queryKey:   ['GetStateName'], 
     queryFn: GetStateName});

    const {
        data: selectdis,
        status: statestatusd,
    } = useQuery({
    queryKey:    ['GetDistrictList'], 
     queryFn:     GetDistrictList});
     
    if (statestatuss === 'loading' && statestatusd === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }

    const statemaster = selectstate?.GetStateName?.data?.data || [];
    const disdata = selectdis?.GetDistrictList?.data?.data || [];

    const data1 = [...statemaster].map(el => ({
        key: el.state_id,
        value: el.state_name,
    }));

    const toggleModal = (disid = null) => {
        if (disid) {
            setData({
                district_name: disid.district_name,
                state_id: disid.state_id,
            });
            setStateId(disid.district_id); // Set the current city ID for updates
            setOperationMode('update');
        } else {
            setData({
                district_name: '',
                state_id: '',
            });
            setOperationMode('add');
        }
        setModalVisible(!isModalVisible);
    };

    const keyExtractor = (item, index) => item.id ? item.id.toString() : `item-${index}`;

    const openModal = (disid) => {
        setSelectedId(disid);
        setModalVisibled(true);
    };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />

            <View style={styles.footer}>
                <FlatList
                    keyExtractor={keyExtractor}
                    data={disdata}
                    renderItem={({ item }) => (
                        <View style={styles.districtuser}>
                            <View style={styles.mnguserdetails} flexDirection="row">
                                <View flexDirection='row' style={styles.reportview}>
                                    <LinearGradient
                                        colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                        <Image
                                            style={{ width: 40, height: 40 }}
                                            source={require('../../assets/Images/map.png')}
                                        />
                                    </LinearGradient>
                                    <View style={styles.reportmargin}>
                                        <Text style={styles.textname}>{item.district_name}</Text>
                                        <Text style={styles.voucherno}>{item.statename}</Text>
                                    </View>
                                </View>

                                <View style={styles.vendorstatus} flexDirection='row'>
                                    <TouchableOpacity onPress={() => toggleModal(item)} style={styles.viewicon}>
                                        <AntDesign name='edit' color='#0aa00a' size={16} />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.dlticon}
                                        onPress={() => openModal(item.district_id)}
                                    >
                                        <AntDesign name='delete' color='red' size={16} />
                                    </TouchableOpacity>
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

                                <View flexDirection='row' style={styles.projectbtn}>
                                    <TouchableOpacity style={styles.headcancel} onPress={() =>
                                        deleteDistrict({
                                            district_id: selectedUserId, // Pass the ID here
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
                            <Text style={styles.modalname}>{operationMode === 'add' ? 'Add District' : 'Update District'}</Text>
                        </View>
                        <View style={styles.stallscontent}>

                            <Text style={styles.vendorlabel}>Select State</Text>
                            <SelectList
                                onSelect={() => setData({ ...data, state_id: placeselected })}
                                style={styles.selectuser}
                                setSelected={setplaceSelected}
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
                                onChange={val => setData({ ...data, state_id: val })}
                            />
                            <Text style={styles.vendorlabel}>District Name</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.district_name}
                                onChangeText={val => setData({ ...data, district_name: val })}
                            />
                            <View flexDirection='row' style={styles.vouchericon}>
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
                <LinearGradient colors={['#2c3961', '#2c3961']} style={styles.vendorbtn}>
                    <TouchableOpacity onPress={() => toggleModal()}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <View style={styles.toticon}>
                                <AntDesign name='plus' color='#2c3961' size={18} />
                            </View>
                            <Text style={styles.projectaddbtn}>Add District</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View>
    );
};

export default DistrictMaster;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#efefef',
        // height: "100%",
    },
    footer: {
        // flex: 2,
        // borderWidth: 1,
        paddingBottom:100,
    },

    districtuser: {
        backgroundColor: 'white',
        // padding: 12,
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
        // display: 'flex',
        // alignItems: 'center',
        // justifyContent: 'center',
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
        backgroundColor: '#fff',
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
    projectaddbtn: {
        color: '#fff',
        fontSize: 15,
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
        justifyContent: 'space-between',
        paddingTop: 4
    },
    vtext: {
        fontSize: 15,
        color: '#fff',
        textTransform: 'capitalize',
        fontWeight: 'bold',
        textAlign: 'center',
    },

    viewicon: {
        // backgroundColor: '#0fc70f8f',
        marginRight: 6,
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
    textname: {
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
        bottom: 8
    },
    cardimg: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        padding: 5,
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
    cancelimg: {
        width: 50,
        height: 50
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
    deletecontent: {
        fontWeight: 'bold',
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'center',
        marginBottom: 15
    },
    projectbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4
    },
});
