import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  Image,
  Pressable,
  StyleSheet,
  Linking,
  Animated,
  useWindowDimensions,
  Modal,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const BG = '#090909';
const PANEL = '#11100E';
const ELEVATED = '#15130F';
const GOLD = '#C6A77B';
const WHITE = '#F4F0E9';
const MUTED = '#A49D92';
const HAIRLINE = '#2E2A24';
const API_BASE = 'https://avan-interior-backend.onrender.com/api';

const photos = {
  hero: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=90',
  day: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85',
  evening: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85',
  philosophy: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=85',
  residential: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85',
  commercial: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85',
  bespoke: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=85',
  bedroom: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=85',
  home: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85',
  kitchen: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85',
  materials: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1600&q=85',
  journal: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1400&q=85',
};

type Service = {
  _id: string;
  title: string;
  description: string;
  image?: string;
  status?: string;
};
type Project = { _id: string; title: string; category?: string; location?: string; description?: string; image?: string; status?: string };
type Space = {
  _id: string;
  name: string;
  category: string;
  description?: string;
  additionalDetails?: string;
  images?: string[];
  status?: string;
};

type HomepageSection = {
  _id?: string;
  sectionKey: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  buttonText: string;
  buttonLink: string;
  visible: boolean;
  order: number;
};

type HomepageData = {
  subtitle?: string;
  heading?: string;
  description?: string;
  banner?: string;
  primaryButton?: string;
  secondaryButton?: string;
  heroImage?: string;
  primaryButtonLink?: string;
  secondaryButtonLink?: string;
  image?: string;
  sections?: HomepageSection[];
};

const processSteps = [
  ['01', 'Discovery', 'Understanding your lifestyle, daily rituals, and architectural envelope.'],
  ['02', 'Concept & Design', 'Translating vision into spatial plans, elevations, and lighting studies.'],
  ['03', 'Material Selection', 'Curating stone, timber, brass, and textiles with tactile permanence.'],
  ['04', 'Execution', 'Site supervision, millwork craftsmanship, and finish calibration.'],
  ['05', 'Handover', 'Styled, commissioned spaces ready for quiet everyday living.'],
];



const materialSwatches = [
  { code: 'M-01', name: 'Honed Travertine', note: 'Warm porous limestone for thresholds & hearths' },
  { code: 'M-02', name: 'Smoked Oak', note: 'Brushed architectural veneer with matte oil seal' },
  { code: 'M-03', name: 'Aged Brass', note: 'Hand-rubbed hardware that patinates gracefully' },
  { code: 'M-04', name: 'Belgian Linen', note: 'Heavyweight drapery and upholstery weaves' },
];

const studioHighlights = [
  { metric: '12+', label: 'Years of Bespoke Craft' },
  { metric: '85+', label: 'Residences & Estates' },
  { metric: '100%', label: 'Turnkey Supervision' },
];

const testimonials = [
  {
    quote: 'AVAN turned a sprawling Jaipur villa into a sequence of calm, gallery-like rooms without ever losing warmth.',
    author: 'Raghav & Meera S.',
    project: 'Civil Lines Residence',
  },
  {
    quote: 'Every joinery line and lighting cue felt considered months before site work finished.',
    author: 'Devika M.',
    project: 'Penthouse Suite',
  },
];

const journalNotes = [
  { tag: 'LIGHTING', title: 'Layering Daylight & Cove Shadows in Low-Ceiling Rooms', readTime: '4 MIN READ' },
  { tag: 'MATERIALS', title: 'Why Unlacquered Metals Age Better Than High-Gloss Finishes', readTime: '5 MIN READ' },
  { tag: 'SPATIAL FLOW', title: 'Designing Quiet Thresholds Between Courtyard and Salon', readTime: '3 MIN READ' },
];

const menuItems = [
  { title: 'Home', path: '/' },
  { title: 'About', path: '/about' },
  { title: 'Spaces', path: '/spaces' },
  { title: 'Portfolio', path: '/portfolio' },
  { title: 'Contact', path: '/contact' },
];

function Eyebrow({ children }: { children: string }) {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

function SectionHeading({ first, second }: { first: string; second: string }) {
  return (
    <Text style={styles.sectionHeading}>
      {first}
      {'\n'}
      <Text style={styles.italicGold}>{second}</Text>
    </Text>
  );
}

function GoldButton({ title, onPress }: { title: string; onPress: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={({ pressed }) => [
        styles.goldButton,
        hovered && styles.goldButtonHover,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.goldButtonText}>
        {title} <Text style={styles.arrow}>↗</Text>
      </Text>
    </Pressable>
  );
}

function ScrollReveal({
  children,
  scrollY,
  anchorY,
  viewportHeight,
  style,
}: {
  children: React.ReactNode;
  scrollY: Animated.Value;
  anchorY: number;
  viewportHeight: number;
  style?: object;
}) {
  const start = Math.max(0, anchorY - viewportHeight * 0.92);
  const end = Math.max(start + 1, anchorY - viewportHeight * 0.48);

  const opacity = scrollY.interpolate({
    inputRange: [start, end],
    outputRange: [0.18, 1],
    extrapolate: 'clamp',
  });

  const translateY = scrollY.interpolate({
    inputRange: [start, end],
    outputRange: [28, 0],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}

function HoverMediaFrame({
  uri,
  height,
  borderRadius = 2,
  children,
  onPress,
}: {
  uri: string;
  height: number;
  borderRadius?: number;
  children?: React.ReactNode;
  onPress?: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateZoom = (toValue: number) => {
    Animated.timing(scale, {
      toValue,
      duration: 520,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => animateZoom(1.05)}
      onHoverOut={() => animateZoom(1)}
      style={({ pressed }) => [
        { height, borderRadius, overflow: 'hidden', backgroundColor: '#1B1916' },
        pressed && styles.pressed,
      ]}
    >
      <Animated.Image
        source={{ uri }}
        resizeMode="cover"
        style={[styles.fillAbs, { transform: [{ scale }] }]}
      />
      {children}
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { height, width } = useWindowDimensions();
  const isWide = width >= 900;
  const isTablet = width >= 700;
  const heroHeight = Math.max(height - 76, 620);
  const cinematicHeight = Math.max(height * 0.68, 430);

  const scrollY = useRef(new Animated.Value(0)).current;
  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroY = useRef(new Animated.Value(30)).current;
  const heroIntroScale = useRef(new Animated.Value(1.09)).current;
  const modeOpacity = useRef(new Animated.Value(1)).current;
  const menuProgress = useRef(new Animated.Value(0)).current;

  const [sectionY, setSectionY] = useState<Record<string, number>>({});
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState<'day' | 'evening'>('day');

const [homepage, setHomepage] = useState<HomepageData>({
   subtitle: 'AVAN INTERIORS',
  heading: 'Luxury Interiors, Designed for You',
  description:
    'We create timeless interiors that combine elegance, comfort, and architectural restraint.',
  banner: 'Where Luxury Meets Living',
  primaryButton: 'Explore Projects',
  secondaryButton: 'Contact Us',
  heroImage: '',
  primaryButtonLink: '/explore',
  secondaryButtonLink: '/contact',
  sections: [],
});


  const recordY = (key: string) => (e: { nativeEvent: { layout: { y: number } } }) => {
    const y = e.nativeEvent.layout.y;
    setSectionY((prev) => (prev[key] === y ? prev : { ...prev, [key]: y }));
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroOpacity, { toValue: 1, duration: 950, useNativeDriver: true }),
      Animated.timing(heroY, { toValue: 0, duration: 950, useNativeDriver: true }),
      Animated.timing(heroIntroScale, { toValue: 1, duration: 2000, useNativeDriver: true }),
    ]).start();
  }, [heroIntroScale, heroOpacity, heroY]);

  useEffect(() => {
    let active = true;
    const load = async (endpoint: string) => {
      try {
        const response = await fetch(`${API_BASE}/${endpoint}`);
        if (!response.ok) throw new Error(`${endpoint} request failed: ${response.status}`);
        return await response.json();
      } catch (error) {
        console.log(`${endpoint} API Error:`, error);
        return null;
      }
    };

    const fetchContent = async () => {
      const [homeResult, serviceResult, projectResult, spacesResult] = await Promise.all([
  load('homepage'),
  load('services'),
  load('portfolio'),
  load('spaces'),
]);
      if (!active) return;
      if (homeResult?.success && homeResult.data) {
        setHomepage((old) => ({ ...old, ...homeResult.data }));
      }
      if (serviceResult?.success && Array.isArray(serviceResult.data)) {
        setServices(serviceResult.data.filter((item: Service) => item.status !== 'Inactive'));
      }
      if (projectResult?.success && Array.isArray(projectResult.data)) {
        setProjects(projectResult.data.filter((item: Project) => item.status !== 'Inactive'));
      }
      if (spacesResult?.success && Array.isArray(spacesResult.data)) {
  setSpaces(
    spacesResult.data.filter((item: Space) => item.status !== 'Inactive')
  );
}
    };

    fetchContent();
    return () => {
      active = false;
    };
  }, []);
// Navigation Functions
const openContact = () => router.push('/contact');

const openExplore = () => router.push('/explore');

// Dynamic Section Navigation
const openSectionLink = (link: string) => {
  if (!link?.trim()) return;

  if (link.startsWith('https://') || link.startsWith('http://')) {
    Linking.openURL(link).catch((error) =>
      console.log('Section link error:', error)
    );
    return;
  }

  if (link.startsWith('/')) {
    router.push(link as never);
  }
};

// Hero Button Navigation
const openHeroLink = (link: string) => {
  if (!link?.trim()) return;

  if (link.startsWith('https://') || link.startsWith('http://')) {
    Linking.openURL(link).catch((error) =>
      console.log('Hero link error:', error)
    );
    return;
  }

  if (link.startsWith('/')) {
    router.push(link as never);
  }
};
  const toggleMenu = (open: boolean) => {
    setMenuOpen(open);
    Animated.timing(menuProgress, {
      toValue: open ? 1 : 0,
      duration: 380,
      useNativeDriver: true,
    }).start();
  };

  const changeMode = (next: 'day' | 'evening') => {
    if (next === mode) return;
    Animated.timing(modeOpacity, { toValue: 0, duration: 220, useNativeDriver: true }).start(() => {
      setMode(next);
      Animated.timing(modeOpacity, { toValue: 1, duration: 620, useNativeDriver: true }).start();
    });
  };

  const heroParallaxY = scrollY.interpolate({
    inputRange: [0, heroHeight],
    outputRange: [0, 110],
    extrapolate: 'clamp',
  });
  const heroScrollScale = scrollY.interpolate({
    inputRange: [0, heroHeight],
    outputRange: [1, 1.14],
    extrapolate: 'clamp',
  });
  const navBorderOpacity = scrollY.interpolate({
    inputRange: [0, 90],
    outputRange: [0.35, 1],
    extrapolate: 'clamp',
  });
  const menuTranslate = menuProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [28, 0],
  });

const activeServices = services.filter(
  (item) => item.status !== 'Inactive'
);



const displayServices: Service[] = activeServices;
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* 1. HEADER & NAVIGATION */}
      <Animated.View style={[styles.nav, { borderBottomColor: HAIRLINE, opacity: Animated.add(0.92, Animated.multiply(navBorderOpacity, 0.08)) }]}>
        <Pressable onPress={() => router.replace('/')}>
          <Text style={styles.logo}>AVAN.</Text>
          <Text style={styles.logoCaption}>INTERIOR DESIGN STUDIO</Text>
        </Pressable>

        {isWide && (
          <View style={styles.navLinks}>
            {menuItems.map((item) => (
              <Pressable
                key={item.title}
                onPress={() => (item.path === '/' ? router.replace('/') : router.push(item.path as never))}
              >
                <Text style={styles.navLinkText}>{item.title.toUpperCase()}</Text>
              </Pressable>
            ))}
          </View>
        )}

        <Pressable onPress={() => toggleMenu(true)} style={styles.menuButton}>
          <Text style={styles.menuButtonText}>
            MENU <Text style={styles.menuBars}>☰</Text>
          </Text>
        </Pressable>
      </Animated.View>

      {/* FULLSCREEN DRAWER */}
      <Modal visible={menuOpen} transparent animationType="none" onRequestClose={() => toggleMenu(false)}>
        <Animated.View style={[styles.menuOverlay, { opacity: menuProgress }]}>
          <View style={styles.menuTop}>
            <View>
              <Text style={styles.logo}>AVAN.</Text>
              <Text style={styles.logoCaption}>INTERIOR DESIGN STUDIO</Text>
            </View>
            <Pressable onPress={() => toggleMenu(false)} hitSlop={15}>
              <Text style={styles.menuClose}>CLOSE  ×</Text>
            </Pressable>
          </View>
          <Animated.View style={{ transform: [{ translateY: menuTranslate }] }}>
            {menuItems.map((item, idx) => (
              <Pressable
                key={item.title}
                style={styles.menuItem}
                onPress={() => {
                  toggleMenu(false);
                  if (item.path === '/') router.replace('/');
                  else router.push(item.path as never);
                }}
              >
                <Text style={styles.menuNumber}>0{idx + 1}</Text>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuArrow}>↗</Text>
              </Pressable>
            ))}
          </Animated.View>
          <View style={styles.menuBottom}>
            <Text style={styles.micro}>JAIPUR · INDIA</Text>
            <Text style={styles.micro}>{homepage.banner || 'WHERE LUXURY MEETS LIVING'}</Text>
          </View>
        </Animated.View>
      </Modal>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
      >
        {/* 2. FULL-SCREEN HERO */}
        {/* 2. FULL-SCREEN HERO */}
<View style={[styles.hero, { height: heroHeight }]}>

  {/* Dynamic Hero Background Image */}
  <Animated.Image
    source={{
      uri: homepage.heroImage || homepage.image || photos.hero,
    }}
    resizeMode="cover"
    style={[
      styles.fillAbs,
      {
        transform: [
          { translateY: heroParallaxY },
          {
            scale: Animated.multiply(
              heroIntroScale,
              heroScrollScale
            ),
          },
        ],
      },
    ]}
  />

  <View style={styles.heroShade} />

  {/* Hero Top Information */}
  <View style={styles.heroMeta}>
    <Text style={styles.micro}>
      {homepage.banner?.toUpperCase() || 'AVAN INTERIOR DESIGN STUDIO'}
    </Text>

    <Text style={styles.micro}>
      JAIPUR · INDIA
    </Text>
  </View>

  {/* Dynamic Hero Content */}
  <Animated.View
    style={[
      styles.heroContent,
      isWide && styles.heroContentWide,
      {
        opacity: heroOpacity,
        transform: [{ translateY: heroY }],
      },
    ]}
  >
    <Eyebrow>
      {homepage.subtitle || 'AVAN INTERIORS'}
    </Eyebrow>

    <Text style={[styles.heroTitle, isWide && styles.heroTitleWide]}>
      {homepage.heading || 'Luxury Interiors, Designed for You'}
    </Text>

    <View style={styles.goldRule} />

    <Text style={styles.heroDescription}>
      {homepage.description ||
        'We create timeless interiors that combine elegance, comfort, and functionality.'}
    </Text>

    {/* Dynamic Hero Buttons */}
    <View style={styles.heroActions}>

      <GoldButton
        title={homepage.primaryButton || 'Explore Projects'}
        onPress={() =>
          openHeroLink(homepage.primaryButtonLink || '/explore')
        }
      />

      <Pressable
        onPress={() =>
          openHeroLink(homepage.secondaryButtonLink || '/contact')
        }
        style={styles.textLinkButton}
      >
        <Text style={styles.textLink}>
          {homepage.secondaryButton || 'Contact Us'} ↓
        </Text>
      </Pressable>

    </View>
  </Animated.View>

  {/* Hero Footer */}
  <View style={styles.heroFooter}>
    <Text style={styles.micro}>THOUGHTFUL DESIGN</Text>

    <Text style={styles.heroIndex}>01 — 14</Text>

    <Text style={styles.micro}>TIMELESS LIVING</Text>
  </View>

</View>



{/* DYNAMIC HOMEPAGE SECTIONS */}
{[...(homepage.sections || [])]
  .filter((section) => section.visible)
  .sort((a, b) => a.order - b.order)
  .map((section, index) => (
    <View
      key={section._id || section.sectionKey}
      style={{
        paddingHorizontal: 28,
        paddingVertical: 75,
        backgroundColor: index % 2 === 0 ? BG : PANEL,
      }}
    >
      {!!section.image && (
        <ImageBackground
          source={{ uri: section.image }}
          style={{
            width: '100%',
            height: cinematicHeight * 0.65,
            justifyContent: 'flex-end',
            marginBottom: 30,
          }}
          imageStyle={{ borderRadius: 2 }}
        >
          <View style={styles.imageShade} />
          <View style={{ padding: 24 }}>
            <Text style={styles.micro}>
              {section.sectionKey.toUpperCase()}
            </Text>
            {!!section.title && (
              <Text style={styles.spaceTitle}>
                {section.title}
              </Text>
            )}
          </View>
        </ImageBackground>
      )}

      {!!section.subtitle && (
        <Eyebrow>{section.subtitle}</Eyebrow>
      )}

      {!!section.title && !section.image && (
        <Text style={styles.sectionHeading}>
          {section.title}
        </Text>
      )}

      {!!section.description && (
        <Text style={styles.bodyCopy}>
          {section.description}
        </Text>
      )}

      {!!section.buttonText && !!section.buttonLink && (
        <View style={{ marginTop: 12 }}>
          <GoldButton
            title={section.buttonText}
            onPress={() => openSectionLink(section.buttonLink)}
          />
        </View>
      )}
    </View>
  ))}

        {/* 3. STUDIO INTRODUCTION (DAY / EVENING) */}
        <View onLayout={recordY('intro')}>
          <ScrollReveal
            scrollY={scrollY}
            anchorY={sectionY.intro ?? heroHeight + 80}
            viewportHeight={height}
            style={styles.introSection}
          >
            <Eyebrow>STUDIO INTRODUCTION</Eyebrow>
            <SectionHeading first="A space for every" second="moment." />
            <Text style={styles.bodyCopy}>
              From morning light across stone floors to quiet evening shadows, every AVAN residence is
              calibrated to the rhythm of its inhabitants.
            </Text>
            <View style={styles.modeTabs}>
              <Pressable
                onPress={() => changeMode('day')}
                style={[styles.modeTab, mode === 'day' && styles.modeTabActive]}
              >
                <Text style={[styles.modeTabText, mode === 'day' && styles.modeTabTextActive]}>
                  01 / DAYLIGHT
                </Text>
              </Pressable>
              <Pressable
                onPress={() => changeMode('evening')}
                style={[styles.modeTab, mode === 'evening' && styles.modeTabActive]}
              >
                <Text style={[styles.modeTabText, mode === 'evening' && styles.modeTabTextActive]}>
                  02 / EVENING
                </Text>
              </Pressable>
            </View>
            <View style={[styles.dayFrame, { height: cinematicHeight }]}>
              <Animated.Image
                source={{ uri: mode === 'day' ? photos.day : photos.evening }}
                resizeMode="cover"
                style={[styles.fillAbs, { opacity: modeOpacity }]}
              />
              <View style={styles.imageShade} />
              <View style={styles.imageCaptionRow}>
                <Text style={styles.imageCaption}>
                  {mode === 'day' ? 'DAYLIGHT STUDY' : 'EVENING ATMOSPHERE'}
                </Text>
                <Text style={styles.micro}>AVAN STUDIO</Text>
              </View>
            </View>
          </ScrollReveal>
        </View>

        {/* 4. DESIGN PHILOSOPHY */}
        <View onLayout={recordY('philosophy')}>
          <ScrollReveal
            scrollY={scrollY}
            anchorY={sectionY.philosophy ?? heroHeight + 900}
            viewportHeight={height}
            style={styles.philosophySection}
          >
            <Eyebrow>DESIGN PHILOSOPHY</Eyebrow>
            <Text style={styles.philosophyStatement}>
              ARCHITECTURE SHOULD DO MORE THAN FRAME A VIEW — IT SHOULD QUIET THE ROOM.
            </Text>
            <View style={[isWide && styles.splitRow]}>
              <View style={isWide && styles.splitCol}>
                <Text style={styles.philosophyHeading}>
                  Design is not{'\n'}just seen. It is{'\n'}
                  <Text style={styles.italicGold}>experienced.</Text>
                </Text>
                <Text style={styles.philosophyCopy}>
                  We reject fleeting decor cycles in favor of honest proportions, tactile surfaces, and
                  long-term livability.
                </Text>
                {/* //////////////////// */}
                <Pressable onPress={openExplore}>
                  <Text style={styles.goldTextLink}>EXPLORE OUR APPROACH ↗</Text>
                </Pressable>
              </View>
              <View style={isWide && styles.splitCol}>
                <HoverMediaFrame uri={photos.philosophy} height={cinematicHeight * 0.85} />
              </View>
            </View>
          </ScrollReveal>
        </View>

        {/* 5. DESIGN PROCESS */}
        <View onLayout={recordY('process')}>
          <ScrollReveal
            scrollY={scrollY}
            anchorY={sectionY.process ?? heroHeight + 1650}
            viewportHeight={height}
            style={styles.processSection}
          >
            <Eyebrow>DESIGN PROCESS</Eyebrow>
            <SectionHeading first="From vision" second="to reality." />
            <View style={styles.processList}>
              {processSteps.map(([num, title, desc]) => (
                <View key={num} style={styles.processRow}>
                  <Text style={styles.processNumber}>{num}</Text>
                  <View style={styles.processDetail}>
                    <Text style={styles.processTitle}>{title}</Text>
                    <Text style={styles.processDescription}>{desc}</Text>
                  </View>
                  <Text style={styles.processArrow}>↗</Text>
                </View>
              ))}
            </View>
          </ScrollReveal>
        </View>

        {/* 6. FEATURED SPACES */}
        <View onLayout={recordY('spaces')}>
          <ScrollReveal
            scrollY={scrollY}
            anchorY={sectionY.spaces ?? heroHeight + 2350}
            viewportHeight={height}
            style={styles.spacesSection}
          >
            <Eyebrow>FEATURED SPACES</Eyebrow>
            <SectionHeading first="Spaces made" second="for living." />
            <View style={[styles.gridWrap, isTablet && styles.gridTwoCol]}>
              {spaces.map((item, idx) => (
  <View key={item._id} style={isTablet ? styles.gridHalf : styles.gridFull}>
    <HoverMediaFrame
      uri={item.images?.[0] || photos.residential}
      height={idx % 2 === 0 ? cinematicHeight * 0.72 : cinematicHeight * 0.62}
      onPress={() => router.push('/spaces' as never)}
    >
      <View style={styles.imageShade} />
      <View style={styles.spaceOverlay}>
        <Text style={styles.micro}>
          {String(idx + 1).padStart(2, '0')} / {item.category?.toUpperCase() || 'SPACE'}
        </Text>
        <Text style={styles.spaceTitle}>{item.name}</Text>
      </View>
    </HoverMediaFrame>
  </View>
))}
            </View>
          </ScrollReveal>
        </View>

        {/* 7. SELECTED PROJECTS / PORTFOLIO */}
        <View onLayout={recordY('projects')}>
          <ScrollReveal
            scrollY={scrollY}
            anchorY={sectionY.projects ?? heroHeight + 3150}
            viewportHeight={height}
            style={styles.projectsSection}
          >
            <Eyebrow>SELECTED PROJECTS</Eyebrow>
            <SectionHeading first="Curated" second="Portfolio." />
            {projects.length === 0 ? (
              <Text style={styles.emptyText}>Live portfolio entries sync automatically from AVAN API.</Text>
            ) : (
              projects.map((item) => (
                <Pressable key={item._id} onPress={openExplore} style={styles.projectCard}>
                  <HoverMediaFrame uri={item.image || photos.hero} height={cinematicHeight * 0.68} />
                  <View style={styles.projectMeta}>
                    <View style={styles.flexOne}>
                      <Text style={styles.projectTitle}>{item.title}</Text>
                      <Text style={styles.projectSub}>
                        {[item.category, item.location].filter(Boolean).join('  /  ').toUpperCase()}
                      </Text>
                    </View>
                    <Text style={styles.projectArrow}>↗</Text>
                  </View>
                </Pressable>
              ))
            )}
            <GoldButton title="VIEW ALL PROJECTS" onPress={openExplore} />
          </ScrollReveal>
        </View>

        {/* 8. SERVICES */}
        <View onLayout={recordY('services')}>
          <ScrollReveal
            scrollY={scrollY}
            anchorY={sectionY.services ?? heroHeight + 3800}
            viewportHeight={height}
            style={styles.servicesSection}
          >
            <View style={styles.sectionPad}>
              <Eyebrow>SERVICES</Eyebrow>
              <SectionHeading first="Disciplines" second="in harmony." />
            </View>
            {displayServices.map((item, index) => (
              <View
                key={item._id}
                style={[styles.serviceRow, index % 2 === 1 && isWide && styles.serviceOffset]}
              >
                <ImageBackground
                  source={{
                    uri:
                      item.image ||
                      [photos.residential, photos.commercial, photos.bespoke][index % 3],
                  }}
                  style={[styles.serviceCard, { height: cinematicHeight * 0.72 }]}
                  imageStyle={styles.cardImg}
                >
                  <View style={styles.imageShade} />
                  <View style={styles.cardTop}>
                    <Text style={styles.micro}>
                      {String(index + 1).padStart(2, '0')} / {String(displayServices.length).padStart(2, '0')}
                    </Text>
                    <Text style={styles.micro}>↗</Text>
                  </View>
                  <View>
                    <Text style={styles.cardEyebrow}>DISCIPLINE</Text>
                    <Text style={styles.serviceTitle}>{item.title}</Text>
                    {!!item.description && (
                      <Text style={styles.serviceDesc} numberOfLines={2}>
                        {item.description}
                      </Text>
                    )}
                    {/* ........ */}
                    <Pressable onPress={openContact}>
                      <Text style={styles.cardLink}>INQUIRE ABOUT SERVICE ↗</Text>
                    </Pressable>
                  </View>
                </ImageBackground>
              </View>
            ))}
          </ScrollReveal>
        </View>

        {/* 9. MATERIALS & DESIGN DETAILS */}
        <View style={styles.materialsSection}>
          <Eyebrow>MATERIALS & DETAILS</Eyebrow>
          <SectionHeading first="Tactile" second="library." />
          <View style={[isWide && styles.splitRow]}>
            <View style={isWide && styles.splitCol}>
              <HoverMediaFrame uri={photos.materials} height={cinematicHeight * 0.72} />
            </View>
            <View style={[styles.swatchList, isWide && styles.splitCol]}>
              {materialSwatches.map((swatch) => (
                <View key={swatch.code} style={styles.swatchRow}>
                  <Text style={styles.swatchCode}>{swatch.code}</Text>
                  <View style={styles.flexOne}>
                    <Text style={styles.swatchName}>{swatch.name}</Text>
                    <Text style={styles.swatchNote}>{swatch.note}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* 10. STUDIO HIGHLIGHTS */}
        <View style={styles.highlightsSection}>
          {studioHighlights.map((item) => (
            <View key={item.label} style={styles.highlightItem}>
              <Text style={styles.highlightMetric}>{item.metric}</Text>
              <Text style={styles.highlightLabel}>{item.label.toUpperCase()}</Text>
            </View>
          ))}
        </View>

        {/* 11. TESTIMONIALS */}
        <View style={styles.testimonialsSection}>
          <Eyebrow>CLIENT PERSPECTIVES</Eyebrow>
          <View style={[styles.gridWrap, isTablet && styles.gridTwoCol]}>
            {testimonials.map((t) => (
              <View key={t.author} style={[styles.quoteCard, isTablet && styles.gridHalf]}>
                <Text style={styles.quoteText}>“{t.quote}”</Text>
                <Text style={styles.quoteAuthor}>{t.author}</Text>
                <Text style={styles.quoteProject}>{t.project.toUpperCase()}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 12. JOURNAL / INSIGHTS */}
        <View style={styles.journalSection}>
          <Eyebrow>JOURNAL & INSIGHTS</Eyebrow>
          <SectionHeading first="Notes from" second="the studio." />
          <View style={[isWide && styles.splitRow]}>
            <View style={isWide && styles.splitCol}>
              <HoverMediaFrame uri={photos.journal} height={cinematicHeight * 0.62} onPress={openExplore} />
            </View>
            <View style={[styles.journalList, isWide && styles.splitCol]}>
              {journalNotes.map((note) => (
                <Pressable key={note.title} onPress={openExplore} style={styles.journalRow}>
                  <Text style={styles.journalMeta}>
                    {note.tag}  ·  {note.readTime}
                  </Text>
                  <Text style={styles.journalTitle}>{note.title}</Text>
                  <Text style={styles.goldTextLink}>READ ESSAY ↗</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* 13. CONSULTATION CTA */}
        <ImageBackground source={{ uri: photos.home }} style={[styles.finalCta, { minHeight: cinematicHeight }]}>
          <View style={styles.finalShade} />
          <View style={styles.finalContent}>
            <Eyebrow>PRIVATE CONSULTATION</Eyebrow>
            <Text style={styles.finalHeading}>
              Your vision.{'\n'}Our <Text style={styles.italicGold}>craft.</Text>
            </Text>
            <Text style={styles.finalDesc}>
              Schedule a private briefing to discuss architecture, timelines, and bespoke scopes.
            </Text>
            <GoldButton title="BOOK A CONSULTATION" onPress={openContact} />
          </View>
        </ImageBackground>

        {/* 14. FOOTER */}
        <View style={styles.footer}>
          <View style={[isWide && styles.footerCols]}>
            <View style={styles.footerBrand}>
              <Text style={styles.footerLogo}>AVAN.</Text>
              <Text style={styles.footerTagline}>
                Thoughtfully designed spaces.{'\n'}Meaningful living.
              </Text>
            </View>
            <View>
              <Eyebrow>EXPLORE</Eyebrow>
              {menuItems.map((item) => (
                <Pressable
                  key={item.title}
                  onPress={() => (item.path === '/' ? router.replace('/') : router.push(item.path as never))}
                >
                  <Text style={styles.footerLink}>{item.title}</Text>
                </Pressable>
              ))}
            </View>
            <View>
              <Eyebrow>CONTACT</Eyebrow>
              <Pressable onPress={() => Linking.openURL('https://wa.me/919351290213')}>
                <Text style={styles.footerLink}>WhatsApp: +91 93512 90213 ↗</Text>
              </Pressable>
              <Text style={styles.footerSmall}>Monday – Saturday · 10:00 – 19:00</Text>
              <Pressable onPress={openContact} style={styles.footerOutlineBtn}>
                <Text style={styles.footerOutlineText}>START A PROJECT ↗</Text>
              </Pressable>
            </View>
          </View>
          <View style={styles.footerDivider} />
          <Text style={styles.footerCopy}>© 2026 AVAN. All rights reserved.</Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const serifFont = Platform.OS === 'web' ? 'Georgia' : 'serif';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },
  flexOne: { flex: 1 },
  fillAbs: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  nav: {
    minHeight: 76,
    paddingHorizontal: 28,
    paddingVertical: 14,
    backgroundColor: BG,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    zIndex: 10,
  },
  navLinks: { flexDirection: 'row', gap: 28, alignItems: 'center' },
  navLinkText: { color: '#D8D0C5', fontSize: 10, letterSpacing: 2 },
  logo: { color: WHITE, fontSize: 28, letterSpacing: 5, fontFamily: serifFont },
  logoCaption: { color: GOLD, fontSize: 7, letterSpacing: 2.2, marginTop: 2 },
  menuButton: { borderWidth: 1, borderColor: GOLD, paddingHorizontal: 16, paddingVertical: 11 },
  menuButtonText: { color: GOLD, fontSize: 9, letterSpacing: 1.8 },
  menuBars: { fontSize: 12 },
  hero: { width: '100%', paddingHorizontal: 28, paddingVertical: 28, justifyContent: 'space-between', overflow: 'hidden', backgroundColor: '#191714' },
  heroShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.5)' },
  heroMeta: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  micro: { color: '#E8E0D4', fontSize: 8, letterSpacing: 1.8 },
  heroContent: { maxWidth: 640, paddingVertical: 32 },
  heroContentWide: { paddingLeft: 48 },
  eyebrow: { color: GOLD, fontSize: 9, letterSpacing: 2.6, marginBottom: 18 },
  heroTitle: { color: WHITE, fontSize: 46, lineHeight: 55, fontFamily: serifFont, fontWeight: '300' },
  heroTitleWide: { fontSize: 70, lineHeight: 80, maxWidth: 780 },
  italicGold: { color: GOLD, fontStyle: 'italic', fontFamily: serifFont },
  goldRule: { width: 58, height: 1, backgroundColor: GOLD, marginVertical: 22 },
  heroDescription: { color: '#D5CEC3', fontSize: 14, lineHeight: 24, maxWidth: 440 },
  heroActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 24, marginTop: 22 },
  goldButton: { backgroundColor: GOLD, paddingHorizontal: 22, paddingVertical: 16 },
  goldButtonHover: { backgroundColor: '#D5B98E' },
  goldButtonText: { color: '#15120E', fontSize: 9, fontWeight: '600', letterSpacing: 1.6 },
  arrow: { fontSize: 12 },
  textLinkButton: { paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: GOLD },
  textLink: { color: WHITE, fontSize: 9, letterSpacing: 1.8 },
  heroFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroIndex: { color: GOLD, fontSize: 10, letterSpacing: 2.2 },
  introSection: { paddingHorizontal: 28, paddingVertical: 92, backgroundColor: BG },
  sectionHeading: { color: WHITE, fontSize: 44, lineHeight: 52, fontFamily: serifFont, fontWeight: '300', marginBottom: 20 },
  bodyCopy: { color: MUTED, fontSize: 14, lineHeight: 24, maxWidth: 540, marginBottom: 26 },
  modeTabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: HAIRLINE, marginBottom: 24 },
  modeTab: { paddingVertical: 14, paddingHorizontal: 18, marginRight: 16 },
  modeTabActive: { borderBottomWidth: 2, borderBottomColor: GOLD },
  modeTabText: { color: MUTED, fontSize: 9, letterSpacing: 1.8 },
  modeTabTextActive: { color: GOLD },
  dayFrame: { width: '100%', overflow: 'hidden', backgroundColor: PANEL },
  imageShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.28)' },
  imageCaptionRow: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(0,0,0,0.38)', flexDirection: 'row', justifyContent: 'space-between' },
  imageCaption: { color: WHITE, fontSize: 10, letterSpacing: 2.2 },
  philosophySection: { backgroundColor: ELEVATED, paddingHorizontal: 28, paddingVertical: 92 },
  philosophyStatement: { color: MUTED, fontSize: 10, letterSpacing: 1.8, lineHeight: 20, marginBottom: 32, maxWidth: 540 },
  philosophyHeading: { color: WHITE, fontSize: 42, lineHeight: 52, fontFamily: serifFont, marginBottom: 20 },
  philosophyCopy: { color: '#C5BDB2', fontSize: 14, lineHeight: 24, marginBottom: 18, maxWidth: 480 },
  goldTextLink: { color: GOLD, fontSize: 9, letterSpacing: 1.8, marginTop: 10 },
  splitRow: { flexDirection: 'row', gap: 36, alignItems: 'center' },
  splitCol: { flex: 1 },
  processSection: { paddingHorizontal: 28, paddingVertical: 92, backgroundColor: BG },
  processList: { marginTop: 20 },
  processRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 24, borderTopWidth: 1, borderTopColor: HAIRLINE },
  processNumber: { color: GOLD, fontSize: 10, width: 44, paddingTop: 5 },
  processDetail: { flex: 1, paddingRight: 16 },
  processTitle: { color: WHITE, fontSize: 21, fontFamily: serifFont, marginBottom: 6 },
  processDescription: { color: MUTED, fontSize: 13, lineHeight: 21 },
  processArrow: { color: GOLD, fontSize: 18 },
  spacesSection: { paddingHorizontal: 28, paddingVertical: 92, backgroundColor: PANEL },
  gridWrap: { gap: 20, marginTop: 16 },
  gridTwoCol: { flexDirection: 'row', flexWrap: 'wrap' },
  gridFull: { width: '100%' },
  gridHalf: { width: '48.8%' },
  spaceOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24 },
  spaceTitle: { color: WHITE, fontSize: 32, fontFamily: serifFont, marginTop: 6 },
  projectsSection: { paddingHorizontal: 28, paddingVertical: 92, backgroundColor: BG },
  projectCard: { marginBottom: 32 },
  projectMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: HAIRLINE },
  projectTitle: { color: WHITE, fontSize: 22, fontFamily: serifFont, marginBottom: 5 },
  projectSub: { color: MUTED, fontSize: 9, letterSpacing: 1.5 },
  projectArrow: { color: GOLD, fontSize: 20 },
  emptyText: { color: MUTED, fontSize: 13, marginBottom: 24 },
  servicesSection: { paddingVertical: 92, backgroundColor: ELEVATED },
  sectionPad: { paddingHorizontal: 28, marginBottom: 28 },
  serviceRow: { paddingHorizontal: 20, marginBottom: 20 },
  serviceOffset: { paddingLeft: 64 },
  serviceCard: { width: '100%', justifyContent: 'space-between', padding: 26, overflow: 'hidden' },
  cardImg: { borderRadius: 2 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between' },
  cardEyebrow: { color: GOLD, fontSize: 9, letterSpacing: 2.2, marginBottom: 8 },
  serviceTitle: { color: WHITE, fontSize: 36, lineHeight: 44, fontFamily: serifFont },
  serviceDesc: { color: '#D8D0C5', fontSize: 13, lineHeight: 21, maxWidth: 420, marginTop: 8 },
  cardLink: { color: GOLD, fontSize: 9, letterSpacing: 1.8, marginTop: 14 },
  materialsSection: { paddingHorizontal: 28, paddingVertical: 92, backgroundColor: BG },
  swatchList: { gap: 18, marginTop: 16 },
  swatchRow: { flexDirection: 'row', gap: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: HAIRLINE },
  swatchCode: { color: GOLD, fontSize: 10, width: 42, paddingTop: 3 },
  swatchName: { color: WHITE, fontSize: 18, fontFamily: serifFont, marginBottom: 4 },
  swatchNote: { color: MUTED, fontSize: 12, lineHeight: 19 },
  highlightsSection: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingHorizontal: 28, paddingVertical: 64, backgroundColor: PANEL, borderTopWidth: 1, borderBottomWidth: 1, borderColor: HAIRLINE, gap: 28 },
  highlightItem: { alignItems: 'center', minWidth: 160 },
  highlightMetric: { color: GOLD, fontSize: 44, fontFamily: serifFont, marginBottom: 6 },
  highlightLabel: { color: MUTED, fontSize: 9, letterSpacing: 2 },
  testimonialsSection: { paddingHorizontal: 28, paddingVertical: 84, backgroundColor: BG },
  quoteCard: { backgroundColor: PANEL, borderWidth: 1, borderColor: HAIRLINE, padding: 28 },
  quoteText: { color: WHITE, fontSize: 18, lineHeight: 29, fontFamily: serifFont, fontStyle: 'italic', marginBottom: 16 },
  quoteAuthor: { color: GOLD, fontSize: 12, letterSpacing: 1 },
  quoteProject: { color: MUTED, fontSize: 8, letterSpacing: 1.8, marginTop: 4 },
  journalSection: { paddingHorizontal: 28, paddingVertical: 92, backgroundColor: ELEVATED },
  journalList: { gap: 24, marginTop: 16 },
  journalRow: { paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: HAIRLINE },
  journalMeta: { color: MUTED, fontSize: 9, letterSpacing: 1.6, marginBottom: 6 },
  journalTitle: { color: WHITE, fontSize: 21, lineHeight: 29, fontFamily: serifFont },
  finalCta: { width: '100%', paddingHorizontal: 28, paddingVertical: 84, justifyContent: 'center' },
  finalShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.62)' },
  finalContent: { maxWidth: 540 },
  finalHeading: { color: WHITE, fontSize: 54, lineHeight: 62, fontFamily: serifFont, marginBottom: 16 },
  finalDesc: { color: '#D8D0C5', fontSize: 14, lineHeight: 23, maxWidth: 420, marginBottom: 10 },
  footer: { backgroundColor: '#070605', paddingHorizontal: 28, paddingTop: 64, paddingBottom: 40 },
  footerCols: { flexDirection: 'row', justifyContent: 'space-between', gap: 36, flexWrap: 'wrap' },
  footerBrand: { maxWidth: 280 },
  footerLogo: { color: WHITE, fontSize: 42, letterSpacing: 6, fontFamily: serifFont, marginBottom: 12 },
  footerTagline: { color: MUTED, fontSize: 13, lineHeight: 22 },
  footerLink: { color: '#D8D0C5', fontSize: 13, marginBottom: 12 },
  footerSmall: { color: MUTED, fontSize: 11, marginBottom: 18 },
  footerOutlineBtn: { alignSelf: 'flex-start', borderWidth: 1, borderColor: GOLD, paddingHorizontal: 18, paddingVertical: 13 },
  footerOutlineText: { color: GOLD, fontSize: 9, letterSpacing: 1.6 },
  footerDivider: { height: 1, backgroundColor: HAIRLINE, marginVertical: 32 },
  footerCopy: { color: '#7D756B', fontSize: 9, letterSpacing: 1 },
  menuOverlay: { flex: 1, backgroundColor: BG, paddingHorizontal: 28, paddingTop: 48, paddingBottom: 32, justifyContent: 'center' },
  menuTop: { position: 'absolute', top: 26, left: 28, right: 28, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  menuClose: { color: GOLD, fontSize: 10, letterSpacing: 2.2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: HAIRLINE, paddingVertical: 22 },
  menuNumber: { color: GOLD, fontSize: 10, width: 44 },
  menuTitle: { color: WHITE, fontSize: 32, fontFamily: serifFont, flex: 1 },
  menuArrow: { color: GOLD, fontSize: 20 },
  menuBottom: { position: 'absolute', left: 28, right: 28, bottom: 28, flexDirection: 'row', justifyContent: 'space-between' },
});
