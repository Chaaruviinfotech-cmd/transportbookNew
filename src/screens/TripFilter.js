import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { GetConsignee, MarketTruckList, MyTruckList, VehicleMasterList } from '../utils/api';
import { useQuery } from '@tanstack/react-query';

const TripFilter = ({ isVisible, onClose, onApplyFilter }) => {
    const [activeTab, setActiveTab] = useState(1);
    const [selectedMonths, setSelectedMonths] = useState([]);
    const [tripCount, setTripCount] = useState(10); // Example count, you can update dynamically

    // for trip status
    const [toggleCheckBox, setToggleCheckBox] = useState(false);
    const [toggleCompleted, setToggleCompleted] = useState(false);
    const [toggleSettled, setToggleSettled] = useState(false);
    const [toggleParty, setToggleParty] = useState(false);
    const [checkedItems, setCheckedItems] = useState({});

    const months = [
        { label: 'January 2024', value: '01' },
        { label: 'February 2024', value: '02' },
        { label: 'March 2024', value: '03' },
        { label: 'April', value: '04' },
        { label: 'May', value: '05' },
        { label: 'June', value: '06' },
        { label: 'July', value: '07' },
        { label: 'August', value: '08' },
        { label: 'September', value: '09' },
        { label: 'October', value: '10' },
        { label: 'November', value: '11' },
        { label: 'December', value: '12' },
    ];

    const toggleMonthSelection = (month) => {
        setSelectedMonths((prevSelectedMonths) => {
            if (prevSelectedMonths.includes(month)) {
                // Deselect month
                return prevSelectedMonths.filter((selectedMonth) => selectedMonth !== month);
            } else {
                // Select month
                return [...prevSelectedMonths, month];
            }
        });
    };

    // for selected filter

    // const handleApplyFilter = () => {
    //     console.log('Selected Months:', toggleCheckBox);
    //     onClose(); // Close modal after applying filter
    // };



    const handleApplyFilter = () => {
        // Create an object to hold the filters
        const statusFilters = [];
        if (toggleCheckBox) statusFilters.push('started');
        if (toggleCompleted) statusFilters.push('completed');
        if (toggleSettled) statusFilters.push('settled');


        // Add selected vehicle IDs to the vehicleIds array
        const selectedVehicleIds = Object.keys(checkedItems).filter(vehicleId => checkedItems[vehicleId]);

        // Get the selected party IDs
        const selectedPartyIds = Object.keys(toggleParty).filter(partyId => toggleParty[partyId]);

        // Log the selected filters for debugging
        console.log('Selected Trip Filters:', { 'status': statusFilters, 'vehicle id ': selectedVehicleIds, 'party': selectedPartyIds, 'fromdate': data.fromdate, 'todate': data.todate });

        // Pass the filters with separate keys for vehicle_id and party_id
        onApplyFilter({
            vehicle_id: selectedVehicleIds, // Array of selected vehicle IDs
            party_id: selectedPartyIds, // Array of selected party IDs
            status: statusFilters, // Array of selected status filters (started, completed, etc.)
            fromdate: data.fromdate,
            todate: data.todate,
        });
        // Close the modal after applying the filter
        onClose();
    };


    const handleCheckboxChange = (vehicleId, newValue) => {
        setCheckedItems((prevState) => ({
            ...prevState,
            [vehicleId]: newValue, // Update the state for the specific vehicleId
        }));
    };
    const handleCheckboxParty = (partyId, newValue) => {
        setToggleParty((prevState) => ({
            ...prevState,
            [partyId]: newValue, // Update the state for the specific vehicleId
        }));
    };



    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [data, setData] = React.useState({
        fromdate: todatedate,
        todate: todatedate,
        supplier_id: '',
    });

    const [isFromDatePickerVisible, setFromDatePickerVisibility] =
        useState(false);

    const showFromDatePicker = () => {
        setFromDatePickerVisibility(true);
    };

    const hideFromDatePicker = () => {
        setFromDatePickerVisibility(false);
    };

    const handlefromConfirm = date => {
        // console.warn('A date has been picked: ', date);

        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, fromdate: dateTimeString });
        // alert();
        hideFromDatePicker();
    };

    const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);

    const showToDatePicker = () => {
        setToDatePickerVisibility(true);
    };

    const hideToDatePicker = () => {
        setToDatePickerVisibility(false);
    };

    const handletoConfirm = date => {
        console.warn('A date has been picked: ', date);
        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, todate: dateTimeString });
        hideToDatePicker();
    };

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
    } = useQuery({
    queryKey:    ['MyTruckList'], 
    queryFn:      MyTruckList});

    const {
        data: selectdatas,
        error: stateerrors,
        status: statestatuss,
    } = useQuery({
     queryKey:   ['MarketTruckList'], 
      queryFn: MarketTruckList});

    const {
        data: selectcon,
        error: stateerrorcon,
        status: statestatuscon,
    } = useQuery({
     queryKey:   ['GetConsignee'], 
     queryFn: GetConsignee});
    if (statestatus === 'loading' && statestatuss === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    const tripdata = selectdata?.MyTruckList?.data?.data || [];
    const marketdata = selectdatas?.MarketTruckList?.data?.data || [];
    const partydata = selectcon?.GetConsignee?.data?.data || [];
    // queryClient.invalidateQueries('VehicleMasterList');
    // console.log('tripfilter', tripdata);
    return (
        <Modal visible={isVisible} animationType="slide" onRequestClose={onClose}>
            <View style={styles.modalContainer}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Filter</Text>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={styles.closeButton}>X</Text>
                    </TouchableOpacity>
                </View>

                {/* Body with Vertical Tabs */}
                <View style={styles.body}>
                    <ScrollView horizontal={true} style={styles.tabsContainer}>
                        {/* Tab Buttons */}
                        <TouchableOpacity
                            style={[styles.tabButton, activeTab === 1 && styles.activeTab]}
                            onPress={() => setActiveTab(1)}
                        >
                            <Text style={styles.tabText}>Start Date</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tabButton, activeTab === 2 && styles.activeTab]}
                            onPress={() => setActiveTab(2)}
                        >
                            <Text style={styles.tabText}>Trip Status</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tabButton, activeTab === 3 && styles.activeTab]}
                            onPress={() => setActiveTab(3)}
                        >
                            <Text style={styles.tabText}>POD Challan</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tabButton, activeTab === 4 && styles.activeTab]}
                            onPress={() => setActiveTab(4)}
                        >
                            <Text style={styles.tabText}>Truck</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tabButton, activeTab === 5 && styles.activeTab]}
                            onPress={() => setActiveTab(5)}
                        >
                            <Text style={styles.tabText}>Party</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tabButton, activeTab === 6 && styles.activeTab]}
                            onPress={() => setActiveTab(6)}
                        >
                            <Text style={styles.tabText}>Routes</Text>
                        </TouchableOpacity>
                    </ScrollView>

                    {/* Tab Content */}
                    <View style={styles.tabContent}>
                        {activeTab === 1 && (
                            <>
                                <View flexDirection='row' style={{ justifyContent: 'space-between' }}>
                                    <Text style={styles.filterLabel}>Start Date</Text>
                                    <Text style={styles.filterLabel}>end Date</Text>
                                </View>
                                <View>
                                    <View style={styles.takeorderone} flexDirection="row">
                                        <View style={styles.datefilter} flexDirection="row">
                                            <Text
                                                style={{
                                                    textAlign: 'center',
                                                    color: 'gray',
                                                    fontSize: 15,
                                                }}>
                                                {data.fromdate}
                                            </Text>
                                            <TouchableOpacity onPress={showFromDatePicker}>
                                                <Image
                                                    style={styles.orderimg}
                                                    source={require('../../assets/Images/month.png')}
                                                />
                                            </TouchableOpacity>

                                            <DateTimePickerModal
                                                isVisible={isFromDatePickerVisible}
                                                mode="date"
                                                onConfirm={handlefromConfirm}
                                                onCancel={hideFromDatePicker}
                                            />
                                        </View>
                                        <View style={styles.datefilter} flexDirection="row">
                                            <Text
                                                style={{
                                                    textAlign: 'center',
                                                    color: 'gray',
                                                    fontSize: 15,
                                                }}>
                                                {data.todate}
                                            </Text>
                                            <TouchableOpacity onPress={showToDatePicker}>
                                                <Image
                                                    style={styles.orderimg}
                                                    source={require('../../assets/Images/month.png')}
                                                />
                                            </TouchableOpacity>
                                            <DateTimePickerModal
                                                isVisible={isToDatePickerVisible}
                                                mode="date"
                                                onConfirm={handletoConfirm}
                                                onCancel={hideToDatePicker}
                                            />
                                        </View>
                                    </View>
                                </View>

                                {/* Month Selection */}
                                <View style={styles.monthCheckboxContainer}>
                                    <Text style={styles.filterLabel}>Choose trip start month(s)</Text>
                                    {/* <ScrollView style={styles.monthList} contentContainerStyle={styles.monthListContent}>
                                        {months.map((month, index) => (
                                            <View key={index} flexDirection='row' style={{ justifyContent: 'space-between' }}>
                                                <TouchableOpacity
                                                    key={month.value}
                                                    style={styles.monthItem}
                                                    onPress={() => toggleMonthSelection(month.value)}
                                                >
                                                    <CheckBox value={selectedMonths.includes(month.value)} />
                                                    <Text style={{ color: 'gray', textTransform: 'capitalize' }}>{month.label}</Text>
                                                </TouchableOpacity>
                                                <Text style={{ color: 'gray', textTransform: 'capitalize' }}>30 trips</Text>
                                            </View>
                                        ))}
                                    </ScrollView> */}
                                </View>
                            </>
                        )}
                        {/* Other Tab Contents */}
                        {activeTab === 2 && (
                            <View>
                                <Text>Trip Status Filter Content</Text>
                                <View flexDirection='row' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    <View flexDirection='row' style={{ alignItems: 'center' }}>
                                        <CheckBox
                                            disabled={false}
                                            value={toggleCheckBox}
                                            onValueChange={(newValue) => setToggleCheckBox(newValue)}
                                        />
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>started</Text>
                                    </View>
                                    <Text style={{ color: 'gray', textTransform: 'capitalize' }}>80 trips</Text>
                                </View>
                                <View flexDirection='row' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    <View flexDirection='row' style={{ alignItems: 'center' }}>
                                        <CheckBox
                                            disabled={false}
                                            value={toggleCompleted}
                                            onValueChange={(newValue) => setToggleCompleted(newValue)}
                                        />
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>completed</Text>
                                    </View>
                                    <Text style={{ color: 'gray', textTransform: 'capitalize' }}>80 trips</Text>
                                </View>
                                <View flexDirection='row' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    <View flexDirection='row' style={{ alignItems: 'center' }}>
                                        <CheckBox
                                            disabled={false}
                                            value={toggleSettled}
                                            onValueChange={(newValue) => setToggleSettled(newValue)}
                                        />
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>settled</Text>
                                    </View>
                                    <Text style={{ color: 'gray', textTransform: 'capitalize' }}>80 trips</Text>
                                </View>
                            </View>
                        )}
                        {activeTab === 3 && (
                            <View>
                                <Text>POD Challan Filter Content</Text>
                            </View>
                        )}
                        {activeTab === 4 && (
                            <View>
                                <Text style={{ color: 'gray', textTransform: 'capitalize' }}>my trucks</Text>
                                {tripdata.map((item) => (
                                    <View
                                        flexDirection="row"
                                        style={{ alignItems: 'center', justifyContent: 'space-between' }}
                                        key={item.vehicle_id} // Ensure you have a unique key for each list item
                                    >
                                        <View flexDirection="row" style={{ alignItems: 'center' }}>
                                            <CheckBox
                                                disabled={false}
                                                value={checkedItems[item.vehicle_id] || false} // Check state for this item
                                                onValueChange={(newValue) => handleCheckboxChange(item.vehicle_id, newValue)} // Update state for this item
                                            />
                                            <Text style={{ color: 'gray', textTransform: 'uppercase' }}>{item.vehicle_no}</Text>
                                        </View>
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>{item.lr_no} trips</Text>
                                    </View>
                                ))}
                                <Text style={{ color: 'gray', textTransform: 'capitalize' }}>market trucks</Text>
                                {marketdata.map((item, index) => (
                                    <View key={index} flexDirection='row' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                        <View flexDirection='row' style={{ alignItems: 'center' }}>
                                            <CheckBox
                                                disabled={false}
                                                value={toggleCheckBox}
                                                onValueChange={(newValue) => setToggleCheckBox(newValue)}
                                            />
                                            <Text style={{ color: 'gray', textTransform: 'uppercase' }}>{item.vehicle_no}</Text>
                                        </View>
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>{item.lr_no} trips</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                        {activeTab === 5 && (
                            <View>
                                <Text style={{ color: 'gray', textTransform: 'capitalize' }}>Party Filter Content</Text>
                                {partydata.map((item, index) => (
                                    <View key={index} flexDirection='row' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                        <View flexDirection='row' style={{ alignItems: 'center' }}>
                                            <CheckBox
                                                disabled={false}
                                                value={toggleParty[item.supplier_id] || false} // Check state for this item
                                                onValueChange={(newValue) => handleCheckboxParty(item.supplier_id, newValue)} // Update state for this item
                                            />
                                            <Text style={{ color: 'gray', textTransform: 'capitalize' }}>{item.party_name}</Text>
                                        </View>
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>{item.trip_count}</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                        {activeTab === 6 && (
                            <View>
                                <Text style={{ color: 'gray', textTransform: 'capitalize' }}>route Filter Content</Text>
                                <View flexDirection='row' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    <View flexDirection='row' style={{ alignItems: 'center' }}>
                                        <CheckBox
                                            disabled={false}
                                            value={toggleCheckBox}
                                            onValueChange={(newValue) => setToggleCheckBox(newValue)}
                                        />
                                        <Text style={{ color: 'gray', textTransform: 'capitalize' }}>agra to raipur</Text>
                                    </View>
                                    <Text style={{ color: 'gray', textTransform: 'capitalize' }}>80 trips</Text>
                                </View>
                            </View>
                        )}
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.tripCount}>Trips: {tripCount}</Text>
                    <TouchableOpacity style={styles.applyButton} onPress={handleApplyFilter}>
                        <Text style={styles.applyButtonText}>Apply Filter</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default TripFilter;

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'white',
        paddingTop: 20,
        paddingHorizontal: 15,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    closeButton: {
        fontSize: 18,
        color: 'red',
    },
    body: {
        marginTop: 20,

    },
    tabsContainer: {
        flexDirection: 'row',
    },
    tabButton: {
        padding: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        marginRight: 10,
    },
    activeTab: {
        backgroundColor: '#008CBA',
    },
    tabText: {
        fontSize: 16,
        color: '#333',
    },
    tabContent: {
        marginTop: 20,
    },
    filterLabel: {
        fontSize: 15,
        fontWeight: '600',
        textTransform: 'capitalize',
        color:'gray',
    },
    dateRangeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    input: {
        width: '45%',
        padding: 10,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
    },
    monthCheckboxContainer: {
        marginTop: 10,
    },
    monthList: {
        marginTop: 10,
    },
    monthListContent: {
        paddingBottom: 20,
    },
    monthItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        paddingVertical: 15,
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    },
    tripCount: {
        fontSize: 16,
        color:'gray',
    },
    applyButton: {
        backgroundColor: '#008CBA',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    applyButtonText: {
        color: 'white',
        fontSize: 16,
    },
    payfilter: {
        backgroundColor: '#2c3961',
        padding: 10,
    },
    takeorderone: {
        // marginBottom: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    datefilter: {
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'whitesmoke',
        borderRadius: 10,
        width: '49%',
        height: 50,
        textAlign: 'center',
    },
    orderimg: {
        width: 25,
        height: 25,
    },
});


