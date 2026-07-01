/* eslint-disable no-unused-vars */
import { Colors, Fonts, Images } from 'app-assets';
import React from 'react';
import {
  Image,
  KeyboardTypeOptions, StyleSheet, Text,
  TextInput, TouchableOpacity, View
} from 'react-native';

interface IProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  containerStyle?: any;
  errMessage?: any;
  keyboardType?: KeyboardTypeOptions | undefined;
  rightIcon?: any;
  onPress?: any;
  onEndEditing?: any;
  secureText?: boolean;
  editable?: boolean;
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

export class BaseInput extends React.Component<IProps, IState> {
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

  onChangeValue = (text:string) => {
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
    } = this.props;
    const { showIconRight } = this.state;
    return (
      <View style={containerStyle}>
        {editable ? (
          <View style={styles.viewInput}>
            <TextInput
              editable={editable}
              value={value}
              style={styles.input}
              placeholder={placeholder}
              underlineColorAndroid="transparent"
              secureTextEntry={showIconRight}
              onChangeText={this.onChangeValue}
              keyboardType={keyboardType}
              onEndEditing={onEndEditing}
            />

            {secureText && (
              <TouchableOpacity
                onPress={this.changeInputState}
                hitSlop={hitSlop}
              >
                <Image
                  source={showIconRight ? Images.iconLock : Images.iconUnLock}
                  style={styles.icon}
                />
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={1}
            onPress={this.onPressEdit}
            style={styles.viewInput}
          >
            {value ? (
              <Text style={styles.txtInput}>{value}</Text>
            ) : (
              <Text style={styles.txtPlace}>{placeholder}</Text>
            )}
          </TouchableOpacity>
        )}
        {errMessage !== null && errMessage.length > 0 && (
          <Text style={styles.error}>{errMessage}</Text>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create<any>({
  viewInput: {
    // flex: 1,
    height: 45,
    backgroundColor: Colors.border.Gray,
    borderRadius: 4,
    alignItems: 'center',
    paddingHorizontal: 16,
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    height: 45,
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
  },
  error: {
    fontFamily: Fonts.family.SFProDisplay,
    fontSize: Fonts.size.Small,
    color: Colors.text.Red,
  },
});

BaseInput.defaultProps = {
  errMessage: '',
  editable: true,
};
