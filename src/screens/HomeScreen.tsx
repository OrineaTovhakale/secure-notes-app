import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
  Animated,
} from 'react-native';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Category } from '../context/NotesContext';
import { Ionicons } from '@expo/vector-icons';

const categories: Category[] = ['work', 'study', 'personal'];

const HomeScreen = () => {
  const { notes, deleteNote, searchNotes, sortNotes } = useNotes();
  const { user, logout } = useAuth();
  const navigation = useNavigation<any>();

  const [selectedCategory, setSelectedCategory] = useState<Category>('work');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'dateAsc' | 'dateDesc'>('dateDesc');

  const filteredNotes = searchNotes(searchQuery)
    .filter(note => note.category === selectedCategory)
    .sort((a, b) => {
      const dateA = new Date(a.dateAdded).getTime();
      const dateB = new Date(b.dateAdded).getTime();
      return sortOrder === 'dateDesc' ? dateB - dateA : dateA - dateB;
    });

  const handleDelete = (id: string) => {
    Alert.alert('Delete Note', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteNote(id) },
    ]);
  };

  const renderNote = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.noteCard}
      onPress={() => navigation.navigate('EditNote', { noteId: item.id })}
    >
      <View style={styles.noteHeader}>
        <Text style={styles.noteTitle}>{item.title || 'Untitled'}</Text>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <Ionicons name="trash-outline" size={24} color="#ff4444" />
        </TouchableOpacity>
      </View>
      <Text style={styles.noteContent} numberOfLines={3}>
        {item.content}
      </Text>
      <Text style={styles.noteDate}>
        {new Date(item.dateAdded).toLocaleDateString()} 
        {item.dateEdited && ` • Edited`}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.username}!</Text>
          <Text style={styles.subtitle}>Your secure notes</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle-outline" size={40} color="#00d4ff" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search notes..."
        placeholderTextColor="#666"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Category Tabs */}
      <View style={styles.tabContainer}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.tab,
              selectedCategory === cat && styles.activeTab,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[
              styles.tabText,
              selectedCategory === cat && styles.activeTabText
            ]}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Sort Button */}
      <TouchableOpacity
        style={styles.sortButton}
        onPress={() => setSortOrder(prev => prev === 'dateDesc' ? 'dateAsc' : 'dateDesc')}
      >
        <Ionicons name={sortOrder === 'dateDesc' ? "arrow-down" : "arrow-up"} size={20} color="#fff" />
        <Text style={styles.sortText}>Date</Text>
      </TouchableOpacity>

      {/* Notes List */}
      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={renderNote}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No notes yet. Tap + to add one!</Text>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddNote')}
      >
        <Ionicons name="add" size={30} color="#000" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  greeting: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  subtitle: { color: '#888', fontSize: 16 },
  searchInput: {
    backgroundColor: '#111',
    color: '#fff',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
  },
  tabContainer: { flexDirection: 'row', margin: 20, marginTop: 10 },
  tab: { flex: 1, padding: 12, alignItems: 'center', borderRadius: 12, backgroundColor: '#111' },
  activeTab: { backgroundColor: '#00d4ff' },
  tabText: { color: '#888', fontWeight: '600' },
  activeTabText: { color: '#000', fontWeight: 'bold' },
  sortButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end', marginRight: 20, backgroundColor: '#333', padding: 10, borderRadius: 20 },
  sortText: { color: '#fff', marginLeft: 5 },
  noteCard: { backgroundColor: '#111', marginHorizontal: 20, marginVertical: 8, padding: 18, borderRadius: 16 },
  noteHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  noteTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', flex: 1 },
  noteContent: { color: '#ccc', fontSize: 15, lineHeight: 22 },
  noteDate: { color: '#666', fontSize: 12, marginTop: 10 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 50, fontSize: 18 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#00d4ff',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
});

export default HomeScreen;