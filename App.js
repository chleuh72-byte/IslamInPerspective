import { registerRootComponent } from 'expo';
import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import QuizScreen from './src/screens/QuizScreen';
import PrayerScreen from './src/screens/PrayerScreen';
import CompareScreen from './src/screens/CompareScreen';
import HomeScreen from './src/screens/HomeScreen';
import { TIMELINE_EVENTS } from './timeline';

const TABS = [
  { id:0, icon:'🏠', label:'Accueil' },
  { id:1, icon:'⚖️', label:'Comparer' },
  { id:2, icon:'🕌', label:'Prières' },
  { id:3, icon:'📅', label:'Timeline' },
  { id:4, icon:'🎯', label:'Quiz' },
];

function TimelineScreen({ theme }) {
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState('all');
  const filtered = filter==='all' ? TIMELINE_EVENTS : TIMELINE_EVENTS.filter(e => e.branch===filter||e.branch==='both');
  const filters = [
    {id:'all', label:'🌐 Tous', color:theme.gold},
    {id:'sunni', label:'🟢 Sunnites', color:theme.sunni},
    {id:'shia', label:'🔴 Chiites', color:theme.shia},
    {id:'both', label:'✨ Commun', color:'#8B4513'},
  ];
  return (
    <ScrollView style={[s.scroll, {backgroundColor:theme.bg}]}>
      <Text style={[s.pageTitle, {color:theme.text}]}>📅 Chronologie</Text>
      <Text style={[s.pageSub, {color:theme.textLight}]}>1400 ans d\'histoire islamique</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:14}}>
        {filters.map(f => (
          <TouchableOpacity key={f.id} style={[s.filterBtn, {backgroundColor:filter===f.id?f.color:theme.card}]} onPress={() => setFilter(f.id)}>
            <Text style={[s.filterTxt, {color:filter===f.id?'#fff':theme.textLight}]}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {filtered.map((ev,i) => (
        <TouchableOpacity key={i} style={[s.timelineItem, {backgroundColor:theme.card, borderLeftColor:ev.color}]} onPress={() => setOpen(open===i?null:i)}>
          <View style={s.timelineHeader}>
            <View style={[s.timelineDot, {backgroundColor:ev.color}]}/>
            <View style={{flex:1}}>
              <Text style={[s.timelineYear, {color:ev.color}]}>{ev.year} — {ev.periodLabel}</Text>
              <Text style={[s.timelineEvent, {color:theme.text}]}>{ev.event}</Text>
            </View>
            <Text style={{color:ev.color, fontSize:16}}>{open===i?'▲':'▼'}</Text>
          </View>
          {open===i && (
            <View style={[s.timelineDetails, {borderTopColor:theme.border}]}>
              <Text style={[s.timelineDesc, {color:theme.textLight}]}>{ev.desc}</Text>
              <View style={[s.tag, {backgroundColor: ev.branch==='sunni'?theme.sunniBg:ev.branch==='shia'?theme.shiaBg:'#FEF9EC'}]}>
                <Text style={[s.tagTxt, {color:ev.branch==='sunni'?theme.sunni:ev.branch==='shia'?theme.shia:'#8B4513'}]}>
                  {ev.branch==='sunni'?'🟢 Sunnite':ev.branch==='shia'?'🔴 Chiite':'✨ Commun'}
                </Text>
              </View>
            </View>
          )}
        </TouchableOpacity>
      ))}
      <View style={{height:24}}/>
    </ScrollView>
  );
}

function Main() {
  const { theme, isDark, toggle } = useTheme();
  const [tab, setTab] = useState(0);

  const renderScreen = () => {
    switch(tab) {
      case 0: return <HomeScreen setTab={setTab}/>;
      case 1: return <CompareScreen/>;
      case 2: return <PrayerScreen/>;
      case 3: return <TimelineScreen theme={theme}/>;
      case 4: return <QuizScreen/>;
    }
  };

  return (
    <SafeAreaView style={[s.container, {backgroundColor:theme.header}]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.header}/>
      <View style={[s.header, {backgroundColor:theme.header}]}>
        <View style={{flexDirection:'row', alignItems:'center', gap:10}}>
          <Text style={{fontSize:26}}>☪️</Text>
          <View>
            <Text style={[s.headerTitle, {color:theme.gold}]}>Islam in Perspective</Text>
            <Text style={s.headerSub}>Application éducative</Text>
          </View>
        </View>
        <TouchableOpacity onPress={toggle} style={{padding:8}}>
          <Text style={{fontSize:22}}>{isDark?'☀️':'🌙'}</Text>
        </TouchableOpacity>
      </View>
      <View style={[s.tabBar, {backgroundColor:theme.header}]}>
        {TABS.map(t => (
          <TouchableOpacity key={t.id} style={[s.tabBtn, tab===t.id&&{borderBottomWidth:2, borderBottomColor:theme.gold}]} onPress={() => setTab(t.id)}>
            <Text style={{fontSize:16}}>{t.icon}</Text>
            <Text style={[s.tabLabel, {color:tab===t.id?theme.gold:'rgba(255,255,255,0.4)'}]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{flex:1, backgroundColor:theme.bg}}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
}

function App() {
  return <ThemeProvider><Main/></ThemeProvider>;
}

const s = StyleSheet.create({
  container:{flex:1},
  header:{flexDirection:'row', alignItems:'center', justifyContent:'space-between', padding:14},
  headerTitle:{fontSize:17, fontWeight:'800'},
  headerSub:{fontSize:11, color:'rgba(255,255,255,0.5)'},
  tabBar:{flexDirection:'row', paddingBottom:4, borderBottomWidth:1, borderBottomColor:'rgba(255,255,255,0.1)'},
  tabBtn:{flex:1, alignItems:'center', paddingVertical:6},
  tabLabel:{fontSize:9, marginTop:2, fontWeight:'600'},
  scroll:{flex:1, padding:14},
  hero:{padding:22, alignItems:'center', borderBottomLeftRadius:24, borderBottomRightRadius:24, marginBottom:14},
  heroTitle:{fontSize:22, fontWeight:'800', marginBottom:4},
  heroSub:{fontSize:13, color:'rgba(255,255,255,0.6)', marginBottom:8},
  heroAr:{fontSize:16, opacity:0.8},
  aboutCard:{borderRadius:14, padding:14, marginBottom:14, borderLeftWidth:3},
  aboutTitle:{fontSize:14, fontWeight:'700', marginBottom:6},
  aboutText:{fontSize:13, lineHeight:20},
  sectionTitle:{fontSize:17, fontWeight:'700', marginBottom:10},
  moduleCard:{flexDirection:'row', alignItems:'center', gap:12, borderRadius:14, padding:14, marginBottom:10, elevation:2},
  moduleTitle:{fontSize:14, fontWeight:'700'},
  moduleDesc:{fontSize:12, marginTop:2},
  quoteCard:{borderRadius:14, padding:16, marginTop:4},
  quoteText:{fontSize:13, lineHeight:20, fontStyle:'italic', textAlign:'center'},
  pageTitle:{fontSize:22, fontWeight:'800', marginBottom:4},
  pageSub:{fontSize:13, fontStyle:'italic', marginBottom:14},
  filterBtn:{paddingHorizontal:14, paddingVertical:7, borderRadius:20, marginRight:8},
  filterTxt:{fontSize:12, fontWeight:'600'},
  timelineItem:{borderLeftWidth:4, borderRadius:12, padding:12, marginBottom:10, elevation:2},
  timelineHeader:{flexDirection:'row', alignItems:'center', gap:10},
  timelineDot:{width:10, height:10, borderRadius:5},
  timelineYear:{fontSize:11, fontWeight:'700'},
  timelineEvent:{fontSize:14, fontWeight:'700', marginTop:2},
  timelineDetails:{marginTop:10, paddingTop:10, borderTopWidth:1},
  timelineDesc:{fontSize:13, lineHeight:20, marginBottom:8},
  tag:{paddingHorizontal:10, paddingVertical:4, borderRadius:20, alignSelf:'flex-start'},
  tagTxt:{fontSize:11, fontWeight:'700'},
});

registerRootComponent(App);
