import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const FACTS = [
  "L astrolabe, perfectionne par les savants musulmans, a revolutionne la navigation en mer.",
  "Le cafe, ne en Ethiopie, s est propage comme boisson au Yemen au 15e siecle.",
  "L algebre a ete fondee par Al-Khawarizmi. Le mot vient de son livre Al-Jabr.",
  "Ibn Sina a redige le Canon de la Medecine, utilise en Europe jusqu au 17e siecle.",
  "Al-Idrisi a dessine une des cartes les plus precises du monde au 12e siecle.",
  "Le mot chimie vient de l arabe Al-Kimiya. Jabir ibn Hayyan est le pere de la chimie.",
  "Les chiffres 0 a 9 ont ete transmis par les savants musulmans de l Inde vers l Europe.",
  "La Grande Mosquee de Cordoue accueillait 10 000 fideles au 10e siecle.",
  "La Maison de la Sagesse de Bagdad etait la plus grande bibliotheque du monde medieval.",
  "Le mot amiral vient de l arabe Amir al-Bahr, commandant de la mer.",
];

const EMOJIS = ['🔭','☕','🔢','🏥','🌍','⚗️','🔡','🕌','📚','⚓'];

export default function HomeScreen({ setTab }) {
  const { theme, isDark, toggle } = useTheme();
  const [factIdx, setFactIdx] = useState(0);

  const modules = [
    { icon:'⚖️', t:'Comparateur', d:'Differences et similitudes', tab:1 },
    { icon:'🕌', t:'Prieres', d:'9 etapes comparees', tab:2 },
    { icon:'📅', t:'Chronologie', d:'38 evenements historiques', tab:3 },
    { icon:'🎯', t:'Quiz', d:'3 niveaux de difficulte', tab:4 },
  ];

  return (
    <ScrollView style={[s.scroll, {backgroundColor:theme.bg}]}>
      <View style={[s.hero, {backgroundColor:theme.header}]}>
        <Text style={{fontSize:48, marginBottom:8}}>☪️</Text>
        <Text style={[s.heroTitle, {color:theme.gold}]}>Islam in Perspective</Text>
        <Text style={s.heroSub}>Application educative et respectueuse</Text>
        <Text style={[s.heroAr, {color:theme.gold}]}>الإسلام في منظور</Text>
      </View>

      <View style={[s.factCard, {backgroundColor:theme.card}]}>
        <Text style={[s.factTitle, {color:theme.gold}]}>💡 Le Saviez-vous ?</Text>
        <Text style={[s.factText, {color:theme.text}]}>{EMOJIS[factIdx]} {FACTS[factIdx]}</Text>
        <TouchableOpacity
          onPress={() => setFactIdx((factIdx + 1) % FACTS.length)}
          style={[s.factBtn, {backgroundColor:theme.gold}]}>
          <Text style={[s.factBtnTxt, {color:theme.header}]}>Fait suivant ✨</Text>
        </TouchableOpacity>
      </View>

      <View style={[s.aboutCard, {backgroundColor:theme.card, borderLeftColor:theme.gold}]}>
        <Text style={[s.aboutTitle, {color:theme.text}]}>📌 A propos</Text>
        <Text style={[s.aboutText, {color:theme.textLight}]}>Application educative et respectueuse presentant les traditions sunnite et chiite.</Text>
      </View>

      <Text style={[s.sectionTitle, {color:theme.text}]}>📚 Modules</Text>
      {modules.map((m,i) => (
        <TouchableOpacity key={i} style={[s.moduleCard, {backgroundColor:theme.card}]} onPress={() => setTab(m.tab)}>
          <Text style={{fontSize:28}}>{m.icon}</Text>
          <View style={{flex:1}}>
            <Text style={[s.moduleTitle, {color:theme.text}]}>{m.t}</Text>
            <Text style={[s.moduleDesc, {color:theme.textLight}]}>{m.d}</Text>
          </View>
          <Text style={{color:theme.gold, fontSize:22}}>›</Text>
        </TouchableOpacity>
      ))}
      <View style={{height:24}}/>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll:{flex:1},
  hero:{padding:22, alignItems:'center', borderBottomLeftRadius:24, borderBottomRightRadius:24, marginBottom:14},
  heroTitle:{fontSize:22, fontWeight:'800', marginBottom:4},
  heroSub:{fontSize:13, color:'rgba(255,255,255,0.6)', marginBottom:8},
  heroAr:{fontSize:16, opacity:0.8},
  factCard:{borderRadius:14, padding:16, marginHorizontal:14, marginBottom:12},
  factTitle:{fontSize:14, fontWeight:'700', marginBottom:8},
  factText:{fontSize:13, lineHeight:20, fontStyle:'italic'},
  factBtn:{borderRadius:20, padding:8, alignItems:'center', marginTop:10},
  factBtnTxt:{fontSize:12, fontWeight:'700'},
  aboutCard:{borderRadius:14, padding:14, marginHorizontal:14, marginBottom:14, borderLeftWidth:3},
  aboutTitle:{fontSize:14, fontWeight:'700', marginBottom:6},
  aboutText:{fontSize:13, lineHeight:20},
  sectionTitle:{fontSize:17, fontWeight:'700', marginHorizontal:14, marginBottom:10},
  moduleCard:{flexDirection:'row', alignItems:'center', gap:12, borderRadius:14, padding:14, marginHorizontal:14, marginBottom:10, elevation:2},
  moduleTitle:{fontSize:14, fontWeight:'700'},
  moduleDesc:{fontSize:12, marginTop:2},
});
