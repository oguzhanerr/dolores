const red = '#c3000d'
export const shadesOfRed = ['#e7999e', '#db666d', '#cf323d', '#c3000d'] // light to dark

const blue = '#6975ab'
const shadesOfBlue = ['#c4dbff', '#97a8d5', blue, '#3c4281', '#0d0d55'] // light to dark
const yellow = '#facc00'
const shadesOfYellow = ['#fdeeab', yellow] // light to dark
const violet = '#4d006b'
const shadesOfViolet = ['#c4abce', '#8a579d', violet] // light to dark
const pink = '#FF2D7A'
const shadesOfPink = ['#ffb3d1', '#ff70aa', pink] // light to dark
const lightGreen = '#bccd67'
const orange = '#C084FC'
const mint = '#6ca299'
const turquoiseDark = '#00C6D4'

export default {
  white: '#FFFFFF',
  greyDark: '#555',
  grey: '#888',
  greyLight: '#CCC',
  greyVeryLight: '#F4F4F4',
  orange: '#C084FC',
  purple: '#FF2D7A',
  purpleLight: '#ff70aa',
  turquoiseDark: turquoiseDark,
  turquoise: '#b3f0f4',
  turquoiseLight: '#FFFFFF',
  iconColors: {
    bleeding: {
      color: red,
      shades: shadesOfRed,
    },
    temperature: {
      color: turquoiseDark,
    },
    mucus: {
      color: blue,
      shades: shadesOfBlue,
    },
    cervix: {
      color: yellow,
      shades: shadesOfYellow,
    },
    sex: {
      color: violet,
      shades: shadesOfViolet,
    },
    desire: {
      color: pink,
      shades: shadesOfPink,
    },
    pain: {
      color: lightGreen,
      shades: [lightGreen],
    },
    mood: {
      color: orange,
      shades: [orange],
    },
    note: {
      color: mint,
      shades: [mint],
    },
  },
}
