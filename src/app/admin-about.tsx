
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
    ? 'http://localhost:5000/api/about'
    : '/api/about';

type AboutSection = {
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

type AboutData = {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  storyTitle: string;
  storyDescription: string;
  storyImage: string;
  philosophyTitle: string;
  philosophyDescription: string;
  philosophyImage: string;
  ctaTitle: string;
  ctaImage: string;
  sections: AboutSection[];
};

const defaultData: AboutData = {
  heroTitle: 'Spaces that speak your story.',
  heroSubtitle: 'THE STORY OF AVAN',
  heroDescription: '',
  heroImage: '',
  storyTitle: '',
  storyDescription: '',
  storyImage: '',
  philosophyTitle: '',
  philosophyDescription: '',
  philosophyImage: '',
  ctaTitle: '',
  ctaImage: '',
  sections: [],
};

export default function AdminAbout() {
  const [data, setData] = useState<AboutData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const [sectionFormVisible, setSectionFormVisible] = useState(false);
  const [editingSectionKey, setEditingSectionKey] = useState<string | null>(null);

  const [sectionForm, setSectionForm] = useState<AboutSection>({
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

  const updateField = (key: keyof AboutData, value: string) => {
    setData((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaveMessage('');
  };

  const fetchAbout = async () => {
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
        throw new Error(result.message || 'Failed to load About page.');
      }

      setData({
        ...defaultData,
        ...result.data,
        sections: Array.isArray(result.data.sections)
          ? [...result.data.sections].sort((a, b) => a.order - b.order)
          : [],
      });

    } catch (error) {
      console.error('About Fetch Error:', error);
      setMessageType('error');
      setSaveMessage('About data load nahi hua. Backend check karo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const saveChanges = async () => {
    console.log("SAVE BUTTON CLICKED")
    try {
      setSaving(true);
      setSaveMessage('');

      const payload = {
        heroTitle: data.heroTitle.trim(),
        heroSubtitle: data.heroSubtitle.trim(),
        heroDescription: data.heroDescription.trim(),
        heroImage: data.heroImage.trim(),

        storyTitle: data.storyTitle.trim(),
        storyDescription: data.storyDescription.trim(),
        storyImage: data.storyImage.trim(),

        philosophyTitle: data.philosophyTitle.trim(),
        philosophyDescription: data.philosophyDescription.trim(),
        philosophyImage: data.philosophyImage.trim(),

        ctaTitle: data.ctaTitle.trim(),
        ctaImage: data.ctaImage.trim(),

        sections: data.sections.map((section, index) => ({
          ...section,
          order: index,
        })),
      };

      const response = await fetch(API_URL, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'x-client-platform': 'web',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to save About page.');
      }

      setData({
        ...defaultData,
        ...result.data,
        sections: Array.isArray(result.data.sections)
          ? [...result.data.sections].sort((a, b) => a.order - b.order)
          : [],
      });

      setMessageType('success');
      setSaveMessage('About page content saved successfully!');

    } catch (error) {
      console.error('About Save Error:', error);
      setMessageType('error');
      setSaveMessage('Failed to save About content. Check backend connection.');
    } finally {
      setSaving(false);
    }
  };

  const openAddSection = () => {
    setSectionForm({
      sectionKey: `about-section-${Date.now()}`,
      title: '',
      subtitle: '',
      description: '',
      image: '',
      buttonText: '',
      buttonLink: '',
      visible: true,
      order: data.sections.length,
    });

    setEditingSectionKey(null);
    setSectionFormVisible(true);
  };

  const openEditSection = (section: AboutSection) => {
    setSectionForm({ ...section });
    setEditingSectionKey(section.sectionKey);
    setSectionFormVisible(true);
  };

  const saveSection = () => {
    if (!sectionForm.title.trim()) {
      setMessageType('error');
      setSaveMessage('Section title is required.');
      return;
    }

    if (editingSectionKey) {
      setData((previous) => ({
        ...previous,
        sections: previous.sections.map((item) =>
          item.sectionKey === editingSectionKey
            ? { ...sectionForm }
            : item
        ),
      }));
    } else {
      setData((previous) => ({
        ...previous,
        sections: [
          ...previous.sections,
          {
            ...sectionForm,
            order: previous.sections.length,
          },
        ],
      }));
    }

    setSectionFormVisible(false);
    setEditingSectionKey(null);
    setMessageType('success');
setSaveMessage('Section updated. Click SAVE ABOUT CONTENT to save permanently.');
    setSaveMessage('');
  };

  const deleteSection = (sectionKey: string) => {
    setData((previous) => ({
      ...previous,
      sections: previous.sections
        .filter((item) => item.sectionKey !== sectionKey)
        .map((item, index) => ({
          ...item,
          order: index,
        })),
    }));
  };

  const Field = ({
    label,
    value,
    onChangeText,
    multiline = false,
  }: {
    label: string;
    value: string;
    onChangeText: (value: string) => void;
    multiline?: boolean;
  }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={`Enter ${label.toLowerCase()}`}
        placeholderTextColor="#686868"
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          styles.input,
          multiline && styles.multiline,
        ]}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>AVAN.</Text>
            <Text style={styles.headerSub}>ADMIN PANEL</Text>
          </View>

          <Text style={styles.adminTag}>ABOUT CMS</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.eyebrow}>WEBSITE CONTROL</Text>
          <Text style={styles.title}>About Page</Text>

          <Text style={styles.description}>
            Manage your studio story, philosophy and About page content.
          </Text>

          {loading ? (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color={GOLD} />
              <Text style={styles.loadingText}>
                Loading About Data...
              </Text>
            </View>
          ) : (
            <>
              {/* LIVE PREVIEW */}

              <View style={styles.previewCard}>
                <Text style={styles.previewLabel}>ABOUT PAGE PREVIEW</Text>

                <Text style={styles.previewSubtitle}>
                  {data.heroSubtitle}
                </Text>

                <Text style={styles.previewHeading}>
                  {data.heroTitle}
                </Text>

                <Text style={styles.previewDescription}>
                  {data.heroDescription}
                </Text>
              </View>

              {/* HERO */}

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>01 — HERO SECTION</Text>
              </View>

              <View style={styles.formCard}>
                <Field
                  label="Hero Subtitle"
                  value={data.heroSubtitle}
                  onChangeText={(value) => updateField('heroSubtitle', value)}
                />

                <Field
                  label="Hero Main Heading"
                  value={data.heroTitle}
                  onChangeText={(value) => updateField('heroTitle', value)}
                  multiline
                />

                <Field
                  label="Hero Description"
                  value={data.heroDescription}
                  onChangeText={(value) => updateField('heroDescription', value)}
                  multiline
                />

                <Field
                  label="Hero Background Image URL"
                  value={data.heroImage}
                  onChangeText={(value) => updateField('heroImage', value)}
                />
              </View>

              {/* STORY */}

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>02 — OUR STORY</Text>
              </View>

              <View style={styles.formCard}>
                <Field
                  label="Story Heading"
                  value={data.storyTitle}
                  onChangeText={(value) => updateField('storyTitle', value)}
                  multiline
                />

                <Field
                  label="Story Description"
                  value={data.storyDescription}
                  onChangeText={(value) => updateField('storyDescription', value)}
                  multiline
                />

                <Field
                  label="Story Image URL"
                  value={data.storyImage}
                  onChangeText={(value) => updateField('storyImage', value)}
                />
              </View>

              {/* PHILOSOPHY */}

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>03 — OUR PHILOSOPHY</Text>
              </View>

              <View style={styles.formCard}>
                <Field
                  label="Philosophy Heading"
                  value={data.philosophyTitle}
                  onChangeText={(value) => updateField('philosophyTitle', value)}
                  multiline
                />

                <Field
                  label="Philosophy Description"
                  value={data.philosophyDescription}
                  onChangeText={(value) =>
                    updateField('philosophyDescription', value)
                  }
                  multiline
                />

                <Field
                  label="Philosophy Image URL"
                  value={data.philosophyImage}
                  onChangeText={(value) => updateField('philosophyImage', value)}
                />
              </View>

              {/* CTA */}

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>04 — CALL TO ACTION</Text>
              </View>

              <View style={styles.formCard}>
                <Field
                  label="CTA Heading"
                  value={data.ctaTitle}
                  onChangeText={(value) => updateField('ctaTitle', value)}
                  multiline
                />

                <Field
                  label="CTA Background Image URL"
                  value={data.ctaImage}
                  onChangeText={(value) => updateField('ctaImage', value)}
                />

                <Pressable
                  onPress={saveChanges}
                  disabled={saving}
                  style={[
                    styles.saveButton,
                    saving && styles.disabledButton,
                  ]}
                >
                  {saving ? (
                    <ActivityIndicator color={BG} />
                  ) : (
                    <Text style={styles.saveButtonText}>
                      SAVE ABOUT CONTENT
                    </Text>
                  )}
                </Pressable>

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
              </View>

              {/* DYNAMIC SECTIONS */}

              <View style={styles.dynamicContainer}>
                <Text style={styles.sectionTitle}>
                  05 — DYNAMIC ABOUT SECTIONS
                </Text>

                <Pressable
                  onPress={openAddSection}
                  style={styles.addButton}
                >
                  <Text style={styles.addButtonText}>
                    + ADD NEW SECTION
                  </Text>
                </Pressable>

                {data.sections.map((section) => (
                  <View
                    key={section.sectionKey}
                    style={styles.sectionCard}
                  >
                    <Text style={styles.sectionCardTitle}>
                      {section.title}
                    </Text>

                    <Text style={styles.sectionCardInfo}>
                      {section.sectionKey} ·{' '}
                      {section.visible ? 'Visible' : 'Hidden'}
                    </Text>

                    <View style={styles.actionRow}>
                      <Pressable
                        onPress={() => openEditSection(section)}
                        style={styles.editButton}
                      >
                        <Text style={styles.editButtonText}>EDIT</Text>
                      </Pressable>

                      <Pressable
                        onPress={() => deleteSection(section.sectionKey)}
                        style={styles.deleteButton}
                      >
                        <Text style={styles.deleteButtonText}>DELETE</Text>
                      </Pressable>
                    </View>
                  </View>
                ))}

                {data.sections.length === 0 && (
                  <Text style={styles.emptyText}>
                    No additional About sections added yet.
                  </Text>
                )}
              </View>

              {/* SECTION EDITOR */}

              {sectionFormVisible && (
                <View style={styles.formCard}>
                  <Text style={styles.sectionTitle}>
                    {editingSectionKey ? 'EDIT SECTION' : 'ADD NEW SECTION'}
                  </Text>

                  <View style={{ marginTop: 20 }}>
                    <Field
                      label="Section Title"
                      value={sectionForm.title}
                      onChangeText={(value) =>
                        setSectionForm((previous) => ({
                          ...previous,
                          title: value,
                        }))
                      }
                    />

                    <Field
                      label="Subtitle"
                      value={sectionForm.subtitle}
                      onChangeText={(value) =>
                        setSectionForm((previous) => ({
                          ...previous,
                          subtitle: value,
                        }))
                      }
                    />

                    <Field
                      label="Description"
                      value={sectionForm.description}
                      onChangeText={(value) =>
                        setSectionForm((previous) => ({
                          ...previous,
                          description: value,
                        }))
                      }
                      multiline
                    />

                    <Field
                      label="Image URL"
                      value={sectionForm.image}
                      onChangeText={(value) =>
                        setSectionForm((previous) => ({
                          ...previous,
                          image: value,
                        }))
                      }
                    />

                    <Field
                      label="Button Text"
                      value={sectionForm.buttonText}
                      onChangeText={(value) =>
                        setSectionForm((previous) => ({
                          ...previous,
                          buttonText: value,
                        }))
                      }
                    />

                    <Field
                      label="Button Link"
                      value={sectionForm.buttonLink}
                      onChangeText={(value) =>
                        setSectionForm((previous) => ({
                          ...previous,
                          buttonLink: value,
                        }))
                      }
                    />

                    <Text style={styles.label}>SECTION VISIBILITY</Text>

                    <Pressable
                      onPress={() =>
                        setSectionForm((previous) => ({
                          ...previous,
                          visible: !previous.visible,
                        }))
                      }
                      style={styles.visibilityButton}
                    >
                      <Text style={styles.visibilityText}>
                        {sectionForm.visible
                          ? 'VISIBLE — CLICK TO HIDE'
                          : 'HIDDEN — CLICK TO SHOW'}
                      </Text>
                    </Pressable>

                    <Pressable
                      onPress={saveSection}
                      style={styles.saveButton}
                    >
                      <Text style={styles.saveButtonText}>
                        SAVE SECTION
                      </Text>
                    </Pressable>

                    <Pressable
                      onPress={() => setSectionFormVisible(false)}
                      style={styles.cancelButton}
                    >
                      <Text style={styles.cancelText}>CANCEL</Text>
                    </Pressable>
                  </View>
                </View>
              )}
            </>
          )}

          <Text style={styles.note}>
            About page content is connected to the AVAN database.
          </Text>

          <Text style={styles.footer}>AVAN INTERIORS © 2026</Text>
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
    color: GOLD,
    borderWidth: 1,
    borderColor: GOLD,
    paddingHorizontal: 15,
    paddingVertical: 8,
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
  sectionHeader: {
    marginBottom: 15,
    marginTop: 25,
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 13,
    letterSpacing: 2,
  },
  formCard: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#292929',
    padding: 18,
    marginBottom: 15,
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
  loader: {
    padding: 50,
    alignItems: 'center',
  },
  loadingText: {
    color: MUTED,
    marginTop: 15,
    fontSize: 12,
  },
  dynamicContainer: {
    marginTop: 30,
  },
  addButton: {
    backgroundColor: GOLD,
    padding: 16,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 18,
  },
  addButtonText: {
    color: BG,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sectionCard: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: '#353535',
    padding: 16,
    marginBottom: 12,
  },
  sectionCardTitle: {
    color: WHITE,
    fontSize: 16,
  },
  sectionCardInfo: {
    color: MUTED,
    fontSize: 11,
    marginTop: 6,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },
  editButton: {
    backgroundColor: GOLD,
    padding: 10,
  },
  editButtonText: {
    color: BG,
    fontSize: 11,
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: '#A34B4B',
    padding: 10,
  },
  deleteButtonText: {
    color: '#F09A9A',
    fontSize: 11,
  },
  emptyText: {
    color: MUTED,
    fontSize: 12,
  },
  visibilityButton: {
    borderWidth: 1,
    borderColor: GOLD,
    padding: 13,
    marginBottom: 20,
  },
  visibilityText: {
    color: GOLD,
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
  },
  cancelText: {
    color: MUTED,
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
