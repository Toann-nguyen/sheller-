import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Colors } from 'app-assets';

interface IProps {
  style?: StyleProp<ViewStyle> | undefined;
}
const Hr: React.FC<IProps> = ({ style }) => {
  return (
    <View style={[{ height: 1, backgroundColor: Colors.neutral[3] }, style]} />
  );
};

export { Hr };
