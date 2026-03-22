import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const DATA = [
  { icon:'👑', theme:'Succession du Prophète',
    sunni:'Abu Bakr élu premier calife par la communauté. La direction revient à la oumma.',
    shia:'Ali désigné par le Prophète à Ghadir Khumm. Direction transmise aux Imams.',
    similar:'Les deux reconnaissent le Prophète Muhammad comme dernier messager.' },
  { icon:'🏛️', theme:'Imamat vs Califat',
    sunni:'Le Calife est un chef politique élu ou nommé par la communauté. Pas de caractère sacré ou infaillible.',
    shia:"L'Imam est un guide spirituel infaillible, désigné par Dieu via le Prophète. Il appartient à la lignée d'Ali.",
    similar:"Les deux reconnaissent la nécessité d'une autorité pour guider la communauté musulmane." },
  { icon:'📚', theme:'Autorité religieuse',
    sunni:'Pas de clergé institutionnel. Les oulémas sont des savants. Quatre écoles juridiques.',
    shia:'Système du marjaiyya : les Grand Ayatollahs exercent une autorité doctrinale.',
    similar:"Les deux s'appuient sur des savants pour interpréter le Coran et la Sunna." },
  { icon:'🕌', theme:'Pratiques rituelles',
    sunni:'5 prières séparées. Mains croisées. Prosternation sur tapis. Deux taslim.',
    shia:'Prières combinables. Bras relâchés. Turba obligatoire. Un seul taslim.',
    similar:'Les cinq prières, le jeûne du Ramadan, le Hajj et la Zakat sont communs.' },
  { icon:'💍', theme:'Mariage temporaire (Mutah)',
    sunni:"Mariage temporaire interdit (haram). Considéré comme abrogé par le Prophète lui-même.",
    shia:"Mariage temporaire autorisé sous conditions strictes (durée, dot, consentement). Pratique légale selon les savants chiites.",
    similar:'Les deux reconnaissent le mariage permanent comme fondement de la famille.' },
  { icon:'💰', theme:'Aumône — Zakat et Khums',
    sunni:"Zakat : 2,5% sur les économies dépassant le nissab. Obligatoire pour tout musulman.",
    shia:"Zakat + Khums : 20% sur les bénéfices annuels nets. Le Khums est partagé entre les savants et les descendants du Prophète.",
    similar:'La Zakat est obligatoire dans les deux traditions comme 3e pilier de l\'islam.' },
  { icon:'🌙', theme:'Fêtes principales',
    sunni:"Id al-Fitr, Id al-Adha, Mawlid selon les courants.",
    shia:"Mêmes fêtes + Achoura, Id al-Ghadir, Arbain.",
    similar:"Id al-Fitr et Id al-Adha sont célébrés par tous les musulmans." },
  
  { icon:'🕌', theme:'Lieux Saints',
    sunni:'La Mecque et Medine sont les deux lieux les plus sacres. Le pelerinage (Hajj) a La Mecque est obligatoire une fois dans la vie.',
    shia:'La Mecque et Medine + Karbala et Najaf en Irak, Mashhad en Iran. Les pelerinages aux tombes des Imams (Ziyara) sont tres importants.',
    similar:'La Mecque (Kaaba) et Medine (mosquee du Prophete) sont sacrees pour tous les musulmans.' },
  { icon:'🌟', theme:'La figure du Mahdi',
    sunni:'Le Mahdi est un personnage eschatologique qui viendra a la fin des temps pour retablir la justice. Il nest pas encore ne selon la majorite des sunnites.',
    shia:'Le Mahdi est le 12e Imam Muhammad al-Mahdi, ne en 869, en occultation depuis 874. Les chiites attendent son retour pour etablir la justice.',
    similar:'Les deux traditions croient en la venue du Mahdi comme figure de justice a la fin des temps.' },
  { icon:'📜', theme:'Sources des Hadiths',
    sunni:'6 collections canoniques : Bukhari, Muslim, Tirmidhi, Abu Dawud, Ibn Majah, Nasai. Fiabilite basee sur les chaines de transmission (isnad).',
    shia:'4 collections principales : Al-Kafi, Man la Yahduruhu al-Faqih, Tahdhib al-Ahkam, Al-Istibsar. Incluent les hadiths des 12 Imams.',
    similar:'Les deux traditions valorisent les hadiths du Prophete et utilisent la critique des chaines de transmission pour evaluer leur authenticite.' },
  { icon:'⚖️', theme:'Sources du droit',
    sunni:'Coran + Sunna 6 collections + Ijma + Qiyas. 4 écoles juridiques.',
    shia:"Coran + Sunna des Imams + Aql raison. École jafarite.",
    similar:'Le Coran est la source première pour les deux traditions.' },
];

export default function CompareScreen() {
  const { theme } = useTheme();
  const [open, setOpen] = useState(null);
  const [mode, setMode] = useState('diff');

  return (
    <ScrollView style={[s.scroll, {backgroundColor:theme.bg}]}>
      <Text style={[s.title, {color:theme.text}]}>⚖️ Comparateur</Text>
      <Text style={[s.sub, {color:theme.textLight}]}>Appuyez sur un thème pour explorer</Text>
      <View style={s.modeRow}>
        {[['diff','↕️ Différences'],['similar','≈ Similitudes'],['both','🔍 Les deux']].map(([m,l]) => (
          <TouchableOpacity key={m} style={[s.modeBtn, {backgroundColor:mode===m?theme.gold:theme.card}]} onPress={() => setMode(m)}>
            <Text style={[s.modeTxt, {color:mode===m?theme.header:theme.textLight}]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {DATA.map((item,i) => (
        <TouchableOpacity key={i} style={[s.card, {backgroundColor:theme.card}]} onPress={() => setOpen(open===i?null:i)}>
          <View style={s.cardHeader}>
            <Text style={{fontSize:22}}>{item.icon}</Text>
            <Text style={[s.cardTheme, {color:theme.text}]}>{item.theme}</Text>
            <Text style={{color:theme.gold, fontSize:18}}>{open===i?'▲':'▼'}</Text>
          </View>
          {open===i && (
            <View style={{marginTop:12, gap:8}}>
              {(mode==='diff'||mode==='both') && (
                <>
                  <View style={[s.box, {backgroundColor:theme.sunniBg}]}>
                    <Text style={[s.boxLabel, {color:theme.sunni}]}>🟢 Sunnites</Text>
                    <Text style={[s.boxText, {color:theme.text}]}>{item.sunni}</Text>
                  </View>
                  <View style={[s.box, {backgroundColor:theme.shiaBg}]}>
                    <Text style={[s.boxLabel, {color:theme.shia}]}>🔴 Chiites</Text>
                    <Text style={[s.boxText, {color:theme.text}]}>{item.shia}</Text>
                  </View>
                </>
              )}
              {(mode==='similar'||mode==='both') && (
                <View style={[s.box, {backgroundColor:theme.card, borderLeftWidth:3, borderLeftColor:theme.gold}]}>
                  <Text style={[s.boxLabel, {color:theme.gold}]}>✨ Point commun</Text>
                  <Text style={[s.boxText, {color:theme.text}]}>{item.similar}</Text>
                </View>
              )}
            </View>
          )}
        </TouchableOpacity>
      ))}
      <View style={{height:24}}/>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll:{flex:1, padding:14},
  title:{fontSize:22, fontWeight:'800', marginBottom:4},
  sub:{fontSize:13, fontStyle:'italic', marginBottom:14},
  modeRow:{flexDirection:'row', gap:8, marginBottom:14},
  modeBtn:{flex:1, padding:8, borderRadius:20, alignItems:'center'},
  modeTxt:{fontSize:11, fontWeight:'600'},
  card:{borderRadius:14, padding:14, marginBottom:10, elevation:2},
  cardHeader:{flexDirection:'row', alignItems:'center', gap:10},
  cardTheme:{flex:1, fontSize:14, fontWeight:'700'},
  box:{borderRadius:10, padding:10},
  boxLabel:{fontSize:11, fontWeight:'700', marginBottom:4},
  boxText:{fontSize:12, lineHeight:18},
});
