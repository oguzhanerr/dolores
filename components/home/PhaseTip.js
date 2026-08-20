import React from 'react'
import PropTypes from 'prop-types'
import { StyleSheet, View } from 'react-native'

import AppText from '../common/app-text'

import { Colors, Fonts, Sizes, Spacing } from '../../styles'

// The clinical phase name still has to appear, so she can tell where she is at
// a glance. Everything after it is the Dolores voice.
const PHASE_LABELS = {
  menstrualPeak: 'Menstrual phase',
  menstrual: 'Menstrual phase',
  follicular: 'Follicular phase',
  ovulation: 'Ovulation',
  earlyLuteal: 'Luteal phase',
  lateLuteal: 'Luteal phase',
}

const PHASE_HEADLINES = {
  menstrualPeak: 'Demolition week',
  menstrual: 'On the mend',
  follicular: 'Back in business',
  ovulation: 'Peak everything',
  earlyLuteal: 'Cosy era',
  lateLuteal: 'Everyone is annoying',
}

// Body, mood and energy, one line each at most. Rotated by cycle day so the
// card changes daily but stays put if she reopens the app.
const PHASE_TIPS = {
  menstrualPeak: [
    'Day one, menstruating missy! Everything aches and that is allowed. Hot water bottle, snacks, zero guilt. 🩸',
    'Peak cramp o clock. Your body is doing demolition work, so be nice to it. Painkillers are not cheating! 🛋️',
    'Energy is in the bin today and that is completely normal. Cancel something you did not fancy anyway. 🐬',
  ],
  menstrual: [
    'The worst is behind you, period princess! Energy is creeping back. Still no heroics though. ✨',
    'Bleeding is winding down. You might fancy a short walk. You might also fancy the sofa. Both valid! 🛁',
    'Iron levels are having a moment. Eat something green and something delicious. 💅',
  ],
  follicular: [
    'Follicular era! Oestrogen is climbing and so is your mood. Brilliant week for starting things. ✨',
    'Brain is sharp, energy is rising. Book the thing, send the message, be ambitious! 🐬',
    'Skin behaving, mood improving, everything a bit easier. Enjoy it, babyless bestie! 💖',
  ],
  ovulation: [
    'Peak everything! Energy, mood and confidence all maxed. Also peak fertile, so eyes open. 👀',
    'You are magnetic today. Use it for good. Or for chaos. Your call! ✨',
    'Ovulation station, highest energy of the whole cycle. Go and be slightly unreasonable. 🐬',
  ],
  earlyLuteal: [
    'Luteal loveliness! Progesterone is up and things are getting cosier. Energy still perfectly decent. 🌸',
    'A bit less bouncy, still very capable. Good week for finishing what you started. ✨',
    'You may want more snacks than usual. That is science, not weakness! 🍫',
  ],
  lateLuteal: [
    'Late luteal. Patience is thin, cravings are loud, everyone is annoying. Completely normal! 😬',
    'Energy is dipping and the ick is strong. Lower the bar and protect your evenings. 🛋️',
    'Period incoming, menstruating missy. Stock up on snacks and bin the optional plans. 🐬',
  ],
}

const PhaseTip = ({ phase, cycleDayNumber }) => {
  if (!phase || !PHASE_TIPS[phase]) return null

  const tips = PHASE_TIPS[phase]
  const tip = tips[Math.abs(cycleDayNumber || 0) % tips.length]

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <AppText style={styles.phase}>{PHASE_LABELS[phase]}</AppText>
        {cycleDayNumber ? (
          <AppText style={styles.day}>day {cycleDayNumber}</AppText>
        ) : null}
      </View>
      <AppText style={styles.headline}>{PHASE_HEADLINES[phase]}</AppText>
      <AppText style={styles.tip}>{tip}</AppText>
    </View>
  )
}

PhaseTip.propTypes = {
  phase: PropTypes.string,
  cycleDayNumber: PropTypes.number,
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.purpleLight,
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.small,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  phase: {
    color: Colors.turquoiseDark,
    fontFamily: Fonts.bold,
    fontSize: Sizes.footnote,
    textTransform: 'uppercase',
  },
  day: {
    color: Colors.grey,
    fontSize: Sizes.footnote,
    textTransform: 'uppercase',
  },
  headline: {
    color: Colors.purple,
    fontFamily: Fonts.bold,
    fontSize: Sizes.subtitle,
    lineHeight: Sizes.subtitle * 1.25,
    marginTop: Spacing.tiny,
  },
  tip: {
    color: Colors.greyDark,
    fontSize: Sizes.small,
    lineHeight: Sizes.small * 1.45,
    marginTop: Spacing.tiny,
  },
})

export default PhaseTip
