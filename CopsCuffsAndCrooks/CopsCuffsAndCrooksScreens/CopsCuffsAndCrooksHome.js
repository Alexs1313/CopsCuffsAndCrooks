import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CopsCuffsAndCrooksLayout from '../CopsCuffsAndCrooksComponents/CopsCuffsAndCrooksLayout';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useStore } from '../CopsCuffsAndCrooksStore/copsCuffsAndCrooksContext';
import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Sound from 'react-native-sound';

const CopsCuffsAndCrooksHome = () => {
  const navigation = useNavigation();
  const {
    getBestTime,
    volume,
    setIsOnGameVibrations,
    isOnGameMusic,
    setIsOnGameMusic,
  } = useStore();
  const [bestTime, setBestTime] = useState(null);

  const [copsncuffsGameTrackIndex, setCopsncuffsGameTrackIndex] = useState(0);
  const [sound, setSound] = useState(null);
  const copsncuffsGameTracks = [
    'hit-and-run-hartzmann-main-version-8965-02-00.mp3',
    'hit-and-run-hartzmann-main-version-8965-02-00.mp3',
  ];

  useEffect(() => {
    playCopsncuffsGameTrack(copsncuffsGameTrackIndex);

    return () => {
      if (sound) {
        sound.stop(() => {
          sound.release();
        });
      }
    };
  }, [copsncuffsGameTrackIndex]);

  const playCopsncuffsGameTrack = index => {
    if (sound) {
      sound.stop(() => {
        sound.release();
      });
    }

    const trackPath = copsncuffsGameTracks[index];

    const newPartyDareSound = new Sound(trackPath, Sound.MAIN_BUNDLE, error => {
      if (error) {
        console.log('❌', error);
        return;
      }

      newPartyDareSound.play(success => {
        if (success) {
          console.log('✅');
          setCopsncuffsGameTrackIndex(
            prevIndex => (prevIndex + 1) % copsncuffsGameTracks.length,
          );
        } else {
          console.log('❌');
        }
      });
      setSound(newPartyDareSound);
    });
  };

  useFocusEffect(
    useCallback(() => {
      loadBgGameMusic();
      loadGameVibration();
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      async function fetchBest() {
        const best = await getBestTime();
        setBestTime(best);
      }
      fetchBest();
    }, []),
  );

  useEffect(() => {
    const setVolumeBasedOnGameMusic = async () => {
      try {
        const musicValue = await AsyncStorage.getItem(
          'CopsCuffsAndCrooksMusic',
        );

        const isGameBgMusicOn = JSON.parse(musicValue);
        setIsOnGameMusic(isGameBgMusicOn);
        if (sound) {
          sound.setVolume(isGameBgMusicOn ? volume : 0);
        }
      } catch (error) {
        console.error('Error', error);
      }
    };

    setVolumeBasedOnGameMusic();
  }, [sound, volume]);

  useEffect(() => {
    if (sound) {
      sound.setVolume(isOnGameMusic ? volume : 0);
    }
  }, [volume, isOnGameMusic]);

  const loadBgGameMusic = async () => {
    try {
      const musicValue = await AsyncStorage.getItem('CopsCuffsAndCrooksMusic');

      const isGameBgMusicOn = JSON.parse(musicValue);
      setIsOnGameMusic(isGameBgMusicOn);
    } catch (error) {
      console.error('Error', error);
    }
  };

  const loadGameVibration = async () => {
    try {
      const vibrValue = await AsyncStorage.getItem(
        'CopsCuffsAndCrooksVibration',
      );
      if (vibrValue !== null) {
        const isVibrationOn = JSON.parse(vibrValue);

        setIsOnGameVibrations(isVibrationOn);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  function formatMs(ms) {
    if (ms === null) return '00:00';
    const totalSeconds = Math.floor(ms / 1000);
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  return (
    <CopsCuffsAndCrooksLayout>
      <TouchableOpacity
        style={styles.copsncuffsskpbtn}
        activeOpacity={0.7}
        onPress={() => navigation.navigate('CopsCuffsAndCrooksSettings')}
      >
        <Image source={require('../../assets/images/copsncuffssett.png')} />
      </TouchableOpacity>
      <View style={styles.copsncuffscontainer}>
        {Platform.OS === 'android' ? (
          <Image
            source={require('../../assets/images/andricon.png')}
            style={{ width: 220, height: 200 }}
          />
        ) : (
          <Image source={require('../../assets/images/copsncuffshmlogo.png')} />
        )}
        <View style={styles.copsncuffstimecnt}>
          <LinearGradient
            colors={['#5D0056', '#440052']}
            style={{
              borderRadius: 20,
            }}
          >
            <View
              style={{
                paddingHorizontal: 12,
                paddingTop: 8,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Image
                source={require('../../assets/images/copsncuffshmcp.png')}
              />
              <View style={{ alignItems: 'center', paddingHorizontal: 12 }}>
                <Text style={styles.copsncuffsbesttime}>Best time:</Text>
                <Text style={styles.copsncuffsbesttimevalue}>
                  {formatMs(bestTime)}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <TouchableOpacity
          style={{
            borderWidth: 5,
            borderColor: '#FBFC3A',
            borderRadius: 20,
            width: 196,
            marginTop: 39,
          }}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('CopsCuffsAndCrooksGame')}
        >
          <LinearGradient
            colors={['#5D0056', '#440052']}
            style={{
              borderRadius: 20,
            }}
          >
            <View
              style={{
                height: 88,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Image
                source={require('../../assets/images/copsncuffsplay.png')}
              />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 20,
            gap: 20,
          }}
        >
          <TouchableOpacity
            style={{
              borderWidth: 5,
              borderColor: '#FBFC3A',
              borderRadius: 20,
              width: 88,
            }}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('CopsCuffsAndCrooksStories')}
          >
            <LinearGradient
              colors={['#5D0056', '#440052']}
              style={{
                borderRadius: 20,
              }}
            >
              <View
                style={{
                  height: 88,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Image
                  source={require('../../assets/images/copsncuffsinf.png')}
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              borderWidth: 5,
              borderColor: '#FBFC3A',
              borderRadius: 20,
              width: 88,
            }}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('CopsCuffsAndCrooksSaved')}
          >
            <LinearGradient
              colors={['#5D0056', '#440052']}
              style={{
                borderRadius: 20,
              }}
            >
              <View
                style={{
                  height: 88,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Image
                  source={require('../../assets/images/copsncuffssvd.png')}
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </CopsCuffsAndCrooksLayout>
  );
};

const styles = StyleSheet.create({
  copsncuffscontainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 20,
    paddingBottom: 40,
  },
  copsncuffsskpbtn: {
    alignSelf: 'flex-end',
    marginTop: 60,
    marginRight: 20,
  },
  copsncuffstitle: {
    marginTop: 30,
    marginHorizontal: 40,
    fontSize: 24,
    fontWeight: '600',
    color: '#FBFC3A',
    textAlign: 'center',
    marginBottom: 40,
  },
  copsncuffsbuttontext: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FBFC3A',
  },
  copsncuffsbesttime: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FBFC3A',
  },
  copsncuffsbesttimevalue: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FBFC3A',
  },
  copsncuffstimecnt: {
    borderWidth: 5,
    borderColor: '#FBFC3A',
    borderRadius: 20,
    width: '80%',
    marginTop: 30,
  },
});

export default CopsCuffsAndCrooksHome;
