
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  Image,
  Pressable,
  StyleSheet,
  Linking,
  Animated,
  useWindowDimensions,
  Modal,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const BG = '#090909';
const GOLD = '#C6A77B';
const WHITE = '#F4F0E9';
const MUTED = '#A49D92';



const photos = {
  hero: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800',
  day: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800',
  evening: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800',
  belief: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400',
  residential: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400',
  commercial: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400',
  bespoke: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400',
  bedroom: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200',
  home: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400',
  kitchen: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400',
};

type Service = {
  _id: string;
  title: string;
  description: string;
  status: string;
};

const SERVICES_API_URL = 'https://avan-interior-backend.onrender.com/api/services';
const steps = [
  ['01', 'Discovery', 'Understanding your lifestyle, preferences and the way you use your space.'],
  ['02', 'Concept & Design', 'Translating your vision into creative concepts, layouts and detailed designs.'],
  ['03', 'Material Selection', 'Selecting every finish, texture and material with care.'],
  ['04', 'Execution', 'Bringing the approved design to life with attention to every detail.'],
  ['05', 'Handover', 'Your completed space, ready to become part of your everyday life.'],
];

const spaces = [
  { number: '01 / RESIDENTIAL', title: 'Living Spaces', image: photos.hero },
  { number: '02 / PRIVATE SPACES', title: 'Bedrooms', image: photos.bedroom },
  { number: '03 / ARCHITECTURE', title: 'Luxury Homes', image: photos.home },
  { number: '04 / FUNCTIONAL SPACES', title: 'Kitchens & Dining', image: photos.kitchen },
];


function Label({ children }: { children: string }) {
  return <Text style={styles.label}>{children}</Text>;
}

function GoldAction({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.goldAction}>
      <Text style={styles.goldActionText}>{title}  ↗</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();

    const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(SERVICES_API_URL);
        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setServices(
            result.data.filter(
              (service: Service) => service.status !== 'Inactive'
            )
          );
        }
      } catch (error) {
        console.log('Services API Error:', error);
      }
    };

    fetchServices();
  }, []);


  const { height, width } = useWindowDimensions();

    const API_URL = 'https://avan-interior-backend.onrender.com/api/homepage';

  const [homepage, setHomepage] = useState({
    subtitle: 'AVAN INTERIORS',
    heading: 'Luxury Interiors, Designed for You',
    description:
      'We create timeless interiors that combine elegance, comfort and functionality.',
    banner: 'Where Luxury Meets Living',
    primaryButton: 'Explore Projects',
    secondaryButton: 'Contact Us',
  });

  const PORTFOLIO_API_URL = 'https://avan-interior-backend.onrender.com/api/portfolio';

const [portfolioProjects, setPortfolioProjects] = useState<any[]>([]);


    useEffect(() => {
    const fetchHomepage = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (result.success && result.data) {
          setHomepage(result.data);
        }
      } catch (error) {
        console.log('Homepage API Error:', error);
      }
    };

    fetchHomepage();
  }, []);

  useEffect(() => {
  const fetchPortfolio = async () => {
    try {
      const response = await fetch(PORTFOLIO_API_URL);
      const result = await response.json();

      if (result.success && Array.isArray(result.data)) {
        setPortfolioProjects(
          result.data.filter(
            (project: any) => project.status !== 'Inactive'
          )
        );
      }
    } catch (error) {
      console.log('Portfolio API Error:', error);
    }
  };

  fetchPortfolio();
}, []);

  const [mode, setMode] = useState<'day' | 'evening'>('day');
  const [menuOpen, setMenuOpen] = useState(false);
  const imageOpacity = useRef(new Animated.Value(1)).current;

  const heroHeight = Math.max(height - 70, 650);
  const cinematicHeight = Math.max(height * 0.76, 490);
  const isWide = width >= 700;

  const openContact = () => router.push('/contact');
  const openExplore = () => router.push('/explore');

  const changeMode = (nextMode: 'day' | 'evening') => {
    if (mode === nextMode) return;

    Animated.timing(imageOpacity, {
      toValue: 0,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      setMode(nextMode);
      imageOpacity.setValue(0);

      Animated.timing(imageOpacity, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }).start();
    });
  };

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
      <Text style={styles.logo}>AVAN.</Text>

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
        <Text style={styles.menuNumber}>
          0{index + 1}
        </Text>
        <Text style={styles.menuTitle}>
          {item.title}
        </Text>
        <Text style={styles.menuArrow}>↗</Text>
      </Pressable>
    ))}
  </View>
</Modal>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* NAVIGATION */}
<View style={styles.nav}>
  <Pressable onPress={() => router.replace('/')}>
    <Text style={styles.logo}>AVAN.</Text>
    <Text style={styles.logoCaption}>INTERIOR DESIGN STUDIO</Text>
  </Pressable>

  <Pressable
    onPress={() => setMenuOpen(true)}
    style={styles.navContact}
  >
    <Text style={styles.navContactText}>MENU ☰</Text>
  </Pressable>
</View>
        {/* CINEMATIC HERO */}
        <ImageBackground
          source={{ uri: photos.hero }}
          style={[styles.hero, { height: heroHeight }]}
          resizeMode="cover"
        >
          <View style={styles.heroShade} />

          <View style={styles.heroTop}>
            <Text style={styles.microText}>AVAN INTERIOR DESIGN STUDIO</Text>
            <Text style={styles.microText}>JAIPUR · INDIA</Text>
          </View>

          <View style={[styles.heroMain, isWide && styles.heroMainWide]}>
            <Label>{homepage.subtitle}</Label>

<Text style={[styles.heroTitle, isWide && styles.heroTitleWide]}>
  {homepage.heading}
</Text>
            <View style={styles.goldLine} />

<Text style={styles.heroDescription}>
  {homepage.description}
</Text>

<GoldAction
  title={homepage.primaryButton}
  onPress={openExplore}
/>

<Pressable onPress={openContact} style={styles.heroExplore}>
<Text style={styles.heroExploreText}>
  {homepage.secondaryButton} ↓
</Text>
            </Pressable>
          </View>

          <View style={styles.heroBottom}>
            <Text style={styles.microText}>THOUGHTFUL DESIGN</Text>
            <Text style={styles.heroCounter}>01 — 05</Text>
            <Text style={styles.microText}>TIMELESS LIVING</Text>
          </View>
        </ImageBackground>

        {/* INTRODUCTION */}
        <View style={styles.intro}>
          <Label>DESIGNED AROUND YOU</Label>

          <Text style={styles.sectionHeading}>
            A space for every
            {'\n'}
            <Text style={styles.serifItalic}>moment.</Text>
          </Text>

          <Text style={styles.introDescription}>
            From the warmth of morning light to the calm of evening shadows,
            every space is designed to complement the way you live.
          </Text>

          <View style={styles.modeBar}>
            <Pressable
              onPress={() => changeMode('day')}
              style={[styles.modeButton, mode === 'day' && styles.modeActive]}
            >
              <Text style={[styles.modeText, mode === 'day' && styles.modeTextActive]}>
                01 / DAY
              </Text>
            </Pressable>

            <Pressable
              onPress={() => changeMode('evening')}
              style={[styles.modeButton, mode === 'evening' && styles.modeActive]}
            >
              <Text style={[styles.modeText, mode === 'evening' && styles.modeTextActive]}>
                02 / EVENING
              </Text>
            </Pressable>
          </View>

          <View style={[styles.dayFrame, { height: cinematicHeight }]}>
            <Animated.Image
              source={{ uri: mode === 'day' ? photos.day : photos.evening }}
              resizeMode="cover"
              style={[styles.fullImage, { opacity: imageOpacity }]}
            />

            <View style={styles.photoShade} />

            <View style={styles.photoBottom}>
              <Text style={styles.photoCaption}>
                {mode === 'day' ? 'DAYLIGHT' : 'EVENING LIGHT'}
              </Text>
              <Text style={styles.microText}>AVAN INTERIORS</Text>
            </View>
          </View>
        </View>

        {/* SERVICES */}
        <View style={styles.darkSection}>
          <View style={styles.sectionIntro}>
            <Label>WHAT WE CREATE</Label>
            <Text style={styles.sectionHeading}>
              Spaces designed
              {'\n'}
              for <Text style={styles.serifItalic}>living.</Text>
            </Text>
            <Text style={styles.introDescription}>
              Thoughtful design, refined materials and timeless details
              come together to create spaces that feel distinctly yours.
            </Text>
          </View>

{services.length === 0 ? (
  <Text style={styles.serviceLabel}>
    No services available at the moment.
  </Text>
) : (
  services.map((item, index) => (
    <Pressable
      key={item._id}
      onPress={openContact}
      style={[
        styles.serviceFeature,
        index % 2 === 1 && styles.serviceReverse,
      ]}
    >
      <ImageBackground
        source={{
          uri: [
            photos.residential,
            photos.commercial,
            photos.bespoke,
          ][index % 3],
        }}
        style={[
          styles.servicePhoto,
          { height: cinematicHeight * 0.78 },
        ]}
      >
        <View style={styles.photoShade} />

        <View style={styles.serviceNumber}>
          <Text style={styles.microText}>
            {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
          </Text>
          <Text style={styles.microText}>↗</Text>
        </View>

        <View style={styles.serviceText}>
          <Text style={styles.serviceLabel}>
            SERVICE / {String(index + 1).padStart(2, '0')}
          </Text>

          <Text style={styles.serviceTitle}>
            {item.title}
          </Text>

          <Text style={styles.serviceLink}>
            DISCOVER MORE ↗
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  ))
)}
        </View>

        {/* PROCESS */}
        <View style={styles.processSection}>
          <Label>HOW WE WORK</Label>
          <Text style={styles.sectionHeading}>
            From vision
            {'\n'}
            to <Text style={styles.serifItalic}>reality.</Text>
          </Text>

          <Text style={styles.introDescription}>
            Every remarkable space begins with an idea. We turn that idea
            into a thoughtful experience through a carefully planned design journey.
          </Text>

          <View style={styles.processList}>
            {steps.map(([number, title, description]) => (
              <View key={number} style={styles.processRow}>
                <Text style={styles.processNumber}>{number}</Text>
                <View style={styles.processDetail}>
                  <Text style={styles.processTitle}>{title}</Text>
                  <Text style={styles.processDescription}>{description}</Text>
                </View>
                <Text style={styles.processArrow}>↗</Text>
              </View>
            ))}
          </View>
        </View>

        {/* PHILOSOPHY */}
        <View style={styles.philosophy}>
          <Label>WHAT WE BELIEVE</Label>

          <Text style={styles.philosophyStatement}>
            GOOD DESIGN IS NOT JUST ABOUT HOW A SPACE LOOKS.
            {'\n'}IT IS ABOUT HOW A SPACE MAKES YOU FEEL.
          </Text>

          <Text style={styles.philosophyHeading}>
            Design is not
            {'\n'}
            just seen. It is
            {'\n'}
            <Text style={styles.serifItalic}>experienced.</Text>
          </Text>

          <Image
            source={{ uri: photos.belief }}
            style={[styles.philosophyImage, { height: cinematicHeight }]}
            resizeMode="cover"
          />

          <View style={styles.philosophyCopy}>
            <Label>OUR PHILOSOPHY</Label>
            <Text style={styles.philosophyBody}>
              We believe the most beautiful spaces are those that feel personal.
              Spaces that balance simplicity, character and comfort.
            </Text>
            <Text style={styles.philosophyBody}>
              At AVAN, we look beyond trends to create timeless interiors
              that reflect the people who live in them.
            </Text>
            <Pressable onPress={openExplore}>
              <Text style={styles.goldLink}>DISCOVER OUR APPROACH ↗</Text>
            </Pressable>
          </View>
        </View>

        {/* SPACES */}
        <View style={styles.spacesSection}>
          <Label>EXPLORE OUR SPACES</Label>
          <Text style={styles.sectionHeading}>
            Spaces made
            {'\n'}
            for <Text style={styles.serifItalic}>living.</Text>
          </Text>
          <Text style={styles.introDescription}>
            Thoughtfully designed environments that bring beauty,
            comfort and functionality into everyday life.
          </Text>

          {spaces.map((item, index) => (
            <Pressable
              key={item.number}
              onPress={openContact}
              style={styles.spaceFeature}
            >
              <ImageBackground
                source={{ uri: item.image }}
                style={[
                  styles.spacePhoto,
                  { height: index % 2 === 0 ? cinematicHeight * 0.7 : cinematicHeight * 0.55 },
                ]}
              >
                <View style={styles.photoShade} />
                <View style={styles.spaceText}>
                  <Text style={styles.microText}>{item.number}</Text>
                  <Text style={styles.spaceTitle}>{item.title}</Text>
                  <Text style={styles.spaceArrow}>↗</Text>
                </View>
              </ImageBackground>
            </Pressable>
          ))}

          <View style={styles.spacesFooter}>
            <Text style={styles.microText}>DESIGNED WITH INTENTION.</Text>
            <Pressable onPress={openContact}>
              <Text style={styles.goldLink}>DISCUSS YOUR SPACE ↗</Text>
            </Pressable>
          </View>
        </View>


{/* SELECTED PROJECTS */}
<View style={styles.projectsSection}>
  <Label>OUR PORTFOLIO</Label>

  <Text style={styles.sectionHeading}>
    Selected
    {'\n'}
    <Text style={styles.serifItalic}>Projects.</Text>
  </Text>

  <Text style={styles.introDescription}>
    A collection of spaces shaped with thoughtful details,
    timeless materials and a sense of belonging.
  </Text>

  {portfolioProjects.length === 0 ? (
    <Text style={styles.introDescription}>
      No projects available at the moment.
    </Text>
  ) : (
    portfolioProjects.map((item: any, index: number) => (
      <Pressable
        key={item._id}
        onPress={openExplore}
        style={styles.projectFeature}
      >
        <Image
          source={{ uri: item.image || photos.hero }}
          style={[
            styles.projectPhoto,
            {
              height:
                index === 0
                  ? cinematicHeight * 0.76
                  : cinematicHeight * 0.55,
            },
          ]}
          resizeMode="cover"
        />

        <View style={styles.projectInfo}>
          <View>
            <Text style={styles.projectTitle}>
              {item.title}
            </Text>

            <Text style={styles.projectCategory}>
              {item.category?.toUpperCase()}
            </Text>
          </View>

          <Text style={styles.projectArrow}>↗</Text>
        </View>
      </Pressable>
    ))
  )}

  <GoldAction
    title="DISCUSS YOUR PROJECT"
    onPress={openContact}
  />
</View>
        {/* FINAL CINEMATIC CTA */}
        <ImageBackground
          source={{ uri: photos.home }}
          style={[styles.finalCta, { minHeight: cinematicHeight }]}
        >
          <View style={styles.finalShade} />

          <View style={styles.finalContent}>
            <Label>LET'S CREATE SOMETHING TIMELESS</Label>
            <Text style={styles.finalHeading}>
              Your vision.
              {'\n'}
              Our <Text style={styles.serifItalic}>craft.</Text>
            </Text>
            <Text style={styles.finalDescription}>
              Every remarkable space begins with a conversation.
              Tell us what you have in mind.
            </Text>
            <GoldAction title="START A CONVERSATION" onPress={openContact} />
          </View>

          <View style={styles.finalBottom}>
            <Text style={styles.microText}>AVAN INTERIOR DESIGN STUDIO</Text>
            <Text style={styles.microText}>JAIPUR · INDIA</Text>
          </View>
        </ImageBackground>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>AVAN.</Text>
          <Text style={styles.footerTagline}>
            Thoughtfully designed spaces.
            {'\n'}Meaningful living.
          </Text>

          <View style={styles.footerDivider} />

          <Label>EXPLORE</Label>
          <Pressable onPress={() => router.replace('/')}>
            <Text style={styles.footerLink}>Home</Text>
          </Pressable>
          <Pressable onPress={() => router.replace('/about')}>
            <Text style={styles.footerLink}>About</Text>
          </Pressable>
          <Pressable onPress={openExplore}>
            <Text style={styles.footerLink}>Explore</Text>
          </Pressable>

          <Pressable onPress={() => router.push('/about')}>
             <Text>About</Text>
          </Pressable>
          <Pressable onPress={openContact}>
            <Text style={styles.footerLink}>Contact</Text>
          </Pressable>

          <View style={styles.footerDivider} />

          <Label>GET IN TOUCH</Label>
          <Pressable onPress={() => Linking.openURL('https://wa.me/919351290213')}>
            <Text style={styles.footerLink}>WhatsApp: +91 93512 90213 ↗</Text>
          </Pressable>
          <Text style={styles.footerSmall}>Monday – Saturday · 10:00 – 19:00</Text>

          <Pressable onPress={openContact} style={styles.footerButton}>
            <Text style={styles.footerButtonText}>START A PROJECT ↗</Text>
          </Pressable>

          <View style={styles.footerDivider} />

          <Text style={styles.footerCopyright}>© 2026 AVAN. All rights reserved.</Text>
          <Text style={styles.footerCopyright}>Designed with intention.</Text>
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
    paddingBottom: 0,
  },

  nav: {
    minHeight: 78,
    paddingHorizontal: 24,
    paddingVertical: 14,
    backgroundColor: BG,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#29251F',
  },
  logo: {
    color: WHITE,
    fontSize: 30,
    letterSpacing: 5,
    fontFamily: 'serif',
  },
  logoCaption: {
    color: GOLD,
    fontSize: 7,
    letterSpacing: 2,
    marginTop: 3,
  },
  navContact: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  navContactText: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1.5,
  },

  hero: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 25,
    justifyContent: 'space-between',
  },
  heroShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.49)',
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  microText: {
    color: '#E8E0D4',
    fontSize: 8,
    letterSpacing: 1.4,
  },
  heroMain: {
    maxWidth: 620,
    paddingVertical: 40,
  },
  heroMainWide: {
    paddingLeft: 45,
  },
  label: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2.5,
    marginBottom: 22,
  },
  heroTitle: {
    color: WHITE,
    fontSize: 48,
    lineHeight: 59,
    fontFamily: 'serif',
    fontWeight: '300',
  },
  heroTitleWide: {
    fontSize: 70,
    lineHeight: 82,
  },
  serifItalic: {
    color: GOLD,
    fontStyle: 'italic',
    fontFamily: 'serif',
  },
  goldLine: {
    width: 55,
    height: 1,
    backgroundColor: GOLD,
    marginTop: 25,
    marginBottom: 20,
  },
  heroDescription: {
    color: '#D0C9BF',
    fontSize: 13,
    lineHeight: 23,
    maxWidth: 390,
    marginBottom: 23,
  },
  goldAction: {
    alignSelf: 'flex-start',
    backgroundColor: GOLD,
    paddingHorizontal: 19,
    paddingVertical: 16,
    marginTop: 12,
  },
  goldActionText: {
    color: '#15120E',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.3,
  },
  heroExplore: {
    marginTop: 24,
    alignSelf: 'flex-start',
    paddingBottom: 7,
    borderBottomWidth: 1,
    borderBottomColor: GOLD,
  },
  heroExploreText: {
    color: WHITE,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  heroBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroCounter: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },

  intro: {
    paddingTop: 85,
    paddingHorizontal: 22,
    paddingBottom: 70,
  },
  sectionHeading: {
    color: WHITE,
    fontSize: 43,
    lineHeight: 53,
    fontFamily: 'serif',
    fontWeight: '300',
    marginBottom: 20,
  },
  introDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
    maxWidth: 480,
    marginBottom: 24,
  },
  modeBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#39342D',
    marginTop: 12,
    marginBottom: 22,
  },
  modeButton: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginRight: 12,
  },
  modeActive: {
    borderBottomWidth: 2,
    borderBottomColor: GOLD,
  },
  modeText: {
    color: MUTED,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  modeTextActive: {
    color: GOLD,
  },
  dayFrame: {
    width: '100%',
    overflow: 'hidden',
    backgroundColor: '#222',
  },
  fullImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  photoShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  photoBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  photoCaption: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 2,
  },

  darkSection: {
    backgroundColor: '#0D0C0A',
    paddingTop: 75,
    paddingBottom: 65,
  },
  sectionIntro: {
    paddingHorizontal: 22,
    marginBottom: 35,
  },
  serviceFeature: {
    marginHorizontal: 15,
    marginBottom: 18,
  },
  serviceReverse: {
    marginLeft: 35,
    marginRight: 15,
  },
  servicePhoto: {
    width: '100%',
    justifyContent: 'space-between',
    padding: 20,
    overflow: 'hidden',
  },
  serviceNumber: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  serviceText: {
    gap: 9,
  },
  serviceLabel: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
  },
  serviceTitle: {
    color: WHITE,
    fontFamily: 'serif',
    fontSize: 38,
    lineHeight: 44,
  },
  serviceLink: {
    color: '#E4D7C5',
    fontSize: 9,
    letterSpacing: 1.6,
    marginTop: 8,
  },

  processSection: {
    paddingHorizontal: 23,
    paddingTop: 85,
    paddingBottom: 85,
    backgroundColor: BG,
  },
  processList: {
    marginTop: 28,
  },
  processRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 23,
    borderTopWidth: 1,
    borderTopColor: '#34302A',
  },
  processNumber: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 1,
    width: 38,
    paddingTop: 5,
  },
  processDetail: {
    flex: 1,
    paddingRight: 10,
  },
  processTitle: {
    color: WHITE,
    fontSize: 19,
    fontFamily: 'serif',
    marginBottom: 9,
  },
  processDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
  },
  processArrow: {
    color: GOLD,
    fontSize: 19,
  },

  philosophy: {
    backgroundColor: '#15130F',
    paddingHorizontal: 22,
    paddingTop: 75,
    paddingBottom: 75,
  },
  philosophyStatement: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 18,
    letterSpacing: 1.5,
    marginBottom: 38,
    maxWidth: 420,
  },
  philosophyHeading: {
    color: WHITE,
    fontSize: 42,
    lineHeight: 52,
    fontFamily: 'serif',
    marginBottom: 28,
  },
  philosophyImage: {
    width: '100%',
    marginBottom: 27,
  },
  philosophyCopy: {
    paddingTop: 8,
  },
  philosophyBody: {
    color: '#B8B0A4',
    fontSize: 13,
    lineHeight: 24,
    marginBottom: 17,
  },
  goldLink: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 12,
  },

  spacesSection: {
    paddingHorizontal: 22,
    paddingTop: 82,
    paddingBottom: 75,
  },
  spaceFeature: {
    marginBottom: 17,
  },
  spacePhoto: {
    width: '100%',
    justifyContent: 'flex-end',
    padding: 21,
    overflow: 'hidden',
  },
  spaceText: {
    gap: 10,
  },
  spaceTitle: {
    color: WHITE,
    fontSize: 34,
    fontFamily: 'serif',
  },
  spaceArrow: {
    color: GOLD,
    fontSize: 20,
  },
  spacesFooter: {
    borderTopWidth: 1,
    borderTopColor: '#3A352D',
    paddingTop: 23,
    marginTop: 10,
    gap: 14,
  },

  projectsSection: {
    backgroundColor: '#15130F',
    paddingHorizontal: 22,
    paddingTop: 80,
    paddingBottom: 85,
  },
  projectFeature: {
    marginBottom: 30,
  },
  projectPhoto: {
    width: '100%',
  },
  projectInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#39342D',
    paddingVertical: 17,
  },
  projectTitle: {
    color: WHITE,
    fontSize: 19,
    fontFamily: 'serif',
    marginBottom: 7,
  },
  projectCategory: {
    color: MUTED,
    fontSize: 8,
    letterSpacing: 1.4,
  },
  projectArrow: {
    color: GOLD,
    fontSize: 22,
  },

  finalCta: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 25,
    justifyContent: 'space-between',
  },
  finalShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.62)',
  },
  finalContent: {
    maxWidth: 500,
    paddingVertical: 50,
  },
  finalHeading: {
    color: WHITE,
    fontSize: 54,
    lineHeight: 64,
    fontFamily: 'serif',
    marginBottom: 18,
  },
  finalDescription: {
    color: '#D1C9BE',
    fontSize: 13,
    lineHeight: 23,
    maxWidth: 360,
    marginBottom: 20,
  },
  finalBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  footer: {
    backgroundColor: '#090807',
    paddingHorizontal: 25,
    paddingTop: 58,
    paddingBottom: 35,
  },
  footerLogo: {
    color: WHITE,
    fontSize: 43,
    letterSpacing: 6,
    fontFamily: 'serif',
    marginBottom: 12,
  },
  footerTagline: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
  },
  footerDivider: {
    height: 1,
    backgroundColor: '#34302A',
    marginVertical: 28,
  },
  footerLink: {
    color: '#D5CEC3',
    fontSize: 13,
    marginBottom: 15,
  },
  footerSmall: {
    color: MUTED,
    fontSize: 11,
    marginBottom: 20,
  },
  footerButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: GOLD,
    paddingHorizontal: 17,
    paddingVertical: 14,
    marginTop: 8,
  },
  footerButtonText: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  footerCopyright: {
    color: '#81796F',
    fontSize: 9,
    letterSpacing: 0.5,
    marginBottom: 9,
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
  color: '#C6A77B',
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
  color: '#C6A77B',
  fontSize: 10,
  width: 40,
},

menuTitle: {
  color: '#F4F0E9',
  fontSize: 29,
  fontFamily: 'serif',
  flex: 1,
},

menuArrow: {
  color: '#C6A77B',
  fontSize: 20,
},
});
