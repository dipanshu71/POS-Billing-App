import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../services/api/api';

const BookingDetails = () => {

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['bookings'],
    queryFn: API.getAllBookings,
  });

  // Latest booking top pe show hogi
  const bookings = useMemo(() => {
    return data?.forms ? [...data.forms].reverse() : [];
  }, [data]);

  const renderItem = ({ item }: { item: any }) => {
    const type = (item.stagType || '').toLowerCase();
    console.log(item, 'type---');

    return (
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.cardTop}>
          <View>
            <Text style={styles.cardName}>
              {item.name || 'Unknown Visitor'}
            </Text>
            <Text style={styles.cardDate}>
              {item.date ? new Date(item.date).toLocaleDateString() : 'N/A'}
            </Text>
          </View>
          <View style={styles.amountBox}>
            <Text style={styles.amountText}>₹ {item.totalAmount ?? 0}</Text>
          </View>
        </View>

        <View style={styles.line} />

        {/* Info Grid */}
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.label}>Mobile</Text>
            <Text style={styles.value}>{item.phone || 'N/A'}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{item.email || 'N/A'}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Type</Text>
            <Text style={styles.value}>{item.stagType || 'N/A'}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Persons</Text>
            <Text style={styles.value}>{item.numberOfPersons ?? 0}</Text>
          </View>
        </View>

        <View style={styles.line} />

        {/* Breakdown (Fixed condition) */}
        <View>
          <Text style={styles.breakTitle}>Category Breakdown</Text>
          <View style={styles.chipWrap}>
            {type === 'girlstag' && (
              <View style={styles.chip}>
                <Text style={styles.chipText}>
                  👩 Female: {item.totalFemale ?? 0}
                </Text>
              </View>
            )}

            {type === 'boystag' && (
              <View style={styles.chip}>
                <Text style={styles.chipText}>
                  👨 Male: {item.totalMale ?? 0}
                </Text>
              </View>
            )}

            {type === 'couplestag' && (
              <>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>
                    👨 Couple: {item.numberOfPersons ?? 0}
                  </Text>
                </View>
              </>
            )}

            {type === 'familystag' && (
              <>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>
                    👨 Male: {item.totalMale ?? 0}
                  </Text>
                </View>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>
                    👩 Female: {item.totalFemale ?? 0}
                  </Text>
                </View>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>
                    🧒 Child: {item.totalChild ?? 0}
                  </Text>
                </View>
              </>
            )}
          </View>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.centerBox}>
        <ActivityIndicator size="large" />
        <Text style={styles.loaderText}>Loading bookings...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerBox}>
        <Text style={styles.errorTitle}>Something went wrong</Text>
        <TouchableOpacity onPress={refetch} style={styles.primaryBtn}>
          <Text style={styles.btnText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={bookings}
        keyExtractor={item => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={styles.empty}>No bookings available</Text>
        }
        onRefresh={refetch}
        refreshing={false} //Removed issue
      />
    </View>
  );
};

export default BookingDetails;

/* ===== STYLES (Professional + Stable) ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loaderText: {
    marginTop: 10,
    fontSize: 14,
    color: '#555',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#d32f2f',
  },
  primaryBtn: {
    backgroundColor: '#253960',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 8,
    marginTop: 10,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
  cardDate: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  amountBox: {
    backgroundColor: '#e8f5e9',
    padding: 6,
    borderRadius: 10,
  },
  amountText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2e7d32',
  },
  line: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoItem: {
    width: '47%',
    marginBottom: 12,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  breakTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#444',
    marginBottom: 6,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#253960',
    padding: 5,
    borderRadius: 6,
  },
  chipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    marginTop: 80,
    fontSize: 15,
    color: '#999',
  },
});
