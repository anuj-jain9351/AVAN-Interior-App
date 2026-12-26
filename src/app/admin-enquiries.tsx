
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
    Platform,
} from 'react-native';

const BG = '#090909';
const CARD = '#151515';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EB';
const MUTED = '#99918A';

const API_URL =
  typeof window !== 'undefined' &&
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api/enquiries'
    : '/api/enquiries';


type Enquiry = {
  _id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: 'New' | 'Contacted' | 'Completed';
  createdAt?: string;
};

// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const requestHeaders = {
    'x-client-platform': 'web',
  };

  const fetchEnquiries = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: 'GET',
        credentials: 'include',
        headers: requestHeaders,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to fetch enquiries.');
      }

      setEnquiries(result.data || []);
    } catch (error: any) {
      if (Platform.OS === 'web') {
        window.alert(error.message || 'Unable to load enquiries.');
      } else {
        Alert.alert('Error', error.message || 'Unable to load enquiries.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const filteredEnquiries = enquiries.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      (item.email || '').toLowerCase().includes(searchText) ||
      item.phone.toLowerCase().includes(searchText) ||
      item.message.toLowerCase().includes(searchText);

    const matchesFilter = filter === 'All' || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = async (
    id: string,
    status: Enquiry['status']
  ) => {
    try {
      setUpdating(true);

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          ...requestHeaders,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to update status.');
      }

      setEnquiries((previous) =>
        previous.map((item) => item._id === id ? result.data : item)
      );

      setSelected(result.data);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Status update failed.');
    } finally {
      setUpdating(false);
    }
  };

  const deleteEnquiry = async (id: string) => {
    const confirmed =
      Platform.OS === 'web'
        ? window.confirm('Are you sure you want to delete this enquiry?')
        : true;

    if (!confirmed) return;

    if (Platform.OS !== 'web') {
      Alert.alert(
        'Delete Enquiry',
        'Use the web admin panel to confirm deletion.'
      );
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: requestHeaders,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to delete enquiry.');
      }

      setEnquiries((previous) =>
        previous.filter((item) => item._id !== id)
      );

      setSelected(null);
      window.alert('Enquiry deleted successfully.');
    } catch (error: any) {
      window.alert(error.message || 'Delete failed.');
    }
  };



  // ,,,,,,,,,,,,,,,,,,,,,,,,,

  const statusColor = (status: string) => {
    if (status === 'New') return '#D9B477';
    if (status === 'Contacted') return '#8CA9C9';
    return '#83B99A';
  };

  const countStatus = (status: string) =>
    enquiries.filter((item) => item.status === status).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>AVAN.</Text>
            <Text style={styles.headerSub}>ADMIN PANEL</Text>
          </View>
          <View style={styles.adminTag}>
            <Text style={styles.adminTagText}>ADMIN</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.eyebrow}>CUSTOMER MANAGEMENT</Text>
          <Text style={styles.title}>Enquiries</Text>
          <Text style={styles.subtitle}>
            Manage and track customer enquiries.
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{enquiries.length}</Text>
              <Text style={styles.statLabel}>TOTAL</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{countStatus('New')}</Text>
              <Text style={styles.statLabel}>NEW</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {countStatus('Contacted')}
              </Text>
              <Text style={styles.statLabel}>CONTACTED</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {countStatus('Completed')}
              </Text>
              <Text style={styles.statLabel}>DONE</Text>
            </View>
          </View>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search name, email, phone or message..."
            placeholderTextColor="#777"
            style={styles.search}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filters}
          >
            {['All', 'New', 'Contacted', 'Completed'].map((item) => (
              <Pressable
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.filterButton,
                  filter === item && styles.activeFilter,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item && styles.activeFilterText,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
{/* ........................ */}
         {loading ? (
  <Text style={styles.emptyText}>Loading enquiries...</Text>
) : selected ? (
  <View style={styles.detailCard}>
    <Pressable onPress={() => setSelected(null)}>
      <Text style={styles.backText}>← BACK TO ENQUIRIES</Text>
    </Pressable>

    <Text style={styles.detailTitle}>{selected.name}</Text>
    <Text style={styles.detailSubject}>Interior Design Enquiry</Text>

    <View style={styles.detailLine}>
      <Text style={styles.detailLabel}>PHONE</Text>
      <Text style={styles.detailValue}>{selected.phone}</Text>
    </View>

    <View style={styles.detailLine}>
      <Text style={styles.detailLabel}>EMAIL</Text>
      <Text style={styles.detailValue}>{selected.email || 'Not provided'}</Text>
    </View>

    <Text style={styles.detailLabel}>MESSAGE</Text>
    <Text style={styles.message}>{selected.message}</Text>

    <Text style={styles.detailLabel}>UPDATE STATUS</Text>

    <View style={styles.statusOptions}>
      {(['New', 'Contacted', 'Completed'] as const).map((status) => (
        <Pressable
          key={status}
          disabled={updating}
          onPress={() => updateStatus(selected._id, status)}
          style={[
            styles.statusButton,
            selected.status === status && {
              borderColor: statusColor(status),
              backgroundColor: '#29251F',
            },
          ]}
        >
          <Text style={{ color: statusColor(status), fontSize: 11 }}>
            {status}
          </Text>
        </Pressable>
      ))}
    </View>

    <Pressable
      onPress={() => deleteEnquiry(selected._id)}
      style={styles.deleteButton}
    >
      <Text style={styles.deleteText}>DELETE ENQUIRY</Text>
    </Pressable>
  </View>
) : (
  <View>
    <Text style={styles.listHeading}>
      ALL ENQUIRIES ({filteredEnquiries.length})
    </Text>

    {filteredEnquiries.length === 0 ? (
      <Text style={styles.emptyText}>No enquiries found.</Text>
    ) : (
      filteredEnquiries.map((item) => (
        <Pressable
          key={item._id}
          onPress={() => setSelected(item)}
          style={styles.enquiryCard}
        >
          <View style={styles.cardTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.name.charAt(0)}
              </Text>
            </View>

            <View style={styles.customerInfo}>
              <Text style={styles.customerName}>{item.name}</Text>
              <Text style={styles.customerSubject}>{item.phone}</Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                { borderColor: statusColor(item.status) },
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  { color: statusColor(item.status) },
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>

          <Text style={styles.customerEmail}>
            {item.email || 'No email provided'}
          </Text>

          <Text style={styles.cardMessage} numberOfLines={2}>
            {item.message}
          </Text>

          <Text style={styles.viewDetails}>VIEW DETAILS →</Text>
        </Pressable>
      ))
    )}
  </View>
)}

          <Text style={styles.footer}>AVAN INTERIORS © 2026</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  header: {
    minHeight: 85,
    paddingHorizontal: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#292929',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    color: GOLD,
    fontSize: 27,
    letterSpacing: 4,
    fontWeight: '600',
  },
  headerSub: {
    color: MUTED,
    fontSize: 9,
    letterSpacing: 3,
    marginTop: 3,
  },
  adminTag: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  adminTagText: { color: GOLD, fontSize: 10, letterSpacing: 2 },
  content: {
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
    padding: 22,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 18,
  },
  title: {
    color: WHITE,
    fontSize: 34,
    marginTop: 12,
    fontWeight: '500',
  },
  subtitle: { color: MUTED, fontSize: 13, marginTop: 8, marginBottom: 24 },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  statCard: {
    flex: 1,
    minWidth: 65,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#292929',
    padding: 13,
  },
  statNumber: { color: GOLD, fontSize: 23, fontWeight: '600' },
  statLabel: { color: MUTED, fontSize: 8, letterSpacing: 1, marginTop: 7 },
  search: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#333',
    color: WHITE,
    padding: 15,
    marginTop: 25,
    fontSize: 13,
  },
  filters: { marginTop: 16, marginBottom: 25, flexGrow: 0 },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#333',
    marginRight: 8,
  },
  activeFilter: { backgroundColor: GOLD, borderColor: GOLD },
  filterText: { color: MUTED, fontSize: 11 },
  activeFilterText: { color: BG, fontWeight: '700' },
  listHeading: {
    color: WHITE,
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 15,
  },
  enquiryCard: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#292929',
    padding: 17,
    marginBottom: 13,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#30291F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: GOLD, fontSize: 17 },
  customerInfo: { flex: 1, marginLeft: 12 },
  customerName: { color: WHITE, fontSize: 14, fontWeight: '600' },
  customerSubject: { color: MUTED, fontSize: 10, marginTop: 5 },
  statusBadge: { borderWidth: 1, paddingHorizontal: 8, paddingVertical: 5 },
  statusBadgeText: { fontSize: 9 },
  customerEmail: { color: MUTED, fontSize: 11, marginTop: 15 },
  cardMessage: { color: '#B8B2AA', fontSize: 12, lineHeight: 19, marginTop: 10 },
  viewDetails: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 17,
  },
  detailCard: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#333',
    padding: 20,
  },
  backText: { color: GOLD, fontSize: 10, letterSpacing: 1, marginBottom: 25 },
  detailTitle: { color: WHITE, fontSize: 25 },
  detailSubject: { color: GOLD, fontSize: 12, marginTop: 7, marginBottom: 25 },
  detailLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingVertical: 13,
  },
  detailLabel: { color: MUTED, fontSize: 9, letterSpacing: 1.5, marginTop: 18 },
  detailValue: { color: WHITE, fontSize: 13, marginTop: 7 },
  message: {
    color: WHITE,
    fontSize: 13,
    lineHeight: 22,
    backgroundColor: '#0D0D0D',
    padding: 14,
    marginTop: 10,
  },
  statusOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  statusButton: {
    borderWidth: 1,
    borderColor: '#444',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: '#A85C55',
    padding: 14,
    alignItems: 'center',
    marginTop: 25,
  },
  deleteText: { color: '#D17B70', fontSize: 10, letterSpacing: 2 },
  emptyText: { color: MUTED, padding: 20, textAlign: 'center' },
  footer: {
    color: '#686868',
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 30,
  },
});
