import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../store/slices/usersSlice';

const UserListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { list, page, totalPages, loading } = useSelector(
    state => state.users,
  );

  useEffect(() => {
    if (!list.length) {
      dispatch(fetchUsers(1));
    }
  }, [dispatch, list.length]);

  const loadMore = () => {
    if (!loading && page < totalPages) {
      dispatch(fetchUsers(page + 1));
    }
  };



  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('UserDetail', { userId: item.id })}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>
          {item.first_name.charAt(0)}
          {item.last_name.charAt(0)}
        </Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.name}>
          {item.first_name} {item.last_name}
        </Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Users</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('UserForm')}>
          <Text style={styles.addButtonText}>+ Add</Text>
        </TouchableOpacity>
      </View>
      {loading && !list.length ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={
            list.length ? undefined : styles.emptyContainer
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No users found.</Text>
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && list.length ? (
              <View style={styles.footer}>
                <ActivityIndicator color="#2563eb" />
              </View>
            ) : null
          }
     
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1120',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#f9fafb',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#22c55e',
  },
  addButtonText: {
    color: '#022c22',
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#020617',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  avatarContainer: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#e5e7eb',
    fontWeight: '700',
    fontSize: 16,
  },
  cardContent: {
    flex: 1,
  },
  name: {
    color: '#e5e7eb',
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 2,
  },
  email: {
    color: '#9ca3af',
    fontSize: 13,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#9ca3af',
  },
  footer: {
    paddingVertical: 16,
  },
});

export default UserListScreen;

