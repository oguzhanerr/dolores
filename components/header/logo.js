import React from 'react'
import { StyleSheet } from 'react-native'

import AppText from '../common/app-text'

import { Colors, Fonts, Sizes } from '../../styles'

const Logo = () => {
  return <AppText style={styles.logo}>Dolores</AppText>
}

const styles = StyleSheet.create({
  logo: {
    // the header itself is Colors.purple, so the wordmark must contrast against it
    color: Colors.white,
    fontFamily: Fonts.display,
    fontSize: Sizes.huge,
    // display faces clip without explicit headroom
    lineHeight: Sizes.huge * 1.25,
  },
})

export default Logo
