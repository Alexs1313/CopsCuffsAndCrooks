import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Image,
  Share,
  Alert,
  Vibration,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CopsCuffsAndCrooksLayout from '../CopsCuffsAndCrooksComponents/CopsCuffsAndCrooksLayout';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useStore } from '../CopsCuffsAndCrooksStore/copsCuffsAndCrooksContext';
import Orientation from 'react-native-orientation-locker';
import { BlurView } from '@react-native-community/blur';

const copsnCuffsNumSafes = 6;
const copsnCuffsLivesCount = 3;
const copsnCuffsMinMs = 500;
const copsnCuffsMaxMs = 1500;
const copsnCuffsTimesKey = 'THIEF_GAME_TIMES_ARRAY';

const copsnCuffsSafeImg = require('../../assets/images/copsncuffssafe.png');
const copsnCuffsThiefImg = require('../../assets/images/copsncuffssafeopen.png');
const copsnCuffsHeartFull = require('../../assets/images/copsncuffslifes.png');
const copsnCuffsHeartEmpty = require('../../assets/images/copsncuffslifesin.png');
const copsnCuffsPauseIcon = require('../../assets/images/copsncuffspause.png');
const copsnCuffsPlayIcon = require('../../assets/images/copsncuffsback.png');

async function copsnCuffsGetAllTimes() {
  try {
    const raw = await AsyncStorage.getItem(copsnCuffsTimesKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

async function copsnCuffsSaveTime(ms) {
  try {
    const arr = await copsnCuffsGetAllTimes();
    arr.push(ms);
    await AsyncStorage.setItem(copsnCuffsTimesKey, JSON.stringify(arr));
  } catch {}
}

async function copsnCuffsGetBestTime() {
  const arr = await copsnCuffsGetAllTimes();
  return arr.length ? Math.max(...arr) : null;
}

export default function CopsCuffsAndCrooksGame() {
  const [copsnCuffsThiefIndex, setCopsnCuffsThiefIndex] = useState(null);
  const [copsnCuffsThiefError, setCopsnCuffsThiefError] = useState(false);
  const [copsnCuffsIsRunning, setCopsnCuffsIsRunning] = useState(false);
  const [copsnCuffsIsPaused, setCopsnCuffsIsPaused] = useState(false);
  const [copsnCuffsLives, setCopsnCuffsLives] = useState(copsnCuffsLivesCount);
  const [copsnCuffsElapsedMs, setCopsnCuffsElapsedMs] = useState(0);
  const [copsnCuffsFinalMs, setCopsnCuffsFinalMs] = useState(null);
  const [copsnCuffsShowPause, setCopsnCuffsShowPause] = useState(false);
  const [copsnCuffsGameOver, setCopsnCuffsGameOver] = useState(null);
  const { isOnGameVibrations } = useStore();
  const copsnCuffsNav = useNavigation();
  const copsnCuffsSpawnRef = useRef(null);
  const copsnCuffsVanishRef = useRef(null);
  const copsnCuffsTimerRef = useRef(null);
  const copsnCuffsStartRef = useRef(0);

  const copsnCuffsRunningRef = useRef(copsnCuffsIsRunning);
  const copsnCuffsPausedRef = useRef(copsnCuffsIsPaused);

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToPortrait();

      return () => Orientation.unlockAllOrientations();
    }, []),
  );

  useEffect(() => {
    copsnCuffsRunningRef.current = copsnCuffsIsRunning;
  }, [copsnCuffsIsRunning]);

  useEffect(() => {
    copsnCuffsPausedRef.current = copsnCuffsIsPaused;
  }, [copsnCuffsIsPaused]);

  useEffect(() => {
    setTimeout(() => {
      copsnCuffsStartGame();
    }, 600);
    return () => {
      copsnCuffsClearTimeouts();
      copsnCuffsClearTimer();
    };
  }, []);

  function copsnCuffsClearTimeouts() {
    if (copsnCuffsSpawnRef.current) clearTimeout(copsnCuffsSpawnRef.current);
    if (copsnCuffsVanishRef.current) clearTimeout(copsnCuffsVanishRef.current);
    copsnCuffsSpawnRef.current = null;
    copsnCuffsVanishRef.current = null;
  }

  function copsnCuffsClearTimer() {
    if (copsnCuffsTimerRef.current) clearInterval(copsnCuffsTimerRef.current);
    copsnCuffsTimerRef.current = null;
  }

  function copsnCuffsRandomMs() {
    return (
      Math.floor(Math.random() * (copsnCuffsMaxMs - copsnCuffsMinMs + 1)) +
      copsnCuffsMinMs
    );
  }

  function copsnCuffsStartTimer() {
    copsnCuffsStartRef.current = Date.now() - copsnCuffsElapsedMs;
    copsnCuffsClearTimer();
    copsnCuffsTimerRef.current = setInterval(() => {
      setCopsnCuffsElapsedMs(Date.now() - copsnCuffsStartRef.current);
    }, 100);
  }

  function copsnCuffsStopTimer() {
    copsnCuffsClearTimer();
  }

  function copsnCuffsSpawnCycle(immediate = false) {
    if (!copsnCuffsRunningRef.current || copsnCuffsPausedRef.current) return;
    copsnCuffsClearTimeouts();

    const spawn = () => {
      if (!copsnCuffsRunningRef.current || copsnCuffsPausedRef.current) return;
      const idx = Math.floor(Math.random() * copsnCuffsNumSafes);
      setCopsnCuffsThiefIndex(idx);
      setCopsnCuffsThiefError(false);
      const visibleMs = Math.max(copsnCuffsRandomMs(), 600);

      copsnCuffsVanishRef.current = setTimeout(() => {
        setCopsnCuffsThiefIndex(current => {
          if (current === idx) copsnCuffsHandleMiss();
          return null;
        });
        copsnCuffsSpawnRef.current = setTimeout(
          () => copsnCuffsSpawnCycle(false),
          150,
        );
      }, visibleMs);
    };

    if (immediate) spawn();
    else copsnCuffsSpawnRef.current = setTimeout(spawn, copsnCuffsRandomMs());
  }

  function copsnCuffsHandleMiss() {
    setCopsnCuffsLives(prev => {
      const newLives = prev - 1;
      if (newLives <= 0) copsnCuffsEndGame();
      return newLives;
    });
  }

  function copsnCuffsTapCell(index) {
    if (!copsnCuffsRunningRef.current || copsnCuffsPausedRef.current) return;
    if (copsnCuffsThiefIndex === index) {
      if (isOnGameVibrations) {
        Vibration.vibrate(60);
        console.log('VIBRATION!');
      }

      if (copsnCuffsVanishRef.current) {
        clearTimeout(copsnCuffsVanishRef.current);
        copsnCuffsVanishRef.current = null;
      }
      setCopsnCuffsThiefIndex(null);
      copsnCuffsSpawnRef.current = setTimeout(
        () => copsnCuffsSpawnCycle(false),
        150,
      );
    }
  }

  async function copsnCuffsEndGame() {
    setCopsnCuffsIsRunning(false);
    copsnCuffsRunningRef.current = false;
    setCopsnCuffsIsPaused(false);
    copsnCuffsPausedRef.current = false;

    copsnCuffsClearTimeouts();
    copsnCuffsStopTimer();

    const finalMs = Date.now() - copsnCuffsStartRef.current;
    setCopsnCuffsFinalMs(finalMs);

    await copsnCuffsSaveTime(finalMs);
    const best = await copsnCuffsGetBestTime();
    setCopsnCuffsGameOver({ timeMs: finalMs, bestMs: best ?? finalMs });

    setCopsnCuffsElapsedMs(0);
  }

  function copsnCuffsStartGame() {
    copsnCuffsClearTimeouts();
    copsnCuffsClearTimer();
    setCopsnCuffsLives(copsnCuffsLivesCount);
    setCopsnCuffsElapsedMs(0);
    setCopsnCuffsFinalMs(null);
    setCopsnCuffsGameOver(null);
    setCopsnCuffsThiefIndex(null);
    setCopsnCuffsThiefError(false);
    setCopsnCuffsIsRunning(true);
    copsnCuffsRunningRef.current = true;
    setCopsnCuffsIsPaused(false);
    copsnCuffsPausedRef.current = false;
    copsnCuffsStartTimer();
    setTimeout(() => {
      copsnCuffsSpawnCycle(true);
    }, 150);
  }

  function copsnCuffsPauseGame() {
    if (!copsnCuffsRunningRef.current) return;
    setCopsnCuffsIsPaused(true);
    copsnCuffsPausedRef.current = true;
    setCopsnCuffsShowPause(true);
    copsnCuffsStopTimer();
    copsnCuffsClearTimeouts();
  }

  function copsnCuffsResumeGame() {
    if (!copsnCuffsRunningRef.current) return;
    setCopsnCuffsIsPaused(false);
    copsnCuffsPausedRef.current = false;
    setCopsnCuffsShowPause(false);
    copsnCuffsStartTimer();
    copsnCuffsSpawnCycle(false);
  }

  function copsnCuffsFormatMs(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  async function copsnCuffsShareTime() {
    if (!copsnCuffsGameOver) return;
    try {
      await Share.share({
        message: `Time: ${copsnCuffsFormatMs(
          copsnCuffsGameOver.timeMs,
        )} Best time: ${copsnCuffsFormatMs(copsnCuffsGameOver.bestMs)}`,
      });
    } catch {
      Alert.alert('Error', 'Failed to share time');
    }
  }

  function copsnCuffsRenderHearts() {
    return (
      <View style={styles.copsnCuffsHeartsRow}>
        {Array.from({ length: copsnCuffsLivesCount }).map((_, i) => (
          <Image
            key={i}
            source={
              i < copsnCuffsLives ? copsnCuffsHeartFull : copsnCuffsHeartEmpty
            }
            style={styles.copsnCuffsHeart}
            resizeMode="contain"
          />
        ))}
      </View>
    );
  }

  return (
    <CopsCuffsAndCrooksLayout>
      {!!copsnCuffsGameOver ? (
        <View style={{ paddingTop: 60, alignItems: 'center' }}>
          {Platform.OS === 'android' ? (
            <Image
              source={require('../../assets/images/andricon.png')}
              style={{ width: 180, height: 160 }}
            />
          ) : (
            <Image
              source={require('../../assets/images/copsncuffshmlogo.png')}
            />
          )}
          <Text style={styles.copsnCuffsBestTimeres}>
            {copsnCuffsFormatMs(copsnCuffsGameOver.timeMs)}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              marginTop: 20,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                copsnCuffsNav.popToTop(), setCopsnCuffsGameOver(null);
              }}
              activeOpacity={0.7}
              style={{
                borderWidth: 5,
                borderColor: '#FBFC3A',
                borderRadius: 20,
              }}
            >
              <LinearGradient
                colors={['#5D0056', '#440052']}
                style={{ borderRadius: 14 }}
              >
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 84,
                    height: 84,
                  }}
                >
                  <Image
                    source={require('../../assets/images/copsncuffsmenu.png')}
                  />
                </View>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={copsnCuffsStartGame}
              activeOpacity={0.7}
              style={{
                borderWidth: 5,
                borderColor: '#FBFC3A',
                borderRadius: 20,
              }}
            >
              <LinearGradient
                colors={['#5D0056', '#440052']}
                style={{ borderRadius: 14 }}
              >
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 84,
                    height: 84,
                  }}
                >
                  <Image
                    source={require('../../assets/images/copsncuffsrestart.png')}
                  />
                </View>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={copsnCuffsShareTime}
              activeOpacity={0.7}
              style={{
                borderWidth: 5,
                borderColor: '#FBFC3A',
                borderRadius: 20,
              }}
            >
              <LinearGradient
                colors={['#5D0056', '#440052']}
                style={{ borderRadius: 14 }}
              >
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 84,
                    height: 84,
                  }}
                >
                  <Image
                    source={require('../../assets/images/copsncuffsshr.png')}
                  />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <Image
            source={require('../../assets/images/copsncuffsresimg.png')}
            style={{ marginTop: 30, marginBottom: 20 }}
          />
        </View>
      ) : (
        <>
          <TouchableOpacity
            style={styles.copsnCuffsBtn}
            onPress={() =>
              copsnCuffsRunningRef.current
                ? copsnCuffsPauseGame()
                : copsnCuffsStartGame()
            }
          >
            <Image
              source={
                copsnCuffsRunningRef.current
                  ? copsnCuffsPauseIcon
                  : copsnCuffsPlayIcon
              }
            />
          </TouchableOpacity>
          <View style={styles.copsnCuffsHeader}>
            <Text style={styles.copsncuffstimetxt}>
              {copsnCuffsFormatMs(copsnCuffsElapsedMs)}
            </Text>
            {copsnCuffsRenderHearts()}
          </View>
          <View style={styles.copsnCuffsGrid}>
            {Array.from({ length: copsnCuffsNumSafes }).map((_, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.copsnCuffsCell}
                activeOpacity={0.9}
                onPress={() => copsnCuffsTapCell(idx)}
              >
                <Image
                  source={copsnCuffsSafeImg}
                  style={styles.copsnCuffsSafe}
                  resizeMode="contain"
                />
                {copsnCuffsThiefIndex === idx && (
                  <View
                    style={styles.copsnCuffsThiefWrapper}
                    pointerEvents="box-none"
                  >
                    {!copsnCuffsThiefError ? (
                      <Image
                        source={copsnCuffsThiefImg}
                        style={styles.copsnCuffsThiefOverlay}
                        onError={() => setCopsnCuffsThiefError(true)}
                      />
                    ) : (
                      <View style={styles.copsnCuffsThiefFallback} />
                    )}
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <Modal
        visible={copsnCuffsShowPause}
        transparent
        animationType="slide"
        statusBarTranslucent={Platform.OS === 'android'}
      >
        {Platform.OS === 'ios' && (
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="dark"
            blurAmount={4}
          />
        )}
        <View style={styles.copsnCuffsModalBackdrop}>
          <TouchableOpacity
            style={styles.copsncuffstimecnt}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#5D0056', '#440052']}
              style={{ borderRadius: 40 }}
            >
              <View>
                <View
                  style={{
                    alignItems: 'center',
                    padding: 20,
                    gap: 20,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      width: '100%',
                      borderWidth: 5,
                      borderColor: '#FBFC3A',
                      borderRadius: 20,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 88,
                    }}
                    activeOpacity={0.7}
                    onPress={() => {
                      copsnCuffsNav.popToTop(), setCopsnCuffsGameOver(null);
                    }}
                  >
                    <LinearGradient colors={['#5D0056', '#440052']}>
                      <Image
                        source={require('../../assets/images/copsncuffsmenu.png')}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={copsnCuffsResumeGame}
                    activeOpacity={0.7}
                    style={{
                      width: '100%',
                      borderWidth: 5,
                      borderColor: '#FBFC3A',
                      borderRadius: 20,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 88,
                    }}
                  >
                    <LinearGradient colors={['#5D0056', '#440052']}>
                      <Image
                        source={require('../../assets/images/copsncuffsrestart.png')}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Modal>
    </CopsCuffsAndCrooksLayout>
  );
}

const styles = StyleSheet.create({
  copsnCuffsHeader: { paddingTop: 100, alignItems: 'center' },
  copsncuffstimetxt: {
    fontSize: 40,
    fontWeight: '800',
    color: '#FEC800',
    marginBottom: 20,
  },
  copsnCuffsBtn: { position: 'absolute', top: 60, left: 20, zIndex: 30 },
  copsnCuffsHeartsRow: { flexDirection: 'row', marginBottom: 25 },
  copsnCuffsHeart: { width: 26, height: 26, marginRight: 6 },
  copsnCuffsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingHorizontal: 30,
  },
  copsnCuffsCell: {
    width: '40%',
    aspectRatio: 1,
    marginVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  copsnCuffsSafe: { width: 135, height: 130 },
  copsnCuffsThiefWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  copsnCuffsModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(13, 0, 89, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  copsnCuffsBestTimeres: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FBFC3A',
    marginTop: 45,
    marginBottom: 47,
  },
  copsncuffstimecnt: {
    borderWidth: 5,
    borderColor: '#FBFC3A',
    borderRadius: 40,
    width: '70%',
    marginTop: 20,
    alignSelf: 'center',
  },
});
