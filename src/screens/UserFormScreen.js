import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { upsertUser } from '../store/slices/usersSlice';
import { createUser, updateUser, fetchUserById } from '../services/api';
import FormInput from '../components/FormInput';

const UserFormScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const usersState = useSelector(state => state.users);
  const existingUser =
    usersState.list.find(u => u.id === route.params?.userId) || null;

  const [firstName, setFirstName] = useState(existingUser?.first_name || '');
  const [lastName, setLastName] = useState(existingUser?.last_name || '');
  const [email, setEmail] = useState(existingUser?.email || '');
  const [avatarUri, setAvatarUri] = useState(existingUser?.avatar || undefined);
  const [loading, setLoading] = useState(false);

  const [firstNameError, setFirstNameError] = useState(null);
  const [lastNameError, setLastNameError] = useState(null);
  const [emailError, setEmailError] = useState(null);

  useEffect(() => {
    const id = route.params?.userId;
    if (!existingUser && id != null) {
      setLoading(true);
      fetchUserById(id)
        .then(user => {
          setFirstName(user.first_name);
          setLastName(user.last_name);
          setEmail(user.email);
          setAvatarUri(user.avatar || undefined);
        })
        .catch(() => {
          // user can still edit
        })
        .finally(() => setLoading(false));
    }
  }, [existingUser, route.params]);

  const validate = () => {
    let valid = true;
    if (!firstName.trim()) {
      setFirstNameError('First name is required');
      valid = false;
    } else {
      setFirstNameError(null);
    }

    if (!lastName.trim()) {
      setLastNameError('Last name is required');
      valid = false;
    } else {
      setLastNameError(null);
    }

    if (!email.trim()) {
      setEmailError('Email is required');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Invalid email');
      valid = false;
    } else {
      setEmailError(null);
    }

    return valid;
  };

  const handlePickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.7,
    });
    if (result.didCancel) {
      return;
    }
    const asset = result.assets && result.assets[0];
    if (asset && asset.uri) {
      setAvatarUri(asset.uri);
    }
  };

  const onSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      const payload = {
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
      };

      const id = route.params?.userId;
      const user =
        id != null ? await updateUser(id, payload) : await createUser(payload);

      dispatch(
        upsertUser({
          ...user,
          avatar: avatarUri || user.avatar || null,
        }),
      );

      Alert.alert('Success', `User ${id != null ? 'updated' : 'created'}`, [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to save user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {route.params?.userId ? 'Edit User' : 'Add User'}
      </Text>

      <TouchableOpacity style={styles.avatarPicker} onPress={handlePickImage}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <Text style={styles.avatarPlaceholderText}>Pick avatar</Text>
        )}
      </TouchableOpacity>

      <FormInput
        label="First name"
        value={firstName}
        onChangeText={setFirstName}
        error={firstNameError}
        placeholder="Enter first name"
      />
      <FormInput
        label="Last name"
        value={lastName}
        onChangeText={setLastName}
        error={lastNameError}
        placeholder="Enter last name"
      />
      <FormInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        error={emailError}
        placeholder="Enter email"
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            {route.params?.userId ? 'Save changes' : 'Create user'}
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#f9fafb',
    marginBottom: 16,
  },
  avatarPicker: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    width: 80,
    height: 80,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#020617',
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 999,
  },
  avatarPlaceholderText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  button: {
    marginTop: 8,
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#f9fafb',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default UserFormScreen;
