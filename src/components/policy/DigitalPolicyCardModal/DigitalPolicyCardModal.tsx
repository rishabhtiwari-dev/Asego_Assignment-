import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { QrCode, Share2, X } from 'lucide-react-native';
import { COLORS } from '../../../theme';
import type { Policy } from '../../../types';
import { AppButton } from '../../common/AppButton/AppButton';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import { styles } from './DigitalPolicyCardModal.styles';
import { useDigitalPolicyCardModal } from './useDigitalPolicyCardModal';

export interface DigitalPolicyCardModalProps {
  visible: boolean;
  policy: Policy | null;
  onClose: () => void;
}

export const DigitalPolicyCardModal: React.FC<DigitalPolicyCardModalProps> = ({
  visible,
  policy,
  onClose,
}) => {
  const { formatted, handleSharePolicy } = useDigitalPolicyCardModal(policy);

  if (!policy) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Digital E-Card</Text>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <X size={20} color={COLORS.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.passCard}>
            <View style={styles.passGlow} />
            <View style={styles.passTop}>
              <Text style={styles.brandText}>ASEGO POLICYPOCKET PASS</Text>
              <StatusBadge status={policy.status} />
            </View>

            <Text style={styles.planTitle}>{policy.planName}</Text>
            <Text style={styles.policyNumber}>{policy.policyNumber}</Text>

            <View style={styles.gridRow}>
              <View style={styles.gridCell}>
                <Text style={styles.cellLabel}>Policyholder</Text>
                <Text style={styles.cellValue}>{policy.holderName}</Text>
              </View>
              <View style={styles.gridCell}>
                <Text style={styles.cellLabel}>Sum Insured</Text>
                <Text style={styles.cellValue}>{formatted.coverage}</Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={styles.gridCell}>
                <Text style={styles.cellLabel}>Valid From</Text>
                <Text style={styles.cellValue}>{formatted.startDate}</Text>
              </View>
              <View style={styles.gridCell}>
                <Text style={styles.cellLabel}>Valid Until</Text>
                <Text style={styles.cellValue}>{formatted.expiryDate}</Text>
              </View>
            </View>

            <View style={styles.barcodeStrip}>
              <View>
                <Text style={styles.cellLabel}>24x7 Assistance Helpline</Text>
                <Text style={styles.helplineText}>{policy.tpaHelpline}</Text>
              </View>
              <QrCode size={32} color={COLORS.teal100} />
            </View>
          </View>

          <AppButton
            title="Share Digital Card"
            onPress={handleSharePolicy}
            leftIcon={<Share2 size={16} color={COLORS.textInverse} />}
          />
        </View>
      </View>
    </Modal>
  );
};
