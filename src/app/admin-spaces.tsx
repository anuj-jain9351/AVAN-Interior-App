
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
    ActivityIndicator,
} from 'react-native';

const BG = '#090909';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EA';

type Space = {
  _id: string;
  name: string;
  category: string;
  description: string;
   additionalDetails: string;
  images: string[];
  status: 'Active' | 'Inactive';
};


export default function AdminSpaces() {
const API_URL =
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api/spaces'
    : '/api/spaces';

const [spaces, setSpaces] = useState<Space[]>([]);
const [loading, setLoading] = useState(true);
const [saving, setSaving] = useState(false);
const [formVisible, setFormVisible] = useState(false);
const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
const [images, setImages] = useState('');
const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');



useEffect(() => {
  fetchSpaces();
}, []);

const fetchSpaces = async () => {
  try {
const response = await fetch(API_URL, {
  method: 'GET',
  credentials: 'include',
  headers: {
    'x-client-platform': 'web',
  },
});
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unable to load spaces');
    }

    setSpaces(result.data);
  } catch (error) {
    window.alert(
      error instanceof Error
        ? error.message
        : 'Unable to load spaces.'
    );
  } finally {
    setLoading(false);
  }
};

  const resetForm = () => {
    setName('');
    setCategory('');
    setDescription('');
    setEditingId(null);
    setFormVisible(false);
  };

  const openAddForm = () => {
    setName('');
    setCategory('');
    setDescription('');
    setEditingId(null);
    setFormVisible(true);
  };

  const openEditForm = (space: Space) => {
    setName(space.name);
    setCategory(space.category);
    setDescription(space.description);
    setEditingId(space._id);
    setFormVisible(true);
    setAdditionalDetails(space.additionalDetails || '');
setImages((space.images || []).join('\n'));
setStatus(space.status || 'Active');
  };


const saveSpace = async () => {
  if (!name.trim() || !category.trim() || !description.trim()) {
    window.alert('Please fill in all fields.');
    return;
  }

  setSaving(true);

  try {
    const isEditing = editingId !== null;

const response = await fetch(
  isEditing ? `${API_URL}/${editingId}` : API_URL,
  {
    method: isEditing ? 'PUT' : 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'x-client-platform': 'web',
    },
    body: JSON.stringify({
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
       additionalDetails: additionalDetails.trim(),
  images: images
    .split('\n')
    .map((image) => image.trim())
    .filter(Boolean),
  status,
    }),
  }
);

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unable to save space');
    }

    await fetchSpaces();
    resetForm();
    setAdditionalDetails('');
setImages('');
setStatus('Active');

    window.alert(
      isEditing
        ? 'Space updated successfully.'
        : 'New space added successfully.'
    );
  } catch (error) {
    window.alert(
      error instanceof Error ? error.message : 'Something went wrong.'
    );
  } finally {
    setSaving(false);
  }
};



const deleteSpace = async (id: string) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this space?'
  );

  if (!confirmed) return;

  try {
const response = await fetch(`${API_URL}/${id}`, {
  method: 'DELETE',
  credentials: 'include',
  headers: {
    'x-client-platform': 'web',
  },
});

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unable to delete space');
    }

    await fetchSpaces();

    window.alert('Space deleted successfully.');
  } catch (error) {
    window.alert(
      error instanceof Error
        ? error.message
        : 'Unable to delete space.'
    );
  }
};

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>AVAN.</Text>
            <Text style={styles.logoSub}>ADMINISTRATION PANEL</Text>
          </View>
          <Text style={styles.headerTag}>SPACES</Text>
        </View>

        {/* INTRO */}
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>CONTENT MANAGEMENT / 02</Text>
          <Text style={styles.heading}>Our Spaces.</Text>
          <Text style={styles.subtitle}>
            Manage residential and commercial interior spaces.
          </Text>
        </View>

        {/* SUMMARY */}
        <View style={styles.summary}>
          <View>
            <Text style={styles.summaryValue}>{spaces.length}</Text>
            <Text style={styles.summaryLabel}>TOTAL SPACES</Text>
          </View>

          <Pressable style={styles.addButton} onPress={openAddForm}>
            <Text style={styles.addButtonText}>+ ADD SPACE</Text>
          </Pressable>
        </View>

        {/* FORM */}
        {formVisible && (
          <View style={styles.form}>
            <Text style={styles.formTitle}>
              {editingId !== null ? 'Edit Space' : 'New Space'}
            </Text>

            <Text style={styles.label}>SPACE NAME</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter space name"
              placeholderTextColor="#77716A"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>CATEGORY</Text>
            <TextInput
              style={styles.input}
              placeholder="Residential or Commercial"
              placeholderTextColor="#77716A"
              value={category}
              onChangeText={setCategory}
            />

            <Text style={styles.label}>DESCRIPTION</Text>
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Write space description"
              placeholderTextColor="#77716A"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />

            <Text style={styles.label}>Additional Details</Text>
<TextInput
  style={[styles.input, styles.textArea]}
  placeholder="Enter additional details"
  placeholderTextColor="#777"
  value={additionalDetails}
  onChangeText={setAdditionalDetails}
  multiline
/>

<Text style={styles.label}>Image URLs (One URL per line)</Text>
<TextInput
  style={[styles.input, styles.textArea]}
  placeholder={'https://example.com/image1.jpg\nhttps://example.com/image2.jpg'}
  placeholderTextColor="#777"
  value={images}
  onChangeText={setImages}
  multiline
/>

<Text style={styles.label}>Status</Text>
<View style={styles.statusContainer}>
  <Pressable
    style={[
      styles.statusButton,
      status === 'Active' && styles.statusButtonActive,
    ]}
    onPress={() => setStatus('Active')}
  >
    <Text style={styles.statusText}>Active</Text>
  </Pressable>

  <Pressable
    style={[
      styles.statusButton,
      status === 'Inactive' && styles.statusButtonActive,
    ]}
    onPress={() => setStatus('Inactive')}
  >
    <Text style={styles.statusText}>Inactive</Text>
  </Pressable>
</View>

            <Pressable style={styles.saveButton} onPress={saveSpace}>
              <Text style={styles.saveButtonText}>
                {editingId !== null ? 'UPDATE SPACE' : 'SAVE SPACE'}
              </Text>
            </Pressable>

            <Pressable style={styles.cancelButton} onPress={resetForm}>
              <Text style={styles.cancelText}>CANCEL</Text>
            </Pressable>
          </View>
        )}

        {/* SPACE LIST */}
        <View style={styles.spaceSection}>
          <Text style={styles.sectionEyebrow}>ALL SPACES</Text>
          <Text style={styles.sectionTitle}>Manage Spaces</Text>

          {spaces.length === 0 ? (
            <Text style={styles.emptyText}>No spaces added yet.</Text>
          ) : (
            spaces.map((space, index) => (
              <View key={space._id} style={styles.spaceCard}>
                <Text style={styles.spaceNumber}>
                  SPACE 0{index + 1}
                </Text>

                <Text style={styles.detailText}>
  Additional Details: {space.additionalDetails || 'No additional details'}
</Text>

<Text style={styles.detailText}>
  Images: {space.images?.length || 0}
</Text>

<Text
  style={[
    styles.detailText,
    { color: space.status === 'Active' ? '#75C98B' : '#E5A15B' },
  ]}
>
  Status: {space.status || 'Active'}
</Text>

                <Text style={styles.spaceName}>{space.name}</Text>

                <Text style={styles.spaceCategory}>
                  {space.category.toUpperCase()}
                </Text>

                <Text style={styles.spaceDescription}>
                  {space.description}
                </Text>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.editButton}
                    onPress={() => openEditForm(space)}
                  >
                    <Text style={styles.editText}>EDIT</Text>
                  </Pressable>

                  <Pressable
                    style={styles.deleteButton}
                    onPress={() => deleteSpace(space._id)}
                  >
                    <Text style={styles.deleteText}>DELETE</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>AVAN.</Text>
          <Text style={styles.footerText}>INTERIOR DESIGN STUDIO</Text>
          <Text style={styles.copyright}>
            © 2026 AVAN. ALL RIGHTS RESERVED.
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
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#302B25',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    color: WHITE,
    fontSize: 28,
    letterSpacing: 5,
    fontFamily: 'serif',
  },
  logoSub: {
    color: GOLD,
    fontSize: 7,
    letterSpacing: 2,
    marginTop: 4,
  },
  headerTag: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
  },
  intro: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 25,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 14,
  },
  heading: {
    color: WHITE,
    fontSize: 36,
    fontFamily: 'serif',
  },
  subtitle: {
    color: '#A49D93',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 10,
  },
  summary: {
    marginHorizontal: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#39342D',
    backgroundColor: '#141311',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 15,
  },
  summaryValue: {
    color: WHITE,
    fontSize: 32,
    fontFamily: 'serif',
  },
  summaryLabel: {
    color: GOLD,
    fontSize: 8,
    letterSpacing: 2,
    marginTop: 5,
  },
  addButton: {
    backgroundColor: GOLD,
    paddingVertical: 14,
    paddingHorizontal: 17,
  },
  addButtonText: {
    color: BG,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  form: {
    marginHorizontal: 20,
    marginTop: 25,
    padding: 20,
    backgroundColor: '#141311',
    borderWidth: 1,
    borderColor: GOLD,
  },
  formTitle: {
    color: WHITE,
    fontSize: 25,
    fontFamily: 'serif',
    marginBottom: 22,
  },
  label: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 9,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#39342D',
    backgroundColor: BG,
    color: WHITE,
    paddingHorizontal: 13,
    height: 48,
    fontSize: 12,
  },
  descriptionInput: {
    height: 95,
    paddingTop: 13,
  },
  saveButton: {
    height: 50,
    backgroundColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 23,
  },
  saveButtonText: {
    color: BG,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  cancelButton: {
    alignItems: 'center',
    padding: 15,
  },
  cancelText: {
    color: '#A49D93',
    fontSize: 9,
    letterSpacing: 2,
  },
  spaceSection: {
    paddingHorizontal: 20,
    paddingTop: 45,
  },
  sectionEyebrow: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 3,
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 27,
    fontFamily: 'serif',
    marginTop: 10,
    marginBottom: 22,
  },
  spaceCard: {
    backgroundColor: '#141311',
    borderWidth: 1,
    borderColor: '#39342D',
    padding: 20,
    marginBottom: 14,
  },
  spaceNumber: {
    color: GOLD,
    fontSize: 8,
    letterSpacing: 2,
  },
  spaceName: {
    color: WHITE,
    fontSize: 22,
    fontFamily: 'serif',
    marginTop: 14,
  },
  spaceCategory: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 8,
  },
  spaceDescription: {
    color: '#A49D93',
    fontSize: 11,
    lineHeight: 19,
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  editButton: {
    borderWidth: 1,
    borderColor: GOLD,
    paddingVertical: 11,
    paddingHorizontal: 22,
  },
  editText: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1,
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: '#754D43',
    paddingVertical: 11,
    paddingHorizontal: 22,
  },
  deleteText: {
    color: '#D58D7C',
    fontSize: 9,
    letterSpacing: 1,
  },
  emptyText: {
    color: '#A49D93',
    fontSize: 13,
    paddingVertical: 25,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 45,
    paddingBottom: 35,
  },
  footerLogo: {
    color: WHITE,
    fontSize: 26,
    letterSpacing: 6,
    fontFamily: 'serif',
  },
  footerText: {
    color: GOLD,
    fontSize: 7,
    letterSpacing: 2,
    marginTop: 5,
  },
  copyright: {
    color: '#77716A',
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 20,
  },
  textArea: {
  minHeight: 100,
  textAlignVertical: 'top',
  paddingTop: 12,
},

statusContainer: {
  flexDirection: 'row',
  gap: 12,
  marginBottom: 18,
},

statusButton: {
  flex: 1,
  paddingVertical: 12,
  borderWidth: 1,
  borderColor: '#555',
  borderRadius: 6,
  alignItems: 'center',
},

statusButtonActive: {
  backgroundColor: '#C6A77F',
  borderColor: '#C6A77F',
},

statusText: {
  color: '#FFFFFF',
  fontWeight: '600',
},

detailText: {
  color: '#99918A',
  fontSize: 13,
  marginTop: 6,
},
});
