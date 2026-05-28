import {type ConfigProviderProps, theme} from "antd";

export const LightTheme: ConfigProviderProps['theme'] = {
  algorithm: theme.defaultAlgorithm,
  components:{
    Layout: {

      bodyBg: '#fafafb',

      footerBg: '#f5f5f5',
      footerPadding: '24px 24px',

      headerBg: 'white',
      headerHeight: 64,
      headerPadding: '0 50px',
      headerColor: 'black',

      triggerHeight: 48,
      zeroTriggerHeight: 40,
      zeroTriggerWidth: 40,
      lightTriggerBg: '#c1c1c1',
      lightTriggerColor: '#0fab3a',
      triggerBg: '#f8ace4',
      triggerColor: '#0fab3a',

      siderBg: '#fefefe',
      lightSiderBg: '#fefefe',

      fontSize: 14,
      fontSizeSM: 14,
      fontSizeLG: 18,
      fontSizeXL: 26,
    }
  }
};
