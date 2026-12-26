
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';

const BG = '#090909';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EA';

const API_URL =
  typeof window !== 'undefined' &&
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api/portfolio'
    : '/api/portfolio';

type Project = {
  _id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
  status: 'Active' | 'Inactive';
};

export default function AdminPortfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formVisible, setFormVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
const [image, setImage] = useState('');
const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');


  useEffect(() => {
    fetchProjects();
  }, []);

  // FETCH PROJECTS
  const fetchProjects = async () => {
    try {
const response = await fetch(API_URL, {
  method: 'GET',
  credentials: 'include',
});
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to load projects');
      }

      setProjects(result.data);
    } catch (error) {
      Alert.alert(
        'Connection Error',
        'Unable to load projects. Please check your backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  // RESET FORM
  const resetForm = () => {
  setName('');
  setCategory('');
  setLocation('');
  setDescription('');
  setImage('');
  setStatus('Active');
  setEditingId(null);
  setFormVisible(false);
};

  // OPEN ADD FORM
  const openAddForm = () => {
  setName('');
  setCategory('');
  setLocation('');
  setDescription('');
  setImage('');
  setStatus('Active');
  setEditingId(null);
  setFormVisible(true);
};

  // OPEN EDIT FORM
  const openEditForm = (project: Project) => {
  setName(project.title || '');
  setCategory(project.category || '');
  setLocation(project.location || '');
  setDescription(project.description || '');
  setImage(project.image || '');
  setStatus(project.status || 'Active');
  setEditingId(project._id);
  setFormVisible(true);
};

  // SAVE PROJECT
  const saveProject = async () => {
  if (!name.trim() || !category.trim() || !description.trim()) {
    Alert.alert(
      'Missing Details',
      'Please fill in project name, category and description.'
    );
    return;
  }

  setSaving(true);

  try {
    const isEditing = editingId !== null;

    const url = isEditing
      ? `${API_URL}/${editingId}`
      : API_URL;

    const response = await fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'x-client-platform': 'web',
      },
      body: JSON.stringify({
        title: name.trim(),
        category: category.trim(),
        location: location.trim(),
        description: description.trim(),
        image: image.trim(),
        status,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unable to save project');
    }

    await fetchProjects();

    Alert.alert(
      isEditing ? 'Updated' : 'Added',
      isEditing
        ? 'Project updated successfully.'
        : 'New project added successfully.'
    );

    resetForm();
  } catch (error) {
    Alert.alert(
      'Error',
      error instanceof Error ? error.message : 'Something went wrong.'
    );
  } finally {
    setSaving(false);
  }
};


// DELETE PROJECT
const deleteProject = async (id: string) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this project?'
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
      throw new Error(result.message || 'Delete failed');
    }

    await fetchProjects();

    window.alert('Project deleted successfully.');
  } catch (error) {
    window.alert(
      error instanceof Error
        ? error.message
        : 'Unable to delete project.'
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

          <Text style={styles.headerTag}>PORTFOLIO</Text>
        </View>

        {/* PAGE INTRO */}
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>CONTENT MANAGEMENT / 01</Text>
          <Text style={styles.heading}>Our Portfolio.</Text>

          <Text style={styles.subtitle}>
            Manage and organise your interior design projects.
          </Text>
        </View>

        {/* SUMMARY */}
        <View style={styles.summary}>
          <View>
            <Text style={styles.summaryValue}>{projects.length}</Text>
            <Text style={styles.summaryLabel}>TOTAL PROJECTS</Text>
          </View>

          <Pressable style={styles.addButton} onPress={openAddForm}>
            <Text style={styles.addButtonText}>+ ADD PROJECT</Text>
          </Pressable>
        </View>

        {/* PROJECT FORM */}
        {formVisible && (
          <View style={styles.form}>
            <Text style={styles.formTitle}>
              {editingId !== null ? 'Edit Project' : 'New Project'}
            </Text>

            <Text style={styles.label}>PROJECT NAME</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter project name"
              placeholderTextColor="#77716A"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>CATEGORY</Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Residential, Bedroom"
              placeholderTextColor="#77716A"
              value={category}
              onChangeText={setCategory}
            />

            <Text style={styles.label}>PROJECT LOCATION</Text>

<TextInput
  style={styles.input}
  placeholder="e.g. Jaipur, Rajasthan"
  placeholderTextColor="#77716A"
  value={location}
  onChangeText={setLocation}
/>

<Text style={styles.label}>PROJECT IMAGE URL</Text>

<TextInput
  style={styles.input}
  placeholder="Paste image URL here"
  placeholderTextColor="#77716A"
  value={image}
  onChangeText={setImage}
  autoCapitalize="none"
/>

<Text style={styles.label}>PROJECT STATUS</Text>

<View style={styles.statusOptions}>
  {(['Active', 'Inactive'] as const).map((item) => (
    <Pressable
      key={item}
      onPress={() => setStatus(item)}
      style={[
        styles.statusButton,
        status === item && styles.statusButtonActive,
      ]}
    >
      <Text
        style={[
          styles.statusButtonText,
          status === item && styles.statusButtonTextActive,
        ]}
      >
        {item}
      </Text>
    </Pressable>
  ))}
</View>

            <Text style={styles.label}>DESCRIPTION</Text>

            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Write project description"
              placeholderTextColor="#77716A"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />

            <Pressable
              style={[styles.saveButton, saving && { opacity: 0.6 }]}
              onPress={saveProject}
              disabled={saving}
            >
              <Text style={styles.saveButtonText}>
                {saving
                  ? 'PLEASE WAIT...'
                  : editingId !== null
                    ? 'UPDATE PROJECT'
                    : 'SAVE PROJECT'}
              </Text>
            </Pressable>

            <Pressable style={styles.cancelButton} onPress={resetForm}>
              <Text style={styles.cancelText}>CANCEL</Text>
            </Pressable>
          </View>
        )}

        {/* PROJECT LIST */}
        <View style={styles.projectSection}>
          <Text style={styles.sectionEyebrow}>ALL PROJECTS</Text>
          <Text style={styles.sectionTitle}>Manage Projects</Text>

          {loading ? (
            <ActivityIndicator size="large" color={GOLD} />
          ) : projects.length === 0 ? (
            <Text style={styles.emptyText}>
              No projects added yet.
            </Text>
          ) : (
            projects.map((project, index) => (
              <View key={project._id} style={styles.projectCard}>
                <Text style={styles.projectNumber}>
                  PROJECT {String(index + 1).padStart(2, '0')}
                </Text>

                <Text style={styles.projectName}>
                  {project.title}
                </Text>

                <Text style={styles.projectCategory}>
                  {project.category.toUpperCase()}
                </Text>

                <Text style={styles.projectDescription}>
  Location: {project.location || 'Not added'}
</Text>

<Text style={styles.projectDescription}>
  Status: {project.status || 'Active'}
</Text>

                <Text style={styles.projectDescription}>
                  {project.description}
                </Text>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.editButton}
                    onPress={() => openEditForm(project)}
                  >
                    <Text style={styles.editText}>EDIT</Text>
                  </Pressable>

                  <Pressable
                    style={styles.deleteButton}
                    onPress={() => deleteProject(project._id)}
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

          <Text style={styles.footerText}>
            INTERIOR DESIGN STUDIO
          </Text>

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
  projectSection: {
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
  projectCard: {
    backgroundColor: '#141311',
    borderWidth: 1,
    borderColor: '#39342D',
    padding: 20,
    marginBottom: 14,
  },
  projectNumber: {
    color: GOLD,
    fontSize: 8,
    letterSpacing: 2,
  },
  projectName: {
    color: WHITE,
    fontSize: 22,
    fontFamily: 'serif',
    marginTop: 14,
  },
  projectCategory: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 8,
  },
  projectDescription: {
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

  statusOptions: {
  flexDirection: 'row',
  gap: 12,
  marginTop: 5,
},

statusButton: {
  borderWidth: 1,
  borderColor: '#39342D',
  paddingVertical: 12,
  paddingHorizontal: 25,
},

statusButtonActive: {
  backgroundColor: GOLD,
  borderColor: GOLD,
},

statusButtonText: {
  color: WHITE,
  fontSize: 11,
},

statusButtonTextActive: {
  color: BG,
  fontWeight: 'bold',
},
});
