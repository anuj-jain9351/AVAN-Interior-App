
import React, { useState, useEffect } from 'react';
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

type PortfolioProject = {
  _id: string;
  title: string;
  category: string;
  location?: string;
  description?: string;
  image?: string;
  status: string;
};

const PORTFOLIO_API_URL = 'https://avan-interior-backend.onrender.com/api/portfolio';

const fallbackImage =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85';

export default function PortfolioScreen() {
  const router = useRouter();

  const [projects, setProjects] = useState<PortfolioProject[]>([]);
const [loadingProjects, setLoadingProjects] = useState(true);

useEffect(() => {
  const fetchProjects = async () => {
    try {
      const response = await fetch(PORTFOLIO_API_URL);
      const result = await response.json();

      if (result.success && Array.isArray(result.data)) {
        setProjects(
          result.data.filter(
            (project: PortfolioProject) =>
              project.status !== 'Inactive'
          )
        );
      }
    } catch (error) {
      console.log('Portfolio API Error:', error);
    } finally {
      setLoadingProjects(false);
    }
  };

  fetchProjects();
}, []);
  const { width } = useWindowDimensions();
  const isWide = width > 760;

  const [activeFilter, setActiveFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (path: string) => {
    setMenuOpen(false);
    router.push(path as any);
  };

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/919351290213');
  };

const filters = [
  'All',
  ...Array.from(
    new Set(projects.map((project) => project.category).filter(Boolean))
  ),
];

const visibleProjects =
  activeFilter === 'All'
    ? projects
    : projects.filter(
        (project) => project.category === activeFilter
      );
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
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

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

        {/* HERO */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
          }}
          style={[styles.hero, !isWide && styles.mobileHero]}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay} />

          <View style={styles.heroContent}>
            <Text style={styles.eyebrow}>
              — A COLLECTION OF OUR WORK
            </Text>

            <Text
              style={[
                styles.heroTitle,
                !isWide && styles.mobileHeroTitle,
              ]}
            >
              Spaces with{'\n'}
              <Text style={styles.italic}>a story.</Text>
            </Text>

            <Text style={styles.heroDescription}>
              A thoughtful collection of interior concepts,
              timeless materials and spaces designed to inspire.
            </Text>

            <Pressable
              style={styles.heroLink}
              onPress={() => setActiveFilter('All')}
            >
              <Text style={styles.heroLinkText}>EXPLORE OUR PROJECTS</Text>
              <View style={styles.heroLine} />
              <Text style={styles.heroArrow}>↓</Text>
            </Pressable>
          </View>

          <View style={styles.heroBottom}>
<Text style={styles.heroBottomText}>
  {String(projects.length).padStart(2, '0')} PROJECTS
</Text>
            <Text style={styles.heroBottomText}>SELECTED WORKS</Text>
            <Text style={styles.heroBottomText}>JAIPUR · INDIA</Text>
          </View>
        </ImageBackground>

        {/* INTRODUCTION */}
        <View style={[styles.intro, !isWide && styles.mobileSection]}>
          <View style={styles.introTop}>
            <Text style={styles.sectionLabel}>01 / OUR PORTFOLIO</Text>
            <Text style={styles.sectionNote}>DESIGNED WITH INTENTION</Text>
          </View>

          <View style={[styles.introContent, !isWide && styles.vertical]}>
            <Text style={styles.introTitle}>
              Every space{'\n'}has a{' '}
              <Text style={styles.italic}>story.</Text>
            </Text>

            <View style={styles.introDescription}>
              <Text style={styles.bodyText}>
                We believe that great design goes beyond appearance.
                It creates a feeling, defines an experience and gives
                every space its own identity.
              </Text>
              <Text style={styles.bodyText}>
                Explore a selection of interior concepts that reflect
                our approach to thoughtful design and meaningful living.
              </Text>
            </View>
          </View>
        </View>

        {/* PROJECTS */}
        <View style={styles.projects}>
          <View style={[styles.projectsHeading, !isWide && styles.vertical]}>
            <View>
              <Text style={styles.sectionLabel}>02 / SELECTED WORK</Text>
              <Text style={styles.projectsTitle}>
                Our <Text style={styles.italic}>Projects.</Text>
              </Text>
            </View>

            <Text style={styles.projectsSubtitle}>
              A closer look at spaces shaped by detail,
              material and purpose.
            </Text>
          </View>

          {/* FILTERS */}
          <View style={styles.filters}>
            {filters.map((filter) => {
              const selected = activeFilter === filter;

              return (
                <Pressable
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  style={[
                    styles.filterButton,
                    selected && styles.activeFilter,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      selected && styles.activeFilterText,
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* PROJECT GRID */}
<View style={styles.projectGrid}>
  {visibleProjects.map((project, index) => (
    <View
      key={project._id}
      style={[
        styles.projectCard,
        { width: isWide ? '48.5%' : '100%' },
      ]}
    >
<View style={styles.projectImageWrap}>
  <Image
    source={{
      uri: project.image?.trim() || fallbackImage,
    }}
    style={styles.projectImage}
    resizeMode="cover"
  />

  <View style={styles.projectNumber}>
    <Text style={styles.projectNumberText}>
      {String(index + 1).padStart(2, '0')}
    </Text>
  </View>
</View>

      <View style={styles.projectInfo}>
      <View style={styles.projectText}>
  <Text style={styles.projectCategory}>
    {project.category?.toUpperCase() || 'INTERIOR DESIGN'}
  </Text>

  <Text style={styles.projectName}>
    {project.title || 'Untitled Project'}
  </Text>

  <Text style={styles.projectLocation}>
    {project.location?.trim() ||
      project.description?.trim() ||
      'Jaipur, India'}
  </Text>
</View>

        <Text style={styles.projectArrow}>↗</Text>
      </View>
    </View>
  ))}
</View>

{loadingProjects && (
  <Text style={styles.emptyText}>
    Loading projects...
  </Text>
)}

{!loadingProjects && visibleProjects.length === 0 && (
  <Text style={styles.emptyText}>
    {projects.length === 0
      ? 'No projects available yet. Please check back soon.'
      : 'No projects found in this category.'}
  </Text>
)}



        </View>

        {/* PHILOSOPHY */}
        <View style={styles.philosophy}>
          <Text style={styles.sectionLabel}>03 / OUR APPROACH</Text>
          <Text style={styles.philosophyTitle}>
            Thoughtful by{'\n'}
            <Text style={styles.italic}>design.</Text>
          </Text>
          <Text style={styles.philosophyText}>
            We believe the finest spaces are created when every
            element has a purpose. From the first idea to the
            smallest detail, our focus remains on balance,
            character and timeless design.
          </Text>
          <Text style={styles.signature}>AVAN STUDIO</Text>
        </View>

        {/* CTA */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
          }}
          style={styles.cta}
          imageStyle={styles.ctaImage}
        >
          <View style={styles.ctaOverlay} />

          <View style={styles.ctaContent}>
            <Text style={styles.sectionLabel}>
              HAVE A PROJECT IN MIND?
            </Text>

            <Text style={styles.ctaTitle}>
              Let's create{'\n'}
              <Text style={styles.italic}>something timeless.</Text>
            </Text>

            <Pressable
              style={styles.ctaButton}
              onPress={() => goTo('/contact')}
            >
              <Text style={styles.ctaButtonText}>
                START YOUR PROJECT ↗
              </Text>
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
                <Text style={styles.footerButtonText}>
                  START A PROJECT ↗
                </Text>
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

  // HEADER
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
    letterSpacing: 1.2,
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

  // HERO
  hero: {
    height: 490,
    justifyContent: 'center',
    backgroundColor: '#292722',
    overflow: 'hidden',
  },
  mobileHero: {
    height: 520,
  },
  heroImage: {
    opacity: 0.85,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8,8,7,0.52)',
  },
  heroContent: {
    paddingHorizontal: '9%',
    maxWidth: 850,
    paddingTop: 45,
    paddingBottom: 65,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2.5,
    marginBottom: 22,
  },
  heroTitle: {
    color: WHITE,
    fontSize: 72,
    lineHeight: 82,
    fontFamily: 'serif',
  },
  mobileHeroTitle: {
    fontSize: 49,
    lineHeight: 58,
  },
  italic: {
    color: GOLD,
    fontStyle: 'italic',
  },
  heroDescription: {
    color: '#E0DCD4',
    fontSize: 14,
    lineHeight: 25,
    maxWidth: 430,
    marginTop: 20,
  },
  heroLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginTop: 32,
    alignSelf: 'flex-start',
  },
  heroLinkText: {
    color: WHITE,
    fontSize: 9,
    letterSpacing: 1.3,
  },
  heroLine: {
    width: 35,
    height: 1,
    backgroundColor: GOLD,
  },
  heroArrow: {
    color: GOLD,
    fontSize: 18,
  },
  heroBottom: {
    position: 'absolute',
    bottom: 22,
    left: '6%',
    right: '6%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
  },
  heroBottomText: {
    color: '#E5DED3',
    fontSize: 8,
    letterSpacing: 1,
  },

  // INTRO
  intro: {
    paddingHorizontal: '8%',
    paddingVertical: 90,
    backgroundColor: BG,
  },
  mobileSection: {
    paddingHorizontal: '7%',
    paddingVertical: 70,
  },
  introTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 48,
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
  introContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 45,
  },
  vertical: {
    flexDirection: 'column',
  },
  introTitle: {
    flex: 1,
    color: WHITE,
    fontSize: 48,
    lineHeight: 59,
    fontFamily: 'serif',
  },
  introDescription: {
    flex: 0.9,
    gap: 18,
  },
  bodyText: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 25,
  },

  // PROJECTS
  projects: {
    backgroundColor: '#171714',
    paddingHorizontal: '8%',
    paddingVertical: 90,
  },
  projectsHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 25,
    marginBottom: 42,
  },
  projectsTitle: {
    color: WHITE,
    fontSize: 51,
    fontFamily: 'serif',
    marginTop: 12,
  },
  projectsSubtitle: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
    maxWidth: 280,
    marginBottom: 5,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingBottom: 24,
    marginBottom: 38,
    borderBottomWidth: 1,
    borderBottomColor: '#39362F',
  },
  filterButton: {
    borderWidth: 1,
    borderColor: '#514A3F',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  activeFilter: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },
  filterText: {
    color: '#D0C9BD',
    fontSize: 11,
  },
  activeFilterText: {
    color: '#171714',
  },
  projectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 42,
  },
  projectCard: {
    minWidth: 0,
  },
  projectImageWrap: {
    height: 340,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#292722',
  },
  projectImage: {
    width: '100%',
    height: '100%',
  },
  projectNumber: {
    position: 'absolute',
    top: 15,
    left: 15,
    paddingVertical: 7,
    paddingHorizontal: 11,
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  projectNumberText: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  projectInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 17,
    gap: 10,
  },
  projectText: {
    flex: 1,
  },
  projectCategory: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  projectName: {
    color: WHITE,
    fontSize: 23,
    fontFamily: 'serif',
    marginTop: 8,
  },
  projectLocation: {
    color: MUTED,
    fontSize: 11,
    marginTop: 6,
  },
  projectArrow: {
    color: GOLD,
    fontSize: 23,
  },
  emptyText: {
    color: MUTED,
    fontSize: 14,
    paddingVertical: 30,
  },
  projectDisclaimer: {
    color: '#817B72',
    fontSize: 8,
    letterSpacing: 1,
    lineHeight: 16,
    marginTop: 42,
  },

  // PHILOSOPHY
  philosophy: {
    backgroundColor: BG,
    paddingHorizontal: '9%',
    paddingVertical: 90,
  },
  philosophyTitle: {
    color: WHITE,
    fontSize: 58,
    lineHeight: 70,
    fontFamily: 'serif',
    marginTop: 24,
  },
  philosophyText: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 26,
    maxWidth: 520,
    marginTop: 22,
  },
  signature: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 35,
  },

  // CTA
  cta: {
    height: 400,
    justifyContent: 'center',
    backgroundColor: '#292722',
  },
  ctaImage: {
    opacity: 0.72,
  },
  ctaOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8,8,7,0.55)',
  },
  ctaContent: {
    paddingHorizontal: '8%',
    paddingVertical: 65,
  },
  ctaTitle: {
    color: WHITE,
    fontSize: 53,
    lineHeight: 64,
    fontFamily: 'serif',
    marginTop: 23,
    marginBottom: 30,
  },
  ctaButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
  },
  ctaButtonText: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 1.3,
  },

  // FOOTER
  footer: {
    backgroundColor: '#090909',
    paddingHorizontal: '8%',
    paddingTop: 65,
    paddingBottom: 25,
  },
  footerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 30,
    paddingBottom: 55,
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
    marginBottom: 7,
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
