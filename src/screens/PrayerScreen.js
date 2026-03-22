import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { PRAYER_STEPS } from '../data/prayers';
import { Audio } from 'expo-av';

const AUDIO_FILES = {
  sunni: [
    require('../../assets/audio/sunni_takbir.m4a'),
    require('../../assets/audio/sunni_istiftah.m4a'),
    require('../../assets/audio/sunni_fatiha.m4a'),
    require('../../assets/audio/sunni_ruku.m4a'),
    require('../../assets/audio/sunni_sujud.m4a'),
    require('../../assets/audio/sunni_qunut.m4a'),
    require('../../assets/audio/sunni_tachahoud.m4a'),
    require('../../assets/audio/sunni_salat_nabi.m4a'),
    require('../../assets/audio/sunni_taslim.m4a'),
  ],
  shia: [
    require('../../assets/audio/shia_takbir.m4a'),
    require('../../assets/audio/shia_istiftah.m4a'),
    require('../../assets/audio/shia_fatiha.m4a'),
    require('../../assets/audio/shia_ruku.m4a'),
    require('../../assets/audio/shia_sujud.m4a'),
    require('../../assets/audio/shia_qunut.m4a'),
    require('../../assets/audio/shia_tachahoud.m4a'),
    require('../../assets/audio/shia_salat_nabi.m4a'),
    require('../../assets/audio/shia_taslim.m4a'),
  ],
};

export default function PrayerScreen() {
  const { theme } = useTheme();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [loading, setLoading] = useState(null);
  const [currentSound, setCurrentSound] = useState(null);
  const st = PRAYER_STEPS[step];
  const total = PRAYER_STEPS.length;

  const stopSound = async () => {
    if (currentSound) {
      try { await currentSound.stopAsync(); await currentSound.unloadAsync(); } catch(e) {}
      setCurrentSound(null);
    }
    setPlaying(null);
  };

  const playAudio = async (type) => {
    const key = type + step;
    const audioFile = AUDIO_FILES[type][step];
    if (!audioFile) {
      Alert.alert('Bientot disponible', 'Cet audio sera ajoute prochainement.', [{text:'OK'}]);
      return;
    }
    if (playing === key) { await stopSound(); return; }
    await stopSound();
    try {
      setLoading(key);
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const { sound } = await Audio.Sound.createAsync(audioFile, { shouldPlay: true, volume: 1.0 });
      setCurrentSound(sound);
      setPlaying(key);
      setLoading(null);
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setPlaying(null);
          setCurrentSound(null);
          sound.unloadAsync();
        }
      });
    } catch(e) { setLoading(null); setPlaying(null); }
  };

  const changeStep = (newStep) => { stopSound(); setStep(newStep); };

  return (
    <ScrollView style={[s.scroll, {backgroundColor:theme.bg}]}>
      <Text style={[s.title, {color:theme.text}]}>La Priere Comparee</Text>
      <Text style={[s.sub, {color:theme.textLight}]}>{total} etapes — Sunnites vs Chiites</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:14}}>
        {PRAYER_STEPS.map((p,i) => (
          <TouchableOpacity key={i} style={[s.stepBtn, {backgroundColor:step===i?theme.gold:theme.card}]} onPress={() => changeStep(i)}>
            <Text style={[s.stepBtnTxt, {color:step===i?theme.header:theme.textLight}]}>{i+1}. {p.nameFr.split(' ')[0]}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={[s.card, {backgroundColor:theme.card}]}>
        <View style={s.stepHeader}>
          <Text style={{fontSize:36}}>{st.icon}</Text>
          <View style={{flex:1}}>
            <Text style={[s.stepTitle, {color:theme.text}]}>{st.id}. {st.nameFr}</Text>
            <Text style={{fontSize:14, color:theme.gold}}>{st.nameAr}</Text>
          </View>
        </View>

        {['sunni','shia'].map((type) => (
          <View key={type} style={[s.side, {backgroundColor:type==='sunni'?theme.sunniBg:theme.shiaBg, marginTop:type==='shia'?10:0}]}>
            <Text style={[s.sideLabel, {color:type==='sunni'?theme.sunni:theme.shia}]}>
              {type==='sunni' ? '🟢 Sunnites' : '🔴 Chiites'}
            </Text>
            <Text style={[s.sideText, {color:theme.text}]}>{st[type].text}</Text>
            <Text style={[s.invAr, {color:theme.text}]}>{st[type].inv}</Text>
            <Text style={[s.translit, {color:theme.textLight}]}>{st[type].tr}</Text>
            <TouchableOpacity
              style={[s.audioBtn, {backgroundColor:AUDIO_FILES[type][step]?(type==='sunni'?theme.sunni:theme.shia):'#9CA3AF'}]}
              onPress={() => playAudio(type)}>
              {loading===type+step
                ? <ActivityIndicator color="#fff" size="small"/>
                : <Text style={s.audioBtnTxt}>
                    {!AUDIO_FILES[type][step]?'🔜 Bientot disponible':playing===type+step?'⏹ Arreter':'🔊 Ecouter'}
                  </Text>
              }
            </TouchableOpacity>
          </View>
        ))}

        {st.note && (
          <View style={[s.noteBox, {borderLeftColor:theme.gold}]}>
            <Text style={[s.noteText, {color:theme.textLight}]}>{st.note}</Text>
          </View>
        )}
      </View>

      <View style={s.navRow}>
        <TouchableOpacity style={[s.navBtn, {borderColor:theme.gold, opacity:step===0?0.3:1}]} onPress={() => step>0&&changeStep(step-1)}>
          <Text style={[s.navTxt, {color:theme.gold}]}>Precedent</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.navBtn, {backgroundColor:theme.gold, opacity:step===total-1?0.3:1}]} onPress={() => step<total-1&&changeStep(step+1)}>
          <Text style={[s.navTxt, {color:theme.header}]}>Suivant</Text>
        </TouchableOpacity>
      </View>
      <View style={{height:24}}/>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll:{flex:1, padding:14},
  title:{fontSize:22, fontWeight:'800', marginBottom:4},
  sub:{fontSize:13, fontStyle:'italic', marginBottom:14},
  stepBtn:{paddingHorizontal:12, paddingVertical:6, borderRadius:20, marginRight:8},
  stepBtnTxt:{fontSize:11, fontWeight:'600'},
  card:{borderRadius:16, padding:14, marginBottom:14, elevation:3},
  stepHeader:{flexDirection:'row', alignItems:'center', gap:12, marginBottom:14},
  stepTitle:{fontSize:16, fontWeight:'800'},
  side:{borderRadius:12, padding:12},
  sideLabel:{fontSize:12, fontWeight:'700', marginBottom:6},
  sideText:{fontSize:13, lineHeight:20, marginBottom:8},
  invAr:{fontSize:16, textAlign:'center', marginBottom:4},
  translit:{fontSize:11, textAlign:'center', fontStyle:'italic', marginBottom:8},
  audioBtn:{borderRadius:20, padding:10, alignItems:'center'},
  audioBtnTxt:{color:'#fff', fontSize:13, fontWeight:'600'},
  noteBox:{borderLeftWidth:3, paddingLeft:10, marginTop:12},
  noteText:{fontSize:12, lineHeight:18},
  navRow:{flexDirection:'row', gap:10, marginBottom:24},
  navBtn:{flex:1, padding:12, borderRadius:12, borderWidth:1.5, alignItems:'center'},
  navTxt:{fontSize:14, fontWeight:'700'},
});
