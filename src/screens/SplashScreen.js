import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/core';

const roles = [
  {
    id: 1,
    title: 'Truck Owner / Driver',
    subtitle: 'Earn More with Every Trip',
    points: [
      'Daily load availability',
      'Best freight rates',
      'No empty return trips',
    ],
  },
  {
    id: 2, 
    title: 'Party',
    subtitle: 'Manage Your Transport Easily',
    points: [
      'Daily trip reports',
      'Direct payment & advance',
      'Digital invoice',
    ],
  },
];

export default function TransportSplash() {
  const [selected, setSelected] = useState(null);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      {/* 🔥 Curved Header (NO SVG) */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transport Network 🚛</Text>
        <Text style={styles.headerSub}>
          10 Lakh+ Transporters Trust Us
        </Text>
      </View>

      {/* White Curve Effect */}
      <View style={styles.curve} />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Heading */}
        <Text style={styles.heading}>Features of This App</Text>
        <Text style={styles.subheading}>
          Choose your role & get personalized experience
        </Text>

        {/* Cards */}
        {roles.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.card,
              selected === item.id && styles.selectedCard,
            ]}
            onPress={() => setSelected(item.id)}
          >
            <View style={styles.row}>
              <Text style={styles.title}>{item.title}</Text>
              {selected === item.id && <Text style={styles.tick}>✓</Text>}
            </View>

            <Text style={styles.subtitle}>{item.subtitle}</Text>

            {item.points.map((p, i) => (
              <Text key={i} style={styles.point}>• {p}</Text>
            ))}
          </TouchableOpacity>
        ))}

        {/* WhatsApp */}
        <Text style={styles.whatsapp}>
          📲 Get instant alerts on WhatsApp
        </Text>
      </ScrollView>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('SignInScreen')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },

  header: {
    backgroundColor: '#1b2545',
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 30,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  headerSub: {
    color: '#cdd9f5',
    marginTop: 5,
  },

  /* 🔥 Curve Effect */
  curve: {
    backgroundColor: '#1b2545',
    height: 60,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    transform: [{ scaleX: 1.2 }],
  },

  content: {
    padding: 20,
    marginTop: -40, // overlap for curve effect
  },

  heading: {
    fontSize: 20,
    marginTop:40,
    fontWeight: 'bold',
  },

  subheading: {
    color: '#666',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: '#1b2545',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#193d7f',
    marginVertical: 5,
  },

  point: {
    fontSize: 13,
    color: '#555',
  },

  tick: {
    color: '#1b2545',
    fontWeight: 'bold',
    fontSize: 18,
  },

  whatsapp: {
    marginTop: 15,
    color: '#1b2545',
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#1b2545',
    padding: 15,
    margin: 20,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});