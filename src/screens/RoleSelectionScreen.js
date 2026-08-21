import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import SweetAlert from 'react-native-sweet-alert';
import { confimrole } from '../utils/api';

const roles = [
  {
    id: '1',
    title: 'Truck Owner',
    subtitle: 'I want best loads for my truck',
    icon: 'truck',
  },
  {
    id: '2',
    title: 'Customer',
    subtitle: 'I want to expand my business',
    icon: 'handshake',
  },
  {
    id: '3',
    title: ' Driver',
    subtitle: 'I want truck to move my loads',
    icon: 'account-tie',
  },
];

const RoleSelectionScreen = ({ navigation, route }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [whatsapp, setWhatsapp] = useState(true);

  // ✅ get data from previous screen
  const { mobile, user_name } = route.params || {};

  // ✅ CORRECT useMutation
  const mutation = useMutation({
    mutationFn: confimrole,

    onSuccess: (data) => {
      console.log('Mutation success:', data);
      if (data?.data?.success) {
        SweetAlert.showAlertWithOptions(
          {
            title: data.data.msg,
            style: 'success',
            confirmButtonTitle: 'OK',
          },
          () => {
            navigation.navigate('SignInScreen');
          }
        );
      } else {
        SweetAlert.showAlertWithOptions({
          title: data?.data?.msg || 'Error',
          style: 'error',
          confirmButtonTitle: 'OK',
        });
      }
    },

    onError: (error) => {
      console.log('Mutation error:', error);
    },
  });

  const renderItem = ({ item }) => {
    const isSelected = selectedRole === item.id;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => setSelectedRole(item.id)}
      >
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <Icon name={item.icon} size={28} color="#1b2545" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>

          <View style={styles.checkbox}>
            {isSelected && <View style={styles.checked} />}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Banner */}
      <View style={styles.banner}>
        <Icon name="star-four-points" size={20} color="#fff" />
        <Text style={styles.bannerText}>
          Trusted by 10 Lakh+ Transporters
        </Text>
      </View>

      {/* Heading */}
      <Text style={styles.heading}>Select your role</Text>
      <Text style={styles.subheading}>
       
      </Text>

      {/* List */}
      <FlatList
        data={roles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
      />

      {/* WhatsApp Toggle */}
      <TouchableOpacity
        style={styles.whatsappRow}
        onPress={() => setWhatsapp(!whatsapp)}
      >
        <View style={styles.checkbox}>
          {whatsapp && <View style={styles.checked} />}
        </View>
        <Text style={styles.whatsappText}>
          Get alerts on WhatsApp
        </Text>
      </TouchableOpacity>

      {/* Confirm Button */}
      <TouchableOpacity
        style={[
          styles.button,
          { opacity: selectedRole ? 1 : 0.5 },
        ]}
        disabled={!selectedRole}
        onPress={() =>
          mutation.mutate({
            mobile,
            user_name,
            role: selectedRole,
          })
        }
      >
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default RoleSelectionScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  banner: {
    backgroundColor: '#1b2545',
    margin: 16,
    padding: 14,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bannerText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },

  subheading: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    backgroundColor: '#e3f1fb',
    padding: 10,
    borderRadius: 50,
    marginRight: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
  },

  subtitle: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checked: {
    width: 12,
    height: 12,
    backgroundColor: '#2e5898',
    borderRadius: 2,
  },

  whatsappRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 10,
  },

  whatsappText: {
    marginLeft: 10,
    color: '#2e5898',
    fontWeight: '500',
  },

  button: {
    backgroundColor: '#1b2545',
    margin: 16,
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});