import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Modal,
    ImageBackground,
} from 'react-native';
import { useMutation, useQuery } from '@tanstack/react-query';
import { varified } from '../redux/store';
import SweetAlert from 'react-native-sweet-alert';
import { createPassword, genOtp, GetOtp, OtpVarification, ResendOtp } from '../utils/api';
import SignInScreen from './SignInScreen';
import { useDispatch } from 'react-redux';

import Dashboard from './Dashboard';
import RoleSelectionScreen from './RoleSelectionScreen';

const GenOtp = ({ navigation,route }) => {
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
 const dispatch = useDispatch();

const {  user_name, mobile } = route.params;
const otpInputs = useRef([]);
console.log("user_name",mobile);
  const [data, setData] = useState({
      userType: '', // just a string value (e.g., '1', '2' etc.)
      userid: '',
      mobile: '',
      password: '',
      con_pass: '',
    })

  const mutation = useMutation({
  mutationFn: OtpVarification,
  onSuccess: async data => {
    if (data?.data?.success) {
      SweetAlert.showAlertWithOptions({
        title: data.data.msg,
        subTitle: '',
        confirmButtonTitle: 'OK',
        confirmButtonColor: '#000',
        otherButtonTitle: 'Cancel',
        otherButtonColor: '#dedede',
        style: 'success',
        cancellable: true,
      }, callback => {
        if (callback) {
          navigation.navigate('RoleSelectionScreen', { user_name:user_name, mobile:mobile });
          // setOtpModalVisible(true);   // ✅ Show modal
          // setOtpAlertShown(true);     // Prevent multiple triggers
        }
      });
    } else {
      SweetAlert.showAlertWithOptions({
        title: data.data.msg,
        subTitle: '',
        confirmButtonTitle: 'OK',
        confirmButtonColor: '#000',
        otherButtonTitle: 'Cancel',
        otherButtonColor: '#dedede',
        style: 'error',
        cancellable: true,
      });
    }
  },
  onError: error => {
    console.log('Mutation error:', error);
  },
});


// const mutation1 = useMutation({
//   mutationFn: createPassword,
//   onSuccess: async response => {
//     if (response?.data?.success) {
//       SweetAlert.showAlertWithOptions({
//         title: 'password created',
//         subTitle: 'Your Password Created Successfully.',
//         confirmButtonTitle: 'OK',
//         confirmButtonColor: '#000',
//         otherButtonTitle: 'Cancel',
//         otherButtonColor: '#dedede',
//         style: 'success',
//         cancellable: true,
//       }, 
//       callback => {
//         if (callback) {
//           navigation.navigate('Login');
//         }
//       });
//     } else {
//       SweetAlert.showAlertWithOptions({
//         title: response.data.msg,
//         subTitle: '',
//         confirmButtonTitle: 'OK',
//         confirmButtonColor: '#000',
//         otherButtonTitle: 'Cancel',
//         otherButtonColor: '#dedede',
//         style: 'error',
//         cancellable: true,
//       }, callback => {
//         if (callback) {
//           navigation.navigate('Login');
//         }
//       });
//     }
//   },
//   onError: error => {
//     console.log('Mutation error:', error);
//   },
// });

 
// const {
//     data: selectotp,
//     error: stateotprror,
//     status: statetotpstatus,
//   } = useQuery({
//     queryKey: ['GetOtp'],
//     queryFn: GetOtp,
//   });
// const otp1 = selectotp?.GetOtp?.data?.data[0] || [];

const mutation1 = useMutation({
  mutationFn: ResendOtp,
  onSuccess: async (data) => {
    console.log('data', data);

    if (data?.data?.success === true) {
      SweetAlert.showAlertWithOptions(
        {
          title: data.data.msg,
          confirmButtonTitle: 'OK',
          confirmButtonColor: '#000',
          style: 'success',
        },
        () => {
          console.log(form.mobile);
          // navigation.navigate('GenOtp', {
          //   user_name: form.user_name,
          //   mobile: form.mobile
          // });
        }
      );
    } else {
      SweetAlert.showAlertWithOptions({
        title: data?.data?.msg || 'User not found',
        style: 'error',
        confirmButtonTitle: 'Try Again',
      });
    }
  },

  onError: (error) => {
    SweetAlert.showAlertWithOptions({
      title: error?.message || 'Something went wrong',
      style: 'error',
      confirmButtonTitle: 'OK',
    });
  },
});

const handleOtpChange = (text, index) => {
    const newOtp = [...otpDigits];
    newOtp[index] = text;
    setOtpDigits(newOtp);

    if (text && index < otpInputs.current.length - 1) {
      otpInputs.current[index + 1].focus();
    }
  };

  const handleSubmit = () => {
    const otpValue = otpDigits.join('');
    if (otpValue.length === 4) {
      mutation.mutate({ otp: otpValue,
        user_name:user_name,
        mobile:mobile
       });
    } else {
      SweetAlert.showAlertWithOptions({
        title: 'Incomplete OTP',
        subTitle: 'Please enter all 4 digits',
        confirmButtonTitle: 'OK',
        confirmButtonColor: '#000',
        style: 'warning',
      });
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
      
        
      
        source={require('../../assets/Images/8.jpeg')} // or use a remote URI
        resizeMode="cover" // or "contain", "stretch", etc.
        style={styles.gradient} // reuse same style
      >
      <StatusBar backgroundColor="#ba2623" barStyle="light-content" />
      

      <Text style={styles.title}>OTP Verification</Text>
      <Text style={styles.subtitle}>
        Enter the 4-digit OTP sent to your mobile number.
      </Text>

     {/* <Text style={styles.subtitle}> Your OTP is {otp1.mobile_otp} </Text> */}

      <View style={styles.otpContainer}>
        {otpDigits.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpInput}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            ref={ref => otpInputs.current[index] = ref}
          />
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 }}>
  <TouchableOpacity style={[styles.button, { flex: 1, marginRight: 10 }]} onPress={handleSubmit}>
    <Text style={styles.buttonText}>Verify OTP</Text>
  </TouchableOpacity>
  <TouchableOpacity style={[styles.button, { flex: 1, marginLeft: 10 }]} onPress={() =>
    mutation1.mutate({
      mobile: mobile,
      user_name : user_name,
    })
  }>
    <Text style={styles.buttonText}>Resend OTP</Text>
  </TouchableOpacity>
</View>
    </ImageBackground>
    </View>  
  );
};

export default GenOtp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    //  padding: 30,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    color: '#13315aff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#4d4c4c',
    textAlign: 'center',
    marginBottom: 30,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    textAlign: 'center',
    fontSize: 18,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    marginLeft:8
  },
  button: {
    backgroundColor: '#ba2623',
    paddingVertical: 15,
    borderRadius: 10,
    marginHorizontal: 20,
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
    alignItems:'center'
  },
  resendText: {
    textAlign: 'center',
    color: '#555',
    textDecorationLine: 'underline',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000099', // semi-transparent background
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    width: '85%',
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#ba2623',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
   gradient: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  padding:20
},
overlay: { ...StyleSheet.absoluteFillObject,
   backgroundColor: 'rgba(252, 252, 250, 0.8)'
   },
});
