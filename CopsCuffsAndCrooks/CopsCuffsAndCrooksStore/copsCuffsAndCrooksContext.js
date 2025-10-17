import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

export const StoreContext = createContext(undefined);

export const useStore = () => {
  return useContext(StoreContext);
};

const TIMES_KEY = 'THIEF_GAME_TIMES_ARRAY';

export async function getAllTimes() {
  try {
    const raw = await AsyncStorage.getItem(TIMES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to get times', e);
    return [];
  }
}

export async function saveTime(ms) {
  try {
    const arr = await getAllTimes();
    arr.push(ms);
    await AsyncStorage.setItem(TIMES_KEY, JSON.stringify(arr));
  } catch (e) {
    console.error('Failed to save time', e);
  }
}

export async function getBestTime() {
  const arr = await getAllTimes();
  return arr.length ? Math.max(...arr) : null;
}

export const ContextProvider = ({ children }) => {
  const [isOnGameMusic, setIsOnGameMusic] = useState(false);
  const [isOnGameVibrations, setIsOnGameVibrations] = useState(false);
  const [soundLevel, updateSoundLevel] = useState(1.0);

  const [copsnCuffsSavedList, setCopsnCuffsSavedList] = useState([]);

  const saveCopsnCuffsStory = async story => {
    try {
      const stored = await AsyncStorage.getItem('copsncuffsstories');
      let stories = stored !== null ? JSON.parse(stored) : [];

      const updatedStories = [...stories, story];

      await AsyncStorage.setItem(
        'copsncuffsstories',
        JSON.stringify(updatedStories),
      );
    } catch (e) {
      console.error('e', e);
    }
  };

  const getCopsnCuffsStories = async () => {
    try {
      const savedData = await AsyncStorage.getItem('copsncuffsstories');
      const parsed = JSON.parse(savedData);

      if (parsed != null) {
        setCopsnCuffsSavedList(parsed);
      }
    } catch (error) {
      console.log('e', error);
    }
  };

  const delCopsnCuffsStory = async selStory => {
    const jsonValue = await AsyncStorage.getItem('copsncuffsstories');
    let data = jsonValue != null ? JSON.parse(jsonValue) : [];

    const filtered = data.filter(item => item.id !== selStory.id);

    setCopsnCuffsSavedList(filtered);
    await AsyncStorage.setItem('copsncuffsstories', JSON.stringify(filtered));
  };

  // bg game music

  useEffect(() => {
    (async () => {
      try {
        const fetchedVol = await AsyncStorage.getItem('volume');
        if (fetchedVol !== null && !isNaN(parseFloat(fetchedVol))) {
          updateSoundLevel(parseFloat(fetchedVol));
        }
      } catch (err) {
        console.log('Error', err);
      }
    })();
  }, []);

  const adjustVolumeLevel = async newLevel => {
    try {
      const stringifiedLevel = `${newLevel}`;
      await AsyncStorage.setItem('volume', stringifiedLevel);
      updateSoundLevel(newLevel);
    } catch (err) {
      console.log('Error', err);
    }
  };

  const value = {
    delCopsnCuffsStory,
    volume: soundLevel,
    setVolume: adjustVolumeLevel,
    getCopsnCuffsStories,
    saveCopsnCuffsStory,
    copsnCuffsSavedList,
    isOnGameVibrations,
    setIsOnGameVibrations,
    isOnGameMusic,
    setIsOnGameMusic,
    getBestTime,
    saveTime,
    getAllTimes,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};
