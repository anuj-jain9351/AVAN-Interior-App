
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  Linking,
  Alert,
  StatusBar,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
    Modal,
} from 'react-native';
import { useRouter } from 'expo-router';

const GOLD = '#C5A77F';
const BG = '#11110F';
const WHITE = '#F2EEE7';
const MUTED = '#A49D92';


const API_URL =
  typeof window !== 'undefined' &&
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api/enquiries'
    : '/api/enquiries';

export default function ContactScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width > 760;

  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = (path: string) => {
    setMenuOpen(false);
    router.push(path as any);
  };

const submitEnquiry = async () => {
  if (!name.trim() || !phone.trim() || !message.trim()) {
    Alert.alert(
      'Required Fields',
      'Please enter your name, phone number and message.'
    );
    return;
  }

  if (submitting) return;

  try {
    setSubmitting(true);

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unable to submit enquiry.');
    }

    Alert.alert(
      'Enquiry Submitted',
      'Thank you for contacting AVAN Interiors. Our team will connect with you soon.'
    );

    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  } catch (error: any) {
    Alert.alert(
      'Submission Failed',
      error.message || 'Please try again later.'
    );
  } finally {
    setSubmitting(false);
  }
};


  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />
      <Modal
  visible={menuOpen}
  transparent
  animationType="fade"
  onRequestClose={() => setMenuOpen(false)}
>
  <View style={styles.menuOverlay}>
    <View style={styles.menuHeader}>
      <View>
        <Text style={styles.logo}>AVAN.</Text>
        <Text style={styles.logoSub}>INTERIOR DESIGN STUDIO</Text>
      </View>

      <Pressable onPress={() => setMenuOpen(false)}>
        <Text style={styles.menuClose}>CLOSE ✕</Text>
      </Pressable>
    </View>

    {[
      { title: 'Home', path: '/' },
      { title: 'About', path: '/about' },
      { title: 'Spaces', path: '/spaces' },
      { title: 'Portfolio', path: '/portfolio' },
      { title: 'Contact', path: '/contact' },
    ].map((item, index) => (
      <Pressable
        key={item.title}
        style={styles.menuItem}
        onPress={() => navigate(item.path)}
      >
        <Text style={styles.menuNumber}>0{index + 1}</Text>
        <Text style={styles.menuTitle}>{item.title}</Text>
        <Text style={styles.menuArrow}>↗</Text>
      </Pressable>
    ))}
  </View>
</Modal>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}
<View style={styles.header}>
  <Pressable onPress={() => navigate('/')}>
    <Text style={styles.logo}>AVAN.</Text>
    <Text style={styles.logoSub}>INTERIOR DESIGN STUDIO</Text>
  </Pressable>

  <Pressable
    onPress={() => setMenuOpen(true)}
    style={styles.menuButton}
  >
    <Text style={styles.menuText}>MENU ☰</Text>
  </Pressable>
</View>

        {/* HERO */}
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>LET'S CREATE SOMETHING TIMELESS</Text>
          <Text style={styles.heroTitle}>
            Let's Talk About{'\n'}
            <Text style={styles.goldText}>Your Space.</Text>
          </Text>
          <View style={styles.line} />
          <Text style={styles.heroDescription}>
            Every remarkable space begins with a conversation.
            Tell us about your vision and let's bring it to life.
          </Text>
        </View>

        {/* CONTACT CONTENT */}
        <View
          style={[
            styles.content,
            isWide && styles.wideContent,
          ]}
        >
          {/* LEFT INFORMATION */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionLabel}>GET IN TOUCH</Text>
            <Text style={styles.sectionTitle}>
              We'd Love To{'\n'}Hear From You.
            </Text>
            <Text style={styles.infoDescription}>
              Whether you're planning a new home, renovating a space
              or exploring possibilities, our team is ready to help.
            </Text>

            <View style={styles.contactItem}>
              <Text style={styles.contactNumber}>01</Text>
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>CALL US</Text>
               <Pressable
  style={[
    styles.submitButton,
    submitting && { opacity: 0.6 },
  ]}
  onPress={submitEnquiry}
  disabled={submitting}
>
  <Text style={styles.submitText}>
    {submitting ? 'SENDING...' : 'SEND ENQUIRY'}
  </Text>
  <Text style={styles.submitArrow}>↗</Text>
</Pressable>
              </View>
            </View>

            <View style={styles.contactItem}>
              <Text style={styles.contactNumber}>02</Text>
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>WHATSAPP</Text>
                <Pressable
                  onPress={() => Linking.openURL('https://wa.me/919351290213')}
                >
                  <Text style={styles.contactValue}>Start a Conversation</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.contactItem}>
              <Text style={styles.contactNumber}>03</Text>
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>LOCATION</Text>
                <Text style={styles.contactValue}>
                  Jaipur, Rajasthan, India
                </Text>
              </View>
            </View>

            <View style={styles.quoteBox}>
              <Text style={styles.quoteMark}>“</Text>
              <Text style={styles.quoteText}>
                Great design is not just about how a space looks,
                but how it makes you feel.
              </Text>
              <Text style={styles.quoteAuthor}>THE AVAN APPROACH</Text>
            </View>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <Text style={styles.formEyebrow}>START YOUR PROJECT</Text>
            <Text style={styles.formTitle}>Tell Us About It.</Text>
            <Text style={styles.formDescription}>
              Fill in your details and our team will connect with you.
            </Text>

            <Text style={styles.inputLabel}>YOUR NAME *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#77736D"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#77736D"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.inputLabel}>PHONE NUMBER *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              placeholderTextColor="#77736D"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <Text style={styles.inputLabel}>TELL US ABOUT YOUR PROJECT *</Text>
            <TextInput
              style={[styles.input, styles.messageInput]}
              placeholder="Describe your ideas, requirements or project..."
              placeholderTextColor="#77736D"
              value={message}
              onChangeText={setMessage}
              multiline
              textAlignVertical="top"
            />

            <Pressable
              style={styles.submitButton}
              onPress={submitEnquiry}
            >
              <Text style={styles.submitText}>SEND ENQUIRY</Text>
              <Text style={styles.submitArrow}>↗</Text>
            </Pressable>

            <Text style={styles.formNote}>
              Your details will be securely submitted to our team.
            </Text>
          </View>
        </View>

        {/* BOTTOM CTA */}
        <View style={styles.bottomCta}>
          <Text style={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</Text>
          <Text style={styles.bottomTitle}>
            Let's Make Room{'\n'}For Something <Text style={styles.goldText}>Beautiful.</Text>
          </Text>
          <Pressable
            style={styles.outlineButton}
            onPress={() => Linking.openURL('https://wa.me/919351290213')}
          >
            <Text style={styles.outlineButtonText}>CHAT WITH US ↗</Text>
          </Pressable>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>AVAN</Text>
          <Text style={styles.footerSub}>INTERIORS</Text>
          <Text style={styles.footerText}>
            Thoughtful spaces. Timeless living.
          </Text>

          <View style={styles.footerDivider} />

          <View style={styles.footerLinks}>
            <Pressable onPress={() => navigate('/')}>
              <Text style={styles.footerLink}>HOME</Text>
            </Pressable>
            <Pressable onPress={() => navigate('/portfolio')}>
              <Text style={styles.footerLink}>PORTFOLIO</Text>
            </Pressable>
            <Pressable onPress={() => navigate('/contact')}>
              <Text style={styles.footerLink}>CONTACT</Text>
            </Pressable>
          </View>

          <Text style={styles.copyright}>
            © 2026 AVAN INTERIORS. ALL RIGHTS RESERVED.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },
  header: {
    minHeight: 76,
    paddingHorizontal: 30,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#302E29',
  },
  logo: {
  color: WHITE,
  fontSize: 27,
  letterSpacing: 4,
  fontFamily: 'serif',
},
  logoSub: {
  color: GOLD,
  fontSize: 7,
  letterSpacing: 2,
  marginTop: 3,
},
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
  navText: {
    color: '#B5B0A7',
    fontSize: 12,
    letterSpacing: 1,
  },
  activeNav: {
    color: GOLD,
  },
  menuButton: {
    padding: 10,
  },
  menuText: {
    color: GOLD,
    fontSize: 12,
    letterSpacing: 2,
  },
  mobileMenu: {
    backgroundColor: '#1A1916',
    paddingHorizontal: 30,
    paddingVertical: 10,
  },
  mobileMenuItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#302E29',
  },
  mobileMenuText: {
    color: WHITE,
    fontSize: 14,
    letterSpacing: 1,
  },
  hero: {
    minHeight: 410,
    paddingHorizontal: 30,
    paddingVertical: 90,
    justifyContent: 'center',
    backgroundColor: '#191815',
  },
  eyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginBottom: 24,
  },
  heroTitle: {
    color: WHITE,
    fontSize: 52,
    lineHeight: 62,
    fontWeight: '300',
    letterSpacing: -1,
  },
  goldText: {
    color: GOLD,
  },
  line: {
    width: 65,
    height: 1,
    backgroundColor: GOLD,
    marginTop: 30,
    marginBottom: 22,
  },
  heroDescription: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 25,
    maxWidth: 500,
  },
  content: {
    paddingHorizontal: 25,
    paddingVertical: 75,
    gap: 65,
  },
  wideContent: {
    flexDirection: 'row',
    paddingHorizontal: '8%',
    gap: 75,
    alignItems: 'flex-start',
  },
  infoSection: {
    flex: 1,
  },
  sectionLabel: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginBottom: 20,
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 38,
    lineHeight: 48,
    fontWeight: '300',
  },
  infoDescription: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 25,
    marginTop: 22,
    marginBottom: 35,
  },
  contactItem: {
    flexDirection: 'row',
    paddingVertical: 23,
    borderTopWidth: 1,
    borderTopColor: '#34312B',
    gap: 22,
  },
  contactNumber: {
    color: GOLD,
    fontSize: 12,
    letterSpacing: 1,
  },
  contactDetails: {
    flex: 1,
  },
  contactLabel: {
    color: MUTED,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 10,
  },
  contactValue: {
    color: WHITE,
    fontSize: 15,
    lineHeight: 23,
  },
  quoteBox: {
    backgroundColor: '#1B1A16',
    padding: 25,
    marginTop: 30,
    borderLeftWidth: 2,
    borderLeftColor: GOLD,
  },
  quoteMark: {
    color: GOLD,
    fontSize: 48,
    lineHeight: 50,
  },
  quoteText: {
    color: WHITE,
    fontSize: 17,
    lineHeight: 27,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 20,
  },
  formSection: {
    flex: 1,
    backgroundColor: '#1A1916',
    padding: 28,
    borderWidth: 1,
    borderColor: '#36332C',
  },
  formEyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },
  formTitle: {
    color: WHITE,
    fontSize: 30,
    marginTop: 15,
    fontWeight: '300',
  },
  formDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 30,
  },
  inputLabel: {
    color: '#D0C8BB',
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 11,
    marginTop: 18,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#454139',
    backgroundColor: '#141310',
    paddingHorizontal: 15,
    color: WHITE,
    fontSize: 13,
  },
  messageInput: {
    height: 130,
    paddingTop: 15,
  },
  submitButton: {
    backgroundColor: GOLD,
    minHeight: 56,
    marginTop: 28,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  submitText: {
    color: '#171511',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '700',
  },
  submitArrow: {
    color: '#171511',
    fontSize: 22,
  },
  formNote: {
    color: MUTED,
    fontSize: 10,
    marginTop: 15,
    lineHeight: 18,
  },
  bottomCta: {
    backgroundColor: '#1C1A16',
    paddingHorizontal: 30,
    paddingVertical: 85,
    alignItems: 'center',
  },
  bottomTitle: {
    color: WHITE,
    fontSize: 38,
    lineHeight: 49,
    textAlign: 'center',
    fontWeight: '300',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 17,
    paddingHorizontal: 30,
    marginTop: 35,
  },
  outlineButtonText: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },
  footer: {
    backgroundColor: '#0C0C0B',
    paddingHorizontal: 25,
    paddingVertical: 55,
    alignItems: 'center',
  },
  footerLogo: {
    color: GOLD,
    fontSize: 34,
    letterSpacing: 9,
  },
  footerSub: {
    color: WHITE,
    fontSize: 9,
    letterSpacing: 5,
    marginTop: 4,
  },
  footerText: {
    color: MUTED,
    fontSize: 12,
    marginTop: 18,
  },
  footerDivider: {
    height: 1,
    backgroundColor: '#302E29',
    width: '100%',
    marginVertical: 30,
  },
  footerLinks: {
    flexDirection: 'row',
    gap: 25,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  footerLink: {
    color: WHITE,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  copyright: {
    color: '#77736D',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 35,
    letterSpacing: 1,
  },

  menuOverlay: {
  flex: 1,
  backgroundColor: '#090909',
  paddingHorizontal: 25,
  paddingTop: 55,
  paddingBottom: 30,
  justifyContent: 'center',
},

menuHeader: {
  position: 'absolute',
  top: 25,
  left: 25,
  right: 25,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},

menuClose: {
  color: GOLD,
  fontSize: 11,
  letterSpacing: 2,
},

menuItem: {
  flexDirection: 'row',
  alignItems: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#34302A',
  paddingVertical: 22,
},

menuNumber: {
  color: GOLD,
  fontSize: 10,
  width: 40,
},

menuTitle: {
  color: WHITE,
  fontSize: 29,
  fontFamily: 'serif',
  flex: 1,
},

menuArrow: {
  color: GOLD,
  fontSize: 20,
},
});
