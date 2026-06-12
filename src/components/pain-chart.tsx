import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { SessionLog } from '@/lib/types';

const HEIGHT = 140;
const PAD = { top: 10, bottom: 22, left: 22, right: 10 };

/** Pain (0–10) after each session, oldest → newest. Lower is better. */
export function PainChart({ logs }: { logs: SessionLog[] }) {
  const t = useTheme();
  const [width, setWidth] = useState(0);

  const points = logs
    .filter((l) => l.pain !== null)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-20);

  if (points.length < 2) {
    return (
      <View style={{ paddingVertical: Spacing.four, alignItems: 'center', gap: Spacing.one }}>
        <AppText style={{ fontSize: 28 }}>📈</AppText>
        <AppText variant="caption" tone="secondary" style={{ textAlign: 'center' }}>
          Log pain after at least two sessions to see your trend here.
        </AppText>
      </View>
    );
  }

  const innerW = width - PAD.left - PAD.right;
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (points.length - 1)) * innerW;
  const y = (pain: number) => PAD.top + (1 - pain / 10) * innerH;
  const coords = points.map((p, i) => `${x(i)},${y(p.pain!)}`).join(' ');

  const first = points[0].pain!;
  const last = points[points.length - 1].pain!;
  const delta = last - first;
  const trend =
    delta < 0
      ? `Pain is down ${Math.abs(delta)} point${Math.abs(delta) === 1 ? '' : 's'} since you started — keep going! 📉`
      : delta === 0
        ? 'Pain is holding steady. Consistency pays off over weeks, not days.'
        : 'Pain is up a little — flare-ups are a normal part of recovery. Mention it to your physio if it persists.';

  return (
    <View style={{ gap: Spacing.two }} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <Svg width={width} height={HEIGHT}>
          {[0, 5, 10].map((p) => (
            <Line
              key={p}
              x1={PAD.left}
              y1={y(p)}
              x2={width - PAD.right}
              y2={y(p)}
              stroke={t.chartGrid}
              strokeWidth={1}
            />
          ))}
          {[0, 5, 10].map((p) => (
            <SvgText key={p} x={4} y={y(p) + 4} fontSize={10} fill={t.textTertiary}>
              {p}
            </SvgText>
          ))}
          <Polyline points={coords} fill="none" stroke={t.danger} strokeWidth={2.5} strokeLinejoin="round" />
          {points.map((p, i) => (
            <Circle key={p.date} cx={x(i)} cy={y(p.pain!)} r={4} fill={t.danger} />
          ))}
        </Svg>
      )}
      <AppText variant="caption" tone="secondary">
        {trend}
      </AppText>
    </View>
  );
}
