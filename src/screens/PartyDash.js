import React from 'react';
import {
    View,
    StyleSheet,
    StatusBar,
    ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/core';
import DashboardList from './DashboardList';
import TripList from './TripList';
import DigitalInvoice from './DigitalInvoice';
import CollectionReminders from './CollectionReminders';
import UnpaidTrip from './UnpaidTrip';

const PartyDash = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="light-content" />
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.footer}>
                    <View style={styles.dashview}>
                        <DashboardList
                            url={require('../../assets/Images/route.png')}
                            placeholder='unpaid trips'
                            onPress={() => navigation.navigate(UnpaidTrip)}
                        />
                        <DashboardList
                            url={require('../../assets/Images/report.png')}
                            placeholder='digital invoice'
                            onPress={() => navigation.navigate(DigitalInvoice)}
                        />
                        <DashboardList
                            ioniconsName='notifications-outline'
                            ioniconsColor='white'
                            ioniconsSize={30}
                            placeholder='collection reminders'
                            onPress={() => navigation.navigate(CollectionReminders)}
                        />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#edecec',
    },
    scrollContainer: {
        padding: 12,
    },
    footer: {
        backgroundColor: '#edecec',
    },
    dashview: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
});

export default PartyDash;
