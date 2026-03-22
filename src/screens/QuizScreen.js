import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { QUIZ_DATA } from '../data/quiz';

const LEVELS = [
  { id:'beginner', label:'Debutant', emoji:'🌱', color:'#2D6A4F' },
  { id:'intermediate', label:'Intermediaire', emoji:'🌿', color:'#C9A84C' },
  { id:'advanced', label:'Avance', emoji:'🌳', color:'#9B1D20' },
];

export default function QuizScreen() {
  const { theme } = useTheme();
  const [level, setLevel] = useState(null);
  const [q, setQ] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const questions = level ? QUIZ_DATA[level] : [];
  const total = level ? QUIZ_DATA[level].length : 0;

  const handleAns = (i) => {
    if (sel !== null) return;
    setSel(i);
    if (i === questions[q].ans) setScore(s => s + 1);
  };

  const next = () => {
    if (q + 1 >= total) { setDone(true); return; }
    setQ(q + 1); setSel(null);
  };

  const reset = () => { setLevel(null); setQ(0); setSel(null); setScore(0); setDone(false); };

  if (!level) return (
    <View style={[s.center, { backgroundColor:theme.bg }]}>
      <Text style={[s.title, { color:theme.text }]}>Quiz</Text>
      <Text style={[s.sub, { color:theme.textLight }]}>Choisissez votre niveau</Text>
      {LEVELS.map(lv => (
        <TouchableOpacity key={lv.id} style={[s.levelBtn, { backgroundColor:lv.color }]} onPress={() => setLevel(lv.id)}>
          <Text style={s.levelBtnTxt}>{lv.emoji} {lv.label}</Text>
          <Text style={s.levelCount}>{QUIZ_DATA[lv.id].length} questions</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (done) return (
    <View style={[s.center, { backgroundColor:theme.bg }]}>
      <Text style={{ fontSize:60 }}>{score >= total * 0.8 ? '🏆' : score >= total * 0.5 ? '🎉' : '📚'}</Text>
      <Text style={[s.scoreNum, { color:theme.gold }]}>{score}/{total}</Text>
      <Text style={[s.scoreTxt, { color:theme.textLight }]}>
        {score >= total * 0.8 ? 'Excellent !' : score >= total * 0.5 ? 'Bien joue !' : 'Continue !'}
      </Text>
      <TouchableOpacity style={[s.levelBtn, { backgroundColor:theme.gold }]} onPress={reset}>
        <Text style={[s.levelBtnTxt, { color:theme.header }]}>Recommencer</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={[s.scroll, { backgroundColor:theme.bg }]}>
      <Text style={[s.title, { color:theme.text }]}>Quiz</Text>
      <View style={s.progressRow}>
        {questions.map((_, i) => (
          <View key={i} style={[s.dot, { backgroundColor: i < q ? theme.gold : i === q ? theme.goldLight : theme.border }]} />
        ))}
      </View>
      <View style={[s.card, { backgroundColor:theme.card }]}>
        <Text style={[s.qNum, { color:theme.gold }]}>Question {q + 1}/{total}</Text>
        <Text style={[s.qText, { color:theme.text }]}>{questions[q].q}</Text>
      </View>
      {questions[q].opts.map((opt, i) => (
        <TouchableOpacity key={i}
          style={[s.optBtn, { backgroundColor:theme.card,
            borderColor: sel !== null && i === questions[q].ans ? theme.sunni :
            sel === i && i !== questions[q].ans ? theme.shia : theme.border }]}
          onPress={() => handleAns(i)}>
          <View style={[s.optLetter, { backgroundColor: sel !== null && i === questions[q].ans ? theme.sunni : sel === i ? theme.shia : theme.border }]}>
            <Text style={{ color:'#fff', fontWeight:'700', fontSize:12 }}>{['A','B','C','D'][i]}</Text>
          </View>
          <Text style={[s.optTxt, { color:theme.text }]}>{opt}</Text>
          {sel !== null && i === questions[q].ans && <Text style={{ fontSize:18 }}>✅</Text>}
          {sel === i && i !== questions[q].ans && <Text style={{ fontSize:18 }}>❌</Text>}
        </TouchableOpacity>
      ))}
      {sel !== null && (
        <>
          <View style={[s.expBox, { borderLeftColor:theme.gold, backgroundColor:theme.card }]}>
            <Text style={[s.expTxt, { color:theme.textLight }]}>💡 {questions[q].exp}</Text>
          </View>
          <TouchableOpacity style={[s.nextBtn, { backgroundColor:theme.gold }]} onPress={next}>
            <Text style={[s.nextBtnTxt, { color:theme.header }]}>{q + 1 < total ? 'Suivant' : 'Resultat'}</Text>
          </TouchableOpacity>
        </>
      )}
      <View style={{ height:30 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll:{ flex:1, padding:14 },
  center:{ flex:1, alignItems:'center', justifyContent:'center', padding:24 },
  title:{ fontSize:22, fontWeight:'800', marginBottom:6 },
  sub:{ fontSize:14, marginBottom:24, fontStyle:'italic' },
  levelBtn:{ width:'100%', borderRadius:16, padding:16, alignItems:'center', marginBottom:12 },
  levelBtnTxt:{ color:'#fff', fontSize:16, fontWeight:'700' },
  levelCount:{ color:'rgba(255,255,255,0.8)', fontSize:13, marginTop:4, fontWeight:'600' },
  progressRow:{ flexDirection:'row', gap:4, marginBottom:14 },
  dot:{ flex:1, height:4, borderRadius:2 },
  card:{ borderRadius:14, padding:14, marginBottom:10, elevation:2 },
  qNum:{ fontSize:12, fontWeight:'700', marginBottom:8 },
  qText:{ fontSize:16, fontWeight:'700', lineHeight:24 },
  optBtn:{ flexDirection:'row', alignItems:'center', gap:10, padding:14, borderRadius:12, borderWidth:2, marginBottom:8 },
  optLetter:{ width:28, height:28, borderRadius:14, alignItems:'center', justifyContent:'center' },
  optTxt:{ flex:1, fontSize:14 },
  expBox:{ borderLeftWidth:3, padding:12, borderRadius:8, marginBottom:10 },
  expTxt:{ fontSize:13, lineHeight:20 },
  nextBtn:{ borderRadius:14, padding:14, alignItems:'center' },
  nextBtnTxt:{ fontSize:15, fontWeight:'700' },
  scoreNum:{ fontSize:56, fontWeight:'800', marginTop:10 },
  scoreTxt:{ fontSize:16, marginBottom:20 },
});
