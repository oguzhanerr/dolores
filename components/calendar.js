import React from 'react'
import PropTypes from 'prop-types'
import { StyleSheet, View } from 'react-native'
import { CalendarList } from 'react-native-calendars'

import { getBleedingDaysSortedByDate } from '../db'
import cycleModule from '../lib/cycle'
import { getCycleLengthStats } from '../lib/cycle-length'
import {
  calendarTheme,
  predictionToCalFormat,
  predictedFertileToCalFormat,
  toCalFormat,
  todayToCalFormat,
} from './helpers/calendar'
import { mergeDeep } from '../common/object'

const CalendarView = ({ setDate, navigate }) => {
  const bleedingDays = getBleedingDaysSortedByDate()
  const { getPredictedMenses, getAllCycleLengths } = cycleModule()
  const predictedMenses = getPredictedMenses()
  const cycleLengths = getAllCycleLengths()
  const avgCycleLength = cycleLengths.length > 0
    ? Math.round(getCycleLengthStats(cycleLengths).mean)
    : null

  const passDateToDayView = ({ dateString }) => {
    setDate(dateString)
    navigate('CycleDay')
  }

  const markedDates = mergeDeep(
    {
      ...todayToCalFormat(),
      ...toCalFormat(bleedingDays),
      ...predictedFertileToCalFormat(predictedMenses, avgCycleLength),
    },
    predictionToCalFormat(predictedMenses)
  )

  return (
    <View style={styles.container}>
      <CalendarList
        // If firstDay=1 week starts from Monday. Note that dayNames and dayNamesShort should still start from Sunday.
        firstDay={1}
        onDayPress={passDateToDayView}
        markedDates={markedDates}
        markingType="custom"
        theme={calendarTheme}
        // Max amount of months allowed to scroll to the past.
        pastScrollRange={120}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
})

CalendarView.propTypes = {
  setDate: PropTypes.func.isRequired,
  navigate: PropTypes.func.isRequired,
}

export default CalendarView
