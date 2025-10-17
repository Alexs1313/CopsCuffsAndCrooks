import { createStackNavigator } from '@react-navigation/stack';
import CopsCuffsAndCrooksOnboard from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksOnboard';
import CopsCuffsAndCrooksHome from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksHome';
import CopsCuffsAndCrooksStories from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksStoriesList';
import CopsCuffsAndCrooksStoriesDetails from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksStoriesDetails';
import CopsCuffsAndCrooksSaved from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksSaved';
import CopsCuffsAndCrooksSettings from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksSettings';
import CopsCuffsAndCrooksGame from '../CopsCuffsAndCrooksScreens/CopsCuffsAndCrooksGame';

const Stack = createStackNavigator();

const CopsCuffsAndCrooksStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="CopsCuffsAndCrooksOnboard"
        component={CopsCuffsAndCrooksOnboard}
      />
      <Stack.Screen
        name="CopsCuffsAndCrooksHome"
        component={CopsCuffsAndCrooksHome}
      />
      <Stack.Screen
        name="CopsCuffsAndCrooksStories"
        component={CopsCuffsAndCrooksStories}
      />
      <Stack.Screen
        name="CopsCuffsAndCrooksStoriesDetails"
        component={CopsCuffsAndCrooksStoriesDetails}
      />
      <Stack.Screen
        name="CopsCuffsAndCrooksSaved"
        component={CopsCuffsAndCrooksSaved}
      />
      <Stack.Screen
        name="CopsCuffsAndCrooksSettings"
        component={CopsCuffsAndCrooksSettings}
      />
      <Stack.Screen
        name="CopsCuffsAndCrooksGame"
        component={CopsCuffsAndCrooksGame}
      />
    </Stack.Navigator>
  );
};

export default CopsCuffsAndCrooksStack;
