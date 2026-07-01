import { Colors, Fonts } from 'app-assets';
import { getStatusBarHeight } from 'app-common';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    // borderBottomWidth: 1,
    // borderColor: Colors.border.Gray,
    paddingTop: getStatusBarHeight(),
    backgroundColor: "#fff",
    zIndex: 99999
  },
  viewTitle: {
    flex: 1,
    justifyContent: 'center',
    textAlign: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  viewBtnLeft: {
    width: '20%',
    // width: 40,
    // height: 40,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    paddingRight: 12,
  },
  viewBtnRight: {
    width: '20%',
    // width: 40,
    // height: 40,
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    paddingRight: 12,
  },
  leftButton: {

    width: 40,
    height: 40,
    // marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    // marginRight: 35
  },
  iconLeft: {
    fontSize: 24,
    color: Colors.text.Black,
  },
  icClose: {
    height: 13,
    width: 13,
    alignItems: 'center',
  },
  name: {
    // fontFamily: Fonts.family.SFProDisplay,
    fontSize: 16,
    color: Colors.text.Black,
    textAlign: 'center',
    fontWeight: "600",
    fontFamily: Fonts.family.SFProDisplay,
  },
  iconRight: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    tintColor: Colors.text.Black,
  },
  rightButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
});
