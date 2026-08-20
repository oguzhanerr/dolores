import React from 'react'
import PropTypes from 'prop-types'
import { SafeAreaView, ScrollView, View } from 'react-native'
import { ScaledSheet } from 'react-native-size-matters'
import { useTranslation } from 'react-i18next'

import AppText from '../common/app-text'
import StatsOverview from './StatsOverview'

import cycleModule from '../../lib/cycle'
import { getCycleLengthStats as getCycleInfo } from '../../lib/cycle-length'
import { formatDecimal } from '../helpers/cycle-day'
import { humanizeDate } from '../helpers/format-date'

import { Colors, Containers, Sizes, Spacing, Typography } from '../../styles'

const ItemDivider = () => <View style={styles.divider} />

const TableHeader = () => (
  <View style={styles.tableRow}>
    <View style={styles.accentCell}>
      <AppText style={styles.tableHeader}>Cycle start</AppText>
    </View>
    <View style={styles.cell}>
      <AppText style={styles.tableHeader}>Length</AppText>
    </View>
    <View style={styles.cell}>
      <AppText style={styles.tableHeader}>Bleeding</AppText>
    </View>
  </View>
)

const TableRow = ({ item }) => {
  const { t } = useTranslation()
  if (!item) return null
  const { date, cycleLength, bleedingLength } = item
  return (
    <View style={styles.tableRow}>
      <View style={styles.accentCell}>
        <AppText>{humanizeDate(date)}</AppText>
      </View>
      <View style={styles.cell}>
        <AppText>{t('shared.day', { count: cycleLength })}</AppText>
      </View>
      <View style={styles.cell}>
        <AppText>{t('shared.day', { count: bleedingLength })}</AppText>
      </View>
    </View>
  )
}

TableRow.propTypes = {
  item: PropTypes.shape({
    date: PropTypes.string,
    cycleLength: PropTypes.number,
    bleedingLength: PropTypes.number,
  }),
}

const Stats = () => {
  const { t } = useTranslation(null, { keyPrefix: 'stats' })

  const { getAllCycleLengths, getStats } = cycleModule()
  const cycleLengths = getAllCycleLengths()
  const numberOfCycles = cycleLengths.length
  const cycleData =
    numberOfCycles > 0
      ? getCycleInfo(cycleLengths)
      : { minimum: '—', maximum: '—', stdDeviation: '—' }

  const standardDeviation = cycleData.stdDeviation
    ? formatDecimal(cycleData.stdDeviation, 1)
    : '—'

  const statsData = [
    [cycleData.minimum, t('overview.min')],
    [cycleData.maximum, t('overview.max')],
    [standardDeviation, t('overview.standardDeviation')],
    [numberOfCycles, t('overview.completedCycles')],
  ]

  if (cycleData.mean) {
    cycleData.mean = formatDecimal(cycleData.mean, 1)
  }

  const periodDetails = getStats()

  return (
    <SafeAreaView style={styles.pageContainer}>
      <ScrollView contentContainerStyle={styles.overviewContainer}>
        <AppText>{t('intro')}</AppText>
        {numberOfCycles === 0 ? (
          <AppText>{t('noData')}</AppText>
        ) : (
          <>
            <View style={styles.container}>
              <View style={styles.columnLeft}>
                <AppText
                  numberOfLines={1}
                  ellipsizeMode="clip"
                  style={styles.accentPurpleGiant}
                >
                  {cycleData.mean}
                </AppText>
                <AppText style={styles.accentPurpleHuge}>
                  {t('overview.days')}
                </AppText>
                <AppText style={styles.accentOrange}>
                  {t('overview.average')}
                </AppText>
              </View>
              <View style={styles.columnRight}>
                <StatsOverview data={statsData} />
              </View>
            </View>

            {periodDetails && periodDetails.length > 0 && (
              <View style={styles.tableContainer}>
                <View style={styles.tableHeaderDivider}>
                  <TableHeader />
                </View>
                {periodDetails.map((item, i) => (
                  <View key={item.date}>
                    {i > 0 && <ItemDivider />}
                    <TableRow item={item} />
                  </View>
                ))}
              </View>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const column = { flexDirection: 'column' }

const styles = ScaledSheet.create({
  accentOrange: {
    ...Typography.accentOrange,
    fontSize: Sizes.small,
  },
  accentPurpleGiant: {
    ...Typography.accentPurpleGiant,
    marginTop: Spacing.base * -2,
  },
  accentPurpleHuge: {
    ...Typography.accentPurpleHuge,
    marginTop: Spacing.base * -1,
  },
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  columnLeft: {
    ...column,
    flex: 3,
  },
  columnRight: {
    ...column,
    flex: 5,
    paddingTop: Spacing.small,
  },
overviewContainer: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
  },
  pageContainer: {
    ...Containers.pageContainer,
  },
  tableContainer: {
    marginTop: Spacing.base,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.tiny,
    backgroundColor: 'white',
  },
  tableHeader: {
    ...Typography.accentOrange,
    paddingVertical: Spacing.small,
  },
  tableHeaderDivider: {
    borderBottomColor: Colors.purple,
    borderBottomWidth: 2,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: Colors.grey,
  },
  cell: {
    flex: 2,
    justifyContent: 'center',
  },
  accentCell: {
    flex: 3,
    justifyContent: 'center',
  },
})

export default Stats
