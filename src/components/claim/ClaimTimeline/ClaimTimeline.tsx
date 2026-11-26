import React from 'react';
import { Text, View } from 'react-native';
import { Check, Clock, X } from 'lucide-react-native';
import type { ClaimTimelineStep } from '../../../types';
import type { TimelineVisual } from './ClaimTimeline.logic';
import { styles } from './ClaimTimeline.styles';
import { useClaimTimeline } from './useClaimTimeline';

export interface ClaimTimelineProps {
  steps: ClaimTimelineStep[];
}

const renderStepIcon = (visual: TimelineVisual) => {
  switch (visual.iconType) {
    case 'check':
      return <Check size={13} color={visual.iconColor} strokeWidth={2.7} />;
    case 'clock':
      return <Clock size={12} color={visual.iconColor} strokeWidth={2.4} />;
    case 'x':
      return <X size={13} color={visual.iconColor} strokeWidth={2.7} />;
    case 'dot':
    default:
      return (
        <View
          style={[styles.dotInner, { backgroundColor: visual.iconColor }]}
        />
      );
  }
};

export const ClaimTimeline: React.FC<ClaimTimelineProps> = ({ steps }) => {
  const { items } = useClaimTimeline(steps);

  return (
    <View style={styles.container}>
      {items.map(({ key, step, visual, isLast }) => (
        <View key={key} style={styles.stepRow}>
          <View style={styles.railColumn}>
            <View
              style={[
                styles.nodeCircle,
                {
                  backgroundColor: visual.circleBg,
                  borderColor: visual.circleBorder,
                },
              ]}
            >
              {renderStepIcon(visual)}
            </View>
            {!isLast ? (
              <View
                style={[
                  styles.connector,
                  { backgroundColor: visual.lineColor },
                ]}
              />
            ) : null}
          </View>

          <View
            style={[styles.contentColumn, isLast && styles.lastContentColumn]}
          >
            <View style={styles.stageHeader}>
              <Text style={[styles.stageTitle, { color: visual.titleColor }]}>
                {step.stage}
              </Text>
              <Text style={styles.stageTime}>{visual.formattedTime}</Text>
            </View>
            <Text style={styles.stageNote}>{step.note}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};
