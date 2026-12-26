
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
  const GOLD = '#C6A77F';
  const WHITE = '#F5F1EA';
  const API_URL =
    typeof window !== 'undefined' && window.location.hostname === 'localhost'
      ? 'http://localhost:5000/api/services'
      : '/api/services';
  type Service = {
    _id: string;
    name: string;
    description: string;
    image: string;
    status: 'Active' | 'Inactive';
  };

  export default function AdminServices() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formVisible, setFormVisible] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');

    // FETCH SERVICES
    const fetchServices = async () => {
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
          throw new Error(result.message || 'Unable to load services');
        }

        // Backend title ko frontend name mein map karna
        const formattedServices: Service[] = result.data.map(
          (item: any) => ({
            _id: item._id,
            name: item.title,
            description: item.description || '',
              image: item.image || '',
      status: item.status || 'Active',
          })
        );

        setServices(formattedServices);
      } catch (error) {
        window.alert(
          error instanceof Error
            ? error.message
            : 'Unable to load services.'
        );
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchServices();
    }, []);

    // RESET FORM
    const resetForm = () => {
    setName('');
    setDescription('');
    setImage('');
    setStatus('Active');
    setEditingId(null);
    setFormVisible(false);
  };

    // OPEN ADD FORM
    const openAddForm = () => {
      setName('');
      setDescription('');
      setImage('');
  setStatus('Active');
      setEditingId(null);
      setFormVisible(true);
    };

    // OPEN EDIT FORM
    const openEditForm = (service: Service) => {
    setName(service.name);
    setDescription(service.description);
    setImage(service.image || '');
    setStatus(service.status || 'Active');
    setEditingId(service._id);
    setFormVisible(true);
  };

    // ADD / UPDATE SERVICE
    const saveService = async () => {
      if (!name.trim() || !description.trim()) {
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
        title: name.trim(),
        description: description.trim(),
        image: image.trim(),
    status,
      }),
    }
  );
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Unable to save service');
        }

        await fetchServices();
        resetForm();

        window.alert(
          isEditing
            ? 'Service updated successfully.'
            : 'New service added successfully.'
        );
      } catch (error) {
        window.alert(
          error instanceof Error
            ? error.message
            : 'Something went wrong.'
        );
      } finally {
        setSaving(false);
      }
    };

    // DELETE SERVICE
    const deleteService = async (id: string) => {
      const confirmed = window.confirm(
        'Are you sure you want to delete this service?'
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
          throw new Error(result.message || 'Unable to delete service');
        }

        await fetchServices();

        window.alert('Service deleted successfully.');
      } catch (error) {
        window.alert(
          error instanceof Error
            ? error.message
            : 'Unable to delete service.'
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

            <Text style={styles.headerTag}>SERVICES</Text>
          </View>

          {/* INTRO */}
          <View style={styles.intro}>
            <Text style={styles.eyebrow}>CONTENT MANAGEMENT / 03</Text>
            <Text style={styles.heading}>Our Services.</Text>
            <Text style={styles.subtitle}>
              Manage the services offered by your interior design studio.
            </Text>
          </View>

          {/* SUMMARY */}
          <View style={styles.summary}>
            <View>
              <Text style={styles.summaryValue}>
                {services.length}
              </Text>
              <Text style={styles.summaryLabel}>TOTAL SERVICES</Text>
            </View>

            <Pressable
              style={styles.addButton}
              onPress={openAddForm}
            >
              <Text style={styles.addButtonText}>+ ADD SERVICE</Text>
            </Pressable>
          </View>

          {/* FORM */}
          {formVisible && (
            <View style={styles.form}>
              <Text style={styles.formTitle}>
                {editingId !== null ? 'Edit Service' : 'New Service'}
              </Text>

              <Text style={styles.label}>SERVICE NAME</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter service name"
                placeholderTextColor="#77716A"
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>DESCRIPTION</Text>
              <TextInput
                style={[styles.input, styles.descriptionInput]}
                placeholder="Write service description"
                placeholderTextColor="#77716A"
                value={description}
                onChangeText={setDescription}
                multiline
                textAlignVertical="top"
              />

              <Text style={styles.label}>SERVICE IMAGE URL</Text>
  <TextInput
    style={styles.input}
    placeholder="Paste image URL"
    placeholderTextColor="#77716A"
    value={image}
    onChangeText={setImage}
    autoCapitalize="none"
  />

  <Text style={styles.label}>STATUS</Text>
  <View style={{ flexDirection: 'row', gap: 10 }}>
    {(['Active', 'Inactive'] as const).map((item) => (
      <Pressable
        key={item}
        onPress={() => setStatus(item)}
        style={{
          borderWidth: 1,
          borderColor: status === item ? GOLD : '#39342D',
          backgroundColor: status === item ? GOLD : BG,
          paddingVertical: 12,
          paddingHorizontal: 22,
        }}
      >
        <Text style={{
          color: status === item ? BG : WHITE,
          fontSize: 10,
        }}>
          {item}
        </Text>
      </Pressable>
    ))}
  </View>

              <Pressable
                style={[
                  styles.saveButton,
                  saving && { opacity: 0.6 },
                ]}
                onPress={saveService}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color={BG} />
                ) : (
                  <Text style={styles.saveButtonText}>
                    {editingId !== null
                      ? 'UPDATE SERVICE'
                      : 'SAVE SERVICE'}
                  </Text>
                )}
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={resetForm}
                disabled={saving}
              >
                <Text style={styles.cancelText}>CANCEL</Text>
              </Pressable>
            </View>
          )}

          {/* SERVICES LIST */}
          <View style={styles.serviceSection}>
            <Text style={styles.sectionEyebrow}>ALL SERVICES</Text>
            <Text style={styles.sectionTitle}>Manage Services</Text>

            {loading ? (
              <ActivityIndicator
                size="large"
                color={GOLD}
                style={{ marginVertical: 30 }}
              />
            ) : services.length === 0 ? (
              <Text style={styles.emptyText}>
                No services added yet.
              </Text>
            ) : (
              services.map((service, index) => (
                <View key={service._id} style={styles.serviceCard}>
                  <Text style={styles.serviceNumber}>
                    SERVICE {String(index + 1).padStart(2, '0')}
                  </Text>

                  <Text style={styles.serviceName}>
                    {service.name}
                  </Text>

                  <Text style={styles.serviceDescription}>
                    {service.description}
                  </Text>

                  <View style={styles.actions}>
                    <Pressable
                      style={styles.editButton}
                      onPress={() => openEditForm(service)}
                    >
                      <Text style={styles.editText}>EDIT</Text>
                    </Pressable>

                    <Pressable
                      style={styles.deleteButton}
                      onPress={() => deleteService(service._id)}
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
    serviceSection: {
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
    serviceCard: {
      backgroundColor: '#141311',
      borderWidth: 1,
      borderColor: '#39342D',
      padding: 20,
      marginBottom: 14,
    },
    serviceNumber: {
      color: GOLD,
      fontSize: 8,
      letterSpacing: 2,
    },
    serviceName: {
      color: WHITE,
      fontSize: 22,
      fontFamily: 'serif',
      marginTop: 14,
    },
    serviceDescription: {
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
  });
