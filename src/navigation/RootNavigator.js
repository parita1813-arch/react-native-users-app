import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import LoginScreen from '../screens/LoginScreen';
import UserListScreen from '../screens/UserListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import UserFormScreen from '../screens/UserFormScreen';

const Stack = createNativeStackNavigator();

function AuthedStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Users"
        component={UserListScreen}
        options={{ title: 'Users' }}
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

