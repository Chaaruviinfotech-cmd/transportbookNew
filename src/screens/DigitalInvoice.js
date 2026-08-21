import React, { use, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { useNavigation } from '@react-navigation/core';
import LinearGradient from 'react-native-linear-gradient';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PartyInvoice from './PartyInvoice';
import PartyKhata from './PartyKhata';
import TripDetails from './TripDetails';
import { GetDigitalInvData, GetDigPaidInvData, GetDigUnPaidInvData } from '../utils/api';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import DigitalInvView from './DigitalInvView';
import { useSelector } from 'react-redux';

const AllInvoicesRoute = () => {
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    const[invoice_data, setInvoiceData] = useState([]);
   
    const [loading, setLoading] = useState(false);

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetDigitalInvData'], GetDigitalInvData);

    useEffect(() => {
        const fetchData = async () => {
            try{
                setLoading(true);
                const response = await GetDigitalInvData(user_id);
                const data = response?.data?.data || [];
                setInvoiceData(data);
            }
            catch(error){
                console.error('Error fetching invoice data:', error);
            }
            finally{
                setLoading(false);
            }
           
}
 if (user_id) {
        fetchData(); // ✅ correct place
    }
},[user_id]);
   

if (loading === 'true') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // const invoice_data = selectdata?.GetDigitalInvData?.data?.data || [];
    // queryClient.invalidateQueries('GetPartyInvoiceList');

       const processedData = invoice_data.map((item) => {
        const formattedInvDate = new Date(item.invoice_date.split('-').reverse().join('-'));
        const formattedDueDate = new Date(item.due_date.split('-').reverse().join('-'));
        // alert(formattedInvDate);
        // Assign status based on date comparison
        const staticStatus = formattedInvDate > formattedDueDate ? 'Overdue' : 'Balance';

        return { ...item, staticStatus }; // Add staticStatus to the item
    });

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <TextInput
                style={styles.userinput}
                placeholder="Search Invoice ..."
                onChangeText={val => setData({ ...data, search: val })}
                placeholderTextColor="gray"
            />

            <FlatList
                data={processedData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => {

                    //             const formattedToDate = new Date(item.invoice_date.split('-').reverse().join('-')); // Convert "21-01-25" to "2025-01-21"
                    //             const formattedDueDate = new Date(item.due_date.split('-').reverse().join('-')); // Convert "23-01-25" to "2025-01-23"

                    //     // Determine the status
                    //     const displayStatus =
                    //   formattedToDate > formattedDueDate && item.invoice_status === 'balance'
                    //     ? 'Overdue'
                    //     : item.status;
                    return (
                        <View style={styles.tripview}>
                            <TouchableOpacity onPress={() => navigation.navigate('DigitalInvView', { party_name: item.party_name, invoice_id: item.invoice_id, invoice_no: item.invoice_no, inv_data: item.inv_date, consigneeid: item.consigneeid, party_tot_amt: item.party_tot_amt })}>
                                <Text style={{ textTransform: 'uppercase', color: '#2c3961', fontWeight: 'bold' }}>{item.invoice_no}-{item.party_name} </Text>
                                <View style={styles.viewinvoice} flexDirection='row'>
                                    <View>

                                        <Text>{item.inv_date}</Text>
                                        <Text>Due in {item.day} days</Text>

                                    </View>

                                    <View>
                                        <Text style={styles.invoiceamt}>₹ {item.net_amt}</Text>
                                        {item.invoice_status === "Paid" ? (
                                            <Text style={styles.paidbtn}>Paid</Text>
                                        ) : (
                                            new Date(item.due_date.split('-').reverse().join('-')) > new Date() ? (
                                                <Text style={styles.balancebtn}>Balance</Text>
                                            ) : (
                                                item.invoice_status === "Paid" ? (
                                                    <Text style={styles.overduebtn}>Due is Completed</Text>
                                                ) : (
                                                    <Text style={styles.overdue}>Overdue</Text>
                                                )
                                            )
                                        )}
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    )
                }}
            />
            <View style={styles.createtripbtn} flexDirection='row'>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.invoicebtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => {
                        navigation.navigate('PartyKhata', {
                            source: 'DigitalInvoice', // Specify the source
                        });
                    }}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add invoice</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View >
    );
}

// Existing route components
const PaidInvoicesRoute = () => {
    const navigation = useNavigation();
     const[invoicepaiddata,setInvoicePaidData] = useState([]);
      const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
      }));
  const [loading, setLoading] = useState(false);
    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetDigPaidInvData'], GetDigPaidInvData);

    useEffect(() => {
        const fetchData= async () => {
            try{
                setLoading(true);
                const response = await GetDigPaidInvData(user_id);
                const data = response?.data?.data || [];
                setInvoicePaidData(data);
            } catch (error) {
                console.error('Error fetching paid invoice data:', error);
            } finally {
                setLoading(false);  
            }
        }
        if(user_id){
            fetchData();
        }},[user_id]);


    if (loading === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }

    // const invoicepaiddata = selectdata?.GetDigPaidInvData?.data?.data || [];
    console.log('paid', invoicepaiddata);
    // QueryClient.invalidateQueries('GetPartyInvoiceList');
    const processedData = invoicepaiddata.map((item) => {
        const formattedToDate = new Date(item.invoice_date.split('-').reverse().join('-'));
        const formattedDueDate = new Date(item.due_date.split('-').reverse().join('-'));

        // Assign status based on date comparison
        const staticStatus = formattedToDate > formattedDueDate ? 'Overdue' : 'Balance';

        return { ...item, staticStatus }; // Add staticStatus to the item
    });
    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <TextInput
                style={styles.userinput}
                placeholder="Search Invoice ..."
                onChangeText={val => setData({ ...data, search: val })}
                placeholderTextColor="gray"
            />
            <FlatList
                data={processedData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => {
                    return (
                        <View style={styles.tripview}>
                            <TouchableOpacity onPress={() => navigation.navigate('DigitalInvView', { party_name: item.party_name, invoice_id: item.invoice_id, invoice_no: item.invoice_no, inv_data: item.inv_date, consigneeid: item.consigneeid, party_tot_amt: item.party_tot_amt })}>
                                <Text style={{ textTransform: 'uppercase', color: '#2c3961', fontWeight: 'bold' }}>{item.invoice_no}-{item.party_name}</Text>
                                <View style={styles.viewinvoice} flexDirection='row'>
                                    <View>
                                        <Text>{item.inv_date}</Text>
                                        <Text>Due is completed</Text>
                                    </View>

                                    <View>
                                        <Text style={styles.invoiceamt}> ₹ {item.net_amt}</Text>
                                        <Text style={styles.paidbtn}>{item.invoice_status}</Text>

                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    )
                }} />
            <View style={styles.createtripbtn} flexDirection='row'>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.invoicebtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add invoice</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View >
    );
};

// New route component
const UnpaidInvoicesRoute = () => {
    const navigation = useNavigation();
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
      }));
      const[invoiceunpaiddata,setInvoiceUnpaidData] = useState([]);
        const [loading, setLoading] = useState(false);
    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetDigUnPaidInvData'], GetDigUnPaidInvData);


    useEffect(() => {
        const fetchData= async () => {
            try{
                setLoading(true);
                const response = await GetDigUnPaidInvData(user_id);
                const data = response?.data?.data || [];
                setInvoiceUnpaidData(data);
            } catch (error) {
                console.error('Error fetching unpaid invoice data:', error);
            } finally {
                setLoading(false);  
            }
        }
        if(user_id){
            fetchData();
        }},[user_id]);


    if (loading === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // const invoiceunpaiddata = selectdata?.GetDigUnPaidInvData?.data?.data || [];
    console.log('paid', invoiceunpaiddata);
    // QueryClient.invalidateQueries('GetPartyInvoiceList');
    const processedData = invoiceunpaiddata.map((item) => {
        const formattedToDate = new Date(item.invoice_date.split('-').reverse().join('-'));
        const formattedDueDate = new Date(item.due_date.split('-').reverse().join('-'));


        // Assign status based on date comparison
        const staticStatus = formattedToDate < formattedDueDate ? 'Overdue' : 'Balance';

        return { ...item, staticStatus }; // Add staticStatus to the item
    });

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <TextInput
                style={styles.userinput}
                placeholder="Search Invoice ..."
                onChangeText={val => setData({ ...data, search: val })}
                placeholderTextColor="gray"
            />
            {/* {invoice_data} */}
            <FlatList
                data={processedData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => {
                    return (
                        <View style={styles.tripview}>
                            <TouchableOpacity onPress={() => navigation.navigate('DigitalInvView', { party_name: item.party_name, invoice_id: item.invoice_id, invoice_no: item.invoice_no, inv_data: item.inv_date, consigneeid: item.consigneeid, party_tot_amt: item.party_tot_amt })}>
                                <Text style={{ textTransform: 'uppercase', color: '#2c3961', fontWeight: 'bold' }}>{item.invoice_no}-{item.party_name}</Text>
                                <View style={styles.viewinvoice} flexDirection='row'>
                                    <View>
                                        <Text>{item.inv_date}</Text>
                                        <Text style={{ color: 'gray' }}>Due in {item.day} days</Text>
                                    </View>

                                    <View>
                                        <Text style={styles.invoiceamt}>₹ {item.net_amt}</Text>
                                        {item.invoice_status === "Paid" ? (
                                            <Text style={styles.overduebtn}>Paid</Text>
                                        ) : (
                                            new Date(item.due_date.split('-').reverse().join('-')) > new Date() ? (
                                                <Text style={styles.balancebtn}>Balance</Text>
                                            ) : (
                                                item.invoice_status === "Paid" ? (
                                                    <Text style={styles.overduebtn}>Due is Completed</Text>
                                                ) : (
                                                    <Text style={styles.overduebtn}>Overdue</Text>
                                                )
                                            )
                                        )}
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>

                    )
                }}
            />
            <View style={styles.createtripbtn} flexDirection='row'>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.invoicebtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>add invoice</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View >
    );
}


const CustomTabBar = (props) => {
    const backgroundColors = ['#3f51b5', '#00a276', '#ff5722']; // Colors for each tab

    return (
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
                    <View style={styles.tabContent}>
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
                        {props.counts && props.counts[i] !== undefined && (
                            <Text
                                style={[
                                    styles.tabCount,
                                    {
                                        color: props.navigationState.index === i ? '#fff' : '#888'
                                    }
                                ]}
                            >
                                {props.counts[i]}
                            </Text>
                        )}
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    );
};




const DigitalInvoice = () => {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'allinvoices', title: 'All Invoices' },
        { key: 'paidinvoices', title: 'Paid Invoices' },
        { key: 'unpaidinvoices', title: 'Unpaid Invoices' },
    ]);

    const [counts] = React.useState([]); // Example counts for each tab

    const renderScene = SceneMap({
        allinvoices: AllInvoicesRoute,
        paidinvoices: PaidInvoicesRoute,
        unpaidinvoices: UnpaidInvoicesRoute,
    });

    return (
        <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: 300 }}
            renderTabBar={(props) => <CustomTabBar {...props} counts={counts} />}
        />
    );
}


export default DigitalInvoice;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tabBarContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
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
    tabCount: {
        fontSize: 12,
        fontWeight: 'bold', // Ensures the count is bold
        marginTop: 2,
    },

    tabBar: {
        backgroundColor: '#00a276',
    },
    label: {
        color: '#fff',
        fontWeight: 'bold',
    },
    tabContent: {
        alignItems: 'center',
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
    overduetext: {
        color: '#f5275a',
    },
    overduebtn: {
        color: '#f5275a',
        backgroundColor: '#f1d5e1',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        padding: 4,
        fontWeight: "bold",
    },
    balancebtn: {
        color: 'darkblue',
        backgroundColor: '#d0dcf8',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        padding: 4,
        fontWeight: "bold",
    },
    paidbtn: {
        color: 'darkgreen',
        backgroundColor: '#b6fbe6',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        padding: 4,
        fontWeight: "bold",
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
    invoicebtn: {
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
    userinput: {
        backgroundColor: 'white',
        width: '95%',
        height: 50,
        margin: 10,
        fontSize: 15,
        borderRadius: 8,
        paddingHorizontal: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    overdue: {
        color: 'white', // Blue for balance
        backgroundColor: 'red',
        padding: 4,
        fontWeight: 'bold',
        borderRadius: 5 // Red for overdue
    },
    balance: {
        color: 'white', // Blue for balance
        backgroundColor: 'blue',
        padding: 4,
        fontWeight: 'bold',
        borderRadius: 5
    },

});

