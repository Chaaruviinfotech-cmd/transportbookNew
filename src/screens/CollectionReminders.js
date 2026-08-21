import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, TextInput } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { useNavigation } from '@react-navigation/core';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PartyInvoice from './PartyInvoice';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import CheckBox from '@react-native-community/checkbox';
import Modal from 'react-native-modal';
import TripEntry from './TripEntry';
const { width } = Dimensions.get('window');

// Existing route components
const UpcomingRoute = () => {
    const navigation = useNavigation();

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();

    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [data, setData] = React.useState({
        unloading_date: todatedate,
    })

    const [cateSelected, setCateSelected] = React.useState("");

    const partyData = [
        { key: 'Cash', value: 'Cash' },
        { key: 'UPI', value: 'UPI' },
    ]

    const [isToPickerVisible, setToPickerVisibility] = useState(false);

    const showUnloadingPicker = () => {
        setToPickerVisibility(true);
    };

    const hideUnloadPicker = () => {
        setToPickerVisibility(false);
    };

    const handleUnloadConfirm = date => {
        console.warn('A date has been picked: ', date);
        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, unloading_date: dateTimeString });
        //setData({...data, recharge_date: date.toDateString()});
        hideDatePicker();
    };

    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const [isModalVisibleCol, setModalVisibleCol] = useState(false);
    const [selectedUserIdCol, setSelectedIdCol] = useState(null);

    const openModal = (tripId) => {
        setSelectedId(tripId);
        setModalVisible(true);
    };

    const openModalCol = (tripId) => {
        setSelectedIdCol(tripId);
        setModalVisibleCol(true);
    };

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View style={styles.tripview}>
                <TouchableOpacity onPress={() => openModal('trip_id')}>
                    <View style={styles.viewinvoice} flexDirection='row'>
                        <View>
                            <Text style={styles.vtext}>CG04NL9004</Text>
                            <Text style={styles.datecolor}>EMI Payment</Text>
                        </View>
                        <View>
                            <Text style={styles.overduebtn}>10-09-2024</Text>

                        </View>
                    </View>
                </TouchableOpacity>
            </View>
            <Modal animationIn="slideInUp" isVisible={isModalVisible}>
                <View style={styles.deleteModel}>
                    <View style={styles.borderstyle}>
                        <Text style={styles.deletecontent}>EMI / 09-09-2024</Text>
                    </View>
                    <View style={styles.modelContent}>
                        <View>
                            <Text style={styles.labelname}>amount paid</Text>
                            <TextInput
                                style={styles.userinput}
                                // value={String(frieght_amt)}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, frieght_amt: val })}
                            />
                        </View>
                        <View>
                            <Text style={styles.labelname}>payment date </Text>

                            <View flexDirection="row" style={styles.userinputrcr}>
                                <Text style={{ fontSize: 15, color: 'gray' }}>
                                    {data.unloading_date}
                                </Text>
                                <TouchableOpacity onPress={showUnloadingPicker}>
                                    <Image
                                        style={styles.dateimg}
                                        source={require('../../assets/Images/month.png')}
                                    />
                                </TouchableOpacity>
                                {/* <Button title="Show Date Picker" /> */}
                            </View>
                            <DateTimePickerModal
                                isVisible={isToPickerVisible}
                                mode="date"
                                onConfirm={handleUnloadConfirm}
                                onCancel={hideUnloadPicker}
                            />
                        </View>
                        <View style={styles.projectbtn} flexDirection='row'>
                            <TouchableOpacity style={styles.addheadbtn}>
                                <Text style={styles.canceltext}>confirm</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisible(false)}>
                                <Text style={styles.canceltext}>cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <View style={styles.createtripbtn}>
                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.savebtn}>
                    <TouchableOpacity onPress={() => openModalCol('trip_id')}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>collection reminder</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
            <Modal animationIn="slideInUp" isVisible={isModalVisibleCol}>
                <View style={styles.deleteModel}>
                    <View style={styles.borderstyle}>
                        <Text style={styles.deletecontent}>EMI / 09-09-2024</Text>
                    </View>
                    <View style={styles.modelContent}>
                        <View>
                            <Text style={styles.labelname}>amount paid</Text>
                            <TextInput
                                style={styles.userinput}
                                // value={String(frieght_amt)}
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, frieght_amt: val })}
                            />
                        </View>
                        <View>
                            <Text style={styles.labelname}>payment date </Text>

                            <View flexDirection="row" style={styles.userinputrcr}>
                                <Text style={{ fontSize: 15, color: 'gray' }}>
                                    {data.unloading_date}
                                </Text>
                                <TouchableOpacity onPress={showUnloadingPicker}>
                                    <Image
                                        style={styles.dateimg}
                                        source={require('../../assets/Images/month.png')}
                                    />
                                </TouchableOpacity>
                                {/* <Button title="Show Date Picker" /> */}
                            </View>
                            <DateTimePickerModal
                                isVisible={isToPickerVisible}
                                mode="date"
                                onConfirm={handleUnloadConfirm}
                                onCancel={hideUnloadPicker}
                            />
                        </View>
                        <View style={styles.projectbtn} flexDirection='row'>
                            <TouchableOpacity style={styles.addheadbtn}>
                                <Text style={styles.canceltext}>confirm</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisibleCol(false)}>
                                <Text style={styles.canceltext}>cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View >
    );
};

// New route component
const PendingRoute = () => {
    const navigation = useNavigation(); // Get the navigation object

    const handlePress = () => {
        navigation.navigate(PartyInvoice); // Replace 'PartyInvoice' with your target screen name
    };

    const [toggleCheckBox, setToggleCheckBox] = useState(false)

    const [isModalVisibleOne, setModalVisibleOne] = useState(false);
    const [selectedUserIdOne, setSelectedIdOne] = useState(null);

    const openModalOne = (tripId) => {
        setSelectedIdOne(tripId);
        setModalVisibleOne(true);
    };

    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View>
                <Text style={styles.textreminder}>------------------------- (09-09-2024) --------------------------</Text>

                <View style={styles.tripview}>
                    <TouchableOpacity onPress={() => openModalOne('trip_id')}>
                        <View style={styles.viewinvoice} flexDirection='row'>
                            <View>
                                <Text style={styles.datecolor}>pollution certificate expiring</Text>
                                <Text style={styles.vtext}>CG04NL9004</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.tripview}>
                    <TouchableOpacity onPress={handlePress}>
                        <View style={styles.viewinvoice} flexDirection='row'>
                            <View>
                                <Text style={styles.vtext}>trip advance</Text>
                                <Text style={styles.datecolor}>₹ 753,955</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            <Modal animationIn="slideInUp" isVisible={isModalVisibleOne}>
                <View style={styles.deleteModel}>

                    <View style={styles.modelContent}>
                        <Text style={styles.msgreminder}>are you sure you want to mark done this reminder</Text>
                        <View style={styles.checkboxContainer}>
                            <CheckBox
                                disabled={false}
                                value={toggleCheckBox}
                                onValueChange={(newValue) => setToggleCheckBox(newValue)}
                            />
                            <Text style={{ color: 'gray', fontSize: 15, marginTop: 30, marginBottom: 30 }}>Do not show this message again</Text>
                        </View>

                        <View style={styles.projectbtn} flexDirection='row'>
                            <TouchableOpacity style={styles.addheadbtn}>
                                <Text style={styles.canceltext}>mark done</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisibleOne(false)}>
                                <Text style={styles.canceltext}>no</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            <View style={styles.createtripbtn} flexDirection='row'>

                <LinearGradient
                    colors={['#2c3961', '#2c3961']}
                    style={styles.savebtn} flexDirection='row'>
                    <TouchableOpacity onPress={() => openModalCol('trip_id')}>
                        <View flexDirection='row' style={styles.moneyt}>
                            <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                            <Text style={styles.registervendor}>collection reminder</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

            </View>
        </View>
    )
};

const CustomTabBar = (props) => {
    const backgroundColors = ['#00a276', '#ff5722', '#3f51b5']; // Colors for each tab

    return (
        <View>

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

const CollectionReminders = () => {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'upcoming', title: 'Upcoming' },
        { key: 'pending', title: 'Pending' },
    ]);

    const renderScene = SceneMap({
        upcoming: UpcomingRoute,
        pending: PendingRoute,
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

export default CollectionReminders;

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
    label: {
        color: '#fff',
        fontWeight: 'bold',
    },
    textreminder: {
        color: '#2c3961',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 10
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
        textTransform: 'uppercase',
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
        fontSize: 15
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
    topview: {
        backgroundColor: '#2c3961',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10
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
    msgreminder: {
        color: '#2c3961',
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: '400',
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
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

