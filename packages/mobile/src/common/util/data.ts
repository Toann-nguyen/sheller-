import { Images } from 'app-assets';
// import { I18n } from 'app-common';

export function updateField(object: any, data: any): void {
  Object.keys(object).forEach((key) => {
    if (key in data && data[key] !== object[key]) {
      // eslint-disable-next-line no-param-reassign
      object[key] = data[key];
    }
  });
}
export const getRoleName = (roleId: number) => {
  switch (roleId) {
    case 1:
      return 'admin';
    case 6:
      return 'center';
    case 7:
      return 'teacher';
    case 3:
      return 'teacher';
    case 4:
      return 'student';
    default:
      return '';
  }
};

export const getRoomTextState = (state) => {
  // const { RoomState } = StaticDatas;
  // switch (state) {
  //   case RoomState.OPEN:
  //     return I18n.t('liveClass.open');
  //   case RoomState.RUNNING:
  //     return I18n.t('liveClass.running');
  //   case RoomState.EXPIRED:
  //     return I18n.t('liveClass.expired');
  //   case RoomState.CLOSED:
  //     return I18n.t('liveClass.closed');
  //   case RoomState.CANCEL:
  //     return I18n.t('liveClass.cancel');
  //   default:
  //     return null;
  // }
};

export const checkExtension = (extension: string) => {
  const { iconPDF, iconPPTX, iconTXT, iconWORD, iconEXCEL, iconJPG, iconPNG } =
    Images;
  switch (extension) {
    case 'pdf':
      return iconPDF;
    case 'ppt':
    case 'pptx':
      return iconPPTX;
    case 'doc':
    case 'docx':
      return iconWORD;
    case 'xls':
    case 'xlsx':
      return iconEXCEL;
    case 'txt':
      return iconTXT;
    case 'jpg':
      return iconJPG;
    case 'png':
      return iconPNG;
    default:
      return iconPDF;
  }
};


export const getRandomColor = () => {
  var rgb: any = [];
  for (var i = 0; i < 3; i++) {
    if (i === 0) {
      let colorNumber = Math.floor(Math.random() * 200);
      rgb.push(colorNumber);
    } else {
      let colorNumber = Math.floor(Math.random() * 255);
      rgb.push(colorNumber);
    }
  }
  return 'rgb(' + rgb.join(',') + ')';
}