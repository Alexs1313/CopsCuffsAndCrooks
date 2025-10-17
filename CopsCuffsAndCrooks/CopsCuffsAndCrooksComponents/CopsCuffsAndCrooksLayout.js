import { ImageBackground, ScrollView } from 'react-native';

const CopsCuffsAndCrooksLayout = ({ children }) => {
  return (
    <ImageBackground
      source={require('../../assets/images/copsncuffsbg.png')}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </ImageBackground>
  );
};

export default CopsCuffsAndCrooksLayout;
