import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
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
import { useNavigation } from '@react-navigation/core';
import { RadioButton } from 'react-native-paper';
import PartiesDetails from './PartiesDetails';

const { width } = Dimensions.get('window');

const DriverDetails = () => {
    const navigation = useNavigation();

    const [data, setData] = useState({
        supplier_id: '',
        search: '',
        status: '',
    });

    const [selectedValue, setSelectedValue] = useState('Inactive');
    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);


    const openModal = (tripid) => {
        setSelectedId(tripid);
        setModalVisible(true);
    };

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View flexDirection='row' style={styles.driverview}>
                <View>
                    <Text style={styles.collecttext}>Collect From driver</Text>
                    <Text style={styles.collecttext}>₹ 753,955</Text>
                </View>
                <View style={styles.completebtn}>
                    <TouchableOpacity onPress={() => openModal('some_trip_id')}>
                        <Text style={styles.vtext}>settle amount</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.tripview}>
                <TouchableOpacity onPress={openModal}>
                    <View style={styles.viewinvoice} flexDirection='row'>
                        <View>
                            <Text style={styles.vtext}>trip advance</Text>
                            <Text style={styles.datecolor}>₹ 753,955</Text>
                        </View>
                        <View>
                            <Text style={styles.vtext}>10-09-2024</Text>
                            <Text style={styles.overduebtn}>from a trip</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={styles.tripview}>
                <TouchableOpacity >
                    <View style={styles.viewinvoice} flexDirection='row'>
                        <View>
                            <Text style={styles.vtext}>trip advance</Text>
                            <Text style={styles.datecolor}>₹ 753,955</Text>
                        </View>
                        <View>
                            <Text style={styles.vtext}>10-09-2024</Text>
                            <Text style={styles.overduebtn}>from a trip</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
            <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                <View style={styles.deleteModel}>
                    <View style={styles.borderstyle}>
                        <Text style={styles.deletecontent}>trip advance</Text>
                    </View>
                    <View style={styles.modelContent}>
                        <View style={styles.driverbg}>
                            <View flexDirection='row' style={styles.drivermodal}>
                                <View>
                                    <Text style={styles.vtext}>vindhyachal transport</Text>

                                </View>
                                <View style={styles.iconIo}>
                                    <Ionicons name='call' color='#00a276' size={20} />
                                </View>
                            </View>
                            <View style={{ marginBottom: 5 }}>
                                <Text style={styles.trucknumber}>cg04nt9005</Text>
                                <Text style={styles.location}>Raipur <AntDesign name='caretright' color='#2c3961' size={13} /> bhilai</Text>
                            </View>
                            <View flexDirection='row' style={styles.drivermodal}>
                                <Text style={styles.location}>09-09-2024</Text>
                                <TouchableOpacity style={styles.addheadbtn}>
                                    <Text style={styles.confirmtext}>view trip</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.driverbg}>
                            <View flexDirection='row' style={styles.drivermodal}>
                                <Text style={styles.vtext}>₹ 19753,955</Text>
                                <Text style={styles.vtext}>09-09-2024</Text>
                            </View>
                            <View style={{ marginTop: 8 }}>
                                <Text style={styles.vtext}>note</Text>
                                <Text style={styles.datecolor}>due amount</Text>
                            </View>
                        </View>

                        <View style={styles.projectbtn}>

                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisible(false)}>
                                <Text style={styles.confirmtext}>close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            <View style={styles.createtripbtn} flexDirection='row'>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>driver gave</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#21dba3', '#222222']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>driver got</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

            </View>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
        marginBottom: 0,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    trucknumber: {
        textTransform: 'uppercase',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 15
    },
    location: {
        color: 'gray',
        textTransform: 'capitalize'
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
    datecolor: {
        color: 'gray',
        textTransform: 'capitalize',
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
        marginTop: 5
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
    driverbg: {
        backgroundColor: '#dbe8f3',
        borderRadius: 5,
        padding: 10,
        marginBottom: 5
    },
    drivermodal: {
        justifyContent: 'space-between'
    },
    iconIo: {
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 10,
        padding: 5,
    },
    borderstyle: {
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        padding: 8,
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
        justifyContent: 'center',
        paddingTop: 4,
        marginTop: 8,
    },
    addheadbtn: {
        backgroundColor: '#2c3961',
        borderRadius: 10,
        padding: 8,
    },
    driverview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#00a276',
        padding: 10
    },
    collecttext: {
        color: 'white',
        fontWeight: 'bold',
        textTransform: 'capitalize'
    },
    confirmtext: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        textTransform: 'capitalize'
    },
    cancelbtn: {
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
        width: '48%',
    },
});

export default DriverDetails;
