import { NavigationContext } from '@react-navigation/native';
import { fontStyles } from 'app-assets';
import { observer } from 'mobx-react';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles/header';
interface IProps {
  title?: string
  style?: any
  onPressLeft?: () => void
  leftButton?: boolean;
  leftIcon?: string;
  showBag?: boolean;
  rightButton?: () => React.ReactNode;
  priceOption?: () => React.ReactNode;
  titleStyle?: any;
  renderTitle?: () => React.ReactNode;
}
export const HeaderBase = observer(({ renderTitle, priceOption, rightButton, leftIcon, showBag, title, style, onPressLeft, leftButton, titleStyle }: IProps) => {
  const navigation = React.useContext(NavigationContext);
  const onGoBack = () => {
    navigation?.goBack();
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.viewBtnLeft}>
        {leftButton && (
          <TouchableOpacity
            onPress={onPressLeft || onGoBack}
            style={styles.leftButton}
            hitSlop={{
              top: 10,
              left: 15,
              bottom: 10,
              right: 10,
            }}
          >
            <Icon name={leftIcon || "chevron-back-outline"} style={styles.iconLeft} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.viewTitle}>
        {renderTitle ?
          renderTitle()
          :
          <Text numberOfLines={1} style={[fontStyles.titleLarge, titleStyle]}>
            {title}
          </Text>
        }
      </View>
      <View style={styles.viewBtnRight}>
        {priceOption && priceOption()}
        {rightButton && rightButton()}
      </View>

    </View>
  );
})

