import React, { use, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput } from 'react-native';
import { TabView, SceneMap } from 'react-native-tab-view';
import { useNavigation, useRoute } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
import TripsRoute from './TripsRoute';
import PassbookRoute from './PassbookRoute';
import InvoicesRoute from './InvoicesRoute';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GetSupTrip, partydetails } from '../utils/api';

import TripFilter from './TripFilter';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';


import EvilIcons from 'react-native-vector-icons/EvilIcons';


import LinearGradient from 'react-native-linear-gradient';

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';
import TripEntry from './TripEntry';

import TripDetails from './TripDetails';
import Suppliers from './Suppliers';
import SupplierTrip from './SupplierTrip';



<TripsRoute />
const TripsRoute1 = ({ consigneeid, party_name, owner_id }) => {
    const navigation = useNavigation();

    const [data, setData] = React.useState({
        supplier_id: '',
        search: '',
    });
    //  alert(owner_id);

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [filters, setFilters] = useState({
        vehicle_id: [],
        party_id: [],
        status: [],
        fromdate: todatedate,
        todate: todatedate,
    });

    const handleApplyFilter = (newFilters) => {
        setFilters(newFilters); // Update filters state
    };

    // Destructure the filters for easier use in API call
    const { vehicle_id, party_id, status, fromdate, todate } = filters;

    // open filter modal
    const [modalVisible, setModalVisible] = useState(false);

    const openFilterModal = () => {
        setModalVisible(true);
    };

    const closeFilterModal = () => {
        setModalVisible(false);
    };

    const [tripdata, setTripData] = useState([]);
    const [loading, setLoading] = useState('true');

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetSupTrip', owner_id], GetSupTrip);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await GetSupTrip(owner_id);
                const data = response?.data?.data || [];
                setTripData(data);
                setLoading('false');
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading('false');
            }
        }
    }, [owner_id]);



    if (loading === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // let tripdata = selectdata?.GetSupTrip?.data?.data || [];


    if (data.search != '') {
        tripdata = tripdata.filter(el => {
            if (!el.vehi_no) {
                return false;
            }

            return el.vehi_no.toLowerCase().indexOf(data.search.toLowerCase()) >= 0;
        });
    }

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View style={styles.payfilter}>
                <View style={styles.takeorderone} flexDirection="row">
                    <View style={styles.datefilter} flexDirection="row">
                        <AntDesign name='search1' color="gray" size={15} />
                        <TextInput
                            placeholder="Search For Trips..."
                            onChangeText={val => setData({ ...data, search: val })}
                            placeholderTextColor="gray"
                        />
                    </View>
                    <TouchableOpacity onPress={openFilterModal} style={styles.filterbtn}>
                        <View style={styles.tripfilter} flexDirection='row'>
                            <AntDesign name='filter' color="gray" size={15} />
                            <Text>Filter</Text>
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
            {tripdata == '' ? (
                <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: 150 }}>
                    <FontAwesome5 name='route' color='#00a276' size={35} />
                    <Text style={{ color: '#000', fontSize: 15, textTransform: 'capitalize', fontWeight: 'bold', marginTop: 10 }}>no trips added yet</Text>
                </View>
            ) : (
                <FlatList
                    keyExtractor={item => item.id}
                    data={tripdata}
                    renderItem={({ item, index }) => (
                        <View style={styles.tripview} key={index} >
                            <View flexDirection='row' style={styles.childview}>
                                <LinearGradient
                                    colors={['#21dba3', '#222222']} style={styles.cardimg}>
                                    <EvilIcons name='location' color='white' size={28} />
                                </LinearGradient>
                                <Text style={styles.placename}> {item.from_place} ({item.load_date})</Text>
                                <Text style={styles.placename}></Text>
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
                                    consigneeid: consigneeid,
                                    owner_id: owner_id,
                                });
                            }}>
                                <View flexDirection='row' style={styles.sss}>
                                    <View style={styles.tripuser}>
                                        <View style={styles.mnguserdetails} flexDirection="row">
                                            <View flexDirection='row' style={styles.reportview}>

                                                <View style={styles.reportmargin}>
                                                    <Text style={styles.truckno}>#{item.trip_no} - {item.vehi_no}</Text>
                                                    <Text style={styles.voucherno}>{item.consignee_party}</Text>
                                                </View>
                                            </View>

                                            <View style={styles.tripdate}>
                                                <Text style={styles.active}>₹{item.net_amount}</Text>
                                                <Text > {item.load_date}</Text>
                                            </View>

                                        </View>

                                        <View style={styles.stallscontent}>
                                            <View flexDirection='row' style={styles.vouchericon}>
                                                {item.trip_status == '0' ? (
                                                    <View flexDirection='row' style={styles.paydir}>
                                                        <Text
                                                            style={styles.vtext}>
                                                            trip started {item.trip_id}
                                                        </Text>
                                                    </View>
                                                ) : (
                                                    <Text
                                                        style={styles.tripcomplete}>
                                                        trip completed
                                                    </Text>
                                                )}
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
                                <Text style={styles.placename}>{item.to_place} ({item.unload_date})</Text>
                            </View>
                        </View>
                    )}
                />
            )}
            <View style={styles.createtripbtn} flexDirection='row'>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate('SupplierTrip', {
                        consigneeid: consigneeid,
                        party_name: party_name,
                        owner_id: owner_id,
                        source: "InsideOwner",
                    })}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add trip</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#21dba3', '#222222']}
                    style={styles.vendorbtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add payment</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

            </View>
        </View >
    );
};

const CustomTabBar = (props) => {
    const navigation = useNavigation();
    const backgroundColors = ['#00a276', '#ff5722', '#3f51b5']; // Colors for each tab
    const route = useRoute(); // Get the route object
    const { party_name, party_tot_amt, owner_id, owner_name } = route.params || {};
    // alert(owner_id);

    return (
        <View>
            <View style={styles.topview} flexDirection='row'>
                <View flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate('Suppliers')}>
                        <AntDesign name='arrowleft' color='white' size={22} marginRight={15} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>{owner_name}</Text>
                </View>
                <Text style={styles.partyamt}>₹ 100</Text>
            </View>
            <View style={styles.tabBarContainer}>
                {props.navigationState.routes.map((route, i) => (
                    <TouchableOpacity
                        key={route.key}
                        onPress={() => props.jumpTo(route.key)}
                        style={[
                            styles.tabBarItem,
                            {
                                backgroundColor:
                                    props.navigationState.index === i
                                        ? backgroundColors[i]
                                        : 'transparent'
                            }
                        ]}
                    >
                        <Text
                            style={[
                                styles.tabBarLabel,
                                {
                                    color: props.navigationState.index === i ? '#fff' : '#000'
                                }
                            ]}
                        >
                            {route.title}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};


const PartiesDetails = () => {

    const route = useRoute();
    const [params, setParams] = useState(route.params);

    useEffect(() => {
        // If params change (or become undefined), update state
        if (route.params) {
            setParams(route.params);
        }
    }, [route.params]);

    const { consigneeid, owner_name, party_tot_amt, owner_id, party_name } = params || {};
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'trips', title: 'Trips ' },
        { key: 'passbook', title: 'Passbook' },

    ]);
    // alert(owner_id);

    const renderScene = SceneMap({
        trips: () => <TripsRoute1 owner_id={owner_id} owner_name={owner_name} />,
        passbook: () => <PassbookRoute consigneeid={consigneeid} party_name={party_name} />,
        invoices: () => <InvoicesRoute consigneeid={consigneeid} party_name={party_name} party_tot_amt={party_tot_amt} />
    });

    return (
        <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: 300 }}
            renderTabBar={(props) => (
                <CustomTabBar {...props} owner_name={owner_name} /> // Pass owner_name here
            )}
        />
    );
}

export default PartiesDetails;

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
    topview: {
        width: '100%',
        backgroundColor: '#2c3961',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        // margin: 10
    },
    toptext: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        width: '70%'
    },
    partyamt: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        width: '24%',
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

    },
    trucknumber: {
        textTransform: 'uppercase',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 15
    },
    cardimg: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        padding: 12,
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
        textTransform: 'capitalize',
        borderWidth: 1,
        borderColor: '#dedbdb'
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
    stallscontent: {
        paddingTop: 5,
        borderRadius: 5,
        display: 'flex',
        justifyContent: 'space-between',
    },
    editicon: {
        borderRadius: 5,
        padding: 4,
        borderWidth: 1,
        borderColor: '#2c3961'
    },
    datecolor: {
        color: 'gray',
    },
    viewinvoice: {
        borderWidth: 1,
        borderColor: '#bcbbbb',
        borderRadius: 5,
        padding: 10,
        marginTop: 8,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    invoicecard: {
        backgroundColor: 'white'
    },
    overduetext: {
        color: '#f5275a',
    },
    overduebtn: {
        color: '#f5275a',
        backgroundColor: '#f1d5e1',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5
    },
    invoiceamt: {
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 14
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
    vendorbtn: {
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
    container: {
        flex: 1,
        backgroundColor: '#efefef',
    },
    payfilter: {
        // backgroundColor: '#2c3961',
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
        backgroundColor: 'white',
        borderRadius: 10,
        width: '49%',
        height: 50,
        textAlign: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    tripfilter: {
        paddingLeft: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        width: '100%',
        height: 50,
        textAlign: 'center',
    },
    orderimg: {
        width: 25,
        height: 25,
    },
    filterbtn: {
        backgroundColor: 'white',
        borderRadius: 10,
        width: '49%',
        height: 50,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    footer: {
        // paddingBottom: '45%',
        // paddingVertical: 10,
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
        backgroundColor: '#f2704c',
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
    },
});

