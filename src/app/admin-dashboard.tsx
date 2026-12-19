import React, { useState } from 'react';
import { useRouter } from 'expo-router';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';

const BG = '#090909';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EA';

const stats = [
  { title: 'TOTAL PROJECTS', value: '12', icon: '01' },
  { title: 'ENQUIRIES', value: '08', icon: '02' },
  { title: 'SERVICES', value: '06', icon: '03' },
];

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
    title: 'Customer Enquiries',
    description: 'View and manage customer enquiries.',
    path: '/admin-enquiries',
  },
];

export default function AdminDashboard() {
    const router = useRouter();
    const [showLogout, setShowLogout] = useState(false);
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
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
  <Text style={styles.adminText}>ADMIN</Text>
</Pressable>
        </View>

        {showLogout && (
  <Pressable
    style={styles.logoutMenu}
    onPress={() => router.replace('/admin-login')}
  >
    <Text style={styles.logoutText}>LOG OUT →</Text>
  </Pressable>
)}

        {/* WELCOME */}
        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>DASHBOARD / OVERVIEW</Text>
          <Text style={styles.heading}>Welcome Back.</Text>
          <Text style={styles.subtitle}>
            Manage your studio from one place.
          </Text>
        </View>

        {/* STATS */}
        <View style={styles.statsContainer}>
          {stats.map((item) => (
            <View key={item.title} style={styles.statCard}>
              <Text style={styles.statNumber}>{item.icon}</Text>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* MANAGEMENT */}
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

        {/* FOOTER */}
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
