import { alpha } from '@mui/material/styles'

// ----------------------------------------------------------------------

function createGradient(color1, color2) {
  return `linear-gradient(to bottom, ${color1}, ${color2})`
}

// SETUP COLORS
const GREY = {
  0: '#FFFFFF',
  100: '#E9E9E9',
  200: '#D9D9D9',
  300: '#C4C4C4',
  400: '#9D9D9D',
  500: '#7B7B7B',
  600: '#555555',
  700: '#434343',
  800: '#262626',
  900: '#000000',
  500_8: alpha('#7B7B7B', 0.08),
  500_12: alpha('#7B7B7B', 0.12),
  500_16: alpha('#7B7B7B', 0.16),
  500_24: alpha('#7B7B7B', 0.24),
  500_32: alpha('#7B7B7B', 0.32),
  500_48: alpha('#7B7B7B', 0.48),
  500_56: alpha('#7B7B7B', 0.56),
  500_80: alpha('#7B7B7B', 0.8)
}

const PRIMARY = {
  lighter: '#5f53c1',
  light: '#4a3eac',
  main: "#DB9E30",
  dark: '#2b2465',
  darker: '#1f1a48',
  contrastText: '#FFF'
}
const SECONDARY = {
  lighter: '#DEDEDE',
  light: '#BBBBBB',
  main:  '#004B39', 
  dark: '#C4C4C4',
  darker: '#1F1F1F',
  contrastText: '#FFF'
}
const INFO = {
  lighter: '#D0F2FF',
  light: '#74CAFF',
  main: '#1890FF',
  dark: '#0C53B7',
  darker: '#04297A',
  contrastText: '#FFF'
}
const SUCCESS = {
  lighter: '#E9FCD4',
  light: '#AAF27F',
  main: '#54D62C',
  dark: '#229A16',
  darker: '#08660D',
  contrastText: GREY[800]
}
const WARNING = {
  lighter: '#FFF7CD',
  light: '#FFE16A',
  main: '#FFC107',
  dark: '#B78103',
  darker: '#7A4F01',
  contrastText: GREY[800]
}
const ERROR = {
  lighter: '#FFE7D9',
  light: '#FFA48D',
  main: '#FF4842',
  dark: '#B72136',
  darker: '#7A0C2E',
  contrastText: '#fff'
}

const GRADIENTS = {
  primary: createGradient(PRIMARY.light, PRIMARY.main),
  info: createGradient(INFO.light, INFO.main),
  success: createGradient(SUCCESS.light, SUCCESS.main),
  warning: createGradient(WARNING.light, WARNING.main),
  error: createGradient(ERROR.light, ERROR.main)
}

const CHART_COLORS = {
  violet: ['#826AF9', '#9E86FF', '#D0AEFF', '#F7D2FF'],
  blue: ['#2D99FF', '#83CFFF', '#A5F3FF', '#CCFAFF'],
  green: ['#2CD9C5', '#60F1C8', '#A4F7CC', '#C0F2DC'],
  yellow: ['#FFE700', '#FFEF5A', '#FFF7AE', '#FFF3D6'],
  red: ['#FF6C40', '#FF8F6D', '#FFBD98', '#FFF2D4']
}

const palette = {
  common: { black: '#000000', white: '#FFF' },
  primary: { ...PRIMARY },
  secondary: { ...SECONDARY },
  info: { ...INFO },
  success: { ...SUCCESS },
  warning: { ...WARNING },
  error: { ...ERROR },
  grey: GREY,
  gradients: GRADIENTS,
  chart: CHART_COLORS,
  divider: GREY[500_24],
  text: { primary: GREY[800], secondary: GREY[600], disabled: GREY[500] },
  background: { paper: '#FFF', default: '#FFF', neutral: GREY[200] },
  action: {
    active: GREY[600],
    hover: GREY[500_8],
    selected: GREY[500_16],
    disabled: GREY[500_80],
    disabledBackground: GREY[500_24],
    focus: GREY[500_24],
    hoverOpacity: 0.08,
    disabledOpacity: 0.48
  }
}

export default palette
