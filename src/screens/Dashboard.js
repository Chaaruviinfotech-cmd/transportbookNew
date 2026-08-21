import { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  Text,
  Image,
  TouchableOpacity
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DashboardList from './DashboardList';
import TripList from './TripList';
import PartyKhata from './PartyKhata';
import PartyDash from './PartyDash';
import BalanceReport from './BalanceReport';
import TruckSupplier from './TruckSupplier';
import Drivers from './Drivers';
import TripEntry from './TripEntry';
import { GetTodayCount } from '../utils/api';

const Dashboard = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const { user_id } = useSelector(state => ({
    user_id: state?.auth?.user?.user_id,
  }));
// console.log("user_id",user_id);
  const {
    data: selectcardtype,
    error: stateerror,
    status: statestatus,
  } = useQuery({
   queryKey: ['GetTodayCount', user_id],
   queryFn: GetTodayCount});
  // if (statestatus === 'loading') {
  //   // queryClient.invalidateQueries('VendorReport');
  //   // return (
  //   //   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  //   //     <Text>Loading ....</Text>
  //   //   </View>
  //   // );
  // }

  const todaycountdetails = selectcardtype?.GetTodayCount?.data?.data[0] || [];

  queryClient.invalidateQueries('GetTodayCount');

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2c3961" barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.footer}>
          <View style={styles.maindash} flexDirection='row'>
            {/* <View flexDirection='row'>
              <Image source={require('../../assets/Images/young.jpg')} style={styles.userImg} />
              <Text style={styles.admintext}>Yogesh Sahu</Text>
            </View>
            <Text style={styles.partytext}>Party</Text> */}
          </View>
          <View style={styles.bookview}>
            <View style={styles.bookdash}>
              <Text style={styles.booktext}>Total Party Balance</Text>
              <Text style={styles.btext}>₹ {todaycountdetails.totcount}</Text>
              <View style={styles.cardone} flexDirection='row'>

                <TouchableOpacity style={styles.viewcard} onPress={() => navigation.navigate(TripList)}>
                  <View style={styles.cardimg}>
                    <Image source={require('../../assets/Images/delivery.png')} style={styles.iconimg} />
                  </View>
                  <Text style={styles.viewtext}>My Trips</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.viewcard} onPress={() => navigation.navigate(PartyKhata)}>
                  <View style={styles.cardimg}>
                    <Image source={require('../../assets/Images/book.png')} style={styles.iconimg} />
                  </View>
                  <Text style={styles.viewtext}>Party Khata</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewcard} onPress={() => navigation.navigate(BalanceReport)}>
                  <View style={styles.cardimg}>
                    <Image source={require('../../assets/Images/book.png')} style={styles.iconimg} />
                  </View>
                  <Text style={styles.viewtext}>Balance Report</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate(TripEntry)}>
                <View style={styles.addtripbtn} flexDirection='row'>
                  <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                  <Text style={styles.tripbtn}>Add Trip</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.dashview} flexDirection='row'>
            <DashboardList url={require('../../assets/Images/route.png')} placeholder={'Party'} onPress={() => navigation.navigate(PartyDash)} />
            <DashboardList url={require('../../assets/Images/truck.png')} placeholder={'truck supplier'} onPress={() => navigation.navigate(TruckSupplier)} />
            <DashboardList url={require('../../assets/Images/driver.png')} placeholder={'driver, expenses '} onPress={() => navigation.navigate(Drivers)} />
            <DashboardList url={require('../../assets/Images/order-history.png')} placeholder={'tpay'} />
            <DashboardList url={require('../../assets/Images/report.png')} placeholder={'reports'} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edecec',
  },
  footer: {
    backgroundColor: '#edecec',
  },
  maindash: {
    backgroundColor: '#2c3961',
    height: 230,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    justifyContent: 'space-between',
    padding: 15,
  },
  userImg: {
    width: 35,
    height: 35,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'white'
  },
  admintext: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginLeft: 5,
  },
  partytext: {
    color: 'gray',
    fontSize: 15,
    textTransform: 'capitalize',
    textAlign: 'center',
    marginTop: 8
  },
  bookview: {
    position: 'relative',
    bottom: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookdash: {
    backgroundColor: 'white',
    width: '92%',
    padding: 12,
    borderRadius: 15,
    shadowColor: '#292821bd',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  booktext: {
    fontSize: 15,
    textTransform: 'capitalize',
    color: 'gray',
  },
  btext: {
    color: '#353c4b',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardone: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewcard: {
    backgroundColor: 'white',
    width: '32%',
    borderWidth: 1,
    borderColor: 'whitesmoke',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  viewtext: {
    textAlign: 'center',
    color: 'gray',
    fontSize: 14,
    height: 35,
    marginTop: 5,
  },
  cardimg: {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 12,
    borderWidth: 1,
    borderColor: 'gray',
  },
  iconimg: {
    width: 30,
    height: 30,
  },
  addtripbtn: {
    backgroundColor: '#2c3961',
    borderRadius: 10,
    marginTop: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripbtn: {
    color: 'white',
    textTransform: 'capitalize',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
  },
  dashview: {
    position: 'relative',
    bottom: 180,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 12,
  },
});
