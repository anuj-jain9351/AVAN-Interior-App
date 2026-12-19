
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

const BG = '#090909';
const CARD = '#151515';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EB';
const MUTED = '#99918A';

const API_URL = 'https://avan-interior-backend.onrender.com/api/homepage';

type HomepageData = {
  heading: string;
  subtitle: string;
  description: string;
  banner: string;
  primaryButton: string;
  secondaryButton: string;
};

const defaultData: HomepageData = {
  heading: 'Designing Spaces, Defining Lifestyles',
  subtitle: 'AVAN INTERIORS',
  description:
    'We create timeless interiors that combine elegance, comfort and functionality.',
  banner: 'Where Luxury Meets Living',
  primaryButton: 'Explore Projects',
  secondaryButton: 'Contact Us',
};

export default function AdminHome() {
  const [heading, setHeading] = useState(defaultData.heading);
  const [subtitle, setSubtitle] = useState(defaultData.subtitle);
  const [description, setDescription] = useState(defaultData.description);
  const [banner, setBanner] = useState(defaultData.banner);
  const [primaryButton, setPrimaryButton] = useState(defaultData.primaryButton);
  const [secondaryButton, setSecondaryButton] = useState(defaultData.secondaryButton);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [saveMessage, setSaveMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [previewMessage, setPreviewMessage] = useState('');

  // Fetch Homepage Data
  const fetchHomepage = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to load homepage');
      }

      const data = result.data;

      setHeading(data.heading || '');
      setSubtitle(data.subtitle || '');
      setDescription(data.description || '');
      setBanner(data.banner || '');
      setPrimaryButton(data.primaryButton || '');
      setSecondaryButton(data.secondaryButton || '');

      setSaveMessage('');
    } catch (error) {
      console.log('Homepage Fetch Error:', error);
      setMessageType('error');
      setSaveMessage('Homepage data load nahi hua. Backend check karo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHomepage();
  }, []);

  // Save Homepage Data
  const saveChanges = async () => {
    setSaveMessage('');

    if (
      !heading.trim() ||
      !subtitle.trim() ||
      !description.trim() ||
      !banner.trim() ||
      !primaryButton.trim() ||
      !secondaryButton.trim()
    ) {
      setMessageType('error');
      setSaveMessage('Please fill all six fields.');
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          heading: heading.trim(),
          subtitle: subtitle.trim(),
          description: description.trim(),
          banner: banner.trim(),
          primaryButton: primaryButton.trim(),
          secondaryButton: secondaryButton.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to save homepage');
      }

      // Update fields from saved database response
      const data = result.data;

      setHeading(data.heading || '');
      setSubtitle(data.subtitle || '');
      setDescription(data.description || '');
      setBanner(data.banner || '');
      setPrimaryButton(data.primaryButton || '');
      setSecondaryButton(data.secondaryButton || '');

      setMessageType('success');
      setSaveMessage('Homepage content saved successfully!');
      setPreviewMessage('');
    } catch (error) {
      console.log('Homepage Save Error:', error);
      setMessageType('error');
      setSaveMessage(
        'Failed to save homepage content. Please check backend connection.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Preview Homepage
  const preview = () => {
    setPreviewMessage(
      `${subtitle}\n\n${heading}\n\n${description}\n\n${banner}\n\n${primaryButton}  |  ${secondaryButton}`
    );
  };

  // Reusable Input Field
  const Field = ({
    label,
    value,
    onChangeText,
    multiline = false,
  }: {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    multiline?: boolean;
  }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={(text) => {
          onChangeText(text);
          setSaveMessage('');
          setPreviewMessage('');
        }}
        multiline={multiline}
        placeholder={`Enter ${label.toLowerCase()}`}
        placeholderTextColor="#686868"
        style={[
          styles.input,
          multiline && styles.multiline,
        ]}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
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
          <Text style={styles.eyebrow}>WEBSITE CONTROL</Text>

          <Text style={styles.title}>Homepage</Text>

          <Text style={styles.description}>
            Manage the content displayed on your app's home screen.
          </Text>

          {loading ? (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color={GOLD} />
              <Text style={styles.loadingText}>
                Loading Homepage Data...
              </Text>
            </View>
          ) : (
            <>
              {/* Live Preview */}
              <View style={styles.previewCard}>
                <Text style={styles.previewLabel}>
                  LIVE CONTENT PREVIEW
                </Text>

                <Text style={styles.previewSubtitle}>{subtitle}</Text>

                <Text style={styles.previewHeading}>{heading}</Text>

                <Text style={styles.previewDescription}>
                  {description}
                </Text>

                <View style={styles.previewLine} />

                <Text style={styles.previewBanner}>{banner}</Text>
              </View>

              {/* Section Header */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  HOMEPAGE CONTENT
                </Text>

                <Text style={styles.sectionCount}>06 FIELDS</Text>
              </View>

              {/* Form */}
              <View style={styles.formCard}>
                <Field
                  label="Brand Subtitle"
                  value={subtitle}
                  onChangeText={setSubtitle}
                />

                <Field
                  label="Main Heading"
                  value={heading}
                  onChangeText={setHeading}
                  multiline
                />

                <Field
                  label="Description"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                />

                <Field
                  label="Banner Text"
                  value={banner}
                  onChangeText={setBanner}
                />

                <Field
                  label="Primary Button Text"
                  value={primaryButton}
                  onChangeText={setPrimaryButton}
                />

                <Field
                  label="Secondary Button Text"
                  value={secondaryButton}
                  onChangeText={setSecondaryButton}
                />

                {/* Save Button */}
                <Pressable
                  style={[
                    styles.saveButton,
                    saving && styles.disabledButton,
                  ]}
                  onPress={saveChanges}
                  disabled={saving}
                >
                  {saving ? (
                    <ActivityIndicator color={BG} />
                  ) : (
                    <Text style={styles.saveButtonText}>
                      SAVE CHANGES
                    </Text>
                  )}
                </Pressable>

                {/* Save Status Message */}
                {saveMessage !== '' && (
                  <View
                    style={[
                      styles.messageBox,
                      messageType === 'success'
                        ? styles.successBox
                        : styles.errorBox,
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        messageType === 'success'
                          ? styles.successText
                          : styles.errorText,
                      ]}
                    >
                      {saveMessage}
                    </Text>
                  </View>
                )}

                {/* Preview Button */}
                <Pressable
                  style={styles.previewButton}
                  onPress={preview}
                >
                  <Text style={styles.previewButtonText}>
                    PREVIEW CONTENT
                  </Text>
                </Pressable>

                {previewMessage !== '' && (
                  <View style={styles.previewResult}>
                    <Text style={styles.previewResultTitle}>
                      HOMEPAGE PREVIEW
                    </Text>
                    <Text style={styles.previewResultText}>
                      {previewMessage}
                    </Text>
                  </View>
                )}
              </View>
            </>
          )}

          <Text style={styles.note}>
            Homepage content is connected to the AVAN database.
          </Text>

          <Text style={styles.footer}>
            AVAN INTERIORS © 2026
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
  adminTagText: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },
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
  description: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 25,
  },
  previewCard: {
    backgroundColor: '#191714',
    borderWidth: 1,
    borderColor: '#514331',
    padding: 23,
    marginBottom: 32,
  },
  previewLabel: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 22,
  },
  previewSubtitle: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
  },
  previewHeading: {
    color: WHITE,
    fontSize: 25,
    lineHeight: 34,
    marginTop: 13,
  },
  previewDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 12,
  },
  previewLine: {
    height: 1,
    backgroundColor: '#554936',
    marginVertical: 20,
  },
  previewBanner: {
    color: GOLD,
    fontSize: 16,
    letterSpacing: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 13,
    letterSpacing: 2,
  },
  sectionCount: {
    color: MUTED,
    fontSize: 10,
  },
  formCard: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#292929',
    padding: 18,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#0D0D0D',
    borderWidth: 1,
    borderColor: '#353535',
    color: WHITE,
    paddingHorizontal: 13,
    paddingVertical: 13,
    fontSize: 13,
    minHeight: 48,
  },
  multiline: {
    minHeight: 85,
    paddingTop: 13,
  },
  saveButton: {
    backgroundColor: GOLD,
    padding: 17,
    alignItems: 'center',
    marginTop: 8,
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: BG,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  messageBox: {
    padding: 13,
    marginTop: 12,
    borderWidth: 1,
  },
  successBox: {
    backgroundColor: '#142019',
    borderColor: '#315B3D',
  },
  errorBox: {
    backgroundColor: '#251515',
    borderColor: '#743838',
  },
  messageText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
  },
  successText: {
    color: '#8FD4A0',
  },
  errorText: {
    color: '#F09A9A',
  },
  previewButton: {
    borderWidth: 1,
    borderColor: GOLD,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  previewButtonText: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 2,
  },
  previewResult: {
    backgroundColor: '#191714',
    borderWidth: 1,
    borderColor: '#514331',
    padding: 18,
    marginTop: 15,
  },
  previewResultTitle: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 12,
  },
  previewResultText: {
    color: WHITE,
    fontSize: 13,
    lineHeight: 23,
  },
  loader: {
    padding: 50,
    alignItems: 'center',
  },
  loadingText: {
    color: MUTED,
    marginTop: 15,
    fontSize: 12,
  },
  note: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 18,
  },
  footer: {
    color: '#686868',
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 30,
  },
});
