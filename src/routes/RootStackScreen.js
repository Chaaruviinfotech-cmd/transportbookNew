import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { useDispatch } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { logout } from '../redux/store';
import BottomTabNavigator from './BottomTab';
import { useQuery } from '@tanstack/react-query';

import { View, Text, TouchableOpacity } from 'react-native';
import SplashScreen from '../screens/SplashScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import DashboardList from '../screens/DashboardList';
import PartyMaster from '../screens/PartyMaster';
import DeductionType from '../screens/DeductionType';
import ChargeType from '../screens/ChargeType';
import TripList from '../screens/TripList';
import StateMaster from '../screens/StateMaster';
import PlaceMaster from '../screens/PlaceMaster';
import Dashboard from '../screens/Dashboard';
import MasterList from '../screens/MasterList';
import DistrictMaster from '../screens/DistrictMaster';
import VehicleMaster from '../screens/VehicleMaster';
import VehicleOwnerMaster from '../screens/VehicleOwnerMaster';
import DriverMaster from '../screens/DriverMaster';
import DriverEntry from '../screens/DriverEntry';
import TranspoterMaster from '../screens/TranspoterMaster';
import TripEntry from '../screens/TripEntry';
import TripDetails from '../screens/TripDetails';
import AddDriverPayment from '../screens/AddDriverPayment';
import DriverRoute from '../screens/DriverRoute';
import PartyRoute from '../screens/PartyRoute';
import PartyKhata from '../screens/PartyKhata';
import PartiesDetails from '../screens/PartiesDetails';
import TripsRoute from '../screens/TripsRoute';
import PassbookRoute from '../screens/PassbookRoute';
import InvoicesRoute from '../screens/InvoicesRoute';
import ProfitRoute from '../screens/ProfitRoute';
import BalanceReport from '../screens/BalanceReport';
import BalanceDetailsRep from '../screens/BalanceDetailsRep';
import InvoiceCreate from '../screens/InvoiceCreate';
import DigitalInvoice from '../screens/DigitalInvoice';
import PartyInvoice from '../screens/PartyInvoice';
import PartyDash from '../screens/PartyDash';
import CollectionReminders from '../screens/CollectionReminders';
import UnpaidTrip from '../screens/UnpaidTrip';
import DigitalInvView from '../screens/DigitalInvView';
import UpdateTripEntry from '../screens/UpdateTripEntry';
import InvoiceView from '../screens/InvoiceView';
import SupplierReport from '../screens/SupplierReport';
import SupplierDetails from '../screens/SupplierDetails';
import SupplierTrip from '../screens/SupplierTrip';
import SupplierBalanceDetails from '../screens/SupplierBalanceDetails';
import TruckSupplier from '../screens/TruckSupplier';
import Suppliers from '../screens/Suppliers';
import Drivers from '../screens/Drivers';
import DriverDetails from '../screens/DriverDetails';
import GenOtp from '../screens/GenOtp';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';

// import OtherIncomeReport from '../screens/OtherIncomeReport';r

const RootStack = createNativeStackNavigator();

const RootStackScreen = ({ }) => {
  const state = useSelector(state => ({ state: state }));
  const navigation = useNavigation();
  const dispatch = useDispatch();
  console.log('state', state);
  const [userdata, setData] = React.useState({
    path: state?.state?.auth?.user?.user_type,
  });
  const { user } = useSelector(state => ({
    user: state?.auth?.user?.id,
  }));



  //alert(cartdata.length);
  if (userdata.path == 'Stalls') {
    setData({ ...userdata, path: 'Stalls' });
  }
  if (userdata.path == 'Admin') {
    setData({ ...userdata, path: 'Dashboard' });
  }
  const { isLoggedIn } = useSelector(state => ({
    isLoggedIn: state.auth.isLoggedIn,
    user: state.auth.user,
  }));
  console.log('usertype', userdata);
  const [ShowSplashScreen, setShowSplashScreen] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setShowSplashScreen(false);
    }, 3000);
  }, []);
  return (
    <RootStack.Navigator
      initialRouteName={isLoggedIn ? userdata.path : 'SplashScreen'}
      headerMode="screen"
      screenOptions={{
        headerTitleAlign: 'center',
        headerShown: true,
        headerStyle: {
          backgroundColor: '#ff8c00',
        },
      }}>
      {isLoggedIn ? (
        <>
          {ShowSplashScreen ? (
            <RootStack.Screen
              name="SplashScreen"
              component={SplashScreen}
              options={{
                headerShown: false,
                headerTintColor: '#000',
                headerStyle: {
                  backgroundColor: '#fff',
                },
              }}
            />
          ) : null}
          <RootStack.Screen
            name="BottomTabNavigator"
            component={BottomTabNavigator}
            options={{
              headerShown: false,
              headerTintColor: '#fff',
              headerRight: () => (
                <>
                  <TouchableOpacity
                    style={{ flexDirection: 'row' }}
                    onPress={() => {
                      dispatch(logout());

                      setTimeout(() => {
                        navigation.navigate('SignInScreen');
                      }, 100);
                    }}>
                    <AntDesign
                      name="poweroff"
                      color={'#292821'}
                      size={25}
                      fontWeight={'bold'}
                    />
                  </TouchableOpacity>
                </>
              ),
              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#292821',
                    fontSize: 24,
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                  }}>
                  {userdata.path}
                </Text>
              ),
              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="DriverRoute"
            component={DriverRoute}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver Route
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="PartyRoute"
            component={PartyRoute}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />


          <RootStack.Screen
            name="AddDriverPayment"
            component={AddDriverPayment}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver Route
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />


          <RootStack.Screen
            name="PartyKhata"
            component={PartyKhata}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  parties
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="PartiesDetails"
            component={PartiesDetails}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Parties Details
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="TripsRoute"
            component={TripsRoute}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver Route
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="PassbookRoute"
            component={PassbookRoute}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver Route
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="ProfitRoute"
            component={ProfitRoute}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="InvoicesRoute"
            component={InvoicesRoute}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          {/* Main Screem  */}
          <RootStack.Screen
            name="MasterList"
            component={MasterList}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 24,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  master list
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#222222',
              },
            }}
          />
          <RootStack.Screen
            name="Dashboard"
            component={Dashboard}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 24,
                    fontWeight: 'bold',
                  }}>
                  Dashboard
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
              headerRight: () => (
                <Ionicons
                  onPress={() => {
                    navigation.navigate('MasterList');
                  }}
                  name="list-outline"
                  color={'white'}
                  size={25}
                  marginRight={10}
                />
              ),
            }}
          />

          <RootStack.Screen
            name="DashboardList"
            component={DashboardList}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 24,
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                  }}>

                </Text>
              ),

              headerStyle: {
                backgroundColor: '#377D71',
                fontSize: 60,
              },
            }}
          />

          <RootStack.Screen
            name="TripList"
            component={TripList}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  trips
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="TripEntry"
            component={TripEntry}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  add trip
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="TripDetails"
            component={TripDetails}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  trip Details
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          {/* Master Screen */}


          <RootStack.Screen
            name="PartyMaster"
            component={PartyMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 24,
                    fontWeight: 'bold',
                  }}>
                  Party Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="PlaceMaster"
            component={PlaceMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                  }}>
                  City Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="DeductionType"
            component={DeductionType}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Deduction Type
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="ChargeType"
            component={ChargeType}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  charge Type
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="StateMaster"
            component={StateMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                  }}>
                  state Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="DistrictMaster"
            component={DistrictMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                  }}>
                  District Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="VehicleMaster"
            component={VehicleMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  vehicle Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="VehicleOwnerMaster"
            component={VehicleOwnerMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Vehicle Owner Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="DriverMaster"
            component={DriverMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver list
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="DriverEntry"
            component={DriverEntry}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver Entry
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />


          <RootStack.Screen
            name="InvoiceCreate"
            component={InvoiceCreate}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Invoice Entry
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="TranspoterMaster"
            component={TranspoterMaster}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 24,
                    fontWeight: 'bold',
                  }}>
                  Transporter Master
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="BalanceReport"
            component={BalanceReport}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Balance Report
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="BalanceDetailsRep"
            component={BalanceDetailsRep}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Balance  Details Report
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
  <RootStack.Screen
            name="PartyDash"
            component={PartyDash}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  party
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

           <RootStack.Screen
            name="CollectionReminders"
            component={CollectionReminders}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  my reminders
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="UnpaidTrip"
            component={UnpaidTrip}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Unpaid Trips
                </Text>
              ),
              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="PartyInvoice"
            component={PartyInvoice}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  thakur Roadways
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />


          <RootStack.Screen
            name="DigitalInvoice"
            component={DigitalInvoice}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  invoices
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="DigitalInvView"
            component={DigitalInvView}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

           <RootStack.Screen
            name="UpdateTripEntry"
            component={UpdateTripEntry}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  update trip entry
                </Text>
              ),
              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="InvoiceView"
            component={InvoiceView}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  create invoice
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
           <RootStack.Screen
            name="SupplierDetails"
            component={SupplierDetails}
            options={{
              headerShown: false,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Supplier Details
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

 <RootStack.Screen
            name="SupplierReport"
            component={SupplierReport}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Supplier balance Report
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

           <RootStack.Screen
            name="SupplierTrip"
            component={SupplierTrip}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                   Add  Trip 
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
<RootStack.Screen
            name="SupplierBalanceDetails"
            component={SupplierBalanceDetails}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Supplier balance Details
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
          <RootStack.Screen
            name="TruckSupplier"
            component={TruckSupplier}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Truck Supplier
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

           <RootStack.Screen
            name="Suppliers"
            component={Suppliers}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Suppliers
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
           <RootStack.Screen
            name="Drivers"
            component={Drivers}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Drivers
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

         
          <RootStack.Screen
            name="DriverDetails"
            component={DriverDetails}
            options={{
              headerShown: true,
              headerTintColor: '#fff',

              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Driver Details
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
        </>
      ) : (
        <>
          {ShowSplashScreen ? (
            <RootStack.Screen
              name="SplashScreen"
              component={SplashScreen}
              options={{
                headerShown: false,
                headerTintColor: '#000',
                headerStyle: {
                  backgroundColor: '#fff',
                },
              }}
            />
          ) : null}
          <RootStack.Screen
            options={{
              headerShown: false,
              headerStyle: {
                backgroundColor: '#fff',
              },
            }}
            name="SignInScreen"
            component={SignInScreen}
          />
          <RootStack.Screen
            options={{
              headerShown: false,
              headerStyle: {
                backgroundColor: '#fff',
              },
              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#000',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                  Verify OTP
                </Text>
              ),
            }}
            name="SignUpScreen"
            component={SignUpScreen}
          />
           <RootStack.Screen
            name="GenOtp"
            component={GenOtp}
            options={{
              headerShown: true,
              headerTintColor: '#fff',
              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                 Varify Otp
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />

          <RootStack.Screen
            name="RoleSelectionScreen"
            component={RoleSelectionScreen}
            options={{
              headerShown: true,
              headerTintColor: '#fff',
              headerTitle: () => (
                <Text
                  style={{
                    fontFamily: 'ibarra-regular',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                Role Selection Screen
                </Text>
              ),

              headerStyle: {
                backgroundColor: '#2c3961',
              },
            }}
          />
        </>
      )}
    </RootStack.Navigator>
  );
};

export default RootStackScreen;
