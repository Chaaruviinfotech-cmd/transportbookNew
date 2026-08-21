import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TabView, SceneMap } from 'react-native-tab-view';
import { useNavigation, useRoute } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
import TripsRoute from './TripsRoute';
import PassbookRoute from './PassbookRoute';
import InvoicesRoute from './InvoicesRoute';


{/* <TripsRoute /> */}

const CustomTabBar = (props) => {
    const navigation = useNavigation();
    const backgroundColors = ['#00a276', '#ff5722', '#3f51b5']; // Colors for each tab
    const route = useRoute(); // Get the route object
    const { party_name, party_tot_amt } = route.params || {};

    
    return (
        <View>
            <View style={styles.topview} flexDirection='row'>
                <View flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate('PartyKhata')}>
                        <AntDesign name='arrowleft' color='white' size={22} marginRight={15} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>{party_name}</Text>
                </View>
                <Text style={styles.partyamt}>₹ {party_tot_amt}</Text>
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

    const { consigneeid, party_name, party_tot_amt } = params || {};
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'trips', title: 'Trips' },
        { key: 'passbook', title: 'Passbook' },
        { key: 'invoices', title: 'Invoices' },
    ]);

    const renderScene = SceneMap({
        trips: () => <TripsRoute consigneeid={consigneeid} party_name={party_name} />,
        passbook: () => <PassbookRoute consigneeid={consigneeid} party_name={party_name} />,
        invoices: () => <InvoicesRoute consigneeid={consigneeid} party_name={party_name} party_tot_amt={party_tot_amt} />
    });

    return (
        <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: 300 }}
            renderTabBar={CustomTabBar}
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
});

