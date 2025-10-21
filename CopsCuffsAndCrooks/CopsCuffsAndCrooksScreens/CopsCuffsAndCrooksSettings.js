import {
  Alert,
  Image,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CopsCuffsAndCrooksLayout from '../CopsCuffsAndCrooksComponents/CopsCuffsAndCrooksLayout';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../CopsCuffsAndCrooksStore/copsCuffsAndCrooksContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const CopsCuffsAndCrooksSettings = () => {
  const navigation = useNavigation();
  const {
    isOnGameVibrations,
    setIsOnGameVibrations,
    isOnGameMusic,
    setIsOnGameMusic,
    getBestTime,
  } = useStore();

  const [bestTime, setBestTime] = useState(null);

  useEffect(() => {
    async function fetchBest() {
      const best = await getBestTime();
      setBestTime(best);
    }
    fetchBest();
  }, []);

  function formatMs(ms) {
    if (ms === null) return '00:00';
    const totalSeconds = Math.floor(ms / 1000);
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  const toggleGameVibration = async value => {
    try {
      await AsyncStorage.setItem(
        'CopsCuffsAndCrooksVibration',
        JSON.stringify(value),
      );
      setIsOnGameVibrations(value);
    } catch (error) {
      console.log('Error', error);
    }
  };

  const toggleGameMusic = async value => {
    try {
      await AsyncStorage.setItem(
        'CopsCuffsAndCrooksMusic',
        JSON.stringify(value),
      );
      setIsOnGameMusic(value);
    } catch (error) {
      console.log('Error', error);
    }
  };

  async function shareBestGameTime() {
    try {
      await Share.share({
        message: `My best time in Cops, Cuffs and Crooks is: ${formatMs(
          bestTime,
        )}`,
      });
    } catch {
      Alert.alert('Error', 'Failed to share time');
    }
  }

  return (
    <CopsCuffsAndCrooksLayout>
      <View style={styles.copsncuffscontainer}>
        <View style={{ alignItems: 'center' }}>
          <TouchableOpacity
            style={styles.copsncuffsskpbtn}
            activeOpacity={0.7}
            onPress={() => navigation.goBack('')}
          >
            <Image source={require('../../assets/images/copsncuffsback.png')} />
          </TouchableOpacity>
          {Platform.OS === 'android' ? (
            <Text
              style={{
                marginTop: 20,
                fontSize: 24,
                fontWeight: '600',
                color: '#FBFC3A',
                textAlign: 'center',
                marginBottom: 20,
              }}
            >
              Settings
            </Text>
          ) : (
            <Image
              source={require('../../assets/images/copsncuffsscrlog.png')}
              style={{ marginBottom: 20 }}
            />
          )}
        </View>
        <View style={{ paddingHorizontal: 40, marginTop: 30 }}>
          {Platform.OS === 'ios' && (
            <View
              style={{
                marginBottom: 10,
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.copsncuffswrapper}
                onPress={() => toggleGameMusic(!isOnGameMusic)}
              >
                <Text style={styles.copsncuffssetttxt}>Music</Text>
                {isOnGameMusic ? (
                  <Image
                    source={require('../../assets/images/copsncuffsoff.png')}
                  />
                ) : (
                  <Image
                    source={require('../../assets/images/copsncuffson.png')}
                  />
                )}
              </TouchableOpacity>

              <View style={styles.copsncuffsline} />
            </View>
          )}
          <View
            style={{
              marginBottom: 10,
              marginTop: 10,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => toggleGameVibration(!isOnGameVibrations)}
              style={styles.copsncuffswrapper}
            >
              <Text style={styles.copsncuffssetttxt}>Vibration</Text>
              {isOnGameVibrations ? (
                <Image
                  source={require('../../assets/images/copsncuffsoff.png')}
                />
              ) : (
                <Image
                  source={require('../../assets/images/copsncuffson.png')}
                />
              )}
            </TouchableOpacity>

            <View style={styles.copsncuffsline} />
          </View>
        </View>

        <View style={styles.copsncuffstimecnt}>
          <LinearGradient
            colors={['#5D0056', '#440052']}
            style={{
              borderRadius: 20,
            }}
          >
            <View
              style={{
                paddingHorizontal: 10,
                paddingTop: 20,
              }}
            >
              <View style={{ alignItems: 'center', paddingHorizontal: 12 }}>
                <Text style={styles.copsncuffsbesttime}>
                  Share the best time:
                </Text>
                <Text style={styles.copsncuffsbesttimevalue}>
                  {formatMs(bestTime)}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingRight: 30,
                }}
              >
                <Image
                  source={require('../../assets/images/copsncuffssettim.png')}
                />

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={shareBestGameTime}
                >
                  <Image
                    source={require('../../assets/images/copsncuffsshr.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    </CopsCuffsAndCrooksLayout>
  );
};

const styles = StyleSheet.create({
  copsncuffscontainer: {
    flex: 1,
    marginTop: 60,
    paddingBottom: 30,
  },
  copsncuffsskpbtn: { position: 'absolute', top: 10, left: 20 },
  copsncuffsbesttime: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FBFC3A',
    marginBottom: 10,
  },
  copsncuffstimecnt: {
    borderWidth: 5,
    borderColor: '#FBFC3A',
    borderRadius: 20,
    width: '80%',
    marginTop: 20,
    alignSelf: 'center',
  },
  copsncuffsbesttimevalue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FBFC3A',
  },
  copsncuffssetttxt: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  copsncuffsline: {
    width: '100%',
    height: 1,
    backgroundColor: '#FBFC3A',
    marginTop: 10,
  },
  copsncuffswrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default CopsCuffsAndCrooksSettings;
