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
    TextInput,
    Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Modal from 'react-native-modal';
import { useNavigation, useRoute } from '@react-navigation/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import PartiesDetails from './PartiesDetails';
import { AddPartyName, PartyMasterList, UpdateParty } from '../utils/api';
import SweetAlert from 'react-native-sweet-alert';
import { useSelector } from 'react-redux';
// import InvoiceCreate from './InvoiceCreate';

const { width } = Dimensions.get('window');
const PartyKhata = () => {
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));
    const route = useRoute();
    const { source } = route.params || {};
    const [data, setData] = useState({
        party_name: '',
        mobile_no: '',
        user_id: user_id,
        search: '',
    });

    const [isModalVisible, setModalVisible] = useState(false);
    const [operationMode, setOperationMode] = useState('add'); // 'add' or 'update'
    const [currentPartyid, setPartyid] = useState(null);
    const [partylist, setPartyList] = useState([]);
const [totbal, setTotbal] = useState({});
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

    const { mutate: addParty, isLoading: isAdding } = useMutation({
        mutationFn:AddPartyName,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                queryClient.invalidateQueries('PartyMasterList');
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
        mutationFn: UpdateParty,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                queryClient.invalidateQueries('PartyMasterList');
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

    const registerationdata = () => {
        if (operationMode === 'add') {
            addParty({
                party_name: data.party_name,
                mobile_no: data.mobile_no,
                user_id: user_id,
            });
        } else if (operationMode === 'update') {
            updatePartyName({
                supplier_id: currentPartyid,
                party_name: data.party_name,
                mobile_no: data.mobile_no,
                user_id: user_id,
            });
        }
    };


    const toggleModal = (items = null) => {
        if (items) {
            setData({
                supplier_id: items.supplier_id,
                party_name: items.party_name,
                mobile_no: items.mobile_no,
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

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery({
    // queryKey:  ['PartyMasterList',user_id], 
    // queryFn: PartyMasterList});

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await PartyMasterList(user_id);

      const data = res?.data || [];
      const total = res?.data1?.[0] || {};

      setPartyList(data);
      setTotbal(total);

    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  if (user_id) {
    fetchData();
  }
}, [user_id]);


    // if (statestatus === 'loading') {
    //     return (
    //         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //             <Text>Loading ....</Text>
    //         </View>
    //     );
    // }
    // let partylist = selectdata?.PartyMasterList?.data?.data || [];
    // const totbal = selectdata?.PartyMasterList?.data?.data1[0] || [];

    // console.log('partylist----->>>', partylist);

    

        const searchText = data?.search?.toLowerCase().trim() || '';
        const filteredPartyList = searchText
            ? (partylist || []).filter(el =>
                el?.party_name?.toLowerCase().includes(searchText)
            )
            : partylist; 
            
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="light-content" />
            <View style={styles.payfilter}>
                <View style={styles.takeorderone}>
                    <View>
                        <Text style={styles.balanceText}>total party Balance</Text>
                        <Text style={styles.balanceAmount}>₹ {totbal.tot_amt}</Text>
                    </View>
                    <TouchableOpacity>
                        <LinearGradient colors={['#21dba3', '#222222']} style={styles.pdfview}>
                            <Text style={styles.pdfText}><AntDesign name='pdffile1' color='white' size={15} /> View report</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
                <TextInput
                    style={styles.searchinput}
                    placeholder="Search By Party Name..."
                    onChangeText={val => setData({ ...data, search: val })}
                    placeholderTextColor="black"
                />
            </View>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.footer}>
                    {filteredPartyList.map((item, index) => {

                        if (source != 'DigitalInvoice') {
                            return (
                                <View style={styles.tripuser} key={index}>

                                    <TouchableOpacity
                                        onPress={() => {
                                            navigation.navigate('PartiesDetails', {
                                                consigneeid: item.supplier_id,
                                                party_name: item.party_name,
                                                party_tot_amt: item.partyamt,
                                            });
                                        }}
                                    >
                                        {/* <Text>{item?.party_name || 'Unnamed Party'}</Text> */}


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
                                                    <Text style={styles.truckno}>{item.party_name}</Text>
                                                    <Text style={styles.voucherno}>₹ {item.partyamt}</Text>
                                                </View>
                                            </View>
                                            <View style={styles.active} onPress={() => toggleModal(item)}>
                                                <AntDesign name='right' size={18} color='#2c3961' />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            )

                        } else {
                            return (
                                <View style={styles.tripuser} key={index}>

                                    <TouchableOpacity
                                        onPress={() => {
                                            navigation.navigate('InvoiceCreate', {
                                                consigneeid: item.supplier_id,
                                                party_name: item.party_name,
                                                party_tot_amt: item.partyamt,
                                            });
                                        }}
                                    >
                                        {/* <Text>{item?.party_name || 'Unnamed Party'}</Text> */}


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
                                                    <Text style={styles.truckno}>{item.party_name}</Text>
                                                    <Text style={styles.voucherno}>₹ {item.partyamt}</Text>
                                                </View>
                                            </View>
                                            <View style={styles.active} onPress={() => toggleModal(item)}>
                                                <AntDesign name='right' size={18} color='#2c3961' />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            )

                        };
                    })}
                </View>
            </ScrollView>
            <View>
                <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                    <View style={styles.modalView}>
                        <View style={styles.modaldetails} flexDirection="row">
                            <Text style={styles.modalname}>{operationMode === 'add' ? 'Add Party' : 'Update Party'}</Text>
                        </View>
                        <View style={styles.partycontent}>
                            <Text style={styles.vendorlabel}>Party name</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.party_name}
                                onChangeText={val => setData({ ...data, party_name: val })}
                            />
                            <Text style={styles.vendorlabel}>mobile Number</Text>
                            <TextInput
                                style={styles.userinput}
                                placeholderTextColor="gray"
                                value={data.mobile_no}
                                maxLength={10}
                                onChangeText={val => setData({ ...data, mobile_no: val })}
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
            <View style={styles.createtripbtn}>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn}
                >
                    <TouchableOpacity
                        onPress={() => toggleModal()} // Example navigation
                    >
                        <View style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} style={styles.plusIcon} />
                            <Text style={styles.registervendor}>Add party</Text>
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
    searchinput: {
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
        paddingBottom: 100,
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
        width: 28,
        height: 28,
    },
    reportmargin: {
        marginLeft: 5,
    },
    truckno: {
        fontWeight: 'bold',
        fontSize: 14,
        color: '#4a4a4a',
        textTransform: 'uppercase',
    },
    voucherno: {
        fontSize: 14,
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
        textTransform: 'capitalize'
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
    // ----- add and update modal ----- //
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
    vtext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
        fontWeight: 'bold'
    },

    partycontent: {
        //backgroundColor: '#e9e7e7',
        paddingTop: 6,
        padding: 12,
        borderRadius: 5,
        // display: 'flex',
        // alignItems: 'center',
    },
    vehiclebtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4
    },
});

export default PartyKhata;
