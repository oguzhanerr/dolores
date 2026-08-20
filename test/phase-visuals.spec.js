import * as React from 'react'
import { render, screen } from '@testing-library/react-native'
import PhaseVisuals from '../components/home/PhaseVisuals'

// Each phase must light up its own zone in the mood meter, and only that one.
// "It is what it is" is an L drawn as two blocks, so it lights up both.
const EXPECTED = {
  menstrualPeak: ['zone-active-momWouldBeSad'],
  menstrual: ['zone-active-itsSoOver'],
  follicular: ['zone-active-wereBack'],
  ovulation: ['zone-active-lfg'],
  earlyLuteal: ['zone-active-fuckItWeBall'],
  lateLuteal: ['zone-active-band', 'zone-active-arm'],
}

const ALL_ZONES = [
  'zone-active-fuckItWeBall',
  'zone-active-band',
  'zone-active-arm',
  'zone-active-itsSoOver',
  'zone-active-wereBack',
  'zone-active-momWouldBeSad',
  'zone-active-lfg',
]

describe('PhaseVisuals', () => {
  it('renders nothing without a phase', () => {
    const { toJSON } = render(<PhaseVisuals phase={null} />)
    expect(toJSON()).toBeNull()
  })

  it.each(Object.keys(EXPECTED))('renders all three cards for %s', (phase) => {
    render(<PhaseVisuals phase={phase} />)
    screen.getByText('energy')
    screen.getByText('The Mood Meter')
    screen.getByText('desire')
  })

  it.each(Object.entries(EXPECTED))(
    'highlights only the right zone for %s',
    (phase, expected) => {
      render(<PhaseVisuals phase={phase} />)
      expected.forEach((id) => screen.getByTestId(id))
      ALL_ZONES.filter((z) => !expected.includes(z)).forEach((id) => {
        expect(screen.queryByTestId(id)).toBeNull()
      })
    }
  )

  it('keeps every mood meter label on screen', () => {
    render(<PhaseVisuals phase={'ovulation'} />)
    screen.getByText(/Fuck it/)
    screen.getByText(/It is what/)
    screen.getByText(/it is/)
    screen.getByText(/over/)
    screen.getByText(/Mom would/)
    screen.getByText(/we are so fucking back/)
    screen.getByText(/LETS FUCKING/)
  })
})
