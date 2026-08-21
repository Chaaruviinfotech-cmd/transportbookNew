import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
    DeleteChargeAmtList,
} from '../utils/api';
import { useNavigation } from '@react-navigation/core';
import Modal from 'react-native-modal';
import SweetAlert from 'react-native-sweet-alert';

const DeleteChargeAmt = ({ chargemodalVisibled, setChargeModalVisibled, trip_id, net_amount, tot_cd_amt, selectedChargeId, chargeDedAmt, payStatusId }) => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();


    const { mutate: deleteCharge, isLoading: isDeleting } = useMutation({
        mutationFn: DeleteChargeAmtList,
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
                setChargeModalVisibled(false);
                queryClient.invalidateQueries('GetChargesDeductList');
                // navigation.goBack();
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

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />

            <View style={styles.footer}>
                <View>
                    <Modal animationIn="slideInUp" isVisible={chargemodalVisibled}>
                        <View style={styles.deleteModel}>


                            <View style={styles.modelContent}>
                                <View style={styles.cancelview}>
                                    <Image source={require('../../assets/Images/cancelcard.png')} style={styles.cancelimg} />
                                </View>
                                <Text style={styles.deletecontent}>Do You want to Delete this record ?</Text>
                                <View flexDirection='row' style={styles.vehiclebtn}>
                                    <TouchableOpacity style={styles.headcancel}
                                        onPress={() =>
                                            deleteCharge({
                                                id: selectedChargeId, // Pass the ID here
                                                add_deduct_charge: chargeDedAmt,
                                                net_amount: net_amount,
                                                status: payStatusId,
                                                tot_cd_amt: tot_cd_amt,
                                                trip_id: trip_id,
                                            })
                                        }
                                    >
                                        <Text style={styles.vtext}>ok</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.addheadbtn} onPress={() => setChargeModalVisibled(false)}>
                                        <Text style={styles.vtext}>cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
            </View>


        </View >
    );
};

export default DeleteChargeAmt;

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
