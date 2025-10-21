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
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useStore } from '../CopsCuffsAndCrooksStore/copsCuffsAndCrooksContext';
import { useCallback, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CopsCuffsAndCrooksStoriesDetails = ({ route }) => {
  const navigation = useNavigation();
  const { story, selectedScreen } = route.params;
  const [toggleCopsnCuffsIcon, setToggleCopsnCuffsIcon] = useState(false);
  const { delCopsnCuffsStory, getCopsnCuffsStories, saveCopsnCuffsStory } =
    useStore();

  useFocusEffect(
    useCallback(() => {
      renderCopsnCuffsLocations(story);
      getCopsnCuffsStories();
    }, []),
  );

  const toggleSavedIcon = selectedStory => {
    if (toggleCopsnCuffsIcon)
      delCopsnCuffsStory(selectedStory), setToggleCopsnCuffsIcon(false);
    else saveCopsnCuffsStory(selectedStory), setToggleCopsnCuffsIcon(true);
  };

  const renderCopsnCuffsLocations = async item => {
    const jsonValue = await AsyncStorage.getItem('copsncuffsstories');
    const favoritesList = JSON.parse(jsonValue);

    if (favoritesList != null) {
      let data = favoritesList.find(fav => fav.id === item.id);

      return data == null
        ? setToggleCopsnCuffsIcon(false)
        : setToggleCopsnCuffsIcon(true);
    }
  };

  const shareCopsnCuffsStory = async () => {
    try {
      await Share.share({
        message: `${story.copsncuffstitle}
${story.copsncuffssubtitle}
        `,
      });
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  return (
    <>
      <CopsCuffsAndCrooksLayout>
        <View style={styles.copsncuffscontainer}>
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
              {selectedScreen === 'saved' ? 'Saved' : 'Stories'}
            </Text>
          ) : (
            <Image
              source={require('../../assets/images/copsncuffsscrlog.png')}
              style={{ marginBottom: 20 }}
            />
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
                  padding: 30,
                  alignItems: 'center',
                }}
              >
                <Text style={styles.copsncuffsbesttime}>
                  {story.copsncuffstitle}
                </Text>
                <Text style={styles.copsncuffsdescr}>
                  {story.copsncuffssubtitle}
                </Text>

                <View
                  style={{
                    flexDirection: 'row',
                    gap: 20,
                    alignSelf: 'flex-end',
                    zIndex: 100,
                  }}
                >
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={shareCopsnCuffsStory}
                  >
                    <Image
                      source={require('../../assets/images/copsncuffsshr.png')}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => toggleSavedIcon(story)}
                  >
                    {toggleCopsnCuffsIcon ? (
                      <Image
                        source={require('../../assets/images/copsncuffssvdcrd.png')}
                      />
                    ) : (
                      <Image
                        source={require('../../assets/images/copsncuffssvcrd.png')}
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>
      </CopsCuffsAndCrooksLayout>
      <Image
        source={require('../../assets/images/copsncuffsstoriesim.png')}
        style={{ position: 'absolute', bottom: -30, left: -80 }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  copsncuffscontainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 60,
    paddingBottom: 230,
  },
  copsncuffsskpbtn: { position: 'absolute', top: 10, left: 20, zIndex: 120 },
  copsncuffsbesttime: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
  },
  copsncuffsdescr: {
    fontSize: 20,
    fontWeight: '500',
    color: '#fff',
    marginTop: 20,
    marginBottom: 30,
    textAlign: 'center',
  },
  copsncuffstimecnt: {
    borderWidth: 5,
    borderColor: '#FBFC3A',
    borderRadius: 20,
    width: '84%',
    marginTop: 20,
  },
});

export default CopsCuffsAndCrooksStoriesDetails;
