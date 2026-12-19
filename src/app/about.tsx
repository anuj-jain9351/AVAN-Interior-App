
import React, { useState } from 'react';
import {
  View,
  Text,
    Modal,
  ScrollView,
  ImageBackground,
  Image,
  Pressable,
  StyleSheet,
  Linking,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const GOLD = '#C6A77B';
const BG = '#090909';
const WHITE = '#F4F0E9';
const MUTED = '#A49D92';

export default function AboutScreen() {
  const router = useRouter();
const { width } = useWindowDimensions();
const isWide = width > 700;
 const [menuOpen, setMenuOpen] = useState(false);

  const openContact = () => router.push('/contact');
  const openSpaces = () => router.push('/explore');

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/919351290213');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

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
        <Text style={styles.logoCaption}>INTERIOR DESIGN STUDIO</Text>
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
        onPress={() => {
          setMenuOpen(false);
          router.push(item.path as any);
        }}
      >
        <Text style={styles.menuNumber}>0{index + 1}</Text>
        <Text style={styles.menuTitle}>{item.title}</Text>
        <Text style={styles.menuArrow}>↗</Text>
      </Pressable>
    ))}
  </View>
</Modal>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* NAVBAR */}
{/* NAVBAR */}
<View style={styles.navbar}>
  <Pressable onPress={() => router.replace('/')}>
    <Text style={styles.logo}>AVAN.</Text>
    <Text style={styles.logoCaption}>INTERIOR DESIGN STUDIO</Text>
  </Pressable>

  <Pressable
    onPress={() => setMenuOpen(true)}
    style={styles.navButton}
  >
    <Text style={styles.navButtonText}>MENU ☰</Text>
  </Pressable>
</View>
        {/* ABOUT HERO */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800',
          }}
          style={[styles.hero, { minHeight: isWide ? 650 : 580 }]}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />

          <View style={styles.heroContent}>
            <Text style={styles.eyebrow}>
              THE STORY OF AVAN · INTERIOR DESIGN STUDIO
            </Text>

            <Text style={styles.heroTitle}>
              Spaces that{'\n'}
              speak <Text style={styles.italic}>your story.</Text>
            </Text>

            <Text style={styles.heroDescription}>
              We create thoughtful interiors that bring
              together architecture, functionality and
              timeless aesthetics.
            </Text>

            <Pressable onPress={() => router.push('/contact')}>
              <Text style={styles.heroLink}>
                DISCOVER OUR STORY ↓
              </Text>
            </Pressable>
          </View>

          <Text style={styles.heroLocation}>AVAN · JAIPUR, INDIA</Text>
        </ImageBackground>

        {/* OUR STORY */}
        <View style={[styles.storySection, isWide && styles.wideSection]}>
          <View style={styles.storyHeading}>
            <Text style={styles.sectionNumber}>01 — WHO WE ARE</Text>

            <Text style={styles.storyTitle}>
              Design is not just{'\n'}
              what you see.{'\n'}
              It's how you <Text style={styles.italic}>feel.</Text>
            </Text>
          </View>

          <View style={styles.storyDescription}>
            <Text style={styles.bodyText}>
              At AVAN, we believe every space has a story
              waiting to be discovered.
              {'\n\n'}
              Our approach combines thoughtful planning,
              refined materials and creative design to
              create spaces that feel personal and timeless.
            </Text>

            <Text style={styles.bodyText}>
              From the first idea to the final detail,
              we focus on creating interiors that make
              everyday living more meaningful.
            </Text>
          </View>
        </View>

        {/* FULL IMAGE */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800',
          }}
          style={styles.fullImage}
          resizeMode="cover"
        />

        {/* PHILOSOPHY */}
        <View style={styles.philosophySection}>
          <Text style={styles.sectionNumber}>
            02 — OUR PHILOSOPHY
          </Text>

          <Text style={styles.philosophyTitle}>
            Less, but better.{'\n'}
            Beautiful, but{' '}
            <Text style={styles.italic}>meaningful.</Text>
          </Text>

          <Text style={styles.philosophyDescription}>
            We believe in intentional design, balanced
            spaces and details that make a difference.
            Every decision has a purpose, and every
            element belongs.
          </Text>

          <Pressable
            onPress={openSpaces}
            style={styles.outlineButton}
          >
            <Text style={styles.outlineButtonText}>
              EXPLORE OUR SPACES ↗
            </Text>
          </Pressable>
        </View>

        {/* CTA */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600',
          }}
          style={styles.ctaSection}
          resizeMode="cover"
        >
          <View style={styles.ctaOverlay} />

          <Text style={styles.ctaEyebrow}>
            LET'S CREATE SOMETHING MEANINGFUL
          </Text>

          <Text style={styles.ctaTitle}>
            Have a space{'\n'}in mind?
          </Text>

          <Pressable
            onPress={openContact}
            style={styles.ctaButton}
          >
            <Text style={styles.ctaButtonText}>
              START YOUR PROJECT ↗
            </Text>
          </Pressable>
        </ImageBackground>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerTop}>
            <Text style={styles.footerLogo}>AVAN.</Text>

            <Text style={styles.footerTagline}>
              Thoughtfully designed spaces.{'\n'}
              Meaningful living.
            </Text>
          </View>

          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>EXPLORE</Text>

            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Spaces', '/explore'],
              ['Portfolio', '/portfolio'],
              ['Contact', '/contact'],
            ].map(([label, path]) => (
              <Pressable
                key={label}
                onPress={() => router.push(path as any)}
                style={styles.footerLink}
              >
                <Text style={styles.footerLinkText}>{label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>GET IN TOUCH</Text>

            <Pressable onPress={openWhatsApp}>
              <Text style={styles.footerLinkText}>
                WhatsApp: +91 93512 90213
              </Text>
            </Pressable>

            <Text style={styles.footerInfo}>
              Monday – Saturday · 10:00 – 19:00
            </Text>

            <Pressable
              onPress={openContact}
              style={styles.footerProjectButton}
            >
              <Text style={styles.footerProjectText}>
                START A PROJECT ↗
              </Text>
            </Pressable>
          </View>

          <View style={styles.footerBottom}>
            <Text style={styles.footerCopyright}>
              © 2026 AVAN. All rights reserved.
            </Text>

            <Text style={styles.footerCopyright}>
              Designed with intention.
            </Text>
          </View>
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
  navbar: {
    height: 76,
    paddingHorizontal: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BG,
  },
  logo: {
    color: WHITE,
    fontSize: 29,
    letterSpacing: 3,
    fontWeight: '600',
  },
  navButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 12,
    paddingHorizontal: 17,
  },
  navButtonText: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },
  hero: {
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.57)',
  },
  heroContent: {
    maxWidth: 750,
    paddingTop: 65,
    paddingBottom: 70,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2.5,
    marginBottom: 25,
  },
  heroTitle: {
    color: WHITE,
    fontSize: 52,
    lineHeight: 63,
    fontWeight: '300',
    marginBottom: 24,
  },
  italic: {
    color: GOLD,
    fontStyle: 'italic',
  },
  heroDescription: {
    color: '#D2CEC6',
    fontSize: 15,
    lineHeight: 27,
    maxWidth: 420,
    marginBottom: 35,
  },
  heroLink: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 2,
    borderBottomWidth: 1,
    borderBottomColor: GOLD,
    paddingBottom: 12,
    alignSelf: 'flex-start',
  },
  heroLocation: {
    position: 'absolute',
    bottom: 22,
    right: 25,
    color: '#D8D1C5',
    fontSize: 9,
    letterSpacing: 2,
  },
  storySection: {
    paddingHorizontal: 28,
    paddingVertical: 90,
    gap: 40,
  },
  wideSection: {
    paddingHorizontal: '10%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  storyHeading: {
    flex: 1,
  },
  sectionNumber: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 28,
  },
  storyTitle: {
    color: WHITE,
    fontSize: 35,
    lineHeight: 48,
    fontWeight: '300',
  },
  storyDescription: {
    flex: 1,
    gap: 22,
  },
  bodyText: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 27,
  },
  fullImage: {
    width: '100%',
    height: 420,
  },
  philosophySection: {
    paddingHorizontal: 28,
    paddingVertical: 100,
    alignItems: 'flex-start',
  },
  philosophyTitle: {
    color: WHITE,
    fontSize: 39,
    lineHeight: 52,
    fontWeight: '300',
    marginBottom: 25,
  },
  philosophyDescription: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 27,
    maxWidth: 470,
    marginBottom: 35,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 16,
    paddingHorizontal: 22,
  },
  outlineButtonText: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },
  ctaSection: {
    minHeight: 440,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  ctaOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  ctaEyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 25,
  },
  ctaTitle: {
    color: WHITE,
    fontSize: 43,
    lineHeight: 55,
    textAlign: 'center',
    marginBottom: 30,
  },
  ctaButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 17,
    paddingHorizontal: 25,
  },
  ctaButtonText: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 2,
  },
  footer: {
    backgroundColor: '#060606',
    paddingHorizontal: 28,
    paddingTop: 65,
    paddingBottom: 25,
  },
  footerTop: {
    marginBottom: 45,
  },
  footerLogo: {
    color: WHITE,
    fontSize: 34,
    letterSpacing: 4,
    marginBottom: 15,
  },
  footerTagline: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
  },
  footerColumn: {
    marginBottom: 40,
    gap: 15,
  },
  footerHeading: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 5,
  },
  footerLink: {
    alignSelf: 'flex-start',
  },
  footerLinkText: {
    color: '#B8B3AA',
    fontSize: 13,
    lineHeight: 22,
  },
  footerInfo: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 22,
  },
  footerProjectButton: {
    borderWidth: 1,
    borderColor: GOLD,
    alignSelf: 'flex-start',
    paddingVertical: 13,
    paddingHorizontal: 17,
    marginTop: 8,
  },
  footerProjectText: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  footerBottom: {
    borderTopWidth: 1,
    borderTopColor: '#292929',
    paddingTop: 22,
    gap: 12,
  },
  footerCopyright: {
    color: '#77716A',
    fontSize: 10,
  },
  logoCaption: {
  color: GOLD,
  fontSize: 7,
  letterSpacing: 2,
  marginTop: 3,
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
