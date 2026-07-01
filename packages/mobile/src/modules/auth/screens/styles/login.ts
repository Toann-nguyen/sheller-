import { Colors, Fonts } from 'app-assets';
import { getStatusBarHeight, isIpadOrTablet, isIphoneX } from 'app-common';
import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');
const STYLE_WIDTH = isIpadOrTablet ? '50%' : (238 * width) / 375;
const heightLogo = isIpadOrTablet ? '20%' : (55 * width) / 375;

const styles = StyleSheet.create({
  containerScroll: {
    flex: 1,
    backgroundColor: "#fff",
    width: '100%',
    height: '100%',
  },
  container: {
    marginTop: getStatusBarHeight(),
    flex: 1,
  },
  logoImage: {
    alignItems: 'center',
    alignSelf: 'center',
    width: STYLE_WIDTH,
    height: heightLogo,
    resizeMode: 'contain',
  },
  title: {
    fontSize: Fonts.size.Title,
    color: Colors.text.Black,
    fontFamily: Fonts.family.SFProDisplay,
    textAlign: 'center',
    lineHeight: 40,
    marginHorizontal: 50,
    marginBottom: 20,
  },
  txtChildTitle: {
    fontSize: Fonts.size.Normal,
    color: Colors.text.Light,
    fontFamily: Fonts.family.SFProDisplay,
    textAlign: 'center',
    marginBottom: 32,
  },
  viewInput: {
    height: 48,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    flex: 1,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderRadius: 4,
    color: '#fff',
    borderColor: Colors.neutral[3]
  },
  bannerTitle: {
    fontSize: Fonts.size.Medium,
    fontWeight: 'bold',
    color: Colors.text.Green,
    marginTop: isIpadOrTablet ? 20 : -20,
    alignSelf: 'center',
  },
  buttonTestDevice: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.text.Green,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  forgotContainer: {
    marginBottom: 20,
  },
  forgotPassword: {
    color: Colors.text.GrayIcon,
    textDecorationLine: 'underline',
    fontFamily: Fonts.family.SFProDisplay,
    alignSelf: 'flex-end',
  },

  centerArea: {
    marginTop: getStatusBarHeight() + 12,
    zIndex: 1,
  },
  inputArea: {
    marginHorizontal: 12,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  footer: {
    bottom: isIphoneX() ? 20 : 10,
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 100,
  },
  copyrightText: {
    color: Colors.text.Gray,
    fontSize: Fonts.size.Small,
    textAlign: 'center',
  },

  viewTxtRegister: {
    flexDirection: 'row',
    marginTop: 16,
    alignSelf: 'center',
  },
  txtRegister: {
    color: Colors.text.Orange,
    textDecorationLine: 'underline',
    fontFamily: Fonts.family.SFProDisplay,
  },
  txtNoAccount: {
    color: Colors.text.GrayIcon,
    fontFamily: Fonts.family.SFProDisplay,
  },
  viewLastLogin: {
    alignSelf: 'center',
    marginTop: 48,
  },
  viewChangeLanguage: {},
  buttonSetting: {
    padding: 8,
    backgroundColor: Colors.text.Green,
  },
  viewDev: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 20,
  },
});

export default styles;
