import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

export type Category = 'work' | 'study' | 'personal';

export type Note = {
  id: string;
  title?: string;
  content: string;
  category: Category;
  dateAdded: string;
  dateEdited?: string;
};

type NotesContextType = {
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'dateAdded'>) => Promise<void>;
  updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  searchNotes: (query: string) => Note[];
  sortNotes: (criteria: 'dateAsc' | 'dateDesc') => Note[];
};

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const { user } = useAuth();

  const storageKey = user ? `notes_${user.email}` : 'notes_guest';

  useEffect(() => {
    loadNotes();
  }, [user]);

  const loadNotes = async () => {
    try {
      const stored = await AsyncStorage.getItem(storageKey);
      if (stored) setNotes(JSON.parse(stored));
    } catch (e) {
      console.log('Failed to load notes');
    }
  };

  const saveNotes = async (newNotes: Note[]) => {
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(newNotes));
      setNotes(newNotes);
    } catch (e) {
      console.log('Failed to save notes');
    }
  };

  const addNote = async (noteData: Omit<Note, 'id' | 'dateAdded'>) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    };
    await saveNotes([...notes, newNote]);
  };

  const updateNote = async (id: string, updates: Partial<Note>) => {
    const updatedNotes = notes.map(note =>
      note.id === id
        ? { ...note, ...updates, dateEdited: new Date().toISOString() }
        : note
    );
    await saveNotes(updatedNotes);
  };

  const deleteNote = async (id: string) => {
    await saveNotes(notes.filter(note => note.id !== id));
  };

  const searchNotes = (query: string): Note[] => {
    if (!query.trim()) return notes;
    const lowerQuery = query.toLowerCase();
    return notes.filter(note =>
      note.content.toLowerCase().includes(lowerQuery) ||
      note.title?.toLowerCase().includes(lowerQuery)
    );
  };

  const sortNotes = (criteria: 'dateAsc' | 'dateDesc'): Note[] => {
    const sorted = [...notes];
    return sorted.sort((a, b) => {
      const dateA = new Date(a.dateAdded).getTime();
      const dateB = new Date(b.dateAdded).getTime();
      return criteria === 'dateAsc' ? dateA - dateB : dateB - dateA;
    });
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote, searchNotes, sortNotes }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) throw new Error('useNotes must be used within NotesProvider');
  return context;
};
