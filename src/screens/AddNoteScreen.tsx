import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNotes, Category } from '../context/NotesContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const categories: Category[] = ['work', 'study', 'personal'];

const AddNoteScreen = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>('work');
  
  const { addNote } = useNotes();
  const navigation = useNavigation<any>();

  const handleSave = async () => {
    if (!content.trim()) {
      alert('Please write something in your note');
      return;
    }

    await addNote({
      title: title.trim() || undefined,
      content: content.trim(),
      category,
    });

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Note</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Title Input */}
        <TextInput
          style={styles.titleInput} placeholder="Title (optional)" placeholderTextColor="#666" value={title} onChangeText={setTitle} />

        {/* Category Picker */}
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

        {/* Content Input */}
        <TextInput
          style={styles.contentInput}
          placeholder="Start typing your note..."
          placeholderTextColor="#666"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 60 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  saveText: { color: '#00d4ff', fontSize: 18, fontWeight: '600' },
  titleInput: { color: '#fff', fontSize: 28, fontWeight: 'bold', paddingHorizontal: 20, paddingVertical: 10 },
  categoryContainer: { paddingHorizontal: 20, marginVertical: 20 },
  label: { color: '#888', marginBottom: 10, fontSize: 16 },
  categoryButtons: { flexDirection: 'row', gap: 10 },
  categoryButton: { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#111', borderRadius: 20 },
  selectedCategory: { backgroundColor: '#00d4ff' },
  categoryText: { color: '#888', fontWeight: '600' },
  selectedCategoryText: { color: '#000', fontWeight: 'bold' },
  contentInput: { flex: 1, color: '#fff', fontSize: 18, paddingHorizontal: 20, paddingTop: 20 },
});

export default AddNoteScreen;