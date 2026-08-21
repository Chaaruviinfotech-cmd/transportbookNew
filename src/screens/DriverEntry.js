import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    Platform,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Alert,
    ImageBackground,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';
import {
    AddCustSup,
    AddCustSupMaster,
    AddDriverMaster,
    GetCustomerSupM,
    GetGroupMaster,
} from '../utils/api';;
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import * as Animatable from 'react-native-animatable';
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import SweetAlert from 'react-native-sweet-alert';
import CheckBox from '@react-native-community/checkbox';
import { useDispatch, useSelector } from 'react-redux';
import DriverMaster from './DriverMaster';
import { PermissionsAndroid } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const DriverEntry = ({ navigation }) => {
    Feather.loadFont();

    const queryClient = useQueryClient();
    const dispatch = useDispatch();

    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    const [data, setData] = useState({
        driver_name: '',
        mobile_no: '',
        adhar_no: '',
        license_no: '',
        photo: '',
        adhar_photo: '',
        licence_photo: '',
        user_id: user_id,
        joing_date: '',
    });

    const { mutate, isLoading } = useMutation({
        mutationFn: AddDriverMaster,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'success',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
                setModalVisible(false);
                navigation.navigate('DriverMaster');
                queryClient.invalidateQueries('GetDriverName');
                queryClient.invalidateQueries(GetDriverName);
            }
            else {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    style: 'error',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
            }
        }
    });


    const handlesubmit = () => {
        if(  data.driver_name === '' ||
             data.mobile_no === '' ||
             data.adhar_no === '' ||
             data.license_no === '' ||
             data.joing_date === ''
        ){
            SweetAlert.showAlertWithOptions({
                title: 'Please fill all the fields',
                style: 'error',
                confirmButtonTitle: 'OK',
                confirmButtonColor: '#000',
            });
            return;
        }
        const formdata = new FormData();    
        formdata.append('driver_name', data.driver_name);
        formdata.append('mobile_no', data.mobile_no);
        formdata.append('adhar_no', data.adhar_no);
        formdata.append('license_no', data.license_no);
        formdata.append('photo', selectedProfileImage);
        formdata.append('adhar_photo', selectedAdharImage);
        formdata.append('licence_photo', selectedLicenceImage);
        formdata.append('joing_date', data.joing_date);
        formdata.append('user_id', user_id);
        formdata.append('action', 'add_driver_master');
   
        formdata.append("fileName", {
                uri: compressedImageUri,
                type: "image/jpeg",
                name: "selfi_" + Date.now() + ".jpg"
            });
        dispatch(AddDriverMaster(formdata))
            .then(res => {
                if (res.data.success) {
                    SweetAlert.showAlertWithOptions({
                        title: res.data.msg,
                        style: 'success',
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#000',
                    });
                    setModalVisible(false);
                    navigation.navigate('DriverMaster');
                    queryClient.invalidateQueries('GetDriverName');
                    queryClient.invalidateQueries(GetDriverName);
                } else {
                    SweetAlert.showAlertWithOptions({
                        title: res.data.msg,
                        style: 'error',
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#000',
                    });
                }
            })
            .catch(err => {
                console.log('Error:', err);
                SweetAlert.showAlertWithOptions({
                    title: 'An error occurred. Please try again.',
                    style: 'error',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                });
            }); 
        
    };
    const registerationdata = () => {
        const checkmobile = data.mobile_no.length;

        // alert(data.checkmobile, 'kkkk');
        if (checkmobile != 10) {
            SweetAlert.showAlertWithOptions(
                {
                    title: 'Invalid Mobile Number',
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
        mutate({
            driver_name: data.driver_name,
            mobile_no: data.mobile_no,
            adhar_no: data.adhar_no,
            license_no: data.license_no,
            photo: selectedProfileImage,
            adhar_photo: selectedAdharImage,
            licence_photo: selectedLicenceImage,
            joing_date: data.joing_date,
            user_id: user_id,
        });
    };

    const defaultImage = Image.resolveAssetSource(require('../../assets/Images/user.png')).uri;
    const defaultadhar = Image.resolveAssetSource(require('../../assets/Images/adhar.png')).uri;
    const defaultlicence = Image.resolveAssetSource(require('../../assets/Images/licence.png')).uri;
    // for user image
    const [selectedProfileImage, setSelectedProfileImage] = useState(defaultImage);
    const [selectedAdharImage, setSelectedAdharImage] = useState(defaultadhar);
    const [selectedLicenceImage, setSelectedLicenceImage] = useState(defaultlicence);
    const [isFromDatePickerVisible, setFromDatePickerVisibility] = useState(false);

    const onSelectImage = async () => {
        Alert.alert('Customer Picture', 'Choose an option', [
            { text: 'Gallery', onPress: onGallery },
            { text: 'Camera', onPress: onCamera },
            { text: 'Cancel', onPress: () => { } },
        ]);
    };

    function onGallery(type) {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchImageLibrary(options, response => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('Image picker error: ', response.error);
            } else {
                let imageUri = response.uri || response.assets?.[0]?.uri;

                setSelectedProfileImage(imageUri);

            }
        });
    }

    const requestCameraPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: 'Camera Permission',
                        message: 'App needs access to your camera',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    },
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        } else {
            return true;
        }
    };
    async function onCamera() {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) {
            Alert.alert('Permission Denied', 'Camera permission is required.');
            return;
        }

        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchCamera(options, response => {
            if (response.didCancel) {
                console.log('User cancelled camera');
            } else if (response.errorCode) {
                console.log('Camera Error: ', response.errorMessage);
            } else {
                const imageUri = response.uri || response.assets?.[0]?.uri;
                setSelectedProfileImage(imageUri);
            }
        });
    }


    const onSelectImage1 = async () => {
        Alert.alert('Customer Picture', 'Choose an option', [
            { text: 'Gallery', onPress: onGallery1 },
            { text: 'Camera', onPress: onCamera1 },
            { text: 'Cancel', onPress: () => { } },
        ]);
    };

    function onGallery1() {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchImageLibrary(options, response => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('Image picker error: ', response.error);
            } else {
                let imageUri = response.uri || response.assets?.[0]?.uri;

                setSelectedAdharImage(imageUri);

            }
        });
    }

    function onCamera1() {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchCamera(options, response => {
            if (response.didCancel) {
                console.log('User cancelled camera');
            } else if (response.error) {
                console.log('Camera Error: ', response.error);
            } else {
                let imageUri = response.uri || response.assets?.[0]?.uri;
                setSelectedAdharImage(imageUri);
                // setData({...data, user_img: selectedImage});
                // console.log('checkphoto', data.user_img);
            }
        });
    }

    const onSelectImage2 = async () => {
        Alert.alert('Customer Picture', 'Choose an option', [
            { text: 'Gallery', onPress: onGallery2 },
            { text: 'Camera', onPress: onCamera2 },
            { text: 'Cancel', onPress: () => { } },
        ]);
    };

    function onGallery2(type) {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchImageLibrary(options, response => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('Image picker error: ', response.error);
            } else {
                let imageUri = response.uri || response.assets?.[0]?.uri;

                setSelectedLicenceImage(imageUri);

            }
        });
    }

    function onCamera2() {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchCamera(options, response => {
            if (response.didCancel) {
                console.log('User cancelled camera');
            } else if (response.error) {
                console.log('Camera Error: ', response.error);
            } else {
                let imageUri = response.uri || response.assets?.[0]?.uri;
                setSelectedLicenceImage(imageUri);
                // setData({...data, user_img: selectedImage});
                // console.log('checkphoto', data.user_img);
            }
        });
    }

    const showFromDatePicker = () => {
        setFromDatePickerVisibility(true);
    };

    const hideFromDatePicker = () => {
        setFromDatePickerVisibility(false);
    };

    const handlefromConfirm = date => {
        console.warn('A date has been picked: ', date);

        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, joing_date: dateTimeString });
        // alert();
        hideFromDatePicker();
    };


    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#283964" barStyle="white-content" />
            <ScrollView>
                <View style={styles.footer}>
                    <View style={styles.vendorcard}>
                        <View style={{ padding: 8 }}>
                            <Text style={styles.vendorlabel}>Upload Profile</Text>
                           
                            <TouchableOpacity onPress={onSelectImage}>
                                <Image
                                  style={{ width: 50, height: 50, marginTop: 5 }}
                                    source={
                                    selectedProfileImage
                                        ? { uri: selectedProfileImage }
                                        : require('../../assets/Images/user.png') // 👈 use a local placeholder image
                                }
                                />
                            </TouchableOpacity>
                            <Text style={styles.vendorlabel}>Driver Name</Text>
                            <TextInput
                                style={styles.userinput}
                               
                                placeholder="Enter Driver Name"
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, driver_name: val })}
                            />


                            <Text style={styles.vendorlabel}>Contact Number</Text>
                            <View>
                                <TextInput
                                    style={styles.userinput}
                                    placeholder="Enter Contact Number"
                                    placeholderTextColor="gray"
                                    keyboardType="numeric"
                                    maxLength={10}
                                    onChangeText={val => setData({ ...data, mobile_no: val })}
                                />
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
                                {/* Adhar Number Input */}
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.vendorlabel}>Adhar Number</Text>
                                    <TextInput
                                        style={styles.userinput}
                                        placeholder=" Enter Adhar Number"
                                        placeholderTextColor="gray"
                                        keyboardType="numeric"
                                        maxLength={12}
                                        onChangeText={val => setData({ ...data, adhar_no: val })}
                                    />
                                </View>

                                {/* Upload Adhar Image */}
                                <View style={{ alignItems: 'center' }}>
                                    <Text style={styles.vendorlabel}>Upload Adhar</Text>

                                    <TouchableOpacity onPress={onSelectImage1}>
                                        <Image
                                            style={{ width: 50, height: 50, marginTop: 5 }}
                                            source={
                                                selectedAdharImage
                                                    ? { uri: selectedAdharImage }
                                                    : require('../../assets/Images/uploaditemimg.png')
                                            }
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.vendorlabel}>Driver Licence Number</Text>
                                    <TextInput
                                        style={styles.userinput}
                                        placeholder=" Enter Driver Licence Number"
                                        placeholderTextColor="gray"
                                        maxLength={16}
                                        onChangeText={val => setData({ ...data, license_no: val })}
                                    />
                                </View>
                                <View style={{ alignItems: 'center' }}>
                                    <Text style={styles.vendorlabel}>Upload Licence</Text>
                                    
                                    <TouchableOpacity onPress={onSelectImage2}>                                    
                                        <Image
                                            style={{ width: 50, height: 50, marginTop: 5 }}
                                            source={
                                                selectedLicenceImage
                                                    ? { uri: selectedLicenceImage }
                                                    : require('../../assets/Images/uploaditemimg.png')
                                            }
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.vendorlabel}>Joing  Date</Text>
                                    <Text style={styles.textrequire}>*</Text>
                                </View>
                                <View flexDirection="row" style={styles.userinputrcr}>
                                    <Text style={{ fontSize: 15, color: 'gray' }}>
                                        {data.joing_date || 'Select Joining Date'}
                                    </Text>
                                    <TouchableOpacity onPress={showFromDatePicker}>
                                        <Image
                                            style={styles.dateimg}
                                            source={require('../../assets/Images/month.png')}
                                        />
                                    </TouchableOpacity>
                                    {/* <Button title="Show Date Picker" /> */}
                                </View>
                                <DateTimePickerModal
                                    isVisible={isFromDatePickerVisible}
                                    mode="date"
                                    onConfirm={handlefromConfirm}
                                    onCancel={hideFromDatePicker}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <View style={styles.registerbtn} flexDirection="row">
                <TouchableOpacity onPress={registerationdata} style={styles.companybtn}>
                    <LinearGradient
                        colors={['#fdcd33', '#dc7e00']}
                        style={styles.vendorbtn}>
                        {isLoading ? (
                            <Text style={[styles.textSign, { color: '#fff' }]}>Loading...</Text>
                        ) : (
                            <Text
                                style={[
                                    styles.textSign,
                                    {
                                        color: '#fff',
                                        textAlign: 'center',
                                        fontWeight: 'bold',
                                        fontSize: 15,
                                        textTransform: 'capitalize',
                                    },
                                ]}>
                                save
                            </Text>
                        )}
                    </LinearGradient>
                </TouchableOpacity>

            </View>
        </View>
    );
};

export default DriverEntry;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'whitesmoke',
    },
    header: {
        flex: 1,
        alignItems: 'center',
        borderBottomRightRadius: 400,
        borderBottomLeftRadius: 400,

    },
    footer: {
        padding: 10,
    },

    textInput: {
        flex: 1,
        marginTop: Platform.OS === 'ios' ? 0 : -5,
        paddingLeft: 10,
        color: '#05375a',
        fontSize: 18,
    },
    button: {
        alignItems: 'center',
        marginTop: 20,
    },
    vendorcard: {
        backgroundColor: 'white',
        padding: 12,
        //marginBottom: 8,
        width: '100%',
        borderRadius: 15,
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
    vendorlabel: {
        color: 'black',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
    },

    userinput: {
        width: '100%',
        height: 50,
        marginBottom: 10,
        fontSize: 16,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
    },
    userinputcombo: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'gray',
        textTransform: 'capitalize',
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 1,
        // backgroundColor: "white",
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 1,
        marginBottom: 8,
        height: 50,
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioLabel: {
        marginLeft: 1,
        marginRight: 5,
        fontSize: 16,
        color: 'gray',
    },
    vendordetails: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#b31f63',
        borderStyle: 'dashed',
        paddingBottom: 12,
        marginBottom: 12,
    },
    vendorname: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    active: {
        fontSize: 15,
        fontWeight: 'bold',
        paddingLeft: 15,
        paddingRight: 15,
        paddingBottom: 4,
        paddingTop: 4,
        borderRadius: 10,
        color: 'white',
        backgroundColor: 'green',
    },
    inactive: {
        fontSize: 15,
        fontWeight: 'bold',
        paddingLeft: 15,
        paddingRight: 15,
        paddingBottom: 4,
        paddingTop: 4,
        borderRadius: 10,
        color: 'white',
        backgroundColor: 'red',
    },
    registerbtn: {
        backgroundColor: '#fff',
        padding: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    vendorbtn: {
        borderRadius: 20,
        background: 'radial-gradient(#ad1e5f, #3d041e)',
        padding: 10,
        textAlign: 'center',
        color: '#fff',
        marginTop: 5,
    },
    comregister: {
        borderRadius: 20,
        padding: 10,
        textAlign: 'center',
        color: '#000',
        marginTop: 5,
    },
    registervendor: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    vendorchild: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        //justifyContent: "start",
    },
    admin: {
        color: '#ad1e5f',
        background: 'radial-gradient(#ad1e5f, #3d041e)',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 18,
        padding: 10,
        margin: 8,
        borderRadius: 25,
    },
    admintext: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 22,
        padding: 10,
    },
    orderimg: {
        width: 30,
        height: 30,
    },
    companybtn: {
        width: '100%',
    },
    boxcheck: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    boxcheckone: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    labelname: {
        color: '#757373',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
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
});
