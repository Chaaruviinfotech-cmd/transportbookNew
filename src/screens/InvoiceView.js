import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { AddAdvancePayment1, GetInvoiceView, GetPassbookList, GetPaymentData } from '../utils/api';
import { useQuery } from '@tanstack/react-query';
import { useNavigation, useRoute } from '@react-navigation/native';
import PartiesDetails from './PartiesDetails';
import Modal from 'react-native-modal';
import Entypo from 'react-native-vector-icons/Entypo';
import { TextInput } from 'react-native-paper';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { AddAdvancePayment, GetAdvanceList, GetPaymentList } from '../utils/api';
import SweetAlert from 'react-native-sweet-alert';
import ToggleSwitch from 'toggle-switch-react-native'
import { Linking } from 'react-native';
import { useSelector } from 'react-redux';

const { width } = Dimensions.get('window');

const InvoiceView = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const queryClient = useQueryClient();
     const { user_id } = useSelector(state => ({
        user_id: state?.auth?.user?.user_id,
      }));

    const { party_name, invoice_id, invoice_no, inv_date, consigneeid, party_tot_amt, trip_id  } = route.params;

    var cdate = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();

    var todatedate = cdate + '-' + month + '-' + year;

    const [data, setData] = React.useState({
        pay_date: todatedate,

        consigneeid: '',

        adv_amt: '',
        pay_mode: '',
        cheque_no: '',
        upi_reference: '',
        bank_reference: '',
        pay_status: 'Payment',
        note: '',
        invoice_id: invoice_id,
        receive_by_driver: isSwitchOn ? 'Yes' : 'No',
        trip_id:trip_id,
    });
    const [isSwitchOn, setIsSwitchOn] = useState(false);
    const handleToggle = (isOn) => {
        setIsSwitchOn(isOn);
        console.log('Toggle switched:', isOn ? 'Yes' : 'No');
    };
    const [payModeSelected, setModeSelected] = useState('');

    const [isToPickerVisible, setToPickerVisibility] = useState(false);
  

    const paymodedata = [
        { key: 'Cash', value: 'Cash' },
        { key: 'Cheque', value: 'Cheque' },
        { key: 'UPI', value: 'UPI' },
        { key: 'Bank Transfer', value: 'Bank Transfer' },
        { key: 'fuel', value: 'fuel' },
        { key: 'Others', value: 'Others' },
    ];

    const showUnloadingPicker = () => setToPickerVisibility(true);
    const hideUnloadPicker = () => setToPickerVisibility(false);

    const handleUnloadConfirm = date => {
        const dateTimeString = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
        setData({ ...data, pay_date: dateTimeString });
        hideUnloadPicker();
    };

    const { mutate, isLoading } = useMutation({
        mutationFn: AddAdvancePayment1,
        onSuccess: async data => {
            if (data.data.success) {
                SweetAlert.showAlertWithOptions({
                    title: data.data.msg,
                    subTitle: '',
                    confirmButtonTitle: 'OK',
                    confirmButtonColor: '#000',
                    otherButtonTitle: 'Cancel',
                    otherButtonColor: '#dedede',
                    style: 'success',
                    cancellable: true,
                }, async (callback) => {
                    if (callback) {
                        setModalVisibled(false); // Close the modal

                        // Force query refetch
                        // await queryClient.fetchQuery('InvoiceView');
                        queryClient.invalidateQueries('GetPaymentData');
                        queryClient.refetchQueries('GetPaymentData');
                    }
                });

                // setModalVisibled(false);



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
                }, callback => console.log('callback'));
            }
        },
    });

    const registerationdata = () => {
        mutate({
            adv_amt: selectedTotBal,
            note: data.note,
            cheque_no: data.cheque_no,
            upi_reference: data.upi_reference,
            bank_reference: data.bank_reference,
            pay_date: data.pay_date,
            pay_mode: data.pay_mode,
            pay_status: data.pay_status, // Use the passed status
            consigneeid: consigneeid,
            receive_by_driver: isSwitchOn ? 'Yes' : 'No',
            invoice_id: data.invoice_id,
            trip_id: trip_id,
        });
    };



    const [isModalVisibled, setModalVisibled] = useState(false);
    const [selectedUserId, setSelectedId] = useState(null);
    const [selectedPartyName, setSelectedPartyName] = useState(null);
    const [selectedInvoiceNo, setSelectedInvoiceNo] = useState(null);
    const [selectedFrieghtAmt, setSelectedFrieghtAmt] = useState(null);
    const [selectedTotBal, setSelectedTotBal] = useState(null);
    const[loading,setLoading]=useState(false);
    const[invoicedata,setInvoicedata]=useState([]);
    const[invoicedata1,setInvoicedata1]=useState([]);
    const[paydata,setPaydata]=useState([]);
    const[adv_amt,setAdv_amt]=useState([]);
    const openModal = (party_name, invoice_no, invoice_id, tot_frieght, consigneeid, total_bal, trip_id) => {
        setSelectedId(invoice_id);
        setSelectedPartyName(party_name);
        setSelectedInvoiceNo(invoice_no);
        setSelectedFrieghtAmt(tot_frieght);
        setSelectedTotBal(total_bal)
        setModalVisibled(true);
    };

    // const {
    //     data: selectdata,
    //     error: stateerror,
    //     status: statestatus,
    // } = useQuery(['GetInvoiceView', invoice_id], GetInvoiceView);

    useEffect(()=>{
        const fetchData= async () => {
            try{
                setLoading(true);
                const response = await GetInvoiceView(invoice_id,user_id);
                const data = response?.data?.data || [];
                const data1 = response?.data?.data1 || [];
                setInvoicedata(data);
                setInvoicedata1(data1);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching invoice data:", error);
                setLoading(false);
            }            
        }
        if(invoice_id){
            fetchData();
        }
    })

    // const {
    //     data: selectdatas,
    //     error: stateerrors,
    //     status: statestatuss,
    // } = useQuery(['GetPaymentData', invoice_id], GetPaymentData);


    useEffect(()=>{
        const fetchData= async () => {
            try{
                setLoading(true);
                const response = await GetPaymentData(invoice_id,user_id);
                const data = response?.data?.data || [];
                const data1 = response?.data?.data1 || [];
                setPaydata(data);
                setAdv_amt(data1);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching invoice data:", error);
                setLoading(false);
            }            
        }
        if(invoice_id){
            fetchData();
        }
    })

    if (statestatus === 'loading') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading ....</Text>
            </View>
        );
    }
    // const invoicedata = selectdata?.GetInvoiceView?.data?.data || [];
    // const invoicedata1 = selectdata?.GetInvoiceView?.data?.data1[0] || [];
    // const paydata = selectdatas?.GetPaymentData?.data?.data || [];
    // const adv_amt = selectdatas?.GetPaymentData?.data?.data1[0] || [];
    const total_bal = invoicedata1.tot_frieght - adv_amt.tot_adv_amt;
    // alert(adv_amt.tot_adv_amt);
    // alert(total_bal);
    // alert(invoicedata1.tot_frieght);

    const openPdfA4 = () => {
        console.log("TouchableOpacity clicked");
        const url = `https://raftaarlogistics.in/transbookapp/API/invoice_pay_pdf.php?invoice_id=${invoice_id}`;
        Linking.openURL(url)
            .then(() => console.log("PDF opened successfully"))
            .catch(err => console.error("Error opening PDF:", err));
    };
    return (
        <View style={[styles.container, { backgroundColor: '#efefef' }]}>
            <View style={styles.topview} flexDirection='row'>
                <View flexDirection='row'>
                    <TouchableOpacity onPress={() => navigation.navigate('PartiesDetails', { party_name: party_name, consigneeid: consigneeid, party_tot_amt: party_tot_amt })}>
                        <AntDesign name='arrowleft' color='white' size={22} marginRight={15} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>{party_name}</Text>
                </View>
                <Text style={styles.partyamt}>₹ {party_tot_amt}</Text>
            </View>
            <ScrollView>
                <View style={styles.passbookView}>
                    <View style={styles.invoiceview} flexDirection="row">
                        <Text style={styles.invoiceno}>Invoice No:YOG-{invoice_no}</Text>
                        <Text style={styles.invoiceno}>{inv_date}</Text>
                    </View>
                    {invoicedata.map((item, index) => (
                        <View style={styles.tripview} key={`trip-${index}`}>
                            <View style={styles.tripdetails} flexDirection='row'>
                                <View style={{ marginLeft: 5 }}>
                                    <Text style={styles.trucknumber}>{item.from_place} - {item.to_place}</Text>
                                    <Text style={styles.voucherno}>{item.load_date} - {item.vehicle_no}</Text>
                                </View>
                            </View>
                            <View style={styles.tripdate}>
                                <Text style={styles.active}>₹ {item.net_amount}</Text>
                            </View>
                        </View >

                    ))}
                    <View style={styles.totamtview}>
                        <View style={styles.taxable_amt}>
                            <Text style={styles.tot_amt}>Taxable Amount: </Text>
                            <Text style={styles.tot_amt}>₹ {invoicedata1.tot_frieght}</Text>
                        </View>
                        <View>
                            <View style={styles.totInvVal}>
                                <Text style={styles.tot_amt}>Total Invoice Value: </Text>
                                <Text style={styles.tot_amt}>₹ {invoicedata1.tot_frieght}</Text>
                            </View>
                            {paydata.map((item, index) => {
                                return (
                                    <View flexDirection='row' style={styles.totalinvoice}>
                                        <Text style={styles.advancedate}>{item.pay_status} - {item.create_date}</Text>
                                        <Text style={styles.advancedate}>₹ {item.adv_amt} </Text>
                                    </View>
                                )
                            })}
                            <View flexDirection='row' style={styles.finalview}>
                                <Text style={styles.finaltext}>total balance</Text>
                                <Text style={styles.finaltext}>₹ {total_bal}</Text>
                            </View>
                        </View>
                    </View>




                </View>
            </ScrollView>
            {total_bal != 0 ? (
                <View style={styles.createtripbtn} flexDirection='row'>

                    <LinearGradient
                        colors={['#2c3961', '#2c3961']}
                        style={styles.vendorbtn} flexDirection='row'>
                        <TouchableOpacity onPress={() => openModal(party_name, invoice_no, invoice_id, invoicedata1.tot_frieght, consigneeid, total_bal, trip_id)}>
                            <View flexDirection='row' style={styles.moneyt}>
                                <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                                <Text style={styles.registervendor}>Add Payment</Text>
                            </View>
                        </TouchableOpacity>
                    </LinearGradient>
                    <Modal animationIn="slideInUp" isVisible={isModalVisibled}>
                        <View style={styles.deleteModel}>
                            <View style={styles.borderstyle}>
                                <Text style={styles.deletecontent}></Text>
                            </View>
                            <View style={styles.modelContent}>

                                <View style={styles.paymentdata}>
                                    <View>
                                        <Text style={{ color: 'gray' }}>Party/ Customer Name </Text>
                                        <Text  style={{color:'black'}}>{selectedPartyName} </Text>
                                    </View>

                                    <View>
                                        <Text style={{ color: 'gray' }}>Total  Balance</Text>
                                        <Text style={{ color: 'black' }} >{selectedFrieghtAmt} </Text>
                                    </View>


                                </View>


                                <View>
                                    <Text style={styles.labelname}>Amount</Text>
                                    <TextInput
                                        style={styles.userinput}
                                        placeholderTextColor="gray"
                                        value={selectedTotBal !== null ? selectedTotBal.toString() : ''} // Convert to string if necessary
                                        onChangeText={val => setSelectedTotBal(val)} // Update `selectedFrieghtAmt` directly
                                    />
                                </View>


                                <View>
                                    <Text style={styles.labelname}>payment date</Text>
                                    <View flexDirection="row" style={styles.userinputrcr}>
                                        <Text style={{ fontSize: 15, color: 'gray' }}>
                                            {data.pay_date}
                                        </Text>
                                        <TouchableOpacity onPress={showUnloadingPicker}>
                                            <Image
                                                style={styles.dateimg}
                                                source={require('../../assets/Images/month.png')}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                    <DateTimePickerModal
                                        isVisible={isToPickerVisible}
                                        mode="date"
                                        onConfirm={handleUnloadConfirm}
                                        onCancel={hideUnloadPicker}
                                    />
                                </View>
                                <View>
                                    <Text style={styles.labelname}>payment mode</Text>
                                    <SelectList
                                        onSelect={() => setData({ ...data, pay_mode: payModeSelected })}
                                        style={styles.selectuser}
                                        setSelected={setModeSelected}
                                        fontFamily='lato'
                                        data={paymodedata}
                                        arrowicon={<AntDesign name="caretdown" size={10} color={'gray'} />}
                                        searchicon={<FontAwesome name="search" size={10} color={'gray'} marginRight={5} />}
                                        search={true}
                                        boxStyles={styles.selectuser}
                                        inputStyles={{ color: 'gray', fontSize: 15 }}
                                        searchPlaceholder='Search'
                                        placeholder='-- Select --'
                                        dropdownTextStyles={{ color: '#080c2f', fontSize: 15, textTransform: 'capitalize' }}
                                        dropdownStyles={{ borderColor: '#80808070', backgroundColor: 'white' }}
                                        onChange={val => setData({ ...data, pay_mode: val })}
                                    />
                                </View>
                                {data.pay_mode === 'Cheque' && (
                                    <TextInput
                                        style={styles.userinput}
                                        placeholder='Cheque No.'
                                        placeholderTextColor="gray"
                                        value={data.cheque_no} // Bind the input to data
                                        onChangeText={val => setData({ ...data, cheque_no: val })}
                                    />
                                )}
                                {data.pay_mode === 'UPI' && (
                                    <TextInput
                                        style={styles.userinput}
                                        placeholder='UPI'
                                        placeholderTextColor="gray"
                                        value={data.upi_reference} // Bind the input to data
                                        onChangeText={val => setData({ ...data, upi_reference: val })}
                                    />
                                )}
                                {data.pay_mode === 'Bank Transfer' && (
                                    <TextInput
                                        style={styles.userinput}
                                        placeholder='Bank Transfer'
                                        placeholderTextColor="gray"
                                        value={data.bank_reference} // Bind the input to data
                                        onChangeText={val => setData({ ...data, bank_reference: val })}
                                    />
                                )}
                                <View flexDirection='row' style={{ justifyContent: 'space-between' }}>

                                    <Text style={styles.labelname}>
                                        recieved by driver
                                    </Text>
                                    <ToggleSwitch
                                        isOn={isSwitchOn}
                                        onColor="green"
                                        offColor="#d6d5d5"
                                        // label="Receive by Driver" 
                                        labelStyle={styles.labelStyle}
                                        size="small"
                                        onToggle={handleToggle}
                                    />
                                </View>
                                <View>
                                    <Text style={styles.labelname}>Note</Text>
                                    <TextInput
                                        style={styles.userinput}
                                        placeholderTextColor="gray"
                                        value={data.note} // Bind the input to data
                                        onChangeText={val => setData({ ...data, note: val })}
                                    />
                                </View>
                                <View style={styles.projectbtn} flexDirection='row'>
                                    <TouchableOpacity style={styles.addheadbtn} onPress={registerationdata}>
                                        {isLoading ? (
                                            <Text style={[styles.textSign, { color: 'gray' }]}>Loading...</Text>
                                        ) : (
                                            <Text style={styles.canceltext}>Save</Text>
                                        )}
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.cancelbtn} onPress={() => setModalVisibled(false)}>
                                        <Text style={styles.canceltext}>Cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                    <LinearGradient
                        colors={['#21dba3', '#222222']}
                        style={styles.vendorbtn} flexDirection='row'>
                        <TouchableOpacity onPress={openPdfA4}>
                            <View flexDirection='row' style={styles.moneyt}>
                                <AntDesign name='pluscircleo' color='white' size={20} marginRight={8} />
                                <Text style={styles.registervendor}>View Pdf</Text>
                            </View>
                        </TouchableOpacity>
                    </LinearGradient>

                </View>
            ) : (
                <View>
                    <LinearGradient
                        colors={['#21dba3', '#222222']}
                        style={styles.vendorbtn1} flexDirection='row'>
                        <TouchableOpacity onPress={openPdfA4}>
                            <View style={styles.moneyt}>
                                <AntDesign name="pluscircleo" color="white" size={20} style={styles.icon} />
                                <Text style={styles.registervendor}>View Pdf</Text>
                            </View>
                        </TouchableOpacity>
                    </LinearGradient>
                </View>
            )}
        </View >
    )
};

export default InvoiceView;

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    invoiceview: {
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
        justifyContent: 'space-between'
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
    invoiceno: {
        textTransform: 'uppercase',
        color: '#2c3961',
        fontWeight: 'bold',
        fontSize: 14
    },
    cardimg: {
        backgroundColor: '#ff8e6fc2',
        borderRadius: 50,
        padding: 12,
    },
    tripdate: {
        position: 'absolute',
        right: 3,
        top: 10
    },
    active: {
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

    createtripbtn: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    vendorbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        width: '46%',
        //backgroundColor: '#08c108',
        padding: 8,
        textAlign: 'center',
        color: '#fff',
        margin: 10,
        //position: 'absolute',
        // bottom: 0,
    },
    vendorbtn1: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        width: '95%',
        //backgroundColor: '#08c108',
        padding: 8,
        textAlign: 'center',
        color: '#fff',
        margin: 10,
        //position: 'absolute',
        // bottom: 0,
    },
    moneyt: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    registervendor: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'capitalize'
    },
    voucherno: {
        fontSize: 13,
        textTransform: 'uppercase',
        color: '#808080f5',
    },
    passbookView: {
        paddingBottom: 10
    },
    topview: {
        width: '100%',
        backgroundColor: '#2c3961',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        // margin: 10
    },

    toptext: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        width: '70%'
    },
    totamtview: {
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

        justifyContent: "space-between"
    },
    tot_amt: {
        color: 'black',
        fontSize: 15,
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
    taxable_amt: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    totInvVal: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#dce2f3e0",
        marginTop: 8,
        padding: 5,


    },
    paymentdata: {
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 7,
        marginBottom: 10
    },
    deleteModel: {
        width: width * 0.9,
        alignSelf: 'center',
        borderRadius: 10,
        backgroundColor: 'white',
        // padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modelContent: {
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 15
    },
    borderstyle: {
        borderBottomWidth: 1,
        borderColor: '#dedbdb',
        padding: 8,
        marginBottom: 10,
        backgroundColor: '#2c3961',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10
    },

    deletecontent: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#fff',
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    userinputrcr: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'gray',
    },
    dateimg: {
        width: 30,
        height: 30,
    },
    labelname: {
        color: '#757373',
        marginBottom: 5,
        fontSize: 15,
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    userinput: {
        width: '100%',
        height: 50,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#c9c9c9',
        borderRadius: 8,
        padding: 10,
        color: 'gray',
        backgroundColor: 'white'
    },
    projectbtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 4,
        marginTop: 8,
    },
    addheadbtn: {
        backgroundColor: '#2c3961',
        borderRadius: 40,
        padding: 10,
        width: '48%',
    },
    cancelbtn: {
        backgroundColor: '#980a0a',
        borderRadius: 40,
        padding: 10,
        width: '48%',
    },
    canceltext: {
        fontSize: 15,
        color: 'white',
        textTransform: 'capitalize',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    driverview: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#00a276',
        marginTop: 5,
        padding: 10
    },
    collecttext: {
        color: 'white',
        fontWeight: 'bold',
        textTransform: 'capitalize'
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
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // marginTop: 1,
        // backgroundColor: "white",
        // borderWidth: 1,
        // borderColor: '#c9c9c9',
        // borderRadius: 8,
        // padding: 1,
        marginBottom: 15,
        // height: 50,
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioLabel: {
        // marginLeft: 1,
        // marginRight: 5,
        fontSize: 15,
        color: 'gray',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    frieghtview: {
        display: 'flex',
        // alignItems: 'center',
        justifyContent: 'space-between'
    },
    totalinvoice: {
        backgroundColor: 'white',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        paddingBottom: 0,


    },
    advancedate: {
        paddingBottom: 8,
        color: 'gray',
        textTransform: 'capitalize'
    },
    finalview: {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#00c68d',
        flexDirection: "row",
        justifyContent: 'space-between',
        padding: 5,
        marginTop: 7,
        borderColor: '#dedbdb',

    },
    finaltext: {
        color: '#2c3961',
        textTransform: 'capitalize',
        fontWeight: 'bold'
    },
    partyamt: {
        color: 'white',
        fontWeight: 'bold'
    }
});