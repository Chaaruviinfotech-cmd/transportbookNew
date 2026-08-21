import { useState } from 'react';
import React from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
    View,
    StyleSheet,
    Text,
    StatusBar,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { logout } from '../redux/store';
import Feather from 'react-native-vector-icons/Feather';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cutomerlogin, } from '../utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import PartyMaster from './PartyMaster';
import PlaceMaster from './PlaceMaster';
import DeductionType from './DeductionType';
import ChargeType from './ChargeType';
import StateMaster from './StateMaster';
 import DistrictMaster from './DistrictMaster';
import DriverMaster from './DriverMaster';
import TranspoterMaster from './TranspoterMaster';


const MasterList = ({ navigations }) => {
    const navigation = useNavigation();
    Feather.loadFont();

    const dispatch = useDispatch();

    // ========= custom dropdown ========= //
    const [isOpen, setIsOpen] = useState(false);
    const options = [
        { name: 'Unit Master', screen: 'UnitMaster' },
        { name: 'Item Category Master', screen: 'ItemCategoryMaster' },
        { name: 'Item Master', screen: 'ItemMaster' }
    ];

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const selectOption = (option) => {
        navigation.navigate(option.screen);
        setIsOpen(false); // Close dropdown after selection
    };

    // ========= custom dropdown for vehicle ========= //
    const [isOpenVeh, setIsOpenVeh] = useState(false);
    const optionvehi = [
        { name: 'Vehicle Master', screen: 'VehicleMaster' },
        { name: 'Vehicle Owner Master', screen: 'VehicleOwnerMaster' },
        { name: 'Driver Master', screen: 'DriverMaster' }
    ];

    const toggleDropdownvehi = () => {
        setIsOpenVeh(!isOpenVeh);
    };
    const selectOptionvehi = (optionlist) => {
        navigation.navigate(optionlist.screen);
        setIsOpenVeh(false); // Close dropdown after selection
    }

    // ========= for place ========= //
    const [isOpenPlace, setIsOpenPlace] = useState(false);
    const optionplace = [
        { name: 'State Master', screen: 'StateMaster' },
        { name: 'District Master', screen: 'DistrictMaster' },
        { name: 'City Master', screen: 'PlaceMaster' }
    ];
    const toggleDropdownPlace = () => {
        setIsOpenPlace(!isOpenPlace);
    };

    const selectOptionPlace = (optionlist) => {
        navigation.navigate(optionlist.screen);
        setIsOpenPlace(false); // Close dropdown after selection
    };

    // ======== end custom dropdown ======== //
    const [data, setData] = React.useState({
        mobile: '',
        usertype: '',
        check_textInputChange: false,
        secureTextEntry: true,
    });
    const queryClient = useQueryClient();
    const { mutate, isLoading } = useMutation({
        mutationFn : cutomerlogin,
        onSuccess: res => {
            navigation.navigate('OtpLogin', {
                mobile: data.mobile,
            });
        },
    });


    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#222222" barStyle="white-content" />

            <ScrollView>
                <View style={styles.footer}>

                    <View style={styles.dashboardcard}>
                        <View style={styles.customcard}>
                            <TouchableOpacity onPress={() => navigation.navigate(PartyMaster)} >
                                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#222222' }}>
                                    <View style={styles.cardimg}>
                                        <AntDesign name='user' size={20} color='white' />
                                    </View>
                                    <View style={styles.submenulist}>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.cardtype}>party master</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={{ textAlign: 'right' }}>
                                                <FontAwesome name='angle-right' size={25} color='#949191' />
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.customcard}>
                            {/* <TouchableOpacityonPress={() => navigation.navigate(InventoryMaster)}> */}
                            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#222222' }}>
                                <View style={styles.cardimg}>
                                    <Feather name='truck' size={20} color='white' />
                                </View>
                                <View style={styles.submenulist}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.cardtype}>Vehicle master</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <TouchableOpacity onPress={toggleDropdownvehi} style={styles.dropdownButton}>
                                            <Text style={{ textAlign: 'right' }}>
                                                <FontAwesome
                                                    name={isOpenVeh ? 'angle-down' : 'angle-right'}
                                                    size={25}
                                                    color='#949191'
                                                />
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                            {/* </TouchableOpacity> */}
                        </View>
                        {isOpenVeh && (
                            <View style={styles.dropdownList}>
                                {optionvehi.map((optionlist, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={styles.option}
                                        onPress={() => selectOptionvehi(optionlist)}
                                    >
                                        <View style={styles.submenulist}>
                                            <View style={{ flex: 1 }}>
                                                <Text style={styles.cardtype}>{optionlist.name}</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        <View style={styles.customcard}>

                            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#222222' }}>
                                <View style={styles.cardimg}>
                                    <Ionicons name='location-outline' size={20} color='white' />
                                </View>
                                <View style={styles.submenulist}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.cardtype}>Place master</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <TouchableOpacity onPress={toggleDropdownPlace} style={styles.dropdownButton}>
                                            <Text style={{ textAlign: 'right' }}>
                                                <FontAwesome
                                                    name={isOpenPlace ? 'angle-down' : 'angle-right'}
                                                    size={25}
                                                    color='#949191'
                                                />
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                            {/* </TouchableOpacity> */}
                        </View>
                        {isOpenPlace && (
                            <View style={styles.dropdownList}>
                                {optionplace.map((optionlist, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={styles.option}
                                        onPress={() => selectOptionPlace(optionlist)}
                                    >
                                        <View style={styles.submenulist}>
                                            <View style={{ flex: 1 }}>
                                                <Text style={styles.cardtype}>{optionlist.name}</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                       
                        <View style={styles.customcard}>
                            <TouchableOpacity onPress={() => navigation.navigate(DeductionType)}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#222222' }}>
                                    <View style={styles.cardimg}>
                                        <AntDesign name='creditcard' size={20} color='white' />
                                    </View>
                                    <View style={styles.submenulist}>
                                        <View style={{ flex: 2 }}>
                                            <Text style={styles.cardtype}>Deduction type master</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={{ textAlign: 'right' }}>
                                                <FontAwesome name='angle-right' size={25} color='#949191' />
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.customcard}>
                            <TouchableOpacity onPress={() => navigation.navigate(ChargeType)}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#222222' }}>
                                    <View style={styles.cardimg}>
                                        <AntDesign name='filetext1' size={20} color='white' />
                                    </View>
                                    <View style={styles.subchildlist}>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.cardtype}>charge type master</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={{ textAlign: 'right' }}>
                                                <FontAwesome name='angle-right' size={25} color='#949191' />
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.customcard}>
                            <TouchableOpacity onPress={() => navigation.navigate(TranspoterMaster)}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#222222' }}>
                                    <View style={styles.cardimg}>
                                        <AntDesign name='user' size={20} color='white' />
                                    </View>
                                    <View style={styles.subchildlist}>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.cardtype}>Transportor  master</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={{ textAlign: 'right' }}>
                                                <FontAwesome name='angle-right' size={25} color='#949191' />
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>

                    </View>
                </View>

            </ScrollView>
            <View flexDirection='row' style={styles.powerbtn}>
                <FontAwesome name='power-off' size={18} color='#ff7b55' marginRight={5} />
                <TouchableOpacity onPress={() => {
                    dispatch({ type: "LOGOUT_SUCCESS" });

                    setTimeout(() => {
                        navigation.navigate('SignInScreen');
                    }, 100);
                }}>
                    <Text style={styles.logoutbtn}>Logout</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};

export default MasterList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222222',
    },
    footer: {
        flex: 1,
        backgroundColor: '#222222',
    },
    dashboardcard: {
        padding: 15,
        borderTopWidth: 1,
        borderColor: '#565555',
        backgroundColor: '#222222',
        // borderTopLeftRadius: 30,
        // borderTopRightRadius: 30,
    },
    customcard: {
        width: '100%',
        // marginBottom: 10,
        backgroundColor: '#222222',
        // shadowColor: '#000',
        // shadowOffset: {
        //     width: 0,
        //     height: 2,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 4,
        // elevation: 8,
    },
    cardimg: {
        // backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        // padding: 5,
        paddingTop: 22,
        paddingBottom: 22,
        // borderWidth: 1,
        borderColor: '#efefef',
        // flex: 1,
    },
    submenulist: {
        flex: 6,
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#565555',
        paddingTop: 22,
        paddingBottom: 22,
        marginLeft: 15
    },
    subchildlist: {
        flex: 6,
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: 'center',
        // borderBottomWidth: 1,
        // borderColor: '#565555',
        paddingTop: 22,
        paddingBottom: 22,
        marginLeft: 15
    },
    newdesign: {
        flex: 2,
        // display: 'flex',
        // alignItems: 'center',
        justifyContent: 'space-between',
        // marginTop: 10,
    },
    cardtype: {
        color: '#eae9e9',
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    logoutbtn: {
        color: '#ff7b55',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center',
        // marginTop: 20,
        // padding: 15,
        // backgroundColor: 'white'
    },
    powerbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 15
    },
    dropdownButton: {
        // backgroundColor: '#f0f0f0',
        // padding: 10,
        // borderWidth: 1,
        // borderColor: '#ccc',
        // borderRadius: 5,
        width: '100%',
        // alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        color: '#333',
    },
    dropdownList: {
        paddingLeft: 15,
        zIndex: 1000,
        width: '100%'
    },

});
