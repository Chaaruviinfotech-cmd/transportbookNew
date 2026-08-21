import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
  Alert,
  TextInput,
  ImageBackground,
} from 'react-native';
import { useMutation } from '@tanstack/react-query';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/core';
import { useIsFocused } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { logout } from '../redux/store';
import SweetAlert from 'react-native-sweet-alert';
import { useSelector, useDispatch } from 'react-redux';
import { Updateprofile } from '../utils/api';
function FocusAwareStatusBar(props) {
  MaterialCommunityIcons.loadFont();
  const isFocused = useIsFocused();

  return isFocused ? <StatusBar {...props} /> : null;
}

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { password, mobile_no, user_name, user_img, user_id } =
    useSelector(state => ({
      user_id: state?.auth?.user?.user_id,
      password: state?.auth?.user?.password,
      mobile_no: state?.auth?.user?.mobile_no,
      user_name: state?.auth?.user?.user_name,
      user_img: state?.auth?.user?.user_img,
    }));
  //edit profile
  const [data, setData] = React.useState({
    user_id: user_id,
    user_name: user_name,
    password: password,
    // firm_name: firm_name,
    mobile_no: mobile_no,
    user_img: user_img,
    selectedStallImage: `https://the-urban.co.in/soft/urban/upload/stall/stallimg/${user_img}`,
    check_textInputChange: false,
    secureTextEntry: true,
    secureConfirm: false,
  });

  //alert(selectedValue);
  const { mutate, isLoading } = useMutation({
    mutationFn: Updateprofile,
    onSuccess: async data => {
      // ToastAndroid.showWithGravityAndOffset(
      //   data.data.msg,
      //   // 'test',
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   25,
      //   50,
      // );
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
        navigation.navigate('ProfileScreen');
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

  const registerationdata = () => {
    mutate({
      user_id: data.user_id,
      //user_type: data.user_type,
      user_name: data.user_name,
      // vendor_id: data.vendor_id,
      password: data.password,
      //firm_name: data.firm_name,
      //stall_no: data.stall_no,
      mobile_no: data.mobile_no,
      //user_img: data.user_img,
      user_img: selectedStallImage,
    });
  };

  // for user image
  const [selectedStallImage, setSelectedStallImage] = useState(
    `https://the-urban.co.in/soft/urban/upload/stall/stallimg/${user_img}`,
  );
  const onSelectImage = async () => {
    // alert('ok');
    const permissionStatus = 'granted';

    Alert.alert('Add Profile Picture', 'Choose an option', [
      { text: 'Camera', onPress: onCamera },
      { text: 'Gallery', onPress: onGallery },
      { text: 'Cancel', onPress: () => { } },
    ]);
  };

  function onGallery() {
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
        setSelectedStallImage(imageUri);
        setData({ ...data, user_img: setSelectedStallImage });
      }
    });
  }
  function onCamera() {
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
        setSelectedStallImage(imageUri);
        setData({
          ...data,
          selectedStallImage: selectedStallImage.path,
        });
      }
    });
  }

  const updateconfirmTextEntry = () => {
    setData({
      ...data,
      secureConfirm: !data.secureConfirm,
    });
  };
  return (
    <>
      <View style={styles.container}>
        <StatusBar backgroundColor="#2c3961" barStyle="white-content" />
        <ScrollView>
          <View style={styles.header}>
            <ImageBackground
              source={require('../../assets/Images/img2.jpg')}
              resizeMode="cover"
              style={styles.imagebg}>
              <View style={styles.stalluser}>
                <View
                  style={{
                    flexDirection: 'row',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 10,
                  }}>
                  <View
                    style={{
                      borderWidth: 2,
                      borderRadius: 100,
                      //padding: 2,
                      borderColor: '#fff',
                      backgroundColor: 'white',
                      alignItems: 'center',
                    }}>
                    <ImageBackground
                      source={{ uri: selectedStallImage }}
                      style={{
                        borderWidth: 1,
                        width: 125,
                        height: 125,
                        borderRadius: 150,
                      }}
                      imageStyle={{ borderRadius: 150 }}
                    />
                    {/* <Image
                      style={{
                        borderWidth: 1,
                        width: 125,
                        height: 125,
                        borderRadius: 150,
                      }}
                      source={{
                        uri: `https://the-urban.co.in/soft/urban/upload/stall/stallimg/${user_img}`,
                      }}
                    /> */}
                  </View>
                  <View
                    style={{
                      position: 'absolute',
                      bottom: 15,
                      right: 8,
                      backgroundColor: '#fff',
                      borderRadius: 100,
                      padding: 8,
                      borderWidth: 1,
                      borderColor: '#a09e9e',
                    }}>
                    <TouchableOpacity onPress={onSelectImage}>
                      <Image
                        style={{
                          borderWidth: 1,
                          width: 30,
                          height: 30,
                        }}
                        source={require('../../assets/Images/camera.png')}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </ImageBackground>
          </View>
          <View style={styles.footer}>
            {/* <View style={styles.fieldSet}>
              <Text style={styles.legend}>Stall Name</Text>
              <View
                flexDirection="row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 12,
                }}>
                <Fontisto name="shopping-store" color={'gray'} size={20} />
                <TextInput
                  style={styles.userinput}
                  placeholder="admin@gmail.com"
                  placeholderTextColor="gray"
                  value={firm_name}
                />
              </View>
            </View> */}
            <View style={styles.fieldSet}>
              <Text style={styles.legend}>User Name</Text>
              <View
                flexDirection="row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 12,
                }}>
                <Feather name="user" color="grey" size={18} />
                <TextInput
                  style={styles.userinput}
                  value={data.user_name}
                  placeholder="Lily"
                  placeholderTextColor="gray"
                  onChangeText={val => setData({ ...data, user_name: val })}
                />
              </View>
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.legend}>Mobile No.</Text>
              <View
                flexDirection="row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 12,
                }}>
                <Feather name="phone-call" color="grey" size={18} />
                <TextInput
                  style={styles.userinput}
                  value={data.mobile_no}
                  placeholder="Contact Number"
                  keyboardType="numeric"
                  placeholderTextColor="gray"
                  maxLength={10}
                  onChangeText={val => setData({ ...data, mobile_no: val })}
                />
              </View>
            </View>
            <View style={styles.fieldSet}>
              <Text style={styles.legend}>Password</Text>
              <View
                flexDirection="row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 12,
                }}>
                <TouchableOpacity onPress={updateconfirmTextEntry}>
                  {data.secureConfirm ? (
                    <Feather name="eye" color="grey" size={15} />
                  ) : (
                    <Feather name="eye-off" color="grey" size={15} />
                  )}
                </TouchableOpacity>
                <TextInput
                  style={styles.userinput}
                  placeholder="....."
                  value={data.password}
                  placeholderTextColor="gray"
                  secureTextEntry={data.secureConfirm ? false : true}
                  onChangeText={val => setData({ ...data, password: val })}
                />
              </View>
            </View>
            <LinearGradient
              colors={['#08c108', '#08c108']}
              style={styles.profilebtn}>
              <TouchableOpacity onPress={registerationdata}>
                {isLoading ? (
                  <Text style={[styles.textSign, { color: '#fff' }]}>
                    Loading...
                  </Text>
                ) : (
                  <Text
                    style={{
                      color: '#fff',
                      fontSize: 15,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                    Edit Profile
                  </Text>
                )}
              </TouchableOpacity>
            </LinearGradient>

            <LinearGradient
              colors={['#2c3961', '#dc951f']}
              style={styles.profilebtn}>
              <Text
                style={{
                  color: '#fff',
                  fontSize: 15,
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
                onPress={() => {
                  dispatch(logout());

                  setTimeout(() => {
                    navigation.navigate('SignInScreen');
                  }, 100);
                }}>
                Log Out
              </Text>
            </LinearGradient>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: '#fff',
    //  borderRightWidth: 10,

    height: '100%',
  },
  header: {
    //flex: 1,
    backgroundColor: '#181818d6',
    borderRightColor: '#677ae7',
    paddingBottom: 25,
    //paddingTop: 20,

    //borderBottomLeftRadius: 30,
    //borderBottomRightRadius: 30,
  },
  footer: {
    //flex: 4,
    backgroundColor: '#fff',
    //margin: 10,
    padding: 12,
    paddingTop: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: 'relative',
    bottom: 40,
    borderWidth: 1,
    borderColor: '#a09e9e',
    borderBottomWidth: 0,
  },

  fieldSet: {
    margin: 15,
    //paddingHorizontal: 10,
    padding: 1,
    borderRadius: 20,
    borderWidth: 1,
    //alignItems: 'center',
    borderColor: '#a09e9e',
    backgroundColor: 'whitesmoke',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  legend: {
    fontSize: 13,
    position: 'absolute',
    top: -14,
    left: 16,
    //fontWeight: 'bold',
    backgroundColor: '#2c3961',
    //color: '#6e6b6b',
    color: '#fff',
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    // padding: 1,
    paddingLeft: 4,
    paddingRight: 4,
  },
  userinput: {
    fontSize: 15,
    color: 'gray',
  },
  profilebtn: {
    borderRadius: 20,
    background: 'radial-gradient(#ad1e5f, #3d041e)',
    padding: 10,
    textAlign: 'center',
    color: '#fff',
    margin: 15,
  },
  imagebg: {
    flex: 1,
    justifyContent: 'center',
    height: 200,
    //backgroundColor: '#000',
  },
  stalluser: {
    height: 200,
    backgroundColor: '#000000b5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 15,
  },
});
