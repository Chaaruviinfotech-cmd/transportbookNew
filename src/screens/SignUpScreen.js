import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/core';
import { useMutation } from '@tanstack/react-query';
import { OtpVarification, UserRegister } from '../utils/api';
import SignInScreen from './SignInScreen';
import SweetAlert from 'react-native-sweet-alert';
import GenOtp from './GenOtp';

const SignUpScreen = () => {
  const [secure, setSecure] = useState(true);


  const navigation = useNavigation(); Feather.loadFont();
  const [form, setForm] = React.useState({ user_name: '', mobile: '', password: '', check_textInputChange: false, secureTextEntry: true, });
  // const { mutate, isLoading } = useMutation(register, { // onSuccess: res => { // console.log('usercheck', res.data); // if (res?.data?.success == true) { // const user = res?.data?.data[0]; // dispatch(login(user)); // navigation.navigate('SignInScreen'); // } else { // alert(res?.data?.msg); // } // }, // });

  const { mutate, isLoading } = useMutation({
    mutationFn: UserRegister,
    onSuccess: async data => {
      console.log('data', data);
      if (data.data.success == true) {
        SweetAlert.showAlertWithOptions({
          title: data.data.msg, subTitle: '',
          confirmButtonTitle: 'OK',
          confirmButtonColor: '#000',
          otherButtonTitle: 'Cancel',
          otherButtonColor: '#dedede',
          style: 'success',
          cancellable: true,
        },
          callback => console.log(form.mobile)
        );
        navigation.navigate('GenOtp',{user_name:form.user_name,mobile:form.mobile})}
      else { SweetAlert.showAlertWithOptions({ title: data.data.msg, subTitle: '', confirmButtonTitle: 'OK', confirmButtonColor: '#000', otherButtonTitle: 'Cancel', otherButtonColor: '#dedede', style: 'error', cancellable: true, }, callback => console.log('callback'),); }
    },
  }); 

  const handlepassword = val => { setForm({ ...form, password: val, }); }; const updateconfirmTextEntry = () => { setForm({ ...form, secureConfirm: !form.secureConfirm, }); };
return (
  <View style={styles.container}>
    <StatusBar backgroundColor="#2c3961" barStyle="light-content" />

    {/* HEADER */}
    <LinearGradient
      colors={['#1b2545', '#1b2545']}
      style={styles.header}>
      <Text style={styles.smallText}>Create Account</Text>
      <Text style={styles.bigText}>Sign Up</Text>
    </LinearGradient>

    {/* FORM CARD */}
    <View style={styles.footer}>

      <View style={styles.inputBox}>
        <FontAwesome name='user' color='#888' size={18} />
        <TextInput
          placeholder="User Name"
          placeholderTextColor="#1f1e1e"
          style={styles.input}
          onChangeText={val => setForm({ ...form, user_name: val })}
        />
      </View>

      <View style={styles.inputBox}>
        <FontAwesome name='mobile' color='#888' size={18} />
        <TextInput
          placeholder="Mobile Number"
          placeholderTextColor="#1f1e1e"
          maxLength={10}
          style={styles.input}
          onChangeText={val => setForm({ ...form, mobile: val })}
        />
      </View>



      {/* BUTTON */}
      <TouchableOpacity
        style={styles.signBtn}
        onPress={() =>
          mutate({
            user_name: form.user_name,
            mobile: form.mobile,
            // password: data.password,
          })
        }>
        <LinearGradient
          colors={['#1b2545', '#1b2545']}
          style={styles.signIn}>

          <Text style={styles.textSign}>
            {isLoading ? 'Loading...' : 'Sign Up'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      <Text
        style={styles.loginText}
        onPress={() => navigation.navigate('SignInScreen')}>
        Already have an account? Login
      </Text>
    </View>

    {/* FOOTER */}
    <View style={styles.bottom}>
      <Text style={styles.poweredby}>
        Powered by Chaaruvi Infotech Pvt Ltd
      </Text>
    </View>
  </View>
);

};

export default SignUpScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },

  header: {
    height: 260,
    padding: 30,
    justifyContent: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  smallText: {
    color: '#fff',
    fontSize: 16,
  },

  bigText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 5,
  },

  footer: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -80,
    borderRadius: 20,
    padding: 20,
    elevation: 6,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
    backgroundColor: '#fafafa',
  },

  input: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    color: '#333',
  },

  signBtn: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 10,
  },

  signIn: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textSign: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  loginText: {
    textAlign: 'center',
    marginTop: 15,
    color: '#777',
  },

  bottom: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#1b2545',
  },

  poweredby: {
    textAlign: 'center',
    color: '#fff',
    padding: 8,
  },
});