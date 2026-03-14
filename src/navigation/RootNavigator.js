import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

import LoginScreen from '../screens/LoginScreen';
import UserListScreen from '../screens/UserListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import UserFormScreen from '../screens/UserFormScreen';
import { logout } from '../store/slices/authSlice';

const Stack = createNativeStackNavigator();

/* ---------------- Logout Header Button ---------------- */

const HeaderLogoutButton = ({ navigation }) => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigation.replace('Login');
  };

  return (
    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
      <Text style={styles.logoutText}>Logout</Text>
    </TouchableOpacity>
  );
};

/* ---------------- Authenticated Stack ---------------- */

function AuthedStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Users"
        component={UserListScreen}
        options={({ navigation }) => ({
          title: 'Users',
          headerRight: () => (
            <HeaderLogoutButton navigation={navigation} />
          ),
        })}
      />

      <Stack.Screen
        name="UserDetail"
        component={UserDetailScreen}
        options={{ title: 'User Detail' }}
      />

      <Stack.Screen
        name="UserForm"
        component={UserFormScreen}
        options={{ title: 'Add / Edit User' }}
      />
    </Stack.Navigator>
  );
}

/* ---------------- Unauthenticated Stack ---------------- */

function UnauthedStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

/* ---------------- Root Navigator ---------------- */

const RootNavigator = () => {
  const isAuthenticated = useSelector(
    state => state.auth.isAuthenticated,
  );

  return (
    <NavigationContainer>
      {isAuthenticated ? <AuthedStack /> : <UnauthedStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  logoutButton: {
    marginRight: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#dc2626',
    borderRadius: 6,
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
});