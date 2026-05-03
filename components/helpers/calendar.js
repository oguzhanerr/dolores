import { LocalDate } from '@js-joda/core'
import { LocaleConfig } from 'react-native-calendars'

import { Colors, Fonts, Sizes } from '../../styles'
import { periodPredictionObservable } from '../../local-storage'

LocaleConfig.locales['en'] = {
  monthNames: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  monthNamesShort: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  dayNames: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  dayNamesShort: ['Su','Mo','Tu','We','Th','Fr','Sa'],
}
LocaleConfig.defaultLocale = 'en'

const { shades } = Colors.iconColors.bleeding

export const toCalFormat = (bleedingDaysSortedByDate) => {
  const todayDateString = LocalDate.now().toString()

  return bleedingDaysSortedByDate.reduce((acc, day) => {
    acc[day.date] = {
      customStyles: {
        container: {
          backgroundColor: shades[day.bleeding.value],
        },
        text: {
          color: Colors.turquoiseLight,
          ...(day.date === todayDateString && styles.calendarToday),
        },
      },
    }
    return acc
  }, {})
}

export const predictionToCalFormat = (predictedDays) => {
  if (!periodPredictionObservable.value) return {}
  if (!predictedDays.length) return {}
  const todayDateString = LocalDate.now().toString()
  const middleIndex = (predictedDays[0].length - 1) / 2
  return predictedDays.reduce((acc, setOfDays) => {
    setOfDays.reduce((accSet, day, i) => {
      accSet[day] = {
        customStyles: {
          container: {
            borderColor: shades[3],
            borderStyle: i === middleIndex ? 'solid' : 'dashed',
            borderWidth: 2,
            justifyContent: 'center',
            alignItems: 'center',
          },
        },
      }
      if (day === todayDateString) {
        accSet[day].customStyles.text = styles.calendarToday
      }

      return accSet
    }, acc)
    return acc
  }, {})
}

const FERTILE_WINDOW_DAYS_BEFORE_OVULATION = 5

export const predictedFertileToCalFormat = (predictedMenses, avgCycleLength) => {
  if (!predictedMenses.length || !avgCycleLength) return {}
  const ovulationDay = avgCycleLength - 14
  const fertileStartOffset = ovulationDay - FERTILE_WINDOW_DAYS_BEFORE_OVULATION - 1
  const fertileEndOffset = ovulationDay

  const result = {}
  predictedMenses.forEach((setOfDays) => {
    // use the middle (most likely) date as the cycle start anchor
    const middleIndex = Math.floor(setOfDays.length / 2)
    const cycleStart = LocalDate.parse(setOfDays[middleIndex])
    for (let offset = fertileStartOffset; offset < fertileEndOffset; offset++) {
      const dateStr = cycleStart.plusDays(offset).toString()
      result[dateStr] = {
        customStyles: {
          container: {
            backgroundColor: Colors.turquoiseDark,
          },
          text: {
            color: 'white',
          },
        },
      }
    }
  })
  return result
}

export const todayToCalFormat = () => {
  const todayDateString = LocalDate.now().toString()
  return {
    [todayDateString]: {
      customStyles: {
        text: styles.calendarToday,
      },
    },
  }
}

const styles = {
  calendarToday: {
    fontFamily: 'Jost-Bold',
    fontWeight: 'bold',
    color: Colors.purple,
  },
}

export const calendarTheme = {
  calendarBackground: '#FFFFFF',
  dayTextColor: Colors.greyDark,
  monthTextColor: Colors.purple,
  textDayFontFamily: Fonts.main,
  textMonthFontFamily: Fonts.bold,
  textMonthFontWeight: 'bold',
  textDayHeaderFontFamily: Fonts.bold,
  textDayFontSize: Sizes.small,
  textMonthFontSize: Sizes.subtitle,
  textDayHeaderFontSize: Sizes.small,
  textSectionTitleColor: Colors.orange,
}
