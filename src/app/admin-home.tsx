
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

const API_URL =
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api/homepage'
    : '/api/homepage';
// ...................................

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
  heading: string;
  subtitle: string;
  description: string;
  banner: string;
  primaryButton: string;
  secondaryButton: string;
  heroImage: string;
  primaryButtonLink: string;
  secondaryButtonLink: string;
  sections: HomepageSection[];
};

const defaultData: HomepageData = {
  heading: 'Designing Spaces, Defining Lifestyles',
  subtitle: 'AVAN INTERIORS',
  description:
    'We create timeless interiors that combine elegance, comfort and functionality.',
  banner: 'Where Luxury Meets Living',
  primaryButton: 'Explore Projects',
  secondaryButton: 'Contact Us',

  heroImage: '',
  primaryButtonLink: '/explore',
  secondaryButtonLink: '/contact',

  sections: [],
};
// ...............................

export default function AdminHome() {
  const [heading, setHeading] = useState(defaultData.heading);
  const [subtitle, setSubtitle] = useState(defaultData.subtitle);
  const [description, setDescription] = useState(defaultData.description);
  const [banner, setBanner] = useState(defaultData.banner);
  const [primaryButton, setPrimaryButton] = useState(defaultData.primaryButton);
  const [secondaryButton, setSecondaryButton] = useState(defaultData.secondaryButton);
  const [heroImage, setHeroImage] = useState(defaultData.heroImage);

const [primaryButtonLink, setPrimaryButtonLink] = useState(
  defaultData.primaryButtonLink
);

const [secondaryButtonLink, setSecondaryButtonLink] = useState(
  defaultData.secondaryButtonLink
);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [saveMessage, setSaveMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [previewMessage, setPreviewMessage] = useState('');


const [sections, setSections] = useState<HomepageSection[]>(
  defaultData.sections
);

const [editingSectionId, setEditingSectionId] = useState<string | null>(null);

const [sectionForm, setSectionForm] = useState<HomepageSection>({
  sectionKey: '',
  title: '',
  subtitle: '',
  description: '',
  image: '',
  buttonText: '',
  buttonLink: '',
  visible: true,
  order: 0,
});

const [sectionFormVisible, setSectionFormVisible] = useState(false);


  // Fetch Homepage Data
  const fetchHomepage = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
  method: 'GET',
  credentials: 'include',
  headers: {
    'x-client-platform': 'web',
  },
});
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to load homepage');
      }

const data = result.data;

setHeading(data.heading || defaultData.heading);
setSubtitle(data.subtitle || defaultData.subtitle);
setDescription(data.description || defaultData.description);
setBanner(data.banner || defaultData.banner);
setPrimaryButton(data.primaryButton || defaultData.primaryButton);
setSecondaryButton(data.secondaryButton || defaultData.secondaryButton);

setHeroImage(data.heroImage || defaultData.heroImage);

setPrimaryButtonLink(
  data.primaryButtonLink || defaultData.primaryButtonLink
);

setSecondaryButtonLink(
  data.secondaryButtonLink || defaultData.secondaryButtonLink
);

setSections(
  Array.isArray(data.sections)
    ? [...data.sections].sort((a, b) => a.order - b.order)
    : []
);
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

  // Save Homepage Data\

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
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'x-client-platform': 'web',
      },
      body: JSON.stringify({
        heading: heading.trim(),
        subtitle: subtitle.trim(),
        description: description.trim(),
        banner: banner.trim(),
        primaryButton: primaryButton.trim(),
        secondaryButton: secondaryButton.trim(),
        heroImage: heroImage.trim(),
        primaryButtonLink: primaryButtonLink.trim(),
        secondaryButtonLink: secondaryButtonLink.trim(),
        sections: sections.map((section, index) => ({
          ...section,
          order: index,
        })),
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unable to save homepage');
    }

    const data = result.data;

    setHeading(data.heading || '');
    setSubtitle(data.subtitle || '');
    setDescription(data.description || '');
    setBanner(data.banner || '');
    setPrimaryButton(data.primaryButton || '');
    setSecondaryButton(data.secondaryButton || '');
    setHeroImage(data.heroImage || '');
    setPrimaryButtonLink(data.primaryButtonLink || '/explore');
    setSecondaryButtonLink(data.secondaryButtonLink || '/contact');

    setSections(
      Array.isArray(data.sections)
        ? [...data.sections].sort((a, b) => a.order - b.order)
        : []
    );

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


  // Add New Section
  const openAddSection = () => {
    setSectionForm({
      sectionKey: `section-${Date.now()}`,
      title: '',
      subtitle: '',
      description: '',
      image: '',
      buttonText: '',
      buttonLink: '',
      visible: true,
      order: sections.length,
    });

    setEditingSectionId(null);
    setSectionFormVisible(true);
  };

  // Edit Existing Section
  const openEditSection = (section: HomepageSection) => {
    setSectionForm({ ...section });
    setEditingSectionId(section.sectionKey);
    setSectionFormVisible(true);
  };

  // Save Section
  const saveSection = () => {
    if (!sectionForm.title.trim()) {
      setMessageType('error');
      setSaveMessage('Section title is required.');
      return;
    }

    if (editingSectionId) {
      setSections((previous) =>
        previous.map((item) =>
          item.sectionKey === editingSectionId
            ? { ...sectionForm }
            : item
        )
      );
    } else {
      setSections((previous) => [
        ...previous,
        {
          ...sectionForm,
          order: previous.length,
        },
      ]);
    }

    setSectionFormVisible(false);
    setEditingSectionId(null);
    setSaveMessage('');
  };

  // Delete Section
  const deleteSection = (sectionKey: string) => {
    setSections((previous) =>
      previous
        .filter((item) => item.sectionKey !== sectionKey)
        .map((item, index) => ({
          ...item,
          order: index,
        }))
    );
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

                <Field
  label="Hero Background Image URL"
  value={heroImage}
  onChangeText={setHeroImage}
/>

<Field
  label="Primary Button Link"
  value={primaryButtonLink}
  onChangeText={setPrimaryButtonLink}
/>

<Field
  label="Secondary Button Link"
  value={secondaryButtonLink}
  onChangeText={setSecondaryButtonLink}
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


  {/* DYNAMIC SECTIONS MANAGER */}
  <View style={{ marginTop: 30 }}>
    <Text style={styles.sectionTitle}>DYNAMIC HOMEPAGE SECTIONS</Text>

    <Pressable
      onPress={openAddSection}
      style={{
        backgroundColor: GOLD,
        padding: 16,
        alignItems: 'center',
        marginTop: 15,
        marginBottom: 18,
      }}
    >
      <Text style={{ color: BG, fontWeight: '700', letterSpacing: 1 }}>
        + ADD NEW SECTION
      </Text>
    </Pressable>

    {sections.map((section) => (
      <View
        key={section.sectionKey}
        style={{
          backgroundColor: CARD,
          borderWidth: 1,
          borderColor: '#353535',
          padding: 16,
          marginBottom: 12,
        }}
      >
        <Text style={{ color: WHITE, fontSize: 16 }}>
          {section.title}
        </Text>

        <Text style={{ color: MUTED, fontSize: 11, marginTop: 6 }}>
          {section.sectionKey} · {section.visible ? 'Visible' : 'Hidden'}
        </Text>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 15 }}>
          <Pressable
            onPress={() => openEditSection(section)}
            style={{ backgroundColor: GOLD, padding: 10 }}
          >
            <Text style={{ color: BG, fontSize: 11 }}>EDIT</Text>
          </Pressable>

          <Pressable
            onPress={() => deleteSection(section.sectionKey)}
            style={{ borderWidth: 1, borderColor: '#A34B4B', padding: 10 }}
          >
            <Text style={{ color: '#F09A9A', fontSize: 11 }}>DELETE</Text>
          </Pressable>
        </View>
      </View>
    ))}

    {sections.length === 0 && (
      <Text style={{ color: MUTED, fontSize: 12 }}>
        No homepage sections added yet.
      </Text>
    )}
  </View>

  {/* SECTION EDITOR FORM */}
  {sectionFormVisible && (
    <View style={styles.formCard}>
      <Text style={[styles.sectionTitle, { marginBottom: 20 }]}>
        {editingSectionId ? 'EDIT SECTION' : 'ADD NEW SECTION'}
      </Text>

      {(
        [
          ['Section Title', 'title'],
          ['Subtitle', 'subtitle'],
          ['Description', 'description'],
          ['Image URL', 'image'],
          ['Button Text', 'buttonText'],
          ['Button Link', 'buttonLink'],
        ] as const
      ).map(([label, key]) => (
        <View key={key} style={styles.field}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            value={sectionForm[key]}
            onChangeText={(value) =>
              setSectionForm((previous) => ({
                ...previous,
                [key]: value,
              }))
            }
            placeholder={`Enter ${label.toLowerCase()}`}
            placeholderTextColor="#686868"
            multiline={key === 'description'}
            style={[
              styles.input,
              key === 'description' && styles.multiline,
            ]}
          />
        </View>
      ))}

      <Text style={styles.label}>SECTION VISIBILITY</Text>

      <Pressable
        onPress={() =>
          setSectionForm((previous) => ({
            ...previous,
            visible: !previous.visible,
          }))
        }
        style={{
          borderWidth: 1,
          borderColor: GOLD,
          padding: 13,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: GOLD }}>
          {sectionForm.visible ? 'VISIBLE — CLICK TO HIDE' : 'HIDDEN — CLICK TO SHOW'}
        </Text>
      </Pressable>

      <Pressable
        onPress={saveSection}
        style={{ backgroundColor: GOLD, padding: 16, alignItems: 'center' }}
      >
        <Text style={{ color: BG, fontWeight: '700' }}>SAVE SECTION</Text>
      </Pressable>

      <Pressable
        onPress={() => setSectionFormVisible(false)}
        style={{ padding: 14, alignItems: 'center' }}
      >
        <Text style={{ color: MUTED }}>CANCEL</Text>
      </Pressable>
    </View>
  )}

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
