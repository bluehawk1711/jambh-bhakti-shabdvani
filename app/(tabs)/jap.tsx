import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';
import { AppText } from '../../src/components/ui';
import { useAppStore } from '../../src/store';

const ringSize = 256;
const ringRadius = 112;
const ringCircumference = 2 * Math.PI * ringRadius;

export default function JapScreen() {
  const count = useAppStore((state) => state.japCount);
  const malas = useAppStore((state) => state.malaCount);
  const goal = useAppStore((state) => state.japGoal);
  const addJap = useAppStore((state) => state.addJap);
  const subtractJap = useAppStore((state) => state.subtractJap);
  const resetJap = useAppStore((state) => state.resetJap);
  const setGoal = useAppStore((state) => state.setJapGoal);
  const [feedback, setFeedback] = useState('');
  const progress = count / 108;

  const increment = () => {
    void Haptics.selectionAsync();
    const completed = addJap();
    if (completed) {
      setFeedback(malas + 1 >= goal ? 'आज का लक्ष्य पूरा हुआ। शांति से आगे बढ़ें।' : 'एक माला पूरी हुई। शांति से आगे बढ़ें।');
      setTimeout(() => setFeedback(''), 1800);
    }
  };

  const confirmReset = () => Alert.alert('गिनती फिर से शुरू करें?', 'आज की माला की गिनती रीसेट होगी।', [
    { text: 'रहने दें', style: 'cancel' },
    { text: 'रीसेट करें', style: 'destructive', onPress: resetJap },
  ]);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <AppText size={20} bold color="#FFFFFF">विष्णु जप</AppText>
        <View style={styles.quietTag}><AppText size={12} bold color="#F5C767">हल्का स्पर्श · शांत मोड</AppText></View>
      </View>
      <View style={styles.practice}>
        <AppText size={27} serif bold color="#F5C767">विष्णु विष्णु</AppText>
        <Pressable accessibilityRole="button" accessibilityLabel={`जप गिनती बढ़ाएँ, अभी ${count} में से 108`} onPress={increment} style={styles.ringPress}>
          <Svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}>
            <Circle cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} fill="none" stroke="#385947" strokeWidth={11} strokeDasharray={`${4} ${9}`} />
            <Circle cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} fill="none" stroke="#F5C767" strokeWidth={11} strokeLinecap="round" strokeDasharray={`${ringCircumference * progress} ${ringCircumference}`} rotation="-90" origin={`${ringSize / 2}, ${ringSize / 2}`} />
          </Svg>
          <View style={styles.countText}>
            <AppText size={48} serif color="#FFFFFF">{count}</AppText>
            <AppText size={18} bold color="#CBD6CD">/ 108</AppText>
          </View>
        </Pressable>
        <AppText size={14} color="#DCE6DD">{feedback || 'गोले को कहीं भी छुएँ'}</AppText>
        <View style={styles.controls}>
          <Pressable accessibilityRole="button" onPress={subtractJap} style={styles.outlineButton}><AppText size={13} color="#FFFFFF">एक घटाएँ</AppText></Pressable>
          <Pressable accessibilityRole="button" onPress={confirmReset} style={styles.outlineButton}><AppText size={13} color="#FFFFFF">फिर से शुरू</AppText></Pressable>
        </View>
      </View>
      <View style={styles.goalCard}>
        <View style={styles.goalTop}><AppText size={17} bold>आज की माला</AppText><AppText size={20} serif bold>{malas} / {goal}</AppText></View>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.min(100, (malas / goal) * 100)}%` }]} /></View>
        <View style={styles.goalBottom}>
          <AppText size={12} color="#52645B">रोज़ का लक्ष्य</AppText>
          <View style={styles.goalChoices}>
            {[1, 5, 11].map((value) => (
              <Pressable key={value} onPress={() => setGoal(value as 1 | 5 | 11)} accessibilityRole="button" accessibilityState={{ selected: goal === value }} style={[styles.goalChoice, goal === value && styles.goalSelected]}>
                <AppText size={14} bold={goal === value} color={goal === value ? '#FFFFFF' : '#182B23'}>{value}</AppText>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
      <AppText size={11} color="#C7D4C8" style={{ textAlign: 'center', paddingHorizontal: 20 }}>गिनती इस डिवाइस पर सहेजी जाती है। ध्वनि बंद है।</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0B2E26', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 14, justifyContent: 'space-between' },
  header: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  quietTag: { borderWidth: 1, borderColor: '#745F35', borderRadius: 16, paddingVertical: 5, paddingHorizontal: 10 },
  practice: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  ringPress: { width: ringSize, height: ringSize, alignItems: 'center', justifyContent: 'center' },
  countText: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  controls: { flexDirection: 'row', gap: 12, marginTop: 4 },
  outlineButton: { minHeight: 43, minWidth: 93, borderWidth: 1, borderColor: '#647A68', borderRadius: 24, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 13 },
  goalCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, gap: 14, marginBottom: 10 },
  goalTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressTrack: { height: 11, borderRadius: 10, overflow: 'hidden', backgroundColor: '#E8EEE5' },
  progressFill: { height: '100%', borderRadius: 10, backgroundColor: '#D68C29' },
  goalBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  goalChoices: { flexDirection: 'row', gap: 5 },
  goalChoice: { minWidth: 42, height: 40, borderWidth: 1, borderColor: '#DCE2D8', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  goalSelected: { backgroundColor: '#153D31', borderColor: '#153D31' },
});
