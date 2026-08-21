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
import Suppliers from './Suppliers';
import SupplierReport from './SupplierReport';

const TruckSupplier = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="light-content" />
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.footer}>
                    <View style={styles.dashview}>
                        <DashboardList
                            CommunityIconsName={'book-account-outline'}
                            CommunityIconsColor={'white'}
                            CommunityIconsSize={35}
                            placeholder='supplier khata'
                            onPress={() => navigation.navigate(Suppliers)}
                        />
                        <DashboardList
                            url={require('../../assets/Images/report.png')}
                            placeholder='supplier reports'
                            onPress={() => navigation.navigate(SupplierReport)}
                        />
                        <DashboardList
                            url={require('../../assets/Images/order-history.png')}
                            placeholder='pod due trips'
                            onPress={() => navigation.navigate(TripList)}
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

export default TruckSupplier;
