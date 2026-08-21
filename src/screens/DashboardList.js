import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from 'react-native';

import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const DashboardList = ({
  url = require('../../assets/Images/route.png'),
  placeholder = 'Title',
  onPress = () => {},
  ioniconsName,
  ioniconsColor = '#fff',
  ioniconsSize = 24,
  MaterialIconsName,
  MaterialIconsColor = '#fff',
  MaterialIconsSize = 24,
  CommunityIconsName,
  CommunityIconsColor = '#fff',
  CommunityIconsSize = 24,
}) => {

  const renderIcon = () => {
    if (ioniconsName) {
      return <Ionicons name={ioniconsName} color={ioniconsColor} size={ioniconsSize} />;
    } else if (MaterialIconsName) {
      return <MaterialIcons name={MaterialIconsName} color={MaterialIconsColor} size={MaterialIconsSize} />;
    } else if (CommunityIconsName) {
      return <MaterialCommunityIcons name={CommunityIconsName} color={CommunityIconsColor} size={CommunityIconsSize} />;
    } else {
      return <Image source={url} style={styles.iconImgLarge} />;
    }
  };

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.card}>
      
      {/* Icon Circle */}
      <View style={styles.iconWrapper}>
        {renderIcon()}
      </View>

      {/* Title */}
      <Text style={styles.title}>{placeholder}</Text>

      {/* Arrow */}
      <View style={styles.arrow}>
        <AntDesign name="arrowright" size={18} color="#999" />
      </View>

    </TouchableOpacity>
  );
};

export default DashboardList;
const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 10,
    marginBottom: 12,

    // Shadow (premium look)
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },

    alignItems: 'center',
    justifyContent: 'center',
  },

  iconWrapper: {
    backgroundColor: '#2c3961',
    height: 60,
    width: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',

    // subtle shadow
    elevation: 4,
  },

  title: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3961',
    textAlign: 'center',
  },

  arrow: {
    marginTop: 8,
    opacity: 0.6,
  },

  iconImgLarge: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
});