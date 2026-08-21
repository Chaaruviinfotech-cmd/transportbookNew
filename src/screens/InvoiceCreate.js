import React, { useEffect, useState } from 'react';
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
import { CreateInvoice, GetInvoiceNo, GetTripListInv, } from '../utils/api';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import SweetAlert from 'react-native-sweet-alert';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import { useNavigation, useRoute } from '@react-navigation/native';
import CheckBox from '@react-native-community/checkbox';
// import InvoicesRoute from './InvoicesRoute';
import PartiesDetails from './PartiesDetails';


const InvoiceCreate = ({ }) => {
    const navigation = useNavigation();
    Feather.loadFont();
    const queryClient = useQueryClient();
    const route = useRoute();
    const { consigneeid, party_name, party_tot_amt } = route.params;
    const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
    }));

    const toggleSelection = (tripId) => {
        setData((prevData) => {
            const isSelected = prevData.trip_id.includes(tripId);
            return {
                ...prevData,
                trip_id: isSelected
                    ? prevData.trip_id.filter((id) => id !== tripId) // Remove tripId if already selected
                    : [...prevData.trip_id, tripId], // Add tripId if not selected
            };
        });
    };
    // alert(consigneeid);
    const [isFromDatePickerVisible, setFromDatePickerVisibility] = useState(false);
    const [isDueDatePickerVisible, setDueDatePickerVisibility] = useState(false);
   const [loading, setLoading] = useState(false);
   const [tripdata, setTripData] = useState([]);
   const[invoiceno,setInvoiceNo] = useState([]);
    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();

    var todatedate = cdate + '-' + month + '-' + year; // Format: d-m-y

    const [data, setData] = React.useState({
        invoice_date: todatedate,
        due_date: '',
        consigneeid: consigneeid,
        invoice_no: '',
        days: '',
        user_id: user_id,
        trip_id: [],
    });

    // Show and hide DatePickers
    const showFromDatePicker = () => {
        setFromDatePickerVisibility(true);
    };

    const hideFromDatePicker = () => {
        setFromDatePickerVisibility(false);
    };

    const showDueDatePicker = () => {
        setDueDatePickerVisibility(true);
    };

    const hideDueDatePicker = () => {
        setDueDatePickerVisibility(false);
    };

    // Handle date selection for invoice_date
    const handlefromConfirm = (date) => {
        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();

        setData((prevData) => {
            const updatedData = { ...prevData, invoice_date: dateTimeString };

            // Recalculate days if due_date is already selected
            if (updatedData.due_date) {
                updatedData.days = calculateDaysDifference(updatedData.invoice_date, updatedData.due_date);
            }
            return updatedData;
        });

        hideFromDatePicker();
    };

    // Handle date selection for due_date
    const handleDueConfirm = (date) => {
        let dateTimeString =
            date.getDate() + '-' + (date.getMonth() + 1) + '-' + date.getFullYear();

        setData((prevData) => {
            const updatedData = { ...prevData, due_date: dateTimeString };

            // Recalculate days if invoice_date is already selected
            if (updatedData.invoice_date) {
                updatedData.days = calculateDaysDifference(updatedData.invoice_date, updatedData.due_date);
            }
            return updatedData;
        });

        hideDueDatePicker();
    };

    // Calculate the difference in days between two dates
    const calculateDaysDifference = (startDate, endDate) => {
        const [startDay, startMonth, startYear] = startDate.split('-').map(Number);
        const [endDay, endMonth, endYear] = endDate.split('-').map(Number);

        const start = new Date(startYear, startMonth - 1, startDay);
        const end = new Date(endYear, endMonth - 1, endDay);

        const diffTime = end - start;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convert milliseconds to days

        return diffDays > 0 ? diffDays : 0; // Ensure days are non-negative
    };

    const { mutate, isLoading } = useMutation({
        mutationFn: CreateInvoice,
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
                    navigation.navigate("PartiesDetails", { party_name: party_name, consigneeid: consigneeid, party_tot_amt: party_tot_amt }),
                );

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
        // const checkload = data.invoice_date;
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
            invoice_date: data.invoice_date,
            consigneeid: data.consigneeid,
            due_date: data.due_date,
            invoice_no: invoiceno.tripno,
            days: data.days,
            trip_id: data.trip_id,
            user_id: user_id,
        });
        // }
    };

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery({
    //     queryKey: ['GetTripListInv', consigneeid],
    //     queryFn: GetTripListInv,
    // });

   useEffect(() => {
    const fetchData = async () => {
        try {
            setLoading(true);

            const res = await GetTripListInv(consigneeid,user_id);
            const data = res?.data?.data || [];
            setTripData(data);        

        } catch (err) {
            console.log(">>>>>false", err);
        } finally {
            setLoading(false);
        }
    };

    if (consigneeid) {
        fetchData(); // ✅ correct place
    }

}, [consigneeid]);

   




    // const {
    //     data: selectdatas,
    //     error: stateerrors,
    //     status: statestatuss,
    // } = useQuery({
    //     queryKey: ['GetInvoiceNo', consigneeid],
    //     queryFn: GetInvoiceNo,
    // });

    useEffect(() => {
      const fetchData = async () => {
            try {
                setLoading(true);
                const res = await GetInvoiceNo(consigneeid);
                const data = res?.data?.data1[0] || [];
                setInvoiceNo(data);
            } catch (err) {
                console.log(">>>>>false", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [consigneeid]);
    

    if (loading === 'true' ) {
        // queryClient.invalidateQueries('VendorReport');
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // const tripdata = selectdata?.GetTripListInv?.data?.data || [];
    // const invoiceno = selectdatas?.GetInvoiceNo?.data?.data1[0] || [];
// 
    return (

        <View style={styles.container}>
            <StatusBar backgroundColor="#2c3961" barStyle="white-content" />
            <ScrollView>
                <View style={styles.footer}>
                    <View style={styles.vendorcard}>
                        <View>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                <Text style={styles.labelname}>Party  - {party_name}</Text>
                            </View>
                            <TextInput
                                style={styles.userinput}
                                value={party_name}
                                placeholderTextColor="gray"
                                editable={false}
                            // onChangeText={val => setData({ ...data, material: val })}
                            />
                        </View>
                        <View style={styles.formcombo} flexDirection='row'>
                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>invoice no </Text>
                                    <Text style={styles.textrequire}>*</Text>
                                </View>
                                <TextInput
                                    style={styles.userinput}
                                    // placeholder="yog-001"
                                    value={String(invoiceno.tripno)}
                                    placeholderTextColor="gray"
                                    onChangeText={val => setData({ ...data, invoice_no: val })}
                                />
                            </View>
                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>Invoice Date</Text>
                                    <Text style={styles.textrequire}>*</Text>
                                </View>
                                <View flexDirection="row" style={styles.userinputrcr}>
                                    <Text style={{ fontSize: 15, color: 'gray' }}>
                                        {data.invoice_date || 'Select Date'}
                                    </Text>
                                    <TouchableOpacity onPress={showFromDatePicker}>
                                        <Image
                                            style={styles.dateimg}
                                            source={require('../../assets/Images/month.png')}
                                        />
                                    </TouchableOpacity>
                                </View>
                                <DateTimePickerModal
                                    isVisible={isFromDatePickerVisible}
                                    mode="date"
                                    onConfirm={handlefromConfirm}
                                    onCancel={hideFromDatePicker}
                                />
                            </View>
                        </View>
                        <View style={styles.formcombo} flexDirection='row'>
                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>Due Date</Text>
                                    <Text style={styles.textrequire}>*</Text>
                                </View>
                                <View flexDirection="row" style={styles.userinputrcr}>
                                    <Text style={{ fontSize: 15, color: 'gray' }}>
                                        {data.due_date || 'Select Date'}
                                    </Text>
                                    <TouchableOpacity onPress={showDueDatePicker}>
                                        <Image
                                            style={styles.dateimg}
                                            source={require('../../assets/Images/month.png')}
                                        />
                                    </TouchableOpacity>
                                </View>
                                <DateTimePickerModal
                                    isVisible={isDueDatePickerVisible}
                                    mode="date"
                                    onConfirm={handleDueConfirm}
                                    onCancel={hideDueDatePicker}
                                />
                            </View>

                            <View style={styles.formwidth}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Text style={styles.labelname}>Days</Text>
                                    <Text style={styles.textrequire}>*</Text>
                                </View>
                                <TextInput
                                    style={styles.userinput}
                                    value={data.days.toString()}
                                    editable={false} // Make the input box read-only
                                    placeholder="Calculated days"
                                    placeholderTextColor="gray"
                                />
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ paddingBottom: 10 }}>
                    <Text
                        style={{
                            backgroundColor: '#c2ceec',
                            fontSize: 14,
                            textAlign: 'center',
                            textTransform: 'capitalize',
                            padding: 10,
                        }}
                    >
                        Select trips to invoice the party.
                    </Text>
                    {tripdata.map((item, index) => (
                        <View style={styles.tripview} key={`trip-${index}`}>
                            <TouchableOpacity onPress={() => toggleSelection(item.trip_id)}>
                                <View style={styles.tripdetails} flexDirection="row">
                                    <CheckBox
                                        value={data.trip_id.includes(item.trip_id)}
                                        onValueChange={() => toggleSelection(item.trip_id)}
                                        tintColors={{ true: '#007bff', false: '#aaa' }}
                                        style={{ marginRight: 10 }}
                                    />
                                    <View style={{ marginLeft: 5 }}>
                                        <Text style={styles.trucknumber}>
                                            {item.trip_id} - {item.from_place} - {item.to_place}
                                        </Text>
                                        <Text style={styles.voucherno}>
                                            {item.load_date} - {item.vehicle_no}
                                        </Text>
                                    </View>
                                </View>
                                <View style={styles.tripdate}>
                                    <Text style={styles.tripamt}>₹ {item.net_amount}</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    ))}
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

export default InvoiceCreate;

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
    tripview: {
        backgroundColor: 'white',
        shadowColor: '#000',
        borderRadius: 10,
        padding: 10,
        margin: 10,
        marginBottom: 0,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    tripdetails: {
        display: 'flex',
        alignItems: 'center',
    },
    trucknumber: {
        textTransform: 'capitalize',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 14
    },
    voucherno: {
        fontSize: 13,
        textTransform: 'uppercase'
    },
    tripdate: {
        position: 'absolute',
        right: 3,
        top: 10
    },
    tripamt: {
        fontSize: 14,
        fontWeight: 'bold',
        paddingLeft: 9,
        paddingRight: 9,
        padding: 2,
        borderRadius: 10,
        color: '#2c3961',
        textTransform: 'capitalize',
        borderWidth: 1,
        borderColor: '#dedbdb'
    },
});
