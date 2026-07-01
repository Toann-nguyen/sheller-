/* eslint-disable no-unused-vars */
import { Colors, Fonts } from 'app-assets';
import { Row } from 'native-base';
import React from 'react';
import {
  Image,
  KeyboardTypeOptions, ReturnKeyTypeOptions, StyleProp, StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle
} from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Ionicons';

interface IProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text?: string) => void;
  containerStyle?: StyleProp<ViewStyle> | undefined;
  errMessage?: any;
  keyboardType?: KeyboardTypeOptions | undefined;
  rightIcon?: any;
  onPress?: any;
  onEndEditing?: any;
  secureText?: boolean;
  editable?: boolean;
  type?: string; // email, fullname,
  icon?: any;
  viewInputStyle?: StyleProp<ViewStyle> | undefined;
  tintColor?: string;
  returnKeyboardType?: ReturnKeyTypeOptions
  inputStyle?: StyleProp<TextStyle> | undefined;
  placeholderTextColor?: string;
  clearButtonMode?: boolean;

}
interface IState {
  showIconRight: boolean;
}

const hitSlop = {
  top: 10,
  left: 10,
  right: 10,
  bottom: 10,
};

export class BaseInput2 extends React.Component<IProps, IState> {
  static defaultProps: { errMessage: string; editable: boolean };

  constructor(props: IProps) {
    super(props);
    this.state = {
      showIconRight: false,
    };
  }

  changeInputState = () => {
    const { showIconRight } = this.state;
    this.setState({
      showIconRight: !showIconRight,
    });
  };

  componentDidMount() {
    const { secureText } = this.props;
    if (secureText)
      this.setState({
        showIconRight: secureText,
      });
  }

  onPressEdit = () => {
    const { onPress } = this.props;
    if (onPress) onPress();
  };

  onChangeValue = (text?: string) => {
    const { onChangeText } = this.props;
    if (onChangeText) onChangeText(text);
  };

  render() {
    const {
      placeholder,
      containerStyle,
      secureText,
      value,
      editable,
      keyboardType,
      onEndEditing,
      errMessage,
      type,
      icon,
      viewInputStyle,
      tintColor,
      returnKeyboardType,
      inputStyle,
      placeholderTextColor,
      clearButtonMode
    } = this.props;
    const { showIconRight } = this.state;
    return (
      <Row flex={1} style={containerStyle} alignItems="center" width={"100%"}>
        {editable ? (
          <Row style={[styles.viewInput, viewInputStyle]} flex={1} alignItems="center" width={"100%"}>
            {icon && (
              <Image
                source={icon}
                style={[
                  styles.iconLeft,
                  { tintColor: tintColor || Colors.text.Black },
                  value !== undefined && value?.length > 0 && { tintColor: tintColor || Colors.text.Black },
                ]}
              />
            )}

            <TextInput
              editable={editable}
              value={value}
              style={[styles.input, inputStyle]}
              placeholder={placeholder}
              placeholderTextColor={placeholderTextColor || Colors.text.Light}
              underlineColorAndroid="transparent"
              secureTextEntry={showIconRight}
              onChangeText={this.onChangeValue}
              keyboardType={keyboardType}
              onEndEditing={onEndEditing}
              returnKeyType={returnKeyboardType}
            // variant={'unstyled'}
            />
            {clearButtonMode && value !== undefined && value?.length > 0 &&
              <TouchableOpacity
                onPress={() => { this.onChangeValue(undefined) }}
                hitSlop={hitSlop}
              >
                <Icon name='close-circle-outline' size={20} color={tintColor || Colors.text.Black} />
              </TouchableOpacity>
            }
            {secureText && (
              <TouchableOpacity
                onPress={this.changeInputState}
                hitSlop={hitSlop}
              >
                <Icon name={showIconRight ? "eye-outline" : "eye-off-outline"} size={20} color={tintColor || Colors.text.Black} />
              </TouchableOpacity>
            )}
          </Row>
        ) : (
          <TouchableOpacity
            activeOpacity={1}
            onPress={this.onPressEdit}
            style={styles.viewInput}
          >
            {value !== undefined && value?.length > 0 ? (
              <Text style={styles.txtInput}>{value}</Text>
            ) : (
              <Text style={styles.txtPlace}>{placeholder}</Text>
            )}
          </TouchableOpacity>
        )}
        {errMessage !== null && errMessage.length > 0 && (
          <Text style={styles.error}>{errMessage}</Text>
        )}
      </Row>
    );
  }
}

const styles = StyleSheet.create({
  viewInput: {
    height: 48,
    backgroundColor: Colors.background.Input,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  input: {
    flex: 1,
    height: 48,
    fontFamily: Fonts.family.SFProDisplay,
    fontSize: Fonts.size.Normal,
    color: Colors.text.Black,
  },
  txtInput: {
    fontFamily: Fonts.family.SFProDisplay,
    fontSize: Fonts.size.Normal,
    color: Colors.text.Black,
  },
  txtPlace: {
    fontFamily: Fonts.family.SFProDisplay,
    fontSize: Fonts.size.Normal,
    color: Colors.text.GrayLight,
  },
  icon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginLeft: 6,
    tintColor: Colors.text.GrayIcon,
  },
  iconLeft: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginLeft: 6,
    tintColor: Colors.text.GrayIcon,
    marginRight: 6,
  },
  icon1: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginLeft: 6,
    tintColor: Colors.text.GrayIcon,
  },
  error: {
    fontFamily: Fonts.family.SFProDisplay,
    fontSize: Fonts.size.Small,
    color: Colors.text.Red,
  },
});

BaseInput2.defaultProps = {
  errMessage: '',
  editable: true,
};
