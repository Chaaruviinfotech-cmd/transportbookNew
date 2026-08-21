import React from 'react';
import {
  Text,
  StyleSheet,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/core';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import ProfileScreen from '../screens/ProfileScreen';
import Dashboard from '../screens/Dashboard';
import DashboardList from '../screens/DashboardList';
import MasterList from '../screens/MasterList';

const Tab = createBottomTabNavigator();
AntDesign.loadFont();

const BottomTabNavigator = () => {
  const state = useSelector(state => ({ state: state }));
  const { isLoggedIn, user } = useSelector(state => ({
    isLoggedIn: state.auth.isLoggedIn,
    user: state.auth.user,
  }));
  const path = state.state?.auth.user?.user_name;
  const userType = user?.user_type;
  const city = user?.city;
  const navigation = useNavigation();
  return (
    <Tab.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerTintColor: '#000',
        tabBarActiveTintColor: '#2c3961',
        headerShown: false,
      }}>
      {isLoggedIn ? (
        <>
          <Tab.Screen
            name="HomeScreen"
            component={Dashboard}
            options={{
              tabBarLabel: 'Home',
              headerShown: true,
              headerStyle: {
                backgroundColor: '#2c3961',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
                textAlign: 'center',
              },
              headerTitle: () => (
                <Text style={styles.headerTitle}>welcome {path}</Text>
              ),
              tabBarIcon: ({ color }) => (
                <AntDesign
                  name="home"
                  color={color}
                  size={30}
                />
              ),
              headerLeft: () => (
                <FontAwesome
                  name="user-circle"
                  color={'white'}
                  size={20}
                  marginLeft={10}
                />
              ),
              headerRight: () => (
                <Ionicons
                  onPress={() => {
                    navigation.navigate(MasterList);
                  }}
                  name="list-outline"
                  color={'white'}
                  size={25}
                  marginRight={10}
                />
              ),
            }}
          />

          <Tab.Screen
            name="ProfileScreen"
            component={ProfileScreen}
            options={{
              tabBarLabel: 'User',
              headerShown: true,
              headerStyle: {
                backgroundColor: '#2c3961',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
                textAlign: 'center',
              },
              headerTitle: () => (
                <Text
                  style={styles.headerTitle}>
                  User Profile
                </Text>
              ),
              tabBarIcon: ({ color }) => (
                <AntDesign
                  name="user"
                  color={color}
                  size={28}
                />
              ),
            }}
          />
        </>
      ) : null}
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  Category: { color: '#2c3961', fontSize: 22, paddingTop: 15, paddingLeft: 15 },
  HeaderContainerRight: { flex: 1, right: -20, paddingTop: 30 },
  HeaderContainerLeft: { flex: 2, paddingLeft: 20, paddingTop: 20 },
  HeaderTab: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  services: { width: 30, height: 30, alignSelf: 'center' },
  serviceContainer: {
    height: 70,
    justifyContent: 'center',
    marginLeft: 15,
    marginRight: 15,
    marginTop: 10,
  },
  ServiceName: { fontSize: 14, color: 'grey' },
  ImageSliders: { height: 180, width: '100%', alignSelf: 'center' },
  UserResponse: {
    padding: 10,
    flex: 1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderColor: 'grey',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'ibarra-regular',
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
});
