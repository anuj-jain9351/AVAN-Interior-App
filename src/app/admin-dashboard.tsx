import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';

const BG = '#090909';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EA';


const API_URL =
  typeof window !== 'undefined' &&
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api'
    : '/api';


const sections = [
  {
    number: '01',
    title: 'Portfolio Management',
    description: 'Add, edit and manage interior projects.',
    path: '/admin-portfolio',
  },
  {
    number: '02',
    title: 'Spaces Management',
    description: 'Manage residential and commercial spaces.',
    path: '/admin-spaces',
  },
  {
    number: '03',
    title: 'Services Management',
    description: 'Update your studio services.',
    path: '/admin-services',
  },
  {
    number: '04',
    title: 'Homepage Management',
    description: 'Manage banners, headings and content.',
    path: '/admin-home',
  },
  {
  number: '05',
  title: 'About Page Management',
  description: 'Manage studio story, philosophy, images and content.',
  path: '/admin-about',
},


  {
    number: '06',
    title: 'Spaces Hero Management',
    description: 'Manage Spaces page hero image, headings, button and content.',
    path: '/admin-space-hero',
  },

  {
    number: '07',
    title: 'Customer Enquiries',
    description: 'View and manage customer enquiries.',
    path: '/admin-enquiries',
  },
];


export default function AdminDashboard() {
  const router = useRouter();

  const [showLogout, setShowLogout] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [adminName, setAdminName] = useState('ADMIN');
  const [dashboardStats, setDashboardStats] = useState({
  totalProjects: 0,
  totalEnquiries: 0,
  totalServices: 0,
});

const stats = [
  {
    title: 'TOTAL PROJECTS',
    value: String(dashboardStats.totalProjects),
    icon: '01',
  },
  {
    title: 'ENQUIRIES',
    value: String(dashboardStats.totalEnquiries),
    icon: '02',
  },
  {
    title: 'SERVICES',
    value: String(dashboardStats.totalServices),
    icon: '03',
  },
];

  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            'x-client-platform': 'web',
          },
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          if (active) {
            router.replace('/admin-login');
          }
          return;
        }

if (active) {
  setAdminName(result.admin?.name || 'ADMIN');
}

try {
  const statsResponse = await fetch(`${API_URL}/dashboard/stats`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      'x-client-platform': 'web',
    },
  });

  const statsResult = await statsResponse.json();

  if (!statsResponse.ok || !statsResult.success) {
    throw new Error(statsResult.message || 'Unable to load dashboard stats.');
  }

  if (active) {
    setDashboardStats({
      totalProjects: statsResult.data.totalProjects,
      totalEnquiries: statsResult.data.totalEnquiries,
      totalServices: statsResult.data.totalServices,
    });
  }
} catch (error) {
  console.error('Dashboard stats error:', error);
}
      } catch (error) {
        console.error('Session verification error:', error);

        if (active) {
          router.replace('/admin-login');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'x-client-platform': 'web',
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        Alert.alert('Logout Failed', 'Please try again.');
        return;
      }

      router.replace('/admin-login');
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Connection Error', 'Unable to logout. Please try again.');
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: GOLD, letterSpacing: 2 }}>
            VERIFYING ADMIN SESSION...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>AVAN.</Text>
            <Text style={styles.logoSub}>ADMINISTRATION PANEL</Text>
          </View>

          <Pressable
            style={styles.adminBadge}
            onPress={() => setShowLogout(!showLogout)}
          >
            <View style={styles.onlineDot} />
            <Text style={styles.adminText}>
              {adminName.toUpperCase()}
            </Text>
          </Pressable>
        </View>

        {showLogout && (
          <Pressable
            style={styles.logoutMenu}
            onPress={handleLogout}
            disabled={loggingOut}
          >
            <Text style={styles.logoutText}>
              {loggingOut ? 'LOGGING OUT...' : 'LOG OUT →'}
            </Text>
          </Pressable>
        )}

        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>DASHBOARD / OVERVIEW</Text>
          <Text style={styles.heading}>Welcome Back.</Text>
          <Text style={styles.subtitle}>
            Manage your studio from one place.
          </Text>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((item) => (
            <View key={item.title} style={styles.statCard}>
              <Text style={styles.statNumber}>{item.icon}</Text>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.management}>
          <Text style={styles.sectionEyebrow}>CONTROL CENTRE</Text>
          <Text style={styles.sectionTitle}>Manage Your Studio</Text>

          {sections.map((item) => (
            <Pressable
              key={item.number}
              style={({ pressed }) => [
                styles.managementCard,
                pressed && styles.cardPressed,
              ]}
              onPress={() => router.push(item.path as any)}
            >
              <Text style={styles.cardNumber}>{item.number}</Text>

              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>
                  {item.description}
                </Text>
              </View>

              <Text style={styles.arrow}>↗</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLine} />
          <Text style={styles.footerLogo}>AVAN.</Text>
          <Text style={styles.footerText}>
            INTERIOR DESIGN STUDIO
          </Text>
          <Text style={styles.copyright}>
            © 2026 AVAN. ALL RIGHTS RESERVED.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  header: {
    minHeight: 90,
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#302B25',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    color: WHITE,
    fontSize: 28,
    letterSpacing: 5,
    fontFamily: 'serif',
  },
  logoSub: {
    color: GOLD,
    fontSize: 7,
    letterSpacing: 2,
    marginTop: 4,
  },
  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#504331',
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
    marginRight: 8,
  },
  adminText: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
  },
  welcome: {
    paddingHorizontal: 25,
    paddingTop: 45,
    paddingBottom: 30,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 3,
    marginBottom: 15,
  },
  heading: {
    color: WHITE,
    fontSize: 36,
    fontFamily: 'serif',
  },
  subtitle: {
    color: '#9C958B',
    fontSize: 13,
    marginTop: 10,
  },
  statsContainer: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    flexGrow: 1,
    flexBasis: 95,
    minHeight: 125,
    backgroundColor: '#141311',
    borderWidth: 1,
    borderColor: '#39342D',
    padding: 15,
    justifyContent: 'space-between',
  },
  statNumber: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
  },
  statValue: {
    color: WHITE,
    fontSize: 29,
    fontFamily: 'serif',
  },
  statTitle: {
    color: '#A49D93',
    fontSize: 8,
    letterSpacing: 1,
  },
  management: {
    paddingHorizontal: 22,
    paddingTop: 48,
  },
  sectionEyebrow: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 3,
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 27,
    fontFamily: 'serif',
    marginTop: 12,
    marginBottom: 22,
  },
  managementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111110',
    borderWidth: 1,
    borderColor: '#39342D',
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: 12,
  },
  cardPressed: {
    backgroundColor: '#211D17',
  },
  cardNumber: {
    color: GOLD,
    fontSize: 11,
    width: 35,
  },
  cardContent: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitle: {
    color: WHITE,
    fontSize: 15,
    fontFamily: 'serif',
  },
  cardDescription: {
    color: '#928B81',
    fontSize: 10,
    lineHeight: 17,
    marginTop: 6,
  },
  arrow: {
    color: GOLD,
    fontSize: 20,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 45,
    paddingBottom: 35,
  },
  footerLine: {
    width: 45,
    height: 1,
    backgroundColor: GOLD,
    marginBottom: 22,
  },
  footerLogo: {
    color: WHITE,
    fontSize: 27,
    letterSpacing: 6,
    fontFamily: 'serif',
  },
  footerText: {
    color: GOLD,
    fontSize: 7,
    letterSpacing: 2,
    marginTop: 5,
  },
  copyright: {
    color: '#77716A',
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 22,
  },

  logoutMenu: {
  position: 'absolute',
  right: 24,
  top: 85,
  zIndex: 10,
  backgroundColor: '#191714',
  borderWidth: 1,
  borderColor: '#C6A77F',
  paddingHorizontal: 20,
  paddingVertical: 14,
},
logoutText: {
  color: '#C6A77F',
  fontSize: 11,
  letterSpacing: 2,
},
});
