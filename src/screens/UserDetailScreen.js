import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';

const UserDetailScreen = ({ route, navigation }) => {
  const { userId } = route?.params;
 const user = useSelector(state =>
  state.users.list.find(u => u.id === userId),
);
if (!user) {
  return (
    <View style={styles.center}>
      <Text style={styles.errorText}>User not found</Text>
    </View>
  );
}
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.avatarHero}>
          <Text style={styles.avatarHeroText}>
            {user.first_name.charAt(0)}
            {user.last_name.charAt(0)}
          </Text>
        </View>
        <Text style={styles.name}>
          {user.first_name} {user.last_name}
        </Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.metaText}>ID: {user.id}</Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('UserForm', { userId })}>
        <Text style={styles.editButtonText}>Edit User</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 20,
  },
  hero: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  avatarHero: {
    width: 80,
    height: 80,
    borderRadius: 999,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarHeroText: {
    color: '#e5e7eb',
    fontSize: 30,
    fontWeight: '800',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#f9fafb',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#9ca3af',
  },
  section: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9ca3af',
    marginBottom: 8,
  },
  metaText: {
    color: '#e5e7eb',
    fontSize: 14,
  },
  editButton: {
    marginTop: 24,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#2563eb',
  },
  editButtonText: {
    color: '#f9fafb',
    fontWeight: '700',
    fontSize: 15,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#020617',
  },
  errorText: {
    color: '#f87171',
    fontSize: 14,
  },
});

export default UserDetailScreen;

