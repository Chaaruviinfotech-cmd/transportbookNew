import React, { useEffect, useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
    View,
    StyleSheet,
    Platform,
    Text,
    StatusBar,
    Image,
    TouchableOpacity,
    ScrollView,
    TextInput,

} from 'react-native';
import { AddSupTrip, AddTrip, GetCityName, GetDriverName, GetMaxTripNo, GetPartyName, GetSupplierName, GetTranspoterName, GetVehicleNumber } from '../utils/api';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import SweetAlert from 'react-native-sweet-alert';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Dashboard from './Dashboard';
import { useRoute } from '@react-navigation/native';
import PartyMaster from './PartyMaster';
import VehicleMaster from './VehicleMaster';
import DriverMaster from './DriverMaster';
import PlaceMaster from './PlaceMaster';
import TranspoterMaster from './TranspoterMaster';

const TripEntry = ({ navigation }) => {
    Feather.loadFont();
    const queryClient = useQueryClient();
    const route = useRoute();
    const { consigneeid = null, party_name = '' } = route.params || {};
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    const [isFromDatePickerVisible, setFromDatePickerVisibility] =
        useState(false);

    const [vehicleSelected, setSelected] = React.useState("");
    const [fromSelected, setFromSelected] = React.useState("");
    const [partySelected, setPartySelected] = React.useState("");
    const [ToPlaceSelected, setToSelected] = React.useState("");
    const [billingSelected, setBillingSelected] = React.useState("Fixed");
    const [driverSelected, setDSelected] = React.useState("");
    const [transporterSelected, setTranspoterSelected] = React.useState("");

    const billingtypedata = [
        { key: 'Fixed', value: 'Fixed' },
        { key: 'Per Tonne', value: 'Per Tonne' },
        { key: 'Per KG', value: 'Per KG' },
        { key: 'Per KM', value: 'Per KM' },
        { key: 'Per Trip', value: 'Per Trip' },
        { key: 'Per Day', value: 'Per Day' },
        { key: 'Per Hour', value: 'Per Hour' },
        { key: 'Per Litre', value: 'Per Litre' },
        { key: 'Per Bag', value: 'Per Bag' },
        { key: 'Per Box', value: 'Per Box' },
    ];

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();

    var todatedate = cdate + '-' + month + '-' + year; //format: d-m-y;

    const [data, setData] = React.useState({
        loding_date: todatedate,
        consigneeid: consigneeid,
        vehicle_id: '',
        trip_no: '',
        driver_id: '',
        fromplaceid: '',
        toplaceid: '',
        supplier_id: '',
        billing_type: '',
        frieght_amt: '',
        rate_per_tonne: '',
        total_tonne: '',
        rate_per_kg: '',
        total_kg: '',
        rate_per_km: '',
        total_km: '',
        rate_per_trip: '',
        total_trip: '',
        rate_per_day: '',
        total_days: '',
        rate_per_hour: '',
        total_hour: '',
        rate_per_litre: '',
        total_litre: '',
        rate_per_bag: '',
        total_bag: '',
        rate_per_box: '',
        total_boxes: '',
        material: '',
        trip_start_odometer_reading: '',
        remark: '',
        user_id: user_id,
        owner_id: '',
        type: 'consignee',
        transporter_id:'',

    });

    const [frieght_amt, setFrieghtAmt] = useState(0);

    // Effect to calculate frieght_amt based on billing type
    useEffect(() => {
        let amount = 0;

        switch (data.billing_type) {
            case 'Fixed':
                amount = parseFloat(data.frieght_amt) || 0;
                break;
            case 'Per Tonne':
                amount = (parseFloat(data.rate_per_tonne) || 0) * (parseFloat(data.total_tonne) || 0);
                break;
            case 'Per KG':
                amount = (parseFloat(data.rate_per_kg) || 0) * (parseFloat(data.total_kg) || 0);
                break;
            case 'Per KM':
                amount = (parseFloat(data.rate_per_km) || 0) * (parseFloat(data.total_km) || 0);
                break;
            case 'Per Trip':
                amount = (parseFloat(data.rate_per_trip) || 0) * (parseFloat(data.total_trip) || 0);
                break;
            case 'Per Day':
                amount = (parseFloat(data.rate_per_day) || 0) * (parseFloat(data.total_days) || 0);
                break;
            case 'Per Hour':
                amount = (parseFloat(data.rate_per_hour) || 0) * (parseFloat(data.total_hour) || 0);
                break;
            case 'Per Litre':
                amount = (parseFloat(data.rate_per_litre) || 0) * (parseFloat(data.total_litre) || 0);
                break;
            case 'Per Bag':
                amount = (parseFloat(data.rate_per_bag) || 0) * (parseFloat(data.total_bag) || 0);
                break;
            case 'Per Box':
                amount = (parseFloat(data.rate_per_box) || 0) * (parseFloat(data.total_boxes) || 0);
                break;
            default:
                break;
        }

        setFrieghtAmt(amount);
    }, [data]);

    const showFromDatePicker = () => {
        setFromDatePickerVisibility(true);
    };

    const hideFromDatePicker = () => {
        setFromDatePickerVisibility(false);
    };

    const handlefromConfirm = date => {
        console.warn('A date has been picked: ', date);

        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();
        setData({ ...data, loding_date: dateTimeString });
        // alert();
        hideFromDatePicker();
    };



    const { mutate, isLoading } = useMutation({
        mutationFn: AddTrip,
        onSuccess: async data => {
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
                // navigation.navigate('Dashboard');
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
        // const checkload = data.loding_date;
        // const checktruck = data.vehicle_id;
        // const checkitem = data.item_id;
        // const checkparty = data.billing_type;
        // const checkfrom = data.fromplaceid;
        // const checktoplace = data.toplaceid;
        // const checkbill = data.unit_id;
        // const checkunload = data.unloading_date;
        // if (checkload == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Date',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // } else if (checktruck == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Vehicle',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // } else if (checkitem == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Item',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // } else if (checkparty == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Party billing Type',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // }
        // else if (checkfrom == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select From Place',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // }
        // else if (checktoplace == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select To Place',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // }
        // else if (checkbill == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Billing Unit',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // }
        // else if (checkparty == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Party billing Type',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // } else if (checkunload == '') {
        //     SweetAlert.showAlertWithOptions(
        //         {
        //             title: 'Select Unloading Date',
        //             subTitle: '',
        //             confirmButtonTitle: 'OK',
        //             confirmButtonColor: '#000',
        //             otherButtonTitle: 'Cancel',
        //             otherButtonColor: '#dedede',
        //             style: 'error',
        //             cancellable: true,
        //         },
        //         callback => console.log('callback'),
        //     );
        // }
        // else {
        mutate({
            loding_date: data.loding_date,
            consigneeid: data.consigneeid,
            vehicle_id: data.vehicle_id,
            trip_no: maxtrip.tripno,
            supplier_id: data.supplier_id,
            driver_id: data.driver_id,
            fromplaceid: data.fromplaceid,
            toplaceid: data.toplaceid,
            billing_type: data.billing_type,
            frieght_amt: frieght_amt,
            rate_per_tonne: data.rate_per_tonne,
            total_tonne: data.total_tonne,
            rate_per_kg: data.rate_per_kg,
            total_kg: data.total_kg,
            rate_per_km: data.rate_per_km,
            total_km: data.total_km,
            rate_per_trip: data.rate_per_trip,
            total_trip: data.total_trip,
            rate_per_day: data.rate_per_day,
            total_days: data.total_days,
            rate_per_hour: data.rate_per_hour,
            total_hour: data.total_hour,
            rate_per_litre: data.rate_per_litre,
            total_litre: data.total_litre,
            rate_per_bag: data.rate_per_bag,
            total_bag: data.total_bag,
            rate_per_box: data.rate_per_box,
            total_boxes: data.total_boxes,
            material: data.material,
            trip_start_odometer_reading: data.trip_start_odometer_reading,
            remark: data.remark,
            user_id: user_id,
            owner_id: suppliername.owner_id,
            type: 'consignee',
            transporter_id:data.transporter_id,
        });
        // }
    };

    const {
        data: selectdata,
        error: stateerror,
        status: statestatus,
    } = useQuery({
      queryKey:  ['GetPartyName',user_id],
      queryFn:  GetPartyName});

    const {
        data: selecttruck,
        error: stateerrort,
        status: statestatust,
    } = useQuery({
    queryKey:   ['GetVehicleNumber',user_id], 
    queryFn: GetVehicleNumber});

    const {
        data: selectcity,
        error: stateerrorc,
        status: statestatusc,
    } = useQuery({
    queryKey:    ['GetCityName'], 
    queryFn: GetCityName});

    const {
        data: selectdriver,
        error: stateerrord,
        status: statestatusd,
    } = useQuery({
        queryKey: ['GetDriverName',user_id], 
        queryFn: GetDriverName});

    const {
        data: selectmaxdata,
        error: stateerrors,
        status: statestatuss,
    } = useQuery({
     queryKey:   ['GetMaxTripNo', data.vehicle_id, user_id], 
     queryFn: GetMaxTripNo});

    const {
        data: selectsupplydata,
        error: stateerrorss,
        status: statestatussupply,
    } = useQuery({
     queryKey:   ['GetSupplierName', data.vehicle_id,user_id], 
     queryFn: GetSupplierName});

    const {
        data: selecttranspoterdata,
        error: statetranserrors,
        status: statestatustrans,
    } = useQuery({
    queryKey: ['GetTranspoterName',user_id], 
     queryFn: GetTranspoterName});

    if (statestatus === 'loading' && statestatust === 'loading' && statestatusc === 'loading' && statestatusd === 'loading') {
        // queryClient.invalidateQueries('VendorReport');
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    const partydata = selectdata?.GetPartyName?.data?.data || [];
    const vehicledata = selecttruck?.GetVehicleNumber?.data?.data || [];
    const citydata = selectcity?.GetCityName?.data?.data || [];
    const driverdata = selectdriver?.GetDriverName?.data?.data || [];
    const maxtrip = selectmaxdata?.GetMaxTripNo?.data?.data1[0] || [];
    const suppliername = selectsupplydata?.GetSupplierName?.data?.data[0] || [];
    const transpotername = selecttranspoterdata?.GetTranspoterName?.data?.data || [];

    console.log("transpoter ",transpotername);
    //  alert(suppliername.vehicle_status);
    // alert(suppliername.owner_id);3

    // searching dropdown
    const data1 = [...partydata].map(el => ({
        key: el.supplier_id,
        value: el.party_name,
    }));

    const data2 = [...vehicledata].map(el => ({
        key: el.vehicle_id,
        value: el.vehicle_no,
    }));

    const data3 = [...citydata].map(el => ({
        key: el.city_id,
        value: el.city_name,
    }));

    const data4 = [...driverdata].map(el => ({
        key: el.driver_id,
        value: el.driver_name,
    }));

    const data5 = [...transpotername].map(el => ({
        key: el.trans_id,
        value: el.transpoter_name,
    }));


    return (

        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />
            <ScrollView>

                <View style={styles.footer}>
                    <View style={styles.vendorcard}>

                        <View>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.labelname}>Transporter Name </Text>
                                <Text style={styles.textrequire}>*</Text>
                                <View style={{ width: '10%', marginLeft: 10, }}>
                                    <TouchableOpacity onPress={() => navigation.navigate(TranspoterMaster)}>
                                        <AntDesign name='pluscircleo' color='darkblue' size={15} marginRight={8} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <SelectList
                                onSelect={() => setData({ ...data, transporter_id: transporterSelected })}
                                style={styles.selectuser}
                                setSelected={setTranspoterSelected}
                                fontFamily='lato'
                                data={data5}
                                arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                search={true}
                                boxStyles={styles.selectuser} //override default styles
                                inputStyles={{ color: 'gray', fontSize: 15 }}
                                searchPlaceholder='Search'
                                placeholder='-- Select --'
                                dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                // value={party_name}
                                onChange={val => setData({ ...data, transporter_id: val })}
                            />
                        </View>
                        <View>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.labelname}>Party/Customer name {data.consigneeid}{party_name}</Text>
                                <Text style={styles.textrequire}>*</Text>
                                <View style={{ width: '10%', marginLeft: 10, }}>
                                    <TouchableOpacity onPress={() => navigation.navigate(PartyMaster)}>
                                        <AntDesign name='pluscircleo' color='darkblue' size={15} marginRight={8} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                             
                            <SelectList
                                onSelect={() => setData({ ...data, supplier_id: partySelected })}
                                style={styles.selectuser}
                                setSelected={setPartySelected}
                                fontFamily='lato'
                                data={data1}
                                arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                search={true}
                                boxStyles={styles.selectuser} //override default styles
                                inputStyles={{ color: 'gray', fontSize: 15 }}
                                searchPlaceholder='Search'
                                placeholder='-- Select --'
                                dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                save={data.consigneeid}
                                value={party_name}
                                defaultOption={{ key: data.consigneeid, value: party_name }}
                                onChange={val => setData({ ...data, supplier_id: val })}
                            />
                        </View>
                            
                            
                        

                        <View style={styles.formcombo} flexDirection='row'>

                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>truck no </Text>
                                    <Text style={styles.textrequire}>*</Text>
                                    <View style={{ marginLeft: 5, }}>
                                        <TouchableOpacity onPress={() => navigation.navigate(VehicleMaster)}>
                                            <AntDesign name='pluscircleo' color='darkblue' size={15} marginRight={8} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <SelectList
                                    onSelect={() => setData({ ...data, vehicle_id: vehicleSelected })}
                                    style={styles.selectuser}
                                    setSelected={setSelected}
                                    fontFamily='lato'
                                    data={data2}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser} //override default styles
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'uppercase' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    onChange={val => setData({ ...data, vehicle_id: val, })}
                                />
                            </View>
                            <View style={styles.formwidth}>
                                <Text style={styles.labelname}>Trip No./LR No.*</Text>
                                <TextInput
                                    style={styles.userinput}
                                    // value={data.vehicle_id ? String(maxtrip.tripno) : ''}
                                    placeholderTextColor="gray"
                                    onChangeText={val => setData({ ...data, trip_no: val })}
                                    editable={!!data.vehicle_id} // This makes the input uneditable until a vehicle is selected
                                />
                            </View>
                            {suppliername.vehicle_status == 'Markettruck' ? (
                                <View style={styles.formwidth}>
                                    <Text style={styles.labelname}>Supplier/ Truck Owner</Text>
                                    <TextInput
                                        style={styles.userinput}
                                        value={(suppliername.owner_name)}
                                        placeholderTextColor="gray"
                                        onChangeText={val => setData({ ...data, owner_id: val })}
                                        editable={!!data.vehicle_id} // This makes the input uneditable until a vehicle is selected
                                    />
                                </View>
                            ) : (<View style={styles.formwidth1}>
                                <Text style={styles.labelname}>Supplier/ Truck Owner</Text>
                                <TextInput
                                    style={styles.userinput}
                                    value={(suppliername.owner_name)}
                                    placeholderTextColor="gray"
                                    onChangeText={val => setData({ ...data, owner_id: val })}
                                    editable={!!data.vehicle_id} // This makes the input uneditable until a vehicle is selected
                                />
                            </View>)}
                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>
                                        Driver Name</Text>
                                    <Text style={styles.textrequire}>*</Text>
                                    <View style={{ marginLeft: 5, }}>
                                        <TouchableOpacity onPress={() => navigation.navigate(DriverMaster)}>
                                            <AntDesign name='pluscircleo' color='darkblue' size={15} marginRight={8} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <SelectList
                                    onSelect={() => setData({ ...data, driver_id: driverSelected })}
                                    style={styles.selectuser}
                                    setSelected={setDSelected}
                                    fontFamily='lato'
                                    data={data4}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser} //override default styles
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    onChange={val => setData({ ...data, driver_id: val })}
                                />
                            </View>
                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>
                                        Origin</Text>
                                    <View style={{ marginLeft: 10, }}>
                                        <TouchableOpacity onPress={() => navigation.navigate(PlaceMaster)}>
                                            <AntDesign name='pluscircleo' color='darkblue' size={15} marginRight={8} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <SelectList
                                    onSelect={() => setData({ ...data, fromplaceid: fromSelected })}
                                    style={styles.selectuser}
                                    setSelected={setFromSelected}
                                    fontFamily='lato'
                                    data={data3}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser} //override default styles
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    onChange={val => setData({ ...data, fromplaceid: val })}
                                />
                            </View>
                            <View style={styles.formwidth}>
                                <Text style={styles.labelname}>destination</Text>
                                <SelectList
                                    onSelect={() => setData({ ...data, toplaceid: ToPlaceSelected })}
                                    style={styles.selectuser}
                                    setSelected={setToSelected}
                                    fontFamily='lato'
                                    data={data3}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser} //override default styles
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    onChange={val => setData({ ...data, toplaceid: val })}
                                />
                            </View>
                            <View style={styles.formwidth}>
                                
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>
                                        party billing type</Text>
                                    {/* <View style={{ marginLeft: 10, }}>
                                        <TouchableOpacity onPress={() => navigation.navigate(PartyMaster)}>
                                            <AntDesign name='pluscircleo' color='darkblue' size={15} marginRight={8} />
                                        </TouchableOpacity>
                                    </View> */}
                                </View>
                                <SelectList
                                    onSelect={() => setData({ ...data, billing_type: billingSelected })}
                                    style={styles.selectuser}
                                    setSelected={setBillingSelected}
                                    fontFamily='lato'
                                    data={billingtypedata}
                                    arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                    searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                    search={true}
                                    boxStyles={styles.selectuser} //override default styles
                                    inputStyles={{ color: 'gray', fontSize: 15 }}
                                    searchPlaceholder='Search'
                                    placeholder='-- Select --'
                                    dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                    dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                    defaultOption={{ key: 'Fixed', value: 'Fixed' }}
                                    onChange={val => setData({ ...data, billing_type: val })}
                                />
                            </View>




                        </View>
                        {data.billing_type == 'Fixed' ? (
                            <View>

                                <TextInput
                                    style={styles.userinput}
                                    placeholder="₹ Party Frieght Amount"
                                    placeholderTextColor="gray"
                                    onChangeText={val => setData({ ...data, frieght_amt: val })}
                                    editable={true}
                                />
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Tonne' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Tonne"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_tonne: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total Tonne"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_tonne: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of tonnes) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per KG' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per KG"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_kg: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total KGs"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_kg: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of kgs) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per KM' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per KM"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_km: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total KMs"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_km: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of kms) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Trip' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Trip"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_trip: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total Trip"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_trip: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of trips) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Day' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Day"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_day: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total Days"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_days: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of days) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Hour' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Hour"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_hour: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total Hours"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_hour: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of Hours) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Litre' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Litre"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_litre: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total Litres"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_litre: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of litres) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Bag' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Bag"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_bag: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total bags"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_bag: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of bags) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        {data.billing_type == 'Per Box' ? (
                            <View>
                                <View style={styles.formcombo} flexDirection='row'>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="₹ Rate Per Box"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, rate_per_box: val })}
                                            editable={true}
                                        />
                                    </View>
                                    <View style={styles.formwidth}>

                                        <TextInput
                                            style={styles.userinput}
                                            placeholder="Total Boxes"
                                            placeholderTextColor="gray"
                                            onChangeText={val => setData({ ...data, total_boxes: val })}
                                            editable={true}
                                        />
                                    </View>
                                </View>
                                <Text style={styles.frieghtinput}>frieght amount(rate * no. of boxes) - ₹ {frieght_amt}</Text>
                            </View>
                        ) : (null)}
                        <View>
                            <Text style={styles.labelname}>
                                Material</Text>
                            <TextInput
                                style={styles.userinput}
                                // placeholder="Password"
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, material: val })}
                            />
                        </View>
                        <View >
                            <Text style={styles.labelname}>start km</Text>
                            <TextInput
                                style={styles.userinput}
                                // placeholder="Password"
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, trip_start_odometer_reading: val })}
                            />
                        </View>

                        <View >
                            <Text style={styles.labelname}>note</Text>
                            <TextInput
                                style={styles.userinput}
                                // placeholder="Password"
                                placeholderTextColor="gray"
                                onChangeText={val => setData({ ...data, remark: val })}
                            />
                        </View>
                        <View>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.labelname}>trip start date </Text>
                                <Text style={styles.textrequire}>*</Text>
                            </View>
                            <View flexDirection="row" style={styles.userinputrcr}>
                                <Text style={{ fontSize: 15, color: 'gray' }}>
                                    {data.loding_date}
                                </Text>
                                <TouchableOpacity onPress={showFromDatePicker}>
                                    <Image
                                        style={styles.dateimg}
                                        source={require('../../assets/Images/month.png')}
                                    />
                                </TouchableOpacity>
                                {/* <Button title="Show Date Picker" /> */}
                            </View>
                            <DateTimePickerModal
                                isVisible={isFromDatePickerVisible}
                                mode="date"
                                onConfirm={handlefromConfirm}
                                onCancel={hideFromDatePicker}
                            />
                        </View>

                    </View>
                </View>
            </ScrollView>
            <View style={styles.registerbtn}>
                <TouchableOpacity onPress={registerationdata}>
                    <LinearGradient
                        colors={['#2c3961', '#2c3961']}
                        style={styles.vendorbtn}>
                        {isLoading ? (
                            <Text style={[styles.textSign, { color: '#fff' }]}>
                                Loading...
                            </Text>
                        ) : (
                            <Text
                                style={[
                                    styles.textSign,
                                    {
                                        color: '#fff',
                                        textAlign: 'center',
                                        fontWeight: 'bold',
                                        fontSize: 18,
                                        textTransform: 'capitalize'
                                    },
                                ]}>
                                save
                            </Text>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>


    );
};

export default TripEntry;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'whitesmoke',
    },
    header: {
        flex: 1,
        alignItems: 'center',
        borderBottomRightRadius: 400,
        borderBottomLeftRadius: 400,
    },
    footer: {
        padding: 10,
    },

    textInput: {
        flex: 1,
        marginTop: Platform.OS === 'ios' ? 0 : -5,
        paddingLeft: 10,
        color: '#05375a',
        fontSize: 18,
    },
    button: {
        alignItems: 'center',
        marginTop: 20,
    },
    vendorcard: {

        backgroundColor: 'white',
        padding: 10,
        //marginBottom: 15,
        width: '100%',
        borderRadius: 10,
        // borderWidth: 1,
        // borderColor: "#b21c60",
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    formcombo: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    formwidth: {
        width: '49%'
    },
    formwidth1: {
        width: '49%',
        display: 'none'
    },
    vendors: {
        //backgroundColor: "#73113e4d",
        //borderRadius: 5,
        // padding: 15,
        //marginBottom: 10,
    },
    labelname: {
        color: '#757373',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    selectuser: {
        width: '100%',
        //height: 50,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 8,
        //padding: 8,
    },
    frieghtinput: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
        textTransform: 'capitalize',
        backgroundColor: '#e7ebf7'
    },
    userinput: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
        textTransform: 'capitalize'
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 1,
        // backgroundColor: "white",
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 8,
        padding: 1,
        marginBottom: 8,
        height: 50,
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioLabel: {
        marginLeft: 1,
        marginRight: 5,
        fontSize: 16,
        color: 'gray',
    },
    vendordetails: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#b31f63',
        borderStyle: 'dashed',
        paddingBottom: 12,
        marginBottom: 12,
    },
    vendorname: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    active: {
        fontSize: 15,
        fontWeight: 'bold',
        paddingLeft: 15,
        paddingRight: 15,
        paddingBottom: 4,
        paddingTop: 4,
        borderRadius: 10,
        color: 'white',
        backgroundColor: 'green',
    },
    inactive: {
        fontSize: 15,
        fontWeight: 'bold',
        paddingLeft: 15,
        paddingRight: 15,
        paddingBottom: 4,
        paddingTop: 4,
        borderRadius: 10,
        color: 'white',
        backgroundColor: 'red',
    },
    vendorbtn: {
        borderRadius: 20,
        background: 'radial-gradient(#ad1e5f, #3d041e)',
        padding: 10,
        textAlign: 'center',
        color: '#fff',
        marginTop: 5,
    },
    registervendor: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    vendorchild: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        //justifyContent: "start",
    },
    admin: {
        color: '#ad1e5f',
        background: 'radial-gradient(#ad1e5f, #3d041e)',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 18,
        padding: 10,
        margin: 8,
        borderRadius: 25,
    },
    admintext: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 22,
        padding: 10,
    },
    uploaditemimg: {
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        // margin: 8,
        padding: 20,
        //backgroundColor: '#e9e7e7',
    },
    additemimg: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginTop: 10,
        marginBottom: 10,
        // borderWidth: 1,
        // borderColor: 'gray',
        // borderRadius: 10,
    },
    uploadimg: {
        //textAlign: 'center',
        fontSize: 14,
        fontWeight: 'bold',
        color: 'gray',
        //marginBottom: 10,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 1,
        paddingLeft: 8,
        paddingRight: 8,
        textTransform: 'capitalize'
    },
    textrequire: {
        color: 'red',
        fontSize: 15,
        fontWeight: 'bold'
    },
    registerbtn: {
        backgroundColor: '#fff',
        padding: 8,
    },
    dateimg: {
        width: 30,
        height: 30,
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9d6',
        borderRadius: 8,
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'gray',
    },
    modalContainer: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    modalButton: {
        padding: 10,
        backgroundColor: '#007bff',
        borderRadius: 5,
        marginTop: 10,
        width: '100%',
        alignItems: 'center',
    },
    modalButtonText: {
        color: '#fff',
        fontSize: 16,
    },
    rowstyle:{
flexDirection:'row',
    }
});
