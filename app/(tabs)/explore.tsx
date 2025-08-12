import WrapContainer from '@/components/WrapContainer';
import { StyleSheet, Text } from 'react-native';


export default function ExploreScreen() {
  return (
    <WrapContainer>
      <Text>This is explore screen</Text>
    </WrapContainer>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
