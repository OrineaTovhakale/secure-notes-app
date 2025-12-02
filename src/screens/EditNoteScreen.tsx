
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useNotes, Category } from '../context/NotesContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const categories: Category[] = ['work', 'study', 'personal'];

const EditNoteScreen = () => {
  const route = useRoute<any>();
  const { noteId } = route.params;
  const { notes, updateNote, deleteNote } = useNotes();
  const navigation = useNavigation<any>();

  const note = notes.find(n => n.id === noteId);
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [category, setCategory] = useState<Category>(note?.category || 'work');

  const handleSave = async () => {
    if (!content.trim()) {
      Alert.alert('Error', 'Note cannot be empty');
      return;
    }

    await updateNote(noteId, {
      title: title.trim() || undefined,
      content: content.trim(),
      category,
    });

    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete Note', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteNote(noteId);
          navigation.goBack();
        },
      },
    ]);
  };

  if (!note) {
    return (
      <View style={styles.container}>
        <Text style={{ color: '#fff' }}>Note not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Note</Text>
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash-outline" size={28} color="#ff4444" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <TextInput
          style={styles.titleInput}
          placeholder="Title (optional)"
          placeholderTextColor="#666"
          value={title}
          onChangeText={setTitle}
        />

        {/* Category */}
        <View style={styles.categoryContainer}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryButtons}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  category === cat && styles.selectedCategory,
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[
                  styles.categoryText,
                  category === cat && styles.selectedCategoryText
                ]}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Content */}
        <TextInput
          style={styles.contentInput}
          placeholder="Your note..."
          placeholderTextColor="#666"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 60 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  titleInput: { color: '#fff', fontSize: 28, fontWeight: 'bold', paddingHorizontal: 20, paddingVertical: 10 },
  categoryContainer: { paddingHorizontal: 20, marginVertical: 20 },
  label: { color: '#888', marginBottom: 10, fontSize: 16 },
  categoryButtons: { flexDirection: 'row', gap: 10 },
  categoryButton: { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#111', borderRadius: 20 },
  selectedCategory: { backgroundColor: '#00d4ff' },
  categoryText: { color: '#888', fontWeight: '600' },
  selectedCategoryText: { color: '#000', fontWeight: 'bold' },
  contentInput: { flex: 1, color: '#fff', fontSize: 18, paddingHorizontal: 20, paddingTop: 20 },
  saveButton: { backgroundColor: '#00d4ff', margin: 20, padding: 18, borderRadius: 12, alignItems: 'center' },
  saveButtonText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
});

export default EditNoteScreen;
