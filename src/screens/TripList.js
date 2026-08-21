import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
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

import { useNavigation } from '@react-navigation/core';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
 import TripEntry from './TripEntry';
import { deleteTrip, TripLists } from '../utils/api';
import TripDetails from './TripDetails';
import { useSelector } from 'react-redux';
// import UpdateTripEntry from './UpdateTripEntry';
import TripFilter from './TripFilter';

const TripList = () => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();
     const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    // Function to format date as 'YYYY-MM-DD'
    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [data, setData] = React.useState({
        todate: todatedate,
        supplier_id: '',
        search: '',
    });

    // modal for delete trip
    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);

    const openModal = (tripid) => {
        setSelectedId(tripid);
        setModalVisibled(true);
    };

    // open filter modal
    const [modalVisible, setModalVisible] = useState(false);

    const openFilterModal = () => {
        setModalVisible(true);
    };

    const closeFilterModal = () => {
        setModalVisible(false);
    };

    const { mutate, isLoading } = useMutation({
        mutationFn: deleteTrip,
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
                queryClient.invalidateQueries('TripLists');
                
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

    // state for selected filter
    const [selectedFilters, setSelectedFilters] = useState([]);

    const onApplyFilter = (filters) => {
        setSelectedFilters(filters); // Set selected filters to state
    };

    const [filters, setFilters] = useState({
        vehicle_id: [],
        party_id: [],
        status: [],
        fromdate: todatedate,
        todate: todatedate,
    });
    // console.log(fromdate);
    // console.log(todate);

    const handleApplyFilter = (newFilters) => {
        setFilters(newFilters); // Update filters state
    };

    // Destructure the filters for easier use in API call
    const { vehicle_id, party_id, status, fromdate, todate } = filters;
console.log("filters", user_id);

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
        
    } = useQuery({
    queryKey:['TripLists', fromdate, todate, vehicle_id, party_id, status,user_id], 
     queryFn: TripLists});

    if (statestatus === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    let tripdata = selectdata?.TripLists?.data?.data || [];
    queryClient.invalidateQueries('TripLists');

    if (data.search != '') {
        tripdata = tripdata.filter(el => {
            if (!el.vehi_no) {
                return false;
            }

            return el.vehi_no.toLowerCase().indexOf(data.search.toLowerCase()) >= 0;
        });
    }

    tripdata = tripdata.sort((a, b) => {
        const dateA = new Date(a.load_date.split('-').reverse().join('-')); // Convert 'DD-MM-YYYY' to 'YYYY-MM-DD'
        const dateB = new Date(b.load_date.split('-').reverse().join('-'));
        return dateB - dateA; // Sort in descending order (latest date first)
    });

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />
            <View style={styles.payfilter}>
                <View style={styles.takeorderone} flexDirection="row">
                    <View style={styles.datefilter} flexDirection="row">
                        <AntDesign name='search1' color="gray" size={15} />
                        <TextInput
                            placeholder="Search Vehicle No ..."
                            onChangeText={val => setData({ ...data, search: val })}
                            placeholderTextColor="gray"
                        />
                    </View>
                    <TouchableOpacity onPress={openFilterModal} style={styles.filterbtn}>
                        <View style={styles.datefilter} flexDirection='row'>
                            <AntDesign name='filter' color="gray" size={15} />
                            <Text style={{color:'gray'}}>Filter</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={{ backgroundColor: 'gray' }}>
                {/* <TouchableOpacity onPress={openFilterModal}>
                    <Text>Open Filter</Text>
                </TouchableOpacity> */}
                <TripFilter
                    isVisible={modalVisible}
                    onClose={closeFilterModal}
                    onApplyFilter={handleApplyFilter} // This is the key part
                />
            </View>
            <View style={styles.footer}>
                <FlatList
                    keyExtractor={item => item.id}
                    data={tripdata}
                    renderItem={({ item, index }) => (
                        <View style={styles.tripview} key={index}>
                            <View flexDirection='row' style={styles.childview}>
                                <LinearGradient
                                    colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                    <EvilIcons name='location' color='white' size={28} />
                                </LinearGradient>
                                <Text style={styles.placename}>{item.from_place} ({item.load_date})</Text>
                            </View>
                            <TouchableOpacity onPress={() => {
                                navigation.navigate('TripDetails', {
                                    trip_id: item.trip_id,
                                    vehicle_no: item.vehi_no,
                                    drivername: item.drivername,
                                    from_place: item.from_place,
                                    load_date: item.load_date,
                                    to_place: item.to_place,
                                    unload_date: item.unload_date,
                                    consignee_party: item.consignee_party,
                                    frieght_amt: item.frieght_amt,
                                    net_amount: item.net_amount,
                                    tot_cd_amt: item.tot_cd_amt,
                                    consigneeid: item.consigneeid,
                                });
                            }}>
                                <View flexDirection='row' style={styles.sss}>
                                    <View style={styles.tripuser}>
                                        <View style={styles.mnguserdetails} flexDirection="row">
                                            <View flexDirection='row' style={styles.reportview}>

                                                <View style={styles.reportmargin}>
                                                    <Text style={styles.truckno}>#{item.trip_no} - {item.vehi_no}</Text>
                                                    <Text style={styles.voucherno}>{item.consignee_party}</Text>
                                                    <Text style={styles.voucherno}>Transporter : {item.transporter_name}</Text>
                                                </View>
                                            </View>

                                            <View style={styles.tripdate}>
                                                <Text style={styles.active}>₹ {item.net_amount}</Text>
                                            </View>

                                        </View>

                                        <View style={styles.stallscontent}>
                                            <View flexDirection='row' style={styles.vouchericon}>
                                                {item.trip_status == '0' ? (
                                                    <View flexDirection='row' style={styles.paydir}>
                                                        <Text
                                                            style={styles.vtext}>
                                                            trip started
                                                        </Text>
                                                    </View>
                                                ) : (<Text
                                                    style={styles.tripcomplete}>
                                                    trip completed
                                                </Text>)}
                                                <View flexDirection='row'>
                                                    <TouchableOpacity style={styles.editicon} onPress={() => navigation.navigate('UpdateTripEntry', { citem: item })}
                                                    >
                                                        <AntDesign name='edit' color='#2c3961' size={16} />
                                                    </TouchableOpacity>
                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            navigation.navigate('TripDetails', {
                                                                trip_id: item.trip_id,
                                                                vehicle_no: item.vehi_no,
                                                                drivername: item.drivername,
                                                                from_place: item.from_place,
                                                                load_date: item.load_date,
                                                                to_place: item.to_place,
                                                                unload_date: item.unload_date,
                                                                consignee_party: item.consignee_party,
                                                                frieght_amt: item.frieght_amt,
                                                                net_amount: item.net_amount,
                                                                tot_cd_amt: item.tot_cd_amt,
                                                            });
                                                        }}
                                                        style={styles.viewicon}>
                                                        <AntDesign name='eyeo' color='#0aa00a' size={16} />
                                                    </TouchableOpacity>

                                                    <TouchableOpacity style={styles.dlticon} onPress={() => openModal(item.trip_id)}>
                                                        <AntDesign name='delete' color='red' size={16} />
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                            <View flexDirection='row' style={styles.childview}>
                                <LinearGradient
                                    colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                    <EvilIcons name='location' color='white' size={28} />
                                </LinearGradient>
                                <Text style={styles.placename}>{item.to_place} ({item.unload_date}) </Text>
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
                                    <TouchableOpacity style={styles.headcancel}
                                        onPress={() =>
                                            mutate({
                                                trip_id: selectedUserId, // Pass the ID here
                                            })
                                        }
                                    >
                                        <Text style={styles.canceltext}>ok</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibled(false)}>
                                        <Text style={styles.canceltext}>cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
            </View>

            <View style={styles.createtripbtn}>
                <View
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('TripEntry')}
                    >
                        <View flexDirection='row' style={styles.moneyt}>

                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />

                            <Text style={styles.registervendor}>add trip</Text>
                        </View>
                    </TouchableOpacity>

                </View>
            </View>
        </View >
    );
};

export default TripList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#efefef',
    },
    payfilter: {
        backgroundColor: '#2c3961',
        padding: 10,
    },
    takeorderone: {
        // marginBottom: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    datefilter: {
        paddingLeft: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'whitesmoke',
        borderRadius: 10,
        width: '49%',
        height: 50,
        textAlign: 'center',
    },
    filterbtn: {
        backgroundColor: 'whitesmoke',
        borderRadius: 10,
        width: '49%',
        height: 50,
    },
    orderimg: {
        width: 25,
        height: 25,
    },
    footer: {
        paddingBottom: '30%',
        // paddingVertical: 10,
        // paddingBottom:100,
    },
    tripview: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#afaaaac2'
    },
    tripuser: {
        backgroundColor: 'white',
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
        backgroundColor: '#2c3961',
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
    tripmap: {
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: "#dedbdb"
    },
    tripplace: {
        fontSize: 15,
        textTransform: 'capitalize',
        color: 'gray'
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
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    tripcomplete: {
        fontSize: 14,
        color: '#007459',
        textTransform: 'capitalize',
        // fontWeight: 'bold',
        borderWidth: 1,
        borderColor: '#007459',
        borderRadius: 10,
        padding: 2,
        paddingLeft: 8,
        paddingRight: 8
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
        borderColor: '#2c3961'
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
    tripdate: {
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
        color: '#2c3961',
        // backgroundColor: '#393939',
        textTransform: 'capitalize',
        borderWidth: 1,
        borderColor: '#dedbdb'
    },

    cardimg: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        width: 40,
        height: 40
    },
    reportmargin: {
        marginLeft: 5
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
    headcancel: {
        width: '48%',
        backgroundColor: '#222222',
        borderRadius: 40,
        padding: 10,
    },
    addheadbtn: {
        width: '48%',
        backgroundColor: '#9a0707',
        borderRadius: 40,
        padding: 10,
    },
    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    sss: {
        borderLeftWidth: 1,
        marginLeft: 20,
    },
    childview: {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
    },
    placename: {
        fontSize: 15,
        color: 'gray',
        marginLeft: 10,
        textTransform: 'capitalize'
    }
});
