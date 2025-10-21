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
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const CopsCuffsAndCrooksOnboard = () => {
  const [copsnCuffsCurrScreenSlide, setCopsnCuffsCurrScreenSlide] = useState(0);
  const [isVisibleOnboardScreen, setIsVisibleOnboardScreen] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisibleOnboardScreen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <CopsCuffsAndCrooksLayout>
      {isVisibleOnboardScreen ? (
        <>
          <TouchableOpacity
            style={styles.copsncuffsskpbtn}
            activeOpacity={0.7}
            onPress={() => navigation.replace('CopsCuffsAndCrooksHome')}
          >
            <Image source={require('../../assets/images/copsncuffsskip.png')} />
          </TouchableOpacity>
          <View style={styles.copsncuffscontainer}>
            {Platform.OS === 'android' ? (
              <Image
                source={require('../../assets/images/andricon.png')}
                style={{ width: 220, height: 200 }}
              />
            ) : (
              <Image
                source={require('../../assets/images/copsncuffsonblog.png')}
              />
            )}
            <Text style={styles.copsncuffstitle}>
              {copsnCuffsCurrScreenSlide === 0 &&
                'Hey rookie! The city’s full of sneaky crooks — and we’ve got work to do!'}
              {copsnCuffsCurrScreenSlide === 1 &&
                'Tap to move, swipe to chase! Don’t let those thieves get away!'}
              {copsnCuffsCurrScreenSlide === 2 &&
                'Use your gear wisely — cuffs to arrest, sirens for speed, donuts for power!'}
              {copsnCuffsCurrScreenSlide === 3 &&
                'Good job, officer! Catch crooks, earn badges, and unlock your best police stories!'}
            </Text>

            {copsnCuffsCurrScreenSlide === 0 && (
              <Image
                source={require('../../assets/images/copsncuffsonbim1.png')}
              />
            )}
            {copsnCuffsCurrScreenSlide === 1 && (
              <Image
                source={require('../../assets/images/copsncuffsonbim2.png')}
              />
            )}
            {copsnCuffsCurrScreenSlide === 2 && (
              <Image
                source={require('../../assets/images/copsncuffsonbim3.png')}
              />
            )}
            {copsnCuffsCurrScreenSlide === 3 && (
              <Image
                source={require('../../assets/images/copsncuffsonbim4.png')}
              />
            )}

            <TouchableOpacity
              style={{
                borderWidth: 5,
                borderColor: '#FBFC3A',
                borderRadius: 20,
                width: '75%',
              }}
              activeOpacity={0.7}
              onPress={() => {
                if (copsnCuffsCurrScreenSlide < 3) {
                  setCopsnCuffsCurrScreenSlide(copsnCuffsCurrScreenSlide + 1);
                } else {
                  navigation.replace('CopsCuffsAndCrooksHome');
                }
              }}
            >
              <LinearGradient
                colors={['#5D0056', '#440052']}
                style={{
                  borderRadius: 20,
                  height: 70,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={styles.copsncuffsbuttontext}>
                  {copsnCuffsCurrScreenSlide === 0 && 'Let’s Begin the Patrol!'}
                  {copsnCuffsCurrScreenSlide === 1 && 'Got it, Chief!'}
                  {copsnCuffsCurrScreenSlide === 2 && 'Ready to Chase!'}
                  {copsnCuffsCurrScreenSlide === 3 && 'Start the Chase!'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          {Platform.OS === 'android' ? (
            <Image
              source={require('../../assets/images/andricon.png')}
              style={{ width: 250, height: 250 }}
            />
          ) : (
            <Image
              source={require('../../assets/images/copsncuffsloaderlogo.png')}
            />
          )}
        </View>
      )}
    </CopsCuffsAndCrooksLayout>
  );
};

const styles = StyleSheet.create({
  copsncuffscontainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
});

export default CopsCuffsAndCrooksOnboard;
