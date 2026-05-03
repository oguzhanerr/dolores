import React from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import PropTypes from 'prop-types'
import AppText from './common/app-text'
import Button from './common/button'
import PhaseVisuals from './home/PhaseVisuals'

import cycleModule from '../lib/cycle'
import { getCycleLengthStats } from '../lib/cycle-length'
import { determinePredictionText } from './helpers/home'
import { periodPredictionObservable } from '../local-storage'

import { Colors, Fonts, Sizes, Spacing } from '../styles'
import { LocalDate } from '@js-joda/core'
import { useTranslation } from 'react-i18next'

const DEFAULT_CYCLE_LENGTH = 28

function getPhase(cycleDayNumber, cycleLengths) {
  if (!cycleDayNumber) return null
  const avgLength =
    cycleLengths.length > 0
      ? Math.round(getCycleLengthStats(cycleLengths).mean)
      : DEFAULT_CYCLE_LENGTH
  const ovulation = avgLength - 14

  if (cycleDayNumber <= 2) return 'menstrualPeak'
  if (cycleDayNumber <= 5) return 'menstrual'
  if (cycleDayNumber < ovulation - 1) return 'follicular'
  if (cycleDayNumber <= ovulation + 2) return 'ovulation'
  if (cycleDayNumber <= ovulation + 8) return 'earlyLuteal'
  return 'lateLuteal'
}

function getFertileWindowText(cycleDayNumber, cycleLengths) {
  if (!cycleDayNumber) return null
  const avgLength =
    cycleLengths.length > 0
      ? Math.round(getCycleLengthStats(cycleLengths).mean)
      : DEFAULT_CYCLE_LENGTH
  const ovulation = avgLength - 14
  const fertileStart = ovulation - 5
  const fertileEnd = ovulation + 1

  const nicknames = ['period princess', 'menstruating missy', 'luteal loveliness', 'babyless bestie']
  const nick = nicknames[cycleDayNumber % nicknames.length]

  if (cycleDayNumber >= fertileStart && cycleDayNumber <= fertileEnd) {
    return `Fertile window! Eyes open, ${nick} 👀`
  }
  if (cycleDayNumber < fertileStart) {
    return `Fertile window in ~${fertileStart - cycleDayNumber} days, ${nick} 🐬`
  }
  return `Safe zone! All clear, ${nick} ✨`
}

const Home = ({ navigate, setDate }) => {
  const { t } = useTranslation()

  const todayDateString = LocalDate.now().toString()
  const { getCycleDayNumber, getPredictedMenses, getAllCycleLengths } = cycleModule()
  const cycleDayNumber = getCycleDayNumber(todayDateString)
  const isPeriodPredictionEnabled = periodPredictionObservable.value
  const prediction = determinePredictionText(getPredictedMenses(), t)
  const cycleLengths = getAllCycleLengths()

  const phase = getPhase(cycleDayNumber, cycleLengths)
  const fertileText = getFertileWindowText(cycleDayNumber, cycleLengths)

  function navigateToCycleDayView() {
    setDate(todayDateString)
    navigate('CycleDay')
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {fertileText && (
        <View style={styles.line}>
          <AppText style={styles.highlight}>{fertileText}</AppText>
        </View>
      )}

      {isPeriodPredictionEnabled && (
        <View style={styles.line}>
          <AppText style={styles.highlight}>{prediction}</AppText>
        </View>
      )}

      <PhaseVisuals phase={phase} />

      <View style={styles.largePadding} />
      <Button isCTA isSmall={false} onPress={navigateToCycleDayView}>
        {t('labels.home.addDataForToday')}
      </Button>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.turquoiseLight,
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: Spacing.large,
    paddingTop: Spacing.base,
  },
  line: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.small,
  },
  highlight: {
    color: Colors.purple,
    fontFamily: Fonts.bold,
    fontSize: Sizes.small,
  },
largePadding: {
    padding: Spacing.large,
  },
})

Home.propTypes = {
  navigate: PropTypes.func,
  setDate: PropTypes.func,
}

export default Home
