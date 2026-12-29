
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Linking,
  useWindowDimensions,
    Modal,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const BG = '#11110F';
const GOLD = '#C5A77F';
const WHITE = '#F2EEE7';
const MUTED = '#A49D92';

const API_URL = 'https://avan-interior-backend.onrender.com/api/spaces';

const SPACE_HERO_API =
  'https://avan-interior-backend.onrender.com/api/space-hero';

type SpaceHero = {
  // HERO SECTION
  backgroundImage: string;
  overlayOpacity: number;
  eyebrow: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  buttonText: string;
  buttonAction: string;
  bottomLeftText: string;
  bottomCenterText: string;
  bottomRightText: string;

  // INTRO SECTION
  introEyebrow: string;
  introHeading: string;
  introHighlightedHeading: string;
  introRightLabel: string;
  introDescriptionOne: string;
  introDescriptionTwo: string;
  introButtonText: string;
  introButtonAction: string;


  philosophyEyebrow: string;
philosophyHeading: string;
philosophyHighlightedHeading: string;
philosophyDescription: string;
philosophySignature: string;
philosophyImage: string;
};

const defaultHero: SpaceHero = {
  // HERO SECTION
  backgroundImage: '',
  overlayOpacity: 0.48,
  eyebrow: '— THE ART OF LIVING',
  heading: 'Spaces that',
  highlightedHeading: 'speak silence.',
  description:
    'Thoughtfully designed environments where architecture, material and emotion come together.',
  buttonText: 'DISCOVER OUR EXPERTISE',
  buttonAction: 'scroll',
  bottomLeftText: '01 — 06',
  bottomCenterText: 'DESIGNED WITH INTENTION',
  bottomRightText: 'JAIPUR · INDIA',

  // INTRO SECTION
  introEyebrow: '01 / WHAT WE DO',
  introHeading: 'Beyond interiors.',
  introHighlightedHeading: 'experiences.',
  introRightLabel: 'DESIGN WITHOUT COMPROMISE',
  introDescriptionOne:
    'We believe exceptional spaces are not simply designed. They are carefully imagined, shaped and brought to life.',
  introDescriptionTwo:
    'From intimate residences to inspiring workplaces, every AVAN project begins with understanding how people live, work and feel.',
  introButtonText: 'DISCOVER OUR APPROACH',
  introButtonAction: '/about',

philosophyEyebrow: '03 / OUR PHILOSOPHY',
philosophyHeading: 'Less, but',
philosophyHighlightedHeading: 'meaningful.',
philosophyDescription:
  'True luxury is not about adding more. It is about knowing what belongs, what matters and what deserves to stay.',
philosophySignature: 'AVAN STUDIO',
philosophyImage:
  'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90',

};
const fallbackImages = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
];

type Space = {
  _id: string;
  name: string;
  category: string;
  description: string;
  additionalDetails?: string;
  images?: string[];
  status: string;
};
const process = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understanding your vision, needs and the way you experience a space.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Developing concepts, layouts, materials and a considered design direction.',
  },
  {
    number: '03',
    title: 'Create',
    description:
      'Bringing the design to life through careful execution and craftsmanship.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'Refining every detail to create a finished and cohesive experience.',
  },
];

export default function SpacesScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width > 760;
  const scrollRef = useRef<any>(null);
  const [introY, setIntroY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [spaces, setSpaces] = useState<Space[]>([]);
const [loadingSpaces, setLoadingSpaces] = useState(true);

const [heroData, setHeroData] = useState<SpaceHero>(defaultHero);

useEffect(() => {
  const fetchSpaceHero = async () => {
    try {
      const response = await fetch(SPACE_HERO_API);
      const result = await response.json();

      if (response.ok && result.success && result.data) {
        setHeroData({
          ...defaultHero,
          ...result.data,
        });
      }
    } catch (error) {
      console.log('Space Hero API Error:', error);
    }
  };

  fetchSpaceHero();
}, []);

useEffect(() => {
  const fetchSpaces = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (result.success && Array.isArray(result.data)) {
        setSpaces(
          result.data.filter(
            (space: Space) => space.status !== 'Inactive'
          )
        );
      }
    } catch (error) {
      console.log('Spaces API Error:', error);
    } finally {
      setLoadingSpaces(false);
    }
  };

  fetchSpaces();
}, []);



  const goTo = (path: string) => {
    setMenuOpen(false);
    router.push(path as any);
  };

  const discover = () => {
  scrollRef.current?.scrollTo({
    y: introY,
    animated: true,
  });
};


const handleHeroButton = () => {
  const action = heroData.buttonAction?.trim() || 'scroll';

  if (action === 'scroll') {
    discover();
  } else if (action === 'contact') {
    goTo('/contact');
  } else {
    Linking.openURL(action).catch(error => {
      console.log('Hero button URL Error:', error);
    });
  }
};

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/919351290213');
  };

  useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) {
  return null;
}

  return (
    <View style={styles.screen}>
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
        onPress={() => goTo(item.path)}
      >
        <Text style={styles.menuNumber}>0{index + 1}</Text>
        <Text style={styles.menuTitle}>{item.title}</Text>
        <Text style={styles.menuArrow}>↗</Text>
      </Pressable>
    ))}
  </View>
</Modal>

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ==================================== */}
        {/* HEADER */}
        {/* HEADER */}
<View style={styles.header}>
  <Pressable onPress={() => goTo('/')}>
    <Text style={styles.logo}>AVAN.</Text>
    <Text style={styles.logoCaption}>INTERIOR DESIGN STUDIO</Text>
  </Pressable>

  <Pressable
    style={styles.menuButton}
    onPress={() => setMenuOpen(true)}
  >
    <Text style={styles.menuText}>MENU ☰</Text>
  </Pressable>
</View>
        {/* ============================ */}

{/* HERO */}
<ImageBackground
  source={{
    uri:
      heroData.backgroundImage ||
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90',
  }}
  style={styles.hero}
  imageStyle={styles.heroImage}
>
  <View
    style={[
      styles.heroOverlay,
      {
        backgroundColor: `rgba(8,8,7,${Math.max(
          0,
          Math.min(1, Number(heroData.overlayOpacity) || 0)
        )})`,
      },
    ]}
  />

  <View style={styles.heroContent}>
    <Text style={styles.eyebrow}>
      {heroData.eyebrow}
    </Text>

    <Text style={[styles.heroTitle, !isWide && styles.mobileHeroTitle]}>
      {heroData.heading}{'\n'}
      <Text style={styles.italic}>
        {heroData.highlightedHeading}
      </Text>
    </Text>

    <Text style={styles.heroDescription}>
      {heroData.description}
    </Text>

    <Pressable
      style={styles.discoverButton}
      onPress={handleHeroButton}
    >
      <Text style={styles.discoverText}>
        {heroData.buttonText}
      </Text>

      <View style={styles.discoverLine} />

      <Text style={styles.discoverArrow}>↓</Text>
    </Pressable>
  </View>

  <View style={styles.heroBottom}>
    <Text style={styles.heroBottomText}>
      {heroData.bottomLeftText}
    </Text>

    <Text style={styles.heroBottomText}>
      {heroData.bottomCenterText}
    </Text>

    <Text style={styles.heroBottomText}>
      {heroData.bottomRightText}
    </Text>
  </View>
</ImageBackground>


        {/* INTRODUCTION */}
<View style={[styles.intro, styles.introGrid, !isWide && styles.vertical]}>
  <Text style={styles.introTitle}>
    {heroData.introHeading}{'\n'}Into{' '}
    <Text style={styles.italic}>
      {heroData.introHighlightedHeading}
    </Text>
  </Text>

  <View style={styles.introText}>
    <Text style={styles.bodyText}>
      {heroData.introDescriptionOne}
    </Text>

    <Text style={styles.bodyText}>
      {heroData.introDescriptionTwo}
    </Text>

    <Pressable
      onPress={() => goTo(heroData.introButtonAction || '/about')}
    >
      <Text style={styles.textLink}>
        {heroData.introButtonText} ↗
      </Text>
    </Pressable>
  </View>
</View>
        {/* SERVICES */}

          <View style={[styles.serviceHeading, !isWide && styles.vertical]}>
            <View>
              <Text style={styles.sectionLabel}>02 / OUR EXPERTISE</Text>
              <Text style={styles.serviceHeadingTitle}>
                Designed for <Text style={styles.italic}>living.</Text>
              </Text>
            </View>
            <Text style={styles.serviceHeadingDescription}>
              A considered approach to every detail. A distinctive identity
              for every space.
            </Text>
          </View>

{loadingSpaces ? (
  <Text style={styles.bodyText}>Loading spaces...</Text>
) : spaces.length === 0 ? (
  <Text style={styles.bodyText}>
    No spaces available at the moment.
  </Text>
) : (
  spaces.map((space, index) => (
    <View
      key={space._id}
      style={[
        styles.serviceCard,
        isWide && index % 2 === 1 && styles.serviceReverse,
        !isWide && styles.serviceMobile,
      ]}
    >
<View style={styles.serviceImageWrap}>
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ gap: 12 }}
  >
    {(space.images && space.images.length > 0
      ? space.images
      : [fallbackImages[index % fallbackImages.length]]
    ).map((imageUrl, imageIndex) => (
      <Image
        key={`${space._id}-${imageIndex}`}
        source={{ uri: imageUrl }}
        style={styles.serviceImage}
        resizeMode="cover"
      />
    ))}
  </ScrollView>

  <Text style={styles.imageNumber}>
    {String(index + 1).padStart(2, '0')}
  </Text>
</View>

      <View style={styles.serviceInfo}>
        <Text style={styles.serviceLabel}>
          {space.category.toUpperCase()}
        </Text>

        <Text style={styles.serviceTitle}>
          {space.name}
        </Text>

        <Text style={styles.bodyText}>
          {space.description}
        </Text>

        {space.additionalDetails?.trim() ? (
  <Text style={styles.bodyText}>
    {space.additionalDetails}
  </Text>
) : null}

        <Pressable onPress={() => goTo('/contact')}>
          <Text style={styles.textLink}>
            EXPLORE SPACE ↗
          </Text>
        </Pressable>
      </View>
    </View>
  ))
)}

{/* PHILOSOPHY */}
<ImageBackground
  source={{ uri: heroData.philosophyImage }}
  style={styles.philosophy}
  imageStyle={styles.philosophyImage}
>
  <View style={styles.philosophyOverlay} />

  <View style={styles.philosophyContent}>
    <Text style={styles.sectionLabel}>
      {heroData.philosophyEyebrow}
    </Text>

    <Text style={styles.philosophyTitle}>
      {heroData.philosophyHeading}{'\n'}
      <Text style={styles.italic}>
        {heroData.philosophyHighlightedHeading}
      </Text>
    </Text>

    <Text style={styles.philosophyText}>
      {heroData.philosophyDescription}
    </Text>

    <Text style={styles.signature}>
      {heroData.philosophySignature}
    </Text>
  </View>
</ImageBackground>

        {/* PROCESS */}
        <View style={styles.process}>
          <Text style={styles.sectionLabel}>04 / HOW WE WORK</Text>
          <Text style={styles.processTitle}>
            A thoughtful process.{'\n'}
            <Text style={styles.italic}>Exceptional results.</Text>
          </Text>

          <View style={[styles.processGrid, !isWide && styles.vertical]}>
            {process.map((item) => (
              <View key={item.number} style={styles.processItem}>
                <Text style={styles.processNumber}>{item.number}</Text>
                <Text style={styles.processItemTitle}>{item.title}</Text>
                <Text style={styles.processDescription}>
                  {item.description}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* FINAL CTA */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90',
          }}
          style={styles.cta}
          imageStyle={styles.ctaImage}
        >
          <View style={styles.ctaOverlay} />
          <View style={styles.ctaContent}>
            <Text style={styles.sectionLabel}>
              LET'S CREATE SOMETHING DISTINCTIVE
            </Text>
            <Text style={styles.ctaTitle}>
              Your space.{'\n'}Our <Text style={styles.italic}>perspective.</Text>
            </Text>
            <Pressable
              style={styles.ctaButton}
              onPress={() => goTo('/contact')}
            >
              <Text style={styles.ctaButtonText}>BEGIN YOUR PROJECT ↗</Text>
            </Pressable>
          </View>
        </ImageBackground>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={[styles.footerTop, !isWide && styles.vertical]}>
            <View style={styles.footerColumn}>
              <Text style={styles.footerLogo}>AVAN.</Text>
              <Text style={styles.footerDescription}>
                Thoughtfully designed spaces. Meaningful living.
              </Text>
            </View>

            <View style={styles.footerColumn}>
              <Text style={styles.footerHeading}>EXPLORE</Text>
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Spaces', '/spaces'],
                ['Portfolio', '/portfolio'],
                ['Contact', '/contact'],
              ].map(([label, path]) => (
                <Pressable key={path} onPress={() => goTo(path)}>
                  <Text style={styles.footerLink}>{label}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.footerColumn}>
              <Text style={styles.footerHeading}>GET IN TOUCH</Text>
              <Pressable onPress={openWhatsApp}>
                <Text style={styles.footerLink}>
                  WhatsApp: +91 93512 90213 ↗
                </Text>
              </Pressable>
              <Text style={styles.footerDescription}>
                Monday – Saturday · 10:00 – 19:00
              </Text>
              <Pressable
                style={styles.footerButton}
                onPress={() => goTo('/contact')}
              >
                <Text style={styles.footerButtonText}>START A PROJECT ↗</Text>
              </Pressable>
            </View>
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
  screen: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    minHeight: 76,
    paddingHorizontal: '6%',
    backgroundColor: BG,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  logo: {
    color: WHITE,
    fontSize: 27,
    letterSpacing: 4,
    fontFamily: 'serif',
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  navText: {
    color: '#C9C4BB',
    fontSize: 13,
  },
  activeNav: {
    color: GOLD,
  },
  headerButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 13,
    paddingHorizontal: 17,
  },
  headerButtonText: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 1.3,
  },
  menuButton: {
    padding: 10,
  },
  menuText: {
    color: GOLD,
    fontSize: 12,
    letterSpacing: 1,
  },
  mobileMenu: {
    backgroundColor: BG,
    paddingHorizontal: '6%',
    paddingBottom: 12,
  },
  mobileMenuItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#292722',
  },
  mobileMenuText: {
    color: WHITE,
    fontSize: 15,
  },
  hero: {
  height: 500,
  minHeight: 500,
  justifyContent: 'center',
  backgroundColor: '#292722',
},
  heroImage: {
    opacity: 0.88,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8,8,7,0.48)',
  },
  heroContent: {
    paddingHorizontal: '9%',
    paddingTop: 90,
    paddingBottom: 120,
    maxWidth: 850,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 3,
    marginBottom: 25,
  },
  heroTitle: {
    color: WHITE,
    fontSize: 76,
    lineHeight: 86,
    fontFamily: 'serif',
    fontWeight: '400',
  },
  mobileHeroTitle: {
    fontSize: 47,
    lineHeight: 57,
  },
  italic: {
    fontStyle: 'italic',
    color: GOLD,
  },
  heroDescription: {
    color: '#E0DCD4',
    fontSize: 15,
    lineHeight: 26,
    maxWidth: 440,
    marginTop: 25,
  },
  discoverButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 45,
    alignSelf: 'flex-start',
  },
  discoverText: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  discoverLine: {
    width: 45,
    height: 1,
    backgroundColor: GOLD,
  },
  discoverArrow: {
    color: GOLD,
    fontSize: 19,
  },
  heroBottom: {
    position: 'absolute',
    bottom: 25,
    left: '6%',
    right: '6%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  heroBottomText: {
    color: '#E5DED3',
    fontSize: 9,
    letterSpacing: 1,
  },
  intro: {
    paddingHorizontal: '8%',
    paddingVertical: 95,
    backgroundColor: BG,
  },
  sectionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 55,
    gap: 15,
  },
  sectionLabel: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    lineHeight: 18,
  },
  sectionNote: {
    color: MUTED,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  introGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 45,
  },
  vertical: {
    flexDirection: 'column',
  },
  introTitle: {
    color: WHITE,
    fontSize: 43,
    lineHeight: 55,
    fontFamily: 'serif',
    flex: 1,
  },
  introText: {
    flex: 0.8,
    gap: 20,
  },
  bodyText: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 25,
  },
  textLink: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 1.2,
    marginTop: 13,
  },
  services: {
    backgroundColor: '#171714',
    paddingHorizontal: '8%',
    paddingVertical: 90,
  },
  serviceHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 65,
    gap: 25,
  },
  serviceHeadingTitle: {
    color: WHITE,
    fontSize: 43,
    fontFamily: 'serif',
    marginTop: 18,
  },
  serviceHeadingDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
    maxWidth: 270,
    marginBottom: 5,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 55,
    marginBottom: 75,
  },
  serviceReverse: {
    flexDirection: 'row-reverse',
  },
  serviceMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 25,
    marginBottom: 55,
  },
  serviceImageWrap: {
  flex: 1,
  height: 260,
  position: 'relative',
  backgroundColor: '#292722',
},
serviceImage: {
  width: 420,
  height: 260,
  flexShrink: 0,
},
  imageNumber: {
    position: 'absolute',
    bottom: 18,
    left: 20,
    color: WHITE,
    fontSize: 13,
    letterSpacing: 2,
  },
  serviceInfo: {
    flex: 0.85,
    paddingVertical: 20,
  },
  serviceLabel: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 18,
  },
  serviceTitle: {
    color: WHITE,
    fontSize: 35,
    lineHeight: 45,
    fontFamily: 'serif',
    marginBottom: 18,
  },
  philosophy: {
  height: 420,
  minHeight: 420,
  justifyContent: 'center',
  backgroundColor: '#292722',
},
  philosophyImage: {
    opacity: 0.72,
  },
  philosophyOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8,8,7,0.48)',
  },
  philosophyContent: {
    paddingHorizontal: '9%',
    paddingVertical: 90,
    maxWidth: 700,
  },
  philosophyTitle: {
    color: WHITE,
    fontSize: 65,
    lineHeight: 76,
    fontFamily: 'serif',
    marginTop: 25,
  },
  philosophyText: {
    color: '#E0DCD4',
    fontSize: 14,
    lineHeight: 25,
    maxWidth: 430,
    marginTop: 25,
  },
  signature: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 40,
  },
  process: {
    paddingHorizontal: '8%',
    paddingVertical: 100,
    backgroundColor: BG,
  },
  processTitle: {
    color: WHITE,
    fontSize: 43,
    lineHeight: 55,
    fontFamily: 'serif',
    marginTop: 22,
    marginBottom: 65,
  },
  processGrid: {
    flexDirection: 'row',
    gap: 30,
  },
  processItem: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#514A3F',
    paddingTop: 22,
    marginBottom: 20,
  },
  processNumber: {
    color: GOLD,
    fontSize: 12,
    letterSpacing: 2,
  },
  processItemTitle: {
    color: WHITE,
    fontSize: 23,
    fontFamily: 'serif',
    marginTop: 28,
    marginBottom: 15,
  },
  processDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
  },
  cta: {
  height: 400,
  minHeight: 400,
  justifyContent: 'center',
  backgroundColor: '#292722',
},
  ctaImage: {
    opacity: 0.75,
  },
  ctaOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8,8,7,0.50)',
  },
  ctaContent: {
    paddingHorizontal: '9%',
    paddingVertical: 85,
  },
  ctaTitle: {
    color: WHITE,
    fontSize: 64,
    lineHeight: 75,
    fontFamily: 'serif',
    marginTop: 25,
    marginBottom: 35,
  },
  ctaButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 17,
    paddingHorizontal: 22,
    alignSelf: 'flex-start',
  },
  ctaButtonText: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  footer: {
    backgroundColor: '#090909',
    paddingHorizontal: '8%',
    paddingTop: 70,
    paddingBottom: 25,
  },
  footerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 35,
    paddingBottom: 60,
  },
  footerColumn: {
    flex: 1,
    gap: 13,
  },
  footerLogo: {
    color: WHITE,
    fontSize: 35,
    letterSpacing: 5,
    fontFamily: 'serif',
  },
  footerDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 22,
  },
  footerHeading: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 8,
  },
  footerLink: {
    color: '#C9C4BB',
    fontSize: 12,
    lineHeight: 22,
  },
  footerButton: {
    borderWidth: 1,
    borderColor: GOLD,
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginTop: 8,
  },
  footerButtonText: {
    color: WHITE,
    fontSize: 9,
    letterSpacing: 1,
  },
  footerBottom: {
    borderTopWidth: 1,
    borderTopColor: '#292722',
    paddingTop: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
  footerCopyright: {
    color: '#817B72',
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
