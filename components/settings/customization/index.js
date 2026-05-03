import React, { useState } from 'react'
import { Alert } from 'react-native'
import { useTranslation } from 'react-i18next'
import AppPage from '../../common/app-page'
import Button from '../../common/button'
import Segment from '../../common/segment'
import TrackingCategorySwitch from '../../common/tracking-category-switch'

import {
  desireTrackingCategoryObservable,
  moodTrackingCategoryObservable,
  noteTrackingCategoryObservable,
  painTrackingCategoryObservable,
  saveDesireTrackingCategory,
  saveMoodTrackingCategory,
  saveNoteTrackingCategory,
  savePainTrackingCategory,
  saveSexTrackingCategory,
  sexTrackingCategoryObservable,
} from '../../../local-storage'
import { tryToImportWithDelete, updateCycleStartsForAllCycleDays } from '../../../db'
import { PeriodPrediction } from './sections/period-prediction'

function buildSeedData() {
  const days = []
  // 4 cycles covering ~3 months back from today (2026-05-03)
  // Cycle 1: Feb 3, Cycle 2: Mar 3, Cycle 3: Mar 31, Cycle 4: Apr 28 (current, day 6)
  const cycleStarts = [
    [2026, 2, 3],
    [2026, 3, 3],
    [2026, 3, 31],
    [2026, 4, 28],
  ]

  const today = new Date('2026-05-03')

  cycleStarts.forEach(([y, m, d]) => {
    for (let i = 0; i < 28; i++) {
      const date = new Date(y, m - 1, d + i)
      if (date > today) break
      const dateStr = date.toISOString().slice(0, 10)
      const entry = { date: dateStr, isCycleStart: i === 0 }

      if (i < 5) {
        entry.bleeding = { value: i < 2 ? 3 : i < 4 ? 2 : 1, exclude: false }
      }
      if (i === 1 || i === 2) {
        entry.pain = { cramps: true, headache: i === 2 }
      }
      if (i === 7 || i === 8) {
        entry.mood = { energetic: true, happy: true }
      }
      if (i === 13 || i === 14) {
        entry.desire = { value: 3 }
        entry.mood = { happy: true, balanced: true }
      }
      if (i === 20 || i === 21) {
        entry.mood = { anxious: true, fatigue: true }
      }
      if (i === 24 || i === 25) {
        entry.mood = { sad: true, stressed: true }
        entry.pain = { tenderBreasts: true }
      }

      days.push(entry)
    }
  })

  return days
}

const Settings = () => {
  const { t } = useTranslation()

  const [isSexTrackingCategoryEnabled, setSexTrackingCategory] = useState(
    sexTrackingCategoryObservable.value
  )
  const [isDesireTrackingCategoryEnabled, setDesireTrackingCategory] = useState(
    desireTrackingCategoryObservable.value
  )
  const [isPainTrackingCategoryEnabled, setPainTrackingCategory] = useState(
    painTrackingCategoryObservable.value
  )
  const [isMoodTrackingCategoryEnabled, setMoodTrackingCategory] = useState(
    moodTrackingCategoryObservable.value
  )
  const [isNoteTrackingCategoryEnabled, setNoteTrackingCategory] = useState(
    noteTrackingCategoryObservable.value
  )

  const sexTrackingCategoryToggle = (value) => {
    setSexTrackingCategory(value)
    saveSexTrackingCategory(value)
  }
  const desireTrackingCategoryToggle = (value) => {
    setDesireTrackingCategory(value)
    saveDesireTrackingCategory(value)
  }
  const painTrackingCategoryToggle = (value) => {
    setPainTrackingCategory(value)
    savePainTrackingCategory(value)
  }
  const moodTrackingCategoryToggle = (value) => {
    setMoodTrackingCategory(value)
    saveMoodTrackingCategory(value)
  }
  const noteTrackingCategoryToggle = (value) => {
    setNoteTrackingCategory(value)
    saveNoteTrackingCategory(value)
  }

  return (
    <AppPage title={t('sideMenu.settings.customization.title')}>
      <Segment
        title={t('sideMenu.settings.customization.trackingCategories.title')}
      >
        <TrackingCategorySwitch
          onToggle={sexTrackingCategoryToggle}
          text={t('symptoms.sex')}
          value={isSexTrackingCategoryEnabled}
          symptom="sex"
        />
        <TrackingCategorySwitch
          onToggle={desireTrackingCategoryToggle}
          text={t('symptoms.desire')}
          value={isDesireTrackingCategoryEnabled}
          symptom="desire"
        />
        <TrackingCategorySwitch
          onToggle={painTrackingCategoryToggle}
          text={t('symptoms.pain')}
          value={isPainTrackingCategoryEnabled}
          symptom="pain"
        />
        <TrackingCategorySwitch
          onToggle={moodTrackingCategoryToggle}
          text={t('symptoms.mood')}
          value={isMoodTrackingCategoryEnabled}
          symptom="mood"
        />
        <TrackingCategorySwitch
          onToggle={noteTrackingCategoryToggle}
          text={t('symptoms.note')}
          value={isNoteTrackingCategoryEnabled}
          symptom="note"
        />
      </Segment>

      <PeriodPrediction />

      <Segment title="Dev: load demo data" last>
        <Button
          isCTA
          isSmall
          onPress={() =>
            Alert.alert(
              'Load demo data?',
              'This will erase all existing data.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Load',
                  style: 'destructive',
                  onPress: () => {
                    tryToImportWithDelete(buildSeedData())
                    updateCycleStartsForAllCycleDays()
                    Alert.alert('Done!', '3 cycles of demo data loaded.')
                  },
                },
              ]
            )
          }
        >
          Load demo data
        </Button>
      </Segment>
    </AppPage>
  )
}

export default Settings
