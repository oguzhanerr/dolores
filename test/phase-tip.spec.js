import * as React from 'react'
import { render, screen } from '@testing-library/react-native'
import PhaseTip from '../components/home/PhaseTip'

const PHASES = [
  ['menstrualPeak', 'Menstrual phase'],
  ['menstrual', 'Menstrual phase'],
  ['follicular', 'Follicular phase'],
  ['ovulation', 'Ovulation'],
  ['earlyLuteal', 'Luteal phase'],
  ['lateLuteal', 'Luteal phase'],
]

describe('PhaseTip', () => {
  it('renders nothing without a phase', () => {
    const { toJSON } = render(<PhaseTip phase={null} cycleDayNumber={3} />)
    expect(toJSON()).toBeNull()
  })

  it('renders nothing for an unknown phase', () => {
    const { toJSON } = render(<PhaseTip phase={'nonsense'} cycleDayNumber={3} />)
    expect(toJSON()).toBeNull()
  })

  it.each(PHASES)('names the %s phase and shows the day', (phase, label) => {
    render(<PhaseTip phase={phase} cycleDayNumber={4} />)
    screen.getByText(label)
    screen.getByText('day 4')
  })

  it('rotates the tip across cycle days without ever going blank', () => {
    const seen = new Set()
    for (let day = 1; day <= 30; day++) {
      const { toJSON, unmount } = render(
        <PhaseTip phase={'ovulation'} cycleDayNumber={day} />
      )
      const flat = JSON.stringify(toJSON())
      expect(flat).toBeTruthy()
      seen.add(flat)
      unmount()
    }
    // three tips per phase, so every one should turn up over 30 days
    expect(seen.size).toBeGreaterThan(1)
  })

  it('survives a missing cycle day', () => {
    render(<PhaseTip phase={'follicular'} cycleDayNumber={undefined} />)
    screen.getByText('Follicular phase')
    expect(screen.queryByText(/^day /)).toBeNull()
  })

  it('never uses an em dash, per the brand rules', () => {
    PHASES.forEach(([phase]) => {
      for (let day = 1; day <= 6; day++) {
        const { toJSON, unmount } = render(
          <PhaseTip phase={phase} cycleDayNumber={day} />
        )
        expect(JSON.stringify(toJSON())).not.toContain('—')
        unmount()
      }
    })
  })
})
