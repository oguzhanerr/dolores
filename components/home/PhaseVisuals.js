import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import { Animated, Easing, StyleSheet, View } from 'react-native'
import Svg, { Path, Circle, G, Line } from 'react-native-svg'
import AppText from '../common/app-text'
import { Colors, Fonts, Sizes, Spacing } from '../../styles'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

const AxisArrow = ({ length, vertical }) => {
  const A = 4
  if (vertical) {
    return (
      <Svg width={16} height={length}>
        <Line x1={8} y1={A + 2} x2={8} y2={length - A - 2} stroke={Colors.greyDark} strokeWidth={1.5} />
        <Path d={`M 8 2 L ${8 - A} ${A * 2 + 2} L ${8 + A} ${A * 2 + 2} Z`} fill={Colors.greyDark} />
        <Path d={`M 8 ${length - 2} L ${8 - A} ${length - A * 2 - 2} L ${8 + A} ${length - A * 2 - 2} Z`} fill={Colors.greyDark} />
      </Svg>
    )
  }
  return (
    <Svg width={length} height={16}>
      <Line x1={A + 2} y1={8} x2={length - A - 2} y2={8} stroke={Colors.greyDark} strokeWidth={1.5} />
      <Path d={`M 2 8 L ${A * 2 + 2} ${8 - A} L ${A * 2 + 2} ${8 + A} Z`} fill={Colors.greyDark} />
      <Path d={`M ${length - 2} 8 L ${length - A * 2 - 2} ${8 - A} L ${length - A * 2 - 2} ${8 + A} Z`} fill={Colors.greyDark} />
    </Svg>
  )
}

const PHASE_LEVELS = {
  menstrualPeak: { energy: 0.02, desire: 0.02, moodQuadrant: 'bl' },
  menstrual:     { energy: 0.05, desire: 0.05, moodQuadrant: 'tl' },
  follicular:  { energy: 0.55, desire: 0.40, moodQuadrant: 'br' },
  ovulation:   { energy: 1.00, desire: 1.00, moodQuadrant: 'tr' },
  earlyLuteal: { energy: 0.70, desire: 0.60, moodQuadrant: 'tl' },
  lateLuteal:  { energy: 0.20, desire: 0.15, moodQuadrant: 'bl' },
}

function levelColor(level) {
  if (level > 0.65) return Colors.purple
  if (level > 0.35) return Colors.turquoiseDark
  return Colors.grey
}

// ─── Energy: arm lifts and bicep grows ───────────────────────────────────────

const ArmMuscle = ({ level }) => {
  const anim = useRef(new Animated.Value(level)).current

  useEffect(() => {
    Animated.spring(anim, { toValue: level, friction: 5, tension: 40, useNativeDriver: false }).start()
  }, [level])

  // A flexed arm needs a bent elbow to read as one: a horizontal upper arm, a
  // forearm going straight up off it, and a fist on top. The bicep is the part
  // that grows with energy.
  const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['26deg', '-8deg'] })
  const bicepR = anim.interpolate({ inputRange: [0, 1], outputRange: [5, 20] })
  const color = levelColor(level)

  return (
    <Animated.View style={{ transform: [{ rotate }] }}>
      <Svg width={92} height={92} viewBox="0 0 100 100">
        {/* upper arm, shoulder on the left, elbow on the right */}
        <Path d="M 22 56 L 56 56 Q 70 56 70 69 Q 70 82 56 82 L 22 82 Q 8 82 8 69 Q 8 56 22 56 Z" fill={color} />
        {/* the bicep, bulging up out of the upper arm */}
        <AnimatedCircle cx={34} cy={56} r={bicepR} fill={color} />
        {/* forearm, rising from the elbow */}
        <Path d="M 46 76 L 70 76 L 70 38 Q 70 24 58 24 Q 46 24 46 38 Z" fill={color} />
        {/* fist */}
        <Circle cx={58} cy={27} r={14} fill={color} />
      </Svg>
    </Animated.View>
  )
}

// ─── Desire: three states (limp / semi / hard) that cross-fade ───────────────

// All drawn in a 100×100 viewBox.
// The shaft + glans shape is the same anatomy, just oriented differently.

const STROKE = '#00000040'
const STROKE_W = 3

// One canonical shaft + glans path, pointing straight up, centered in 100×100.
// Glans top at y≈4, base at y≈92, shape centered on x=50.
// We rotate this inside a <G> for Hard and Semi; Limp gets its own curled path.
const CANONICAL = `
  M 50 4
  C 64 4 68 14 68 22
  C 68 30 62 34 58 34
  L 62 88
  C 62 96 38 96 38 88
  L 42 34
  C 38 34 32 30 32 22
  C 32 14 36 4 50 4
  Z
`
// Pivot for rotation is the mid-height of the shape (y≈48, x=50)
const PIVOT = '50 48'

// Hard — rotated -50° (glans points upper-left)
const HardShape = ({ color }) => (
  <Svg width={100} height={100} viewBox="0 0 100 100">
    <G transform={`rotate(-50, ${PIVOT})`}>
      <Path d={CANONICAL} fill={color} stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" />
    </G>
  </Svg>
)

// Semi — rotated -90° (glans points left), slight natural sag added via skewY
const SemiShape = ({ color }) => (
  <Svg width={100} height={100} viewBox="0 0 100 100">
    <G transform={`rotate(-85, ${PIVOT})`}>
      <Path d={CANONICAL} fill={color} stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" />
    </G>
  </Svg>
)

// Limp — a curled comma/snail path.
// Outer curve makes a ~240° arc; inner curve follows; glans at the open end.
const LimpShape = ({ color }) => (
  <Svg width={100} height={100} viewBox="0 0 100 100">
    <Path
      fillRule="nonzero"
      d={`
        M 70 18
        C 88 18 96 36 94 56
        C 92 76 78 90 58 92
        C 38 94 20 82 14 64
        C 8 46 16 26 32 18
        C 38 15 44 15 48 18
        C 44 22 42 28 44 34
        C 32 36 26 48 28 60
        C 30 74 42 82 56 80
        C 70 78 80 66 78 52
        C 76 38 66 28 54 28
        C 52 22 56 14 62 12
        C 66 10 70 12 70 18
        Z
      `}
      fill={color}
      stroke={STROKE}
      strokeWidth={STROKE_W}
      strokeLinejoin="round"
    />
  </Svg>
)

const Desire = ({ level }) => {
  const hardOpacity   = useRef(new Animated.Value(level > 0.65 ? 1 : 0)).current
  const semiOpacity   = useRef(new Animated.Value(level > 0.33 && level <= 0.65 ? 1 : 0)).current
  const limpOpacity   = useRef(new Animated.Value(level <= 0.33 ? 1 : 0)).current
  const pulse         = useRef(new Animated.Value(1)).current

  useEffect(() => {
    const isHard = level > 0.65
    const isSemi = level > 0.33 && level <= 0.65
    const isLimp = level <= 0.33

    Animated.parallel([
      Animated.timing(hardOpacity, { toValue: isHard ? 1 : 0, duration: 400, useNativeDriver: true }),
      Animated.timing(semiOpacity, { toValue: isSemi ? 1 : 0, duration: 400, useNativeDriver: true }),
      Animated.timing(limpOpacity, { toValue: isLimp ? 1 : 0, duration: 400, useNativeDriver: true }),
    ]).start()

    let loop
    if (isHard) {
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.06, duration: 600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        ])
      )
      loop.start()
    } else {
      pulse.setValue(1)
    }

    return () => loop && loop.stop()
  }, [level])

  const color = levelColor(level)

  return (
    <View style={styles.desireContainer}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: hardOpacity, transform: [{ scale: pulse }] }]}>
        <HardShape color={color} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: semiOpacity }]}>
        <SemiShape color={color} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: limpOpacity }]}>
        <LimpShape color={color} />
      </Animated.View>
    </View>
  )
}

// ─── Mood: recreation of the meme mood meter ─────────────────────────────────
// Block colours sampled directly from assets/mood-meter.png.
// Irregular layout: left column has 3 rows, right column spans full height.
// An animated dot shows where the current phase sits.

// Phase → which zone in the mood meter to highlight
const PHASE_ZONE = {
  menstrualPeak: 'momWouldBeSad',  // days 1-2, most painful
  menstrual:     'itsSoOver',      // days 3-5, still rough
  follicular:  'wereBack',       // rising energy, pleasant — we are so fucking back
  ovulation:   'lfg',            // peak energy, peak pleasant — LETS FUCKING GOOOOOO
  earlyLuteal: 'fuckItWeBall',   // still high energy but turning inward
  lateLuteal:  'itIsWhatItIs',   // energy dropping, surviving
}

const MoodMeter = ({ phase }) => {
  const zone = PHASE_ZONE[phase]
  const active = (z) => zone === z

  return (
    <View>
      <View style={styles.meterRow}>
        {/* Y axis */}
        <View style={styles.yAxis}>
          <AppText style={styles.axisLabel}>HIGH{'\n'}ENERGY</AppText>
          <AxisArrow length={100} vertical />
          <AppText style={styles.axisLabel}>LOW{'\n'}ENERGY</AppText>
        </View>

        {/* Meter grid + x axis stacked */}
        <View>
          <View style={styles.meter}>

            {/* Left column */}
            <View style={styles.meterLeft}>
              <View style={[styles.meterBlock, { flex: 42, backgroundColor: '#8D2112' }]}>
                <AppText style={styles.meterText}>Fuck it{'\n'}we ball</AppText>
                {active('fuckItWeBall') && <View style={[StyleSheet.absoluteFill, styles.activeOverlay]} />}
              </View>
              <View style={[styles.meterBlock, { flex: 24, backgroundColor: '#F09659' }]}>
                <AppText style={styles.meterText}>It is what{'\n'}it is</AppText>
                {active('itIsWhatItIs') && <View style={[StyleSheet.absoluteFill, styles.activeOverlay]} />}
              </View>
              <View style={[styles.meterBlock, { flex: 34, backgroundColor: '#90AEC7' }]}>
                <AppText style={styles.meterText}>{"It's so"}{'\n'}over</AppText>
                <View style={styles.momCorner}>
                  <AppText style={styles.momText}>Mom would{'\n'}be sad</AppText>
                  {active('momWouldBeSad') && <View style={[StyleSheet.absoluteFill, styles.activeOverlay]} />}
                </View>
                {active('itsSoOver') && <View style={[StyleSheet.absoluteFill, styles.activeOverlay]} />}
              </View>
            </View>

            {/* Right column */}
            <View style={styles.meterRight}>
              <View style={styles.lfgCorner}>
                <AppText style={styles.lfgText}>LETS FUCKING{'\n'}GOOOOOOOO</AppText>
                {active('lfg') && <View style={[StyleSheet.absoluteFill, styles.activeOverlay]} />}
              </View>
              {active('wereBack') && <View style={[StyleSheet.absoluteFill, styles.activeOverlay]} />}
              <View style={styles.diagonalWrapper}>
                <AppText style={styles.diagonalText}>we are so fucking back</AppText>
              </View>
            </View>

          </View>

          {/* X axis below meter */}
          <View style={styles.xAxis}>
            <AppText style={styles.axisLabel}>UNPLEASANT</AppText>
            <AxisArrow length={90} vertical={false} />
            <AppText style={styles.axisLabel}>PLEASANT</AppText>
          </View>
        </View>
      </View>
    </View>
  )
}

const VibeCard = ({ title, children }) => (
  <View style={styles.card}>
    <View style={styles.cardVisual}>{children}</View>
    <AppText style={styles.cardTitle}>{title}</AppText>
  </View>
)

const PhaseVisuals = ({ phase }) => {
  if (!phase) return null
  const levels = PHASE_LEVELS[phase]

  return (
    <View style={styles.column}>
      <VibeCard title="energy">
        <ArmMuscle level={levels.energy} />
      </VibeCard>
      <VibeCard title="The Mood Meter">
        <MoodMeter phase={phase} />
      </VibeCard>
      <VibeCard title="desire">
        <Desire level={levels.desire} />
      </VibeCard>
    </View>
  )
}

const levelShape = PropTypes.number
const colorShape = PropTypes.string

AxisArrow.propTypes = {
  length: PropTypes.number,
  vertical: PropTypes.bool,
}
ArmMuscle.propTypes = { level: levelShape }
HardShape.propTypes = { color: colorShape }
SemiShape.propTypes = { color: colorShape }
LimpShape.propTypes = { color: colorShape }
Desire.propTypes = { level: levelShape }
MoodMeter.propTypes = { phase: PropTypes.string }
VibeCard.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node,
}
PhaseVisuals.propTypes = { phase: PropTypes.string }

export default PhaseVisuals

const METER_W = 200
const METER_H = 190

const styles = StyleSheet.create({
  column: {
    flexDirection: 'column',
    marginTop: Spacing.base,
    gap: Spacing.small,
  },
  card: {
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.purpleLight,
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.small,
  },
  cardVisual: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  desireContainer: {
    width: 100,
    height: 100,
  },
  cardTitle: {
    color: Colors.turquoiseDark,
    fontFamily: Fonts.bold,
    fontSize: Sizes.footnote,
    marginTop: Spacing.tiny,
    textTransform: 'uppercase',
  },

  meterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  yAxis: {
    alignItems: 'center',
    justifyContent: 'space-between',
    height: METER_H,
    paddingVertical: 4,
    marginRight: 4,
    width: 36,
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    width: METER_W,
  },
  axisLabel: {
    fontSize: 7,
    fontWeight: 'bold',
    color: Colors.greyDark,
    textAlign: 'center',
    lineHeight: 10,
  },
  // mood meter
  meter: {
    width: METER_W,
    height: METER_H,
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
  },
  meterLeft: {
    flex: 58,
    flexDirection: 'column',
  },
  meterRight: {
    flex: 42,
    backgroundColor: '#A4AA83',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  meterBlock: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
  },
  meterText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 17,
  },
  momCorner: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    backgroundColor: '#6D8EA3',
    padding: 4,
  },
  momText: {
    color: 'white',
    fontSize: 7,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 10,
  },
  lfgCorner: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FADE70',
    padding: 5,
  },
  lfgText: {
    fontSize: 7,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 10,
  },
  diagonalWrapper: {
    transform: [{ rotate: '-45deg' }],
  },
  diagonalText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },
  activeOverlay: {
    backgroundColor: 'rgba(255,255,255,0.30)',
    borderWidth: 2.5,
    borderColor: 'white',
  },
})
