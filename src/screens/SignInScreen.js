import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  StatusBar,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useMutation } from '@tanstack/react-query';
import { userlogin } from '../utils/api';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { login } from '../redux/store';
import { BottomTabBar } from '@react-navigation/bottom-tabs';
import SweetAlert from 'react-native-sweet-alert';

const SignInScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [data, setData] = React.useState({
    mobile: '',
    password: '',
    secure: true,
  });
    const handleSubmit = (tag) => {
         if(data.mobile === '' || data.password === ''){
            alert('Please fill all fields');
            return;
        }
        const formData = new FormData();
        formData.append("mobile", data.mobile);
        formData.append("password", data.password);
        formData.append("action", "login");

        // ---- Dispatch API -----
        dispatch(userlogin(formData))
            .then((res) => {
                const isSuccess = res?.data?.success === true;
                const title = isSuccess ? "Success" : "Error";
                const message = res.data.msg || "Something went wrong";
                if (isSuccess === true || isSuccess === "true") {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#4CAF50',
                        style: 'success',
                    },
                        
                    );
                } else {
                    SweetAlert.showAlertWithOptions({
                        title,
                        subTitle: message,
                        confirmButtonTitle: 'OK',
                        confirmButtonColor: '#E53935',
                        style: 'error',
                    });
                }
            })
            .catch((error) => {
                // setLoading(false);
                // console.log("error in CreateActivity", error);
                SweetAlert.showAlertWithOptions({
                    title: "Error",
                    subTitle: "Request failed",
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#E53935',
                    style: 'error',
                });
            })
            // .finally(()=>setLoading(false));
    };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1b2545" barStyle="light-content" />

      {/* 🔥 Curved Header */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/Images/tplogo.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to your account</Text>
      </View>

      {/* Curve effect */}
      <View style={styles.curve} />

      {/* Card */}
      <View style={styles.card}>

        {/* Mobile */}
        <View style={styles.inputBox}>
          <FontAwesome name="mobile" size={18} color="#1b2545" />
          <TextInput
            placeholder="Mobile Number"
            placeholderTextColor="#1f1e1e" 
            maxLength={10}
            keyboardType="numeric"
            style={styles.input}
            onChangeText={val => setData({ ...data, mobile: val })}
          />
        </View>

        {/* Password */}
        <View style={styles.inputBox}>
          <FontAwesome name="lock" size={18} color="#1b2545" />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#1c1b1b" 
            secureTextEntry={data.secure}
            style={styles.input}
            onChangeText={val => setData({ ...data, password: val })}
          />
          <TouchableOpacity
            onPress={() => setData({ ...data, secure: !data.secure })}
          >
            <Feather
              name={data.secure ? 'eye-off' : 'eye'}
              size={18}
              color="#555"
            />
          </TouchableOpacity>
        </View>

        {/* 🔥 Cover Style Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
           handleSubmit()
          }
        >
        <Text  style={styles.buttonText}>
          Login
          </Text>
        </TouchableOpacity>

        {/* Register */}
        <TouchableOpacity onPress={() => navigation.navigate('SignUpScreen')}>
          <Text style={styles.registerText}>
            New user? Create account
          </Text>
           
        </TouchableOpacity>
         <TouchableOpacity onPress={() => navigation.navigate('SignUpScreen')}>
          <Text style={styles.registerText}>
             Forget password
          </Text>
           
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        Powered by Chaaruvi Infotech Pvt Ltd
      </Text>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
  },

  header: {
    backgroundColor: '#1b2545',
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 100,
    height: 100,
    marginTop:90,
    backgroundColor:'white',
    borderRadius:50

  },

  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },

  subtitle: {
    color: '#ccc',
  },

  /* 🔥 Curve */
  curve: {
    backgroundColor: '#1b2545',
    height: 90,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    transform: [{ scaleX: 1.2 }],
    // marginTop:30
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -40,
    borderRadius: 20,
    padding: 20,
    elevation: 8,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f6',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
    height: 50,
    color:'black'
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: '#656363',
   
  },

  /* 🔥 Cover Button */
  button: {
    marginTop: 10,
    backgroundColor: '#1b2545',
    padding: 16,
    borderRadius: 50, // pill shape
    alignItems: 'center',

    // shadow (premium look)
    elevation: 6,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  registerText: {
    textAlign: 'center',
    marginTop: 15,
    color: '#1b2545',
  },

  footer: {
    textAlign: 'center',
    marginTop: 20,
    color: '#777',
    fontSize: 12,
  },
});