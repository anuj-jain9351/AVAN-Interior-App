
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

const API_URL =
  'https://avan-interior-backend.onrender.com/api/space-hero';

const BG = '#090909';
const CARD = '#151515';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EB';
const MUTED = '#99918A';

type HeroData = {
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
};

const defaultHero: HeroData = {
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
};

export default function AdminSpaceHeroScreen() {
  const router = useRouter();

  const [hero, setHero] = useState<HeroData>(defaultHero);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const updateField = (key: keyof HeroData, value: string) => {
    setHero(prev => ({
      ...prev,
      [key]: key === 'overlayOpacity' ? Number(value) : value,
    }));
  };

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (response.ok && result.data) {
          setHero({
            ...defaultHero,
            ...result.data,
          });
        } else {
          Alert.alert('Error', result.message || 'Could not load Hero content.');
        }
      } catch (error) {
        Alert.alert('Error', 'Unable to connect to the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchHero();
  }, []);

  const saveHero = async () => {
    setSaving(true);

    try {
      const token =
        typeof localStorage !== 'undefined'
          ? localStorage.getItem('token')
          : null;

      if (!token) {
        Alert.alert(
          'Login required',
          'Admin login token nahi mila. Please login again.'
        );
        return;
      }

      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(hero),
      });

      const result = await response.json();

      if (response.ok) {
        setHero({
          ...defaultHero,
          ...result.data,
        });
        Alert.alert('Success', 'Spaces Hero updated successfully.');
      } else {
        Alert.alert('Update failed', result.message || 'Something went wrong.');
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to save Hero content.');
    } finally {
      setSaving(false);
    }
  };

  const Field = ({
    label,
    value,
    field,
    multiline = false,
  }: {
    label: string;
    value: string;
    field: keyof HeroData;
    multiline?: boolean;
  }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={text => updateField(field, text)}
        placeholder={`Enter ${label}`}
        placeholderTextColor="#68635D"
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[styles.input, multiline && styles.textarea]}
      />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={GOLD} />
        <Text style={styles.loadingText}>Loading Spaces Hero...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>← BACK</Text>
        </Pressable>

        <Text style={styles.brand}>AVAN.</Text>
        <Text style={styles.adminLabel}>ADMIN PANEL</Text>
      </View>

      <Text style={styles.pageLabel}>WEBSITE CONTROL</Text>
      <Text style={styles.pageTitle}>Spaces Hero CMS</Text>
      <Text style={styles.subtitle}>
        Manage every visible element of the Spaces page hero section.
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>01 — HERO BACKGROUND</Text>

        <Field
          label="Background Image URL"
          value={hero.backgroundImage}
          field="backgroundImage"
        />

        <Field
          label="Overlay Opacity (0 to 1)"
          value={String(hero.overlayOpacity)}
          field="overlayOpacity"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>02 — HERO CONTENT</Text>

        <Field label="Eyebrow Text" value={hero.eyebrow} field="eyebrow" />

        <Field label="Main Heading" value={hero.heading} field="heading" />

        <Field
          label="Highlighted Heading"
          value={hero.highlightedHeading}
          field="highlightedHeading"
        />

        <Field
          label="Description"
          value={hero.description}
          field="description"
          multiline
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>03 — HERO BUTTON</Text>

        <Field
          label="Button Text"
          value={hero.buttonText}
          field="buttonText"
        />

        <Field
          label="Button Action (scroll / contact / URL)"
          value={hero.buttonAction}
          field="buttonAction"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>04 — BOTTOM INFORMATION</Text>

        <Field
          label="Bottom Left Text"
          value={hero.bottomLeftText}
          field="bottomLeftText"
        />

        <Field
          label="Bottom Center Text"
          value={hero.bottomCenterText}
          field="bottomCenterText"
        />

        <Field
          label="Bottom Right Text"
          value={hero.bottomRightText}
          field="bottomRightText"
        />
      </View>

      <Pressable
        style={[styles.saveButton, saving && styles.disabledButton]}
        onPress={saveHero}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color={BG} />
        ) : (
          <Text style={styles.saveText}>SAVE SPACES HERO</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  content: {
    padding: 24,
    paddingBottom: 60,
    maxWidth: 900,
    width: '100%',
    alignSelf: 'center',
  },
  loader: {
    flex: 1,
    backgroundColor: BG,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: MUTED,
    marginTop: 12,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#292621',
    paddingBottom: 22,
    marginBottom: 35,
  },
  backText: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 24,
  },
  brand: {
    color: WHITE,
    fontSize: 28,
    letterSpacing: 5,
    fontWeight: '300',
  },
  adminLabel: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 8,
  },
  pageLabel: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginBottom: 12,
  },
  pageTitle: {
    color: WHITE,
    fontSize: 30,
    marginBottom: 10,
  },
  subtitle: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 21,
    marginBottom: 30,
  },
  section: {
    backgroundColor: CARD,
    padding: 22,
    borderWidth: 1,
    borderColor: '#292621',
    marginBottom: 20,
  },
  sectionTitle: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 22,
  },
  field: {
    marginBottom: 19,
  },
  label: {
    color: '#C9C2B8',
    fontSize: 12,
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#0D0D0D',
    borderWidth: 1,
    borderColor: '#35312B',
    color: WHITE,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 13,
    minHeight: 46,
    outlineStyle: 'none',
  } as any,
  textarea: {
    minHeight: 100,
    paddingTop: 14,
  },
  saveButton: {
    backgroundColor: GOLD,
    padding: 17,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveText: {
    color: BG,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
});
