import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import CopsCuffsAndCrooksStack from './CopsCuffsAndCrooks/CopsCuffsAndCrooksNav/CopsCuffsAndCrooksStack';
import { ContextProvider } from './CopsCuffsAndCrooks/CopsCuffsAndCrooksStore/copsCuffsAndCrooksContext';
import CopsCuffsAndCrooksLoader from './CopsCuffsAndCrooks/CopsCuffsAndCrooksComponents/CopsCuffsAndCrooksLoader';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 4500);
  }, []);

  return (
    <NavigationContainer>
      <ContextProvider>
        {isLoading ? <CopsCuffsAndCrooksLoader /> : <CopsCuffsAndCrooksStack />}
      </ContextProvider>
    </NavigationContainer>
  );
};

export default App;
