import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import Modal from 'react-native-modal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteAdvPayment } from '../utils/api';
import SweetAlert from 'react-native-sweet-alert';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const DeleteAdvPay = ({ isModalVisibledel, setModalVisibledDel, trip_id, advance_id, adv_amt, net_amount }) => {
    const queryClient = useQueryClient();
    const navigation = useNavigation();


    const [data, setData] = useState({
        cd_date: new Date().toLocaleDateString(),
        trip_id,
        advance_id,
        adv_amt,
        net_amount,
    });



    const { mutate, isLoading } = useMutation({
        mutationFn: DeleteAdvPayment,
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
                setModalVisibledDel(false);
                queryClient.invalidateQueries('GetAdvanceList');
                queryClient.invalidateQueries('GetPaymentList');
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

    const deleteParty = () => {
        const payload = {
            trip_id: data.trip_id,
            advance_id: advance_id,
            adv_amt: adv_amt,
            net_amount: net_amount,
        };

        // Conditionally add fields based on the selected radio button
        // if (selectedValue === 'Add') {
        //     payload.charge_id = data.charge_id;
        //     payload.charge_amount = data.charge_amount;
        // } else if (selectedValue === 'Reduce') {
        //     payload.deduction_id = data.deduction_id;
        //     payload.deduction_amt = data.deduction_amt;
        // }

        mutate(payload);
    };


    return (
        <Modal animationIn="slideInUp" isVisible={isModalVisibledel}>
            <View style={styles.deleteModel}>


                <View style={styles.modelContent}>
                    <View style={styles.cancelview}>
                        <Image source={require('../../assets/Images/cancelcard.png')} style={styles.cancelimg} />
                    </View>
                    <Text style={styles.deletecontent}>Do You want to Delete this record ?</Text>

                    <View flexDirection='row' style={styles.projectbtn}>
                        <TouchableOpacity style={styles.headcancel} onPress={deleteParty}>
                            <Text style={styles.canceltext}>ok</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.addheadbtn} onPress={() => setModalVisibledDel(false)}>
                            <Text style={styles.canceltext}>cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};


export default DeleteAdvPay;

const styles = StyleSheet.create({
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
        backgroundColor: '#2c3961',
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
        fontWeight: 'bold'
    }
});

