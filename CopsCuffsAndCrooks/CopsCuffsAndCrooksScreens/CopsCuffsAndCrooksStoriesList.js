import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import CopsCuffsAndCrooksLayout from '../CopsCuffsAndCrooksComponents/CopsCuffsAndCrooksLayout';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useStore } from '../CopsCuffsAndCrooksStore/copsCuffsAndCrooksContext';
import { useCallback } from 'react';

const copsncuffsstories = [
  {
    id: 1,
    copsncuffstitle: 'Donut Duty',
    copsncuffssubtitle:
      'I was just about to bite into a fresh donut when the alarm went off… coincidence? I think not.',
  },
  {
    id: 2,
    copsncuffstitle: 'Midnight Chase',
    copsncuffssubtitle:
      'The city slept, but one crook thought he could outrun the law — he didn’t expect my flashlight reflexes.',
  },
  {
    id: 3,
    copsncuffstitle: 'Handcuffs and Hotdogs',
    copsncuffssubtitle:
      'You’d be surprised how many criminals I’ve caught while holding lunch in the other hand.',
  },
  {
    id: 4,
    copsncuffstitle: 'The Great Escape… Almost',
    copsncuffssubtitle:
      'He jumped a fence. I jumped higher. Gravity did the rest.',
  },
  {
    id: 5,
    copsncuffstitle: 'Sirens and Secrets',
    copsncuffssubtitle:
      'When the siren lights up the night, secrets have nowhere to hide.',
  },
  {
    id: 6,
    copsncuffstitle: 'Sneakers of Justice',
    copsncuffssubtitle:
      'My old shoes squeak like a mouse, but somehow that makes me faster.',
  },
  {
    id: 7,
    copsncuffstitle: 'Coffee Break Interrupted',
    copsncuffssubtitle:
      'Just once, I’d like to finish a cup of coffee without someone yelling “Stop! Thief!”',
  },
  {
    id: 8,
    copsncuffstitle: 'The Case of the Missing Wallet',
    copsncuffssubtitle:
      'Spoiler alert: it wasn’t missing, just stuck to the thief’s shoe. True story.',
  },
  {
    id: 9,
    copsncuffstitle: 'Chase Down Chinatown',
    copsncuffssubtitle:
      'Lanterns, noodles, and one very slippery suspect. That night was wild.',
  },
  {
    id: 10,
    copsncuffstitle: 'Undercover at the Ice Cream Truck',
    copsncuffssubtitle:
      'I had to blend in… and maybe try all the flavors. Purely for research.',
  },
  {
    id: 11,
    copsncuffstitle: 'The Bicycle Bandit',
    copsncuffssubtitle: 'He had speed. I had determination… and a shortcut.',
  },
  {
    id: 12,
    copsncuffstitle: 'Alarm at the Jewelry Store',
    copsncuffssubtitle:
      'He thought he could outshine diamonds. Turns out, handcuffs sparkle too.',
  },
  {
    id: 13,
    copsncuffstitle: 'Too Fast, Too Curious',
    copsncuffssubtitle: 'Curiosity caught the cat, but speed caught the crook.',
  },
  {
    id: 14,
    copsncuffstitle: 'The Midnight Snorer',
    copsncuffssubtitle:
      'Tried to sneak up on a suspect, but my partner’s snoring ruined the whole operation.',
  },
  {
    id: 15,
    copsncuffstitle: 'Sticky Situation',
    copsncuffssubtitle:
      'Note to self: never chase a thief through a glue factory again.',
  },
  {
    id: 16,
    copsncuffstitle: 'Lights, Camera, Arrest!',
    copsncuffssubtitle:
      'Someone was livestreaming their getaway. Let’s just say the comments didn’t age well.',
  },
  {
    id: 17,
    copsncuffstitle: 'Operation Pizza Slice',
    copsncuffssubtitle:
      'Tracked the thief through pizza boxes — turns out, extra cheese leaves great evidence.',
  },
  {
    id: 18,
    copsncuffstitle: 'The Case of the Vanishing Socks',
    copsncuffssubtitle:
      'Not every mystery is a crime… but this one was personal.',
  },
  {
    id: 19,
    copsncuffstitle: 'Caught by a Cat',
    copsncuffssubtitle:
      'The suspect tripped over a stray cat. Justice comes in many forms.',
  },
  {
    id: 20,
    copsncuffstitle: 'The Final Donut',
    copsncuffssubtitle:
      'Every hero’s story ends somewhere. Mine? At the donut shop, right where it began.',
  },
];

const CopsCuffsAndCrooksStoriesList = ({ selectedScreen }) => {
  const navigation = useNavigation();
  const { getCopsnCuffsStories, copsnCuffsSavedList } = useStore();
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;

  useFocusEffect(
    useCallback(() => {
      getCopsnCuffsStories();
    }, []),
  );

  const storiesList =
    selectedScreen === 'saved' ? copsnCuffsSavedList : copsncuffsstories;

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

          {storiesList.map((story, index) => (
            <TouchableOpacity
              style={styles.copsncuffstimecnt}
              activeOpacity={0.7}
              key={index}
              onPress={() =>
                navigation.navigate('CopsCuffsAndCrooksStoriesDetails', {
                  story,
                  selectedScreen,
                })
              }
            >
              <LinearGradient
                colors={['#5D0056', '#440052']}
                style={{
                  borderRadius: 20,
                }}
              >
                <View
                  style={{
                    padding: 20,
                    alignItems: isLandscape ? 'center' : 'flex-start',
                  }}
                >
                  <Text
                    style={[
                      styles.copsncuffsbesttime,
                      { textAlign: isLandscape ? 'center' : 'left' },
                    ]}
                  >
                    {story.copsncuffstitle}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </CopsCuffsAndCrooksLayout>
      <Image
        source={require('../../assets/images/copsncuffsstoriesim.png')}
        style={{ position: 'absolute', bottom: -30, left: 0 }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  copsncuffscontainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 60,
    paddingBottom: 320,
  },
  copsncuffsskpbtn: { position: 'absolute', top: 10, left: 20, zIndex: 20 },
  copsncuffsbesttime: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
  },
  copsncuffstimecnt: {
    borderWidth: 5,
    borderColor: '#FBFC3A',
    borderRadius: 20,
    width: '80%',
    marginTop: 20,
  },
});

export default CopsCuffsAndCrooksStoriesList;
