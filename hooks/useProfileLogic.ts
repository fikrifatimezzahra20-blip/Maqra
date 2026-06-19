import { Alert } from 'react-native'; 
import * as ImagePicker from 'expo-image-picker';
import { useProfileStore } from '../store/profileStore';
import { useBooksStore } from '../store/booksStore';
import { useSessionsStore } from '../store/sessionsStore';
import { calculateTotalPages, calculateReadingTime } from '../lib/statistics';
import { useStreak } from './useStreak';

export const useProfileLogic = () => {
  const { profile, updateProfile } = useProfileStore();
  const books = useBooksStore((state) => state.books);
  const sessions = useSessionsStore((state) => state.sessions);
  const { streak } = useStreak();

  const readBooks = books.filter(b => b.status === 'Completed').length;
  const totalBooks = books.length;
  const totalPages = calculateTotalPages(books);
  const readingTimeHours = Math.floor(calculateReadingTime(sessions) / 60); 

  const recentHistory = [...sessions].reverse().slice(0, 3).map((session, index) => {
    const book = books.find(b => b.id === session.bookId);
    return {
      id: session.id || index.toString(),
      title: book?.title || 'Unknown Book',
      cover: book?.cover || 'https://via.placeholder.com/150',
      date: new Date(session.startTime).toLocaleDateString(), 
      duration: `${Math.floor(session.duration / 60)} mins`,
      pages: `${session.pagesRead || 0} pages`
    };
  });

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission refusée", "Maqra a besoin de l'accès à la caméra pour continuer.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      updateProfile({ photoUrl: result.assets[0].uri });
    }
  };

  const pickFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission refusée", "Maqra a besoin de l'accès à vos photos pour continuer.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      updateProfile({ photoUrl: result.assets[0].uri });
    }
  };

  const handleChangePhoto = () => {
    Alert.alert(
      "Photo de profil",
      "D'où voulez-vous importer votre photo ?",
      [
        { text: "Prendre une photo", onPress: takePhoto },
        { text: "Choisir depuis la galerie", onPress: pickFromGallery },
        { text: "Annuler", style: "cancel" }
      ]
    );
  };
  const handleNameChange = (newName: string) => {
    updateProfile({ name: newName });
  };

  return {
    profile,
    readBooks,
    totalBooks,
    totalPages,
    readingTimeHours,
    streak,
    recentHistory,
    handleChangePhoto,
    handleNameChange
  };
};