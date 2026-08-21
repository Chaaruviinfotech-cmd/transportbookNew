import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRoute } from '@react-navigation/core';
import { GetProfitAmt } from '../utils/api';

const { width } = Dimensions.get('window');

const ProfitRoute = () => {

    const queryClient = useQueryClient();

    const route = useRoute();
    const [params, setParams] = useState(route.params);
         useEffect(() => {
                // If params change (or become undefined), update state
                if (route.params) {
                    setParams(route.params);
                }
            }, [route.params]);

    const {
        trip_id,
        load_date,
        consignee_party,
        frieght_amt,
    } = route.params || {};

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
    } = useQuery({
     queryKey:   ['GetProfitAmt', trip_id, frieght_amt], 
  queryFn:   GetProfitAmt});
    if (statestatus === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    const profitdata = selectdata?.GetProfitAmt?.data?.data[0] || [];
    queryClient.invalidateQueries('GetProfitAmt');

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <ScrollView>
                <View style={styles.tripview}>
                    <TouchableOpacity>
                        <View style={styles.tripdetails} flexDirection='row'>
                            <View>
                                <Text style={styles.vtext}>(+) revenue </Text>
                                <Text style={styles.datecolor}>{consignee_party}</Text>
                            </View>
                            <View>
                                <Text style={styles.vtext}>₹ {profitdata.tot_rev}</Text>
                                <Text style={styles.textright}>₹ {profitdata.tot_rev}</Text>
                            </View>
                        </View>
                        <View style={styles.revenue} flexDirection='row'>
                            <View>
                                <Text style={styles.datecolor}>Freight amount</Text>
                                <Text style={styles.datecolor}>charges</Text>
                                <Text style={styles.datecolor}>deductions</Text>
                            </View>
                            <View>
                                <Text style={styles.textright}>₹ {frieght_amt}</Text>
                                <Text style={styles.textright}>₹ {profitdata.tot_charge}</Text>
                                <Text style={styles.textright}>- ₹ {profitdata.tot_deduct}</Text>
                            </View>
                        </View>
                        {/* <View style={styles.tripdetails} flexDirection='row'>
                        <View>
                            <Text style={styles.vtext}>(-) expenses </Text>
                            <Text style={styles.datecolor}>add expenses </Text>
                        </View>
                        <View>
                            <Text style={styles.vtext}>₹ 119753,955</Text>
                        </View>
                    </View> */}
                        <View style={styles.pendingbalance} flexDirection='row'>
                            <Text style={styles.vtext}>profit</Text>
                            <Text style={styles.vtext}>₹ {profitdata.tot_rev}</Text>
                        </View>
                    </TouchableOpacity>
                </View >
            </ScrollView>

        </View >
    )
};
export default ProfitRoute;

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
    tripview: {
        backgroundColor: 'white',
        shadowColor: '#000',
        borderRadius: 10,
        padding: 10,
        margin: 10,
        marginBottom: 80,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    tripdetails: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    trucknumber: {
        textTransform: 'uppercase',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 15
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
    tripcontent: {
        paddingTop: 5,
        borderRadius: 5,
        display: 'flex',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        paddingBottom: 10
    },
    editicon: {
        borderRadius: 5,
        padding: 4,
        borderWidth: 1,
        borderColor: '#2c3961'
    },
    datecolor: {
        color: 'gray',
        textTransform: 'capitalize',
    },
    gavetext: {
        color: '#f5275a',
        textTransform: 'capitalize',
        textAlign: 'right',
    },
    gottext: {
        color: 'green',
        textTransform: 'capitalize',
        fontWeight: '500',
        textAlign: 'right'
    },
    textright: {
        color: 'gray',
        textTransform: 'capitalize',
        textAlign: 'right'
    },
    viewinvoice: {
        borderWidth: 1,
        borderColor: '#bcbbbb',
        borderRadius: 5,
        padding: 10,
        // marginTop: 8,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    overduebtn: {
        color: '#f5275a',
        backgroundColor: '#f1d5e1',
        borderRadius: 10,
        textAlign: 'center',
        marginTop: 5,
        paddingLeft: 8,
        paddingRight: 8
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
    savebtn: {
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
    topview: {
        backgroundColor: '#2c3961',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10
    },
    toptext: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'uppercase'
    },
    advances: {
        // display: 'flex',
        // alignItems: 'center',
        // justifyContent: 'space-between',
        marginTop: 10
    },
    frieghtview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10
    },
    pendingbalance: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        paddingTop: 10,
        paddingBottom: 10,
        marginTop: 8
    },
    revenue: {
        backgroundColor: '#f1f1f1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        marginTop: 10,
        marginBottom: 10
    },
    completebtn: {
        borderWidth: 1,
        borderColor: '#2c3961',
        borderRadius: 10,
        padding: 8,
        marginTop: 5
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
    modelContent: {
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 15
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

    deletecontent: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#fff',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9',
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
    labelname: {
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
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
    },
    projectbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4,
        marginTop: 8,
    },
    addheadbtn: {
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
        width: '48%',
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
    driverview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#00a276',
        marginTop: 5,
        padding: 10
    },
    collecttext: {
        color: 'white',
        fontWeight: 'bold',
        textTransform: 'capitalize'
    },
    viewexpense: {
        backgroundColor: '#e9e8e8',
        padding: 10,
        borderRadius: 5,
        gap: 8,
        marginBottom: 10,
        marginTop: 10

    },
    biltyview: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',

    },
    biltytext: {
        color: '#494747',
        fontSize: 13,
        textTransform: 'capitalize'
    },
    partyview: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center'
    }
});