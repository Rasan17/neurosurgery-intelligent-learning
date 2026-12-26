
/* ===== Neurosurgery Intelligent Learning – organiser dashboard =====
   Run buildDashboard() to (re)build the Dashboard, Answers, Learners, Comments and Feedback tabs
   in the results Sheet. Test codes listed in Dashboard!B3 are left out of every figure. */

var NIL_QKEY = {"totals":{"hydrocephalus":26,"aneurysms":26},"questions":[["hydrocephalus","slit-ventricle",1,"Fifteen years of headache with slit ventricles",1,"Fifteen years after insertion she attends the emergency department repeatedly with headache and vomiting. CT again shows slit ventricles, with the ventricle containing the catheter most collapsed. What is the leading working diagnosis?",["Slit ventricle syndrome: intermittent proximal obstruction against stiff, non-expanding ventricles","Simple overdrainage with low pressure headache","Shunt infection","Idiopathic intracranial hypertension unrelated to the shunt"],"A"],["hydrocephalus","slit-ventricle",1,"Fifteen years of headache with slit ventricles",2,"Why might raising the valve setting fail to open up the ventricles in this situation?",["The ventricular walls have become stiff; brain compliance is so low that a large pressure rise is needed before the ventricles expand, and the patient cannot tolerate that rise","The valve was probably faulty","Programmable valves cannot be set high enough","Mannitol prevents the ventricles from enlarging"],"A"],["hydrocephalus","slit-ventricle",1,"Fifteen years of headache with slit ventricles",3,"What is the logic of combining an EVD with a higher shunt setting?",["The EVD releases CSF at a controlled level, keeping pressure tolerable while the higher valve setting lets the ventricles slowly re-expand","The EVD replaces the shunt permanently","It allows antibiotics to be given into the ventricles","To measure pressure only, before a cranial expansion operation"],"A"],["hydrocephalus","negative-pressure",2,"Deterioration on a lumbar drain after posterior fossa surgery",2,"Large ventricles appeared while the lumbar drain was draining very little, even at a negative setting. What does this combination suggest?",["Low or negative pressure hydrocephalus, with the ventricles enlarging at sub-normal pressure","A blocked lumbar drain with raised pressure: the drain should simply be replaced","Overdrainage and subdural haematoma","Rebleeding of the aneurysm"],"A"],["hydrocephalus","negative-pressure",2,"Deterioration on a lumbar drain after posterior fossa surgery",3,"At surgery the cortex sank slowly with little CSF flow, and the ventricular opening pressure was −2 cmH₂O. How should the EVD be managed initially?",["Keep the bed flat and set the EVD high (the authors used 20 cmH₂O), avoiding further drainage while the brain re-expands","Drain freely at 0 cmH₂O to empty the ventricles quickly","Clamp the EVD and sit the patient up","Insert a VP shunt at a low setting immediately"],"A"],["hydrocephalus","negative-pressure",2,"Deterioration on a lumbar drain after posterior fossa surgery",4,"What is the main lesson about the lumbar puncture site?",["A persistent leak can maintain a low-pressure state; sealing it (here with a blood patch) can reverse the hydrocephalus","Lumbar drains should never be used after posterior fossa surgery","Blood patches raise pressure by causing arachnoiditis","The leak was irrelevant; the EVD alone cured him"],"A"],["hydrocephalus","trapped-fourth",3,"A shunted toddler with ataxia and neck retraction",2,"Shunt infection is suspected and antibiotics are started, but CSF is normal and sterile. What diagnosis should now be considered?",["Trapped fourth ventricle: post-meningitic obstruction of both the aqueduct and the fourth-ventricle outlets after supratentorial shunting","Distal shunt failure","Recurrent meningitis","Overdrainage with slit ventricles only"],"A"],["hydrocephalus","trapped-fourth",3,"A shunted toddler with ataxia and neck retraction",3,"Which treatment did the authors use, given the resources available?",["A separate fourth ventriculoperitoneal shunt on the opposite side","Endoscopic aqueductoplasty with stenting","Open fenestration of the fourth ventricle outlets","Observation"],"A"],["hydrocephalus","multiloculated",4,"A premature infant whose shunt keeps 'failing'",2,"Before surgery, CSF was tapped from the anterior fontanelle. Why?",["To lower the intracranial pressure and to exclude infection before inserting new hardware","To measure CSF production","To inject contrast for ventriculography only","To treat the hydrocephalus definitively"],"A"],["hydrocephalus","multiloculated",4,"A premature infant whose shunt keeps 'failing'",3,"What did they do?",["Endoscopic fenestration of the cysts and septum pellucidum, then an endoscope-guided new left ventriculoperitoneal shunt","A separate shunt catheter into every loculation","Endoscopic third ventriculostomy alone","Open craniotomy for fenestration as first choice"],"A"],["hydrocephalus","abdominal-pseudocyst",5,"An abdominal mass 15 years after a shunt for NPH",1,"What should be done before any abdominal surgery?",["Exclude shunt infection: CSF sampling and blood markers","Ligate the shunt immediately","Lower the valve setting","Nothing more: proceed directly to laparotomy"],"A"],["hydrocephalus","abdominal-pseudocyst",5,"An abdominal mass 15 years after a shunt for NPH",2,"What is the most likely diagnosis?",["Abdominal CSF pseudocyst around the peritoneal catheter","Ovarian cyst unrelated to the shunt","Ascites from liver disease","Bowel obstruction"],"A"],["hydrocephalus","abdominal-pseudocyst",5,"An abdominal mass 15 years after a shunt for NPH",3,"After removing the peritoneal catheter, the team did not revise the shunt. Which question must then be answered at follow-up?",["Is she shunt-dependent? Monitor clinically and radiologically for recurrence of NPH symptoms or raised pressure","Whether to remove the valve for cosmetic reasons","Whether to start anticoagulation","None: the problem is solved"],"A"],["hydrocephalus","ventriculo-gallbladder",6,"Bile on the brain: a complication of a ventriculo-gallbladder shunt",1,"With the peritoneum unsuitable, which distal sites could be considered?",["Right atrium, pleura or gallbladder, each with its own risks","Only the peritoneum, at a new site","External drainage indefinitely","The subdural space"],"A"],["hydrocephalus","ventriculo-gallbladder",6,"Bile on the brain: a complication of a ventriculo-gallbladder shunt",2,"Look at the design: the subdural catheter joins the system through a Y-connector without a valve. What risk does this create?",["Retrograde reflux of bile into the subdural space if the pressure in the gallbladder exceeds the subdural pressure","Overdrainage of the ventricles only","Air embolism","No added risk"],"A"],["hydrocephalus","ventriculo-gallbladder",6,"Bile on the brain: a complication of a ventriculo-gallbladder shunt",3,"At craniotomy the subdural fluid is bright yellow, with a bilirubin of 12, while the ventricular CSF is clear. What is the next step?",["Remove the VGB system, irrigate, externalise with EVD and subdural drains, then convert to a ventriculoatrial shunt once the fluid clears","Replace the gallbladder catheter only","Add a second valve and leave the system in place","Antibiotics only"],"A"],["hydrocephalus","challenging-etv",7,"Seven shunt revisions: is ETV an option?",1,"MRI shows large, multiloculated lateral ventricles, a trapped and septated third ventricle and an obstructed foramen of Monro. Which two main options did the team weigh?",["Conversion to a ventriculoatrial shunt, or endoscopic third ventriculostomy","A new peritoneal catheter, or a lumboperitoneal shunt","Choroid plexus coagulation alone","Observation"],"A"],["hydrocephalus","challenging-etv",7,"Seven shunt revisions: is ETV an option?",2,"Which factor most threatens ETV success in this child?",["Scarring of the prepontine cistern after his two infections","His age of 5 years","Having a previous shunt","His macrocephaly"],"A"],["hydrocephalus","ventriculopleural",8,"Breathlessness in an adult with a ventriculopleural shunt",1,"Chest X-ray shows complete opacification of the right hemithorax, and CT a large simple effusion with mediastinal shift. Brain CT is unchanged. What is the most likely cause?",["CSF hydrothorax from the VPL shunt, exceeding the pleura's capacity to absorb it","Heart failure","Empyema from shunt infection","Malignant effusion"],"A"],["hydrocephalus","ventriculopleural",8,"Breathlessness in an adult with a ventriculopleural shunt",2,"What definitive step did the multidisciplinary team choose?",["Externalise the shunt, then convert the VPL shunt to a ventriculoatrial shunt via the right subclavian vein","Repeated pleural taps","Pleurodesis","Ligate the shunt"],"A"],["hydrocephalus","csf-hypersecretion",9,"When the abdomen cannot absorb the CSF",1,"Two days after the VP shunt she has massive abdominal CSF accumulation and fluid leaking from the incisions, yet revision shows the shunt working. What is the most likely explanation?",["CSF production exceeds the peritoneum's capacity to absorb it, from choroid plexus hyperplasia","A disconnected shunt","Peritonitis","Overdrainage"],"A"],["hydrocephalus","csf-hypersecretion",9,"When the abdomen cannot absorb the CSF",2,"Shunt revision helps for less than 24 hours. An ICP monitor reads about 30 mmHg; externalising the shunt relieves her symptoms, and the output is 60–100 ml/hour. What is the key finding?",["Marked CSF hypersecretion, roughly 1.4–2.4 litres a day against a normal of about 0.5 litres","Normal production with a blocked shunt","A CSF leak","Low pressure hydrocephalus"],"A"],["hydrocephalus","csf-hypersecretion",9,"When the abdomen cannot absorb the CSF",3,"Why might simply returning to a ventriculoatrial shunt be unwise now?",["A large CSF volume added to the circulation is a burden on a heart with cardiomyopathy","VA shunts cannot be revised twice","Atrial access was impossible","The colloid cyst forbids atrial shunts"],"A"],["hydrocephalus","nph-pressure-gradients",10,"NPH with repeated 'shunt failure': follow the pressure gradient",1,"Two months later he is debilitated, with large bilateral subdural hygromas. What is the appropriate response?",["Raise the valve setting (here to 180 mmH₂O) and evacuate the hygromas","Lower the setting further","Remove the shunt","Observe"],"A"],["hydrocephalus","nph-pressure-gradients",10,"NPH with repeated 'shunt failure': follow the pressure gradient",2,"What investigation is most likely to explain recurrent failure of a mechanically intact shunt?",["Measure each pressure in the system: true ICP through a separate, clamped EVD, and intra-abdominal pressure","Another shunt series","Repeat the tap test","PET for Parkinson-plus syndromes"],"A"],["hydrocephalus","nph-pressure-gradients",10,"NPH with repeated 'shunt failure': follow the pressure gradient",3,"Which definitive combination did they then choose?",["Valve set to 80 mmH₂O, an anti-siphon device, and conversion to a ventriculopleural shunt draining to a negative-pressure cavity","Keep the VP shunt at a lower setting","Ventriculoatrial shunt without an anti-siphon device","Lumboperitoneal shunt"],"A"],["aneurysms","pcom-third-nerve",1,"Tooth pain, a droopy eyelid and a large pupil",1,"What is the most important diagnosis to exclude?",["A compressive third nerve palsy from a posterior communicating artery aneurysm","A dental abscess with orbital spread","A microvascular (diabetic or hypertensive) third nerve palsy","Trigeminal neuralgia"],"A"],["aneurysms","pcom-third-nerve",1,"Tooth pain, a droopy eyelid and a large pupil",2,"A non-contrast CT is normal. What next?",["Vascular imaging now (CTA or MRA, then catheter angiography if needed)","Reassure; a normal CT excludes an aneurysm","Lumbar puncture only","Review in clinic in 6 weeks"],"A"],["aneurysms","pcom-third-nerve",1,"Tooth pain, a droopy eyelid and a large pupil",3,"Why does a 7 mm aneurysm with a 2 mm neck suit endovascular coiling?",["A narrow neck relative to the dome holds coils within the sac","Coiling always gives better recovery of the third nerve than clipping","Small aneurysms cannot be clipped","A balloon is needed for every aneurysm"],"A"],["aneurysms","pericallosal-sah",2,"Thunderclap headache with blood above the corpus callosum",1,"What is her WFNS grade?",["Grade I: GCS 15, no motor deficit","Grade II","Grade III","It cannot be graded without CT"],"A"],["aneurysms","pericallosal-sah",2,"Thunderclap headache with blood above the corpus callosum",2,"While awaiting treatment, which measures matter most?",["Gradual BP control, nimodipine, anti-emetics and stool softeners, and mechanical VTE prophylaxis","Full anticoagulation for VTE prevention","Aggressive BP lowering to the lowest tolerated value","Routine high-dose steroids"],"A"],["aneurysms","pericallosal-sah",2,"Thunderclap headache with blood above the corpus callosum",3,"Which feature makes pericallosal aneurysms technically demanding to clip?",["A deep, narrow interhemispheric corridor with little room for proximal control, often wide-necked and stuck to the haematoma","They lie in the posterior fossa","They cannot be reached through a craniotomy","They are always giant"],"A"],["aneurysms","dci-after-unruptured",3,"A stroke 12 days after 'routine' aneurysm clipping",1,"CT shows a right MCA territory infarct with haemorrhagic transformation, no SAH, and no occlusion on CTA. TCD shows mean right MCA velocities up to 180 cm/s. What is the most likely cause?",["Delayed cerebral ischaemia from vasospasm of the right MCA after clipping","Clip slippage with rupture","Cardioembolic stroke","Seizure with Todd's paresis"],"A"],["aneurysms","dci-after-unruptured",3,"A stroke 12 days after 'routine' aneurysm clipping",2,"How should progress be monitored at the bedside?",["Serial transcranial Doppler with neurological examination","Daily catheter angiography","CT every 6 hours","No monitoring is needed once nimodipine starts"],"A"],["aneurysms","pregnancy-awake-coiling",4,"Severe headache at 32 weeks with twins",1,"MRI shows suprasellar and subarachnoid blood without hydrocephalus. Which imaging best defines the cause while limiting radiation to the fetuses?",["MR angiography, with catheter angiography and lead shielding when treatment follows","No further imaging until after delivery","Repeated CT without contrast","Lumbar puncture"],"A"],["aneurysms","pregnancy-awake-coiling",4,"Severe headache at 32 weeks with twins",2,"What did they choose?",["Awake endovascular coiling under local anaesthesia, without sedation, with lead shielding and minimal contrast","Emergency caesarean section, then clipping under the same anaesthetic","Conservative management until 37 weeks","Clipping under general anaesthesia at 32 weeks"],"A"],["aneurysms","distal-va-clipping",5,"A delayed referral with a V4 aneurysm and no coiling service",1,"How would you grade her SAH?",["Hunt and Hess 3; modified Fisher 2","Hunt and Hess 1; modified Fisher 4","Hunt and Hess 5","Grading is not useful at day 20"],"A"],["aneurysms","distal-va-clipping",5,"A delayed referral with a V4 aneurysm and no coiling service",2,"Which approach gives access to the V4 segment with proximal control?",["A far-lateral suboccipital craniotomy extended to the foramen magnum with C1 hemilaminectomy, taking proximal control of the vertebral artery before opening the dura","Pterional craniotomy","Midline suboccipital approach without opening the foramen magnum","Transoral approach"],"A"],["aneurysms","distal-va-clipping",5,"A delayed referral with a V4 aneurysm and no coiling service",3,"Which complication should the team anticipate and plan for after V4 surgery?",["Lower cranial nerve dysfunction with aspiration risk: assess swallowing and cough early and consider tracheostomy","Third nerve palsy","Visual field defect","Hydrocephalus is impossible after this"],"A"],["aneurysms","basilar-tip-horizontal-stent",6,"A ruptured wide-necked basilar tip aneurysm: saving both PCAs",1,"What is the main technical risk in coiling this aneurysm?",["Coils protruding into, or blocking, a PCA origin that arises from the wide neck, causing thalamic or midbrain infarction","Coil migration into the carotid","Vasospasm only","No risk: basilar tip aneurysms are easy"],"A"],["aneurysms","basilar-tip-horizontal-stent",6,"A ruptured wide-necked basilar tip aneurysm: saving both PCAs",2,"How did they cover the neck?",["A horizontal stent from the right P1 to the left P1, delivered retrogradely through the left PComm from the carotid, then coiling through two microcatheters","A single stent from the basilar into one PCA only","A flow diverter in the basilar artery","Surgical clipping"],"A"],["aneurysms","blister-after-coiling",7,"Rebleeding nine days after a successful coiling",2,"What is the new lesion?",["A blood blister-like aneurysm (BBA) of the ICA: a fragile, thin-walled lesion at a non-branching site","Recurrence of the coiled aneurysm","A catheter artefact","A mycotic aneurysm"],"A"],["aneurysms","blister-after-coiling",7,"Rebleeding nine days after a successful coiling",3,"Why is a flow diverter often preferred for BBAs?",["It reconstructs the parent artery rather than relying on the fragile dome, which cannot hold a clip or coils","It needs no antiplatelet therapy","It works instantly","BBAs are best treated with coils alone"],"A"],["aneurysms","mycotic-bartonella",8,"Three aneurysms in two years and sterile blood cultures",1,"Which feature should raise suspicion of an infectious aneurysm?",["A distal, fusiform aneurysm on a peripheral branch, in a patient with an abnormal mitral valve","A saccular aneurysm at the circle of Willis","Age under 50","Intracerebral haematoma"],"A"],["aneurysms","mycotic-bartonella",8,"Three aneurysms in two years and sterile blood cultures",2,"With sterile cultures, what investigation is most likely to give the diagnosis?",["Serology for culture-negative endocarditis organisms (Bartonella, Coxiella, Brucella), guided by exposure history","A fourth set of routine blood cultures","Repeat CT of the head","Biopsy of the brain parenchyma"],"A"],["aneurysms","mycotic-bartonella",8,"Three aneurysms in two years and sterile blood cultures",3,"What is the key step in preventing further aneurysms?",["Treat the source: targeted antibiotics and valve surgery for the endocarditis","Screen and coil every new aneurysm only","Anticoagulation","Steroids for the glomerulonephritis alone"],"A"],["aneurysms","giant-fusiform-hybrid",9,"A TIA from a giant thrombosed MCA aneurysm: clip, bypass, then stent",1,"Why does angiography underestimate this aneurysm?",["It shows only the patent lumen; most of the aneurysm is filled with thrombus","Contrast was given too fast","It is an AVM","Angiography always overestimates"],"A"],["aneurysms","giant-fusiform-hybrid",9,"A TIA from a giant thrombosed MCA aneurysm: clip, bypass, then stent",2,"What should be done before opening the aneurysm to remove thrombus?",["An insurance STA-to-M2 bypass to protect the territory during long temporary occlusion","Clip across the parent artery","Abandon surgery","Coil through the craniotomy"],"A"],["aneurysms","giant-fusiform-hybrid",9,"A TIA from a giant thrombosed MCA aneurysm: clip, bypass, then stent",3,"Three months later he has two more TIAs, and angiography shows regrowth at the neck. What next?",["Stent-assisted coiling across the residual neck: the planned second, endovascular stage","Redo the craniotomy and clip tighter","Observation","Ligate the MCA"],"A"],["aneurysms","flow-diverter-delayed-rupture",10,"A large ICA aneurysm, a flow diverter, and catastrophe on day 3",1,"Why is a flow diverter considered here?",["A large, wide-necked sidewall aneurysm is hard to clip or coil completely; a flow diverter reconstructs the parent artery","Flow diverters work immediately","No antiplatelet drugs are needed","Small aneurysms only"],"A"],["aneurysms","flow-diverter-delayed-rupture",10,"A large ICA aneurysm, a flow diverter, and catastrophe on day 3",2,"On day 3 she is found with GCS E1V1M1 in cardiac arrest; CT after resuscitation shows thick SAH around the brainstem. What is the most likely cause?",["Delayed rupture of the treated aneurysm after flow diverter placement","A primary cardiac event","Rupture of the ACA aneurysm","Contrast neurotoxicity"],"A"],["aneurysms","flow-diverter-delayed-rupture",10,"A large ICA aneurysm, a flow diverter, and catastrophe on day 3",3,"Which step best prepares for such a complication?",["Counsel patients about the risk of delayed rupture, and select and position devices carefully, with adjunctive coiling where it may help","Stop antiplatelet drugs on day 1","Avoid flow diverters entirely","Treat with steroids routinely"],"A"]]};
var NIL_FORM_SHEETS = { hydrocephalus: '171ZSDcdjA8X76kmtPDdI2rdOxuY0HHImByZr_2FlpkY', aneurysms: '1ZfbMTCbUFjq6xzY_SNxvDb14X1BfdfnizLynkxKPP4E' };
var NIL_MOD_NAME = { hydrocephalus: 'Complex Hydrocephalus', aneurysms: 'Cerebral Aneurysms' };
var NIL_DEFAULT_EXCLUDE = 'NIL-TEST-TEST, NIL-FYWJ-A5F6';

function buildDashboard() {
  var ss = nilSheet_();
  var dash = ss.getSheetByName('Dashboard') || ss.insertSheet('Dashboard', 0);
  var excludeText = dash.getRange('B3').getValue() || NIL_DEFAULT_EXCLUDE;
  var exclude = {};
  String(excludeText).split(/[\s,;]+/).forEach(function (c) { if (c) exclude[c.toUpperCase()] = true; });
  var mods = ['hydrocephalus', 'aneurysms'];

  // ---- read events
  var ev = ss.getSheetByName('Events').getDataRange().getValues().slice(1).filter(function (r) { return r[1] && !exclude[String(r[1]).toUpperCase()]; });
  var qByKey = {}; NIL_QKEY.questions.forEach(function (q) { qByKey[q[0] + '|' + q[1] + '|' + q[4]] = q; });
  var learners = {};            // code -> {mods:{mod:{answered:{}, right:0, done:{}}}, role}
  var answersFirst = {};        // qkey -> {A:n,...}
  ev.forEach(function (r) {
    var code = r[1], role = r[2], mod = r[3], event = r[4], cs = r[5], att = r[6], stage = r[7], opt = r[8], ok = r[9];
    if (mods.indexOf(mod) < 0) return;
    var L = learners[code] || (learners[code] = { mods: {}, role: '' });
    if (role) L.role = role;
    var M = L.mods[mod] || (L.mods[mod] = { answered: {}, right: 0, done: {}, started: {} });
    if (event === 'case_start') M.started[cs] = true;
    if (event === 'case_complete') M.done[cs] = true;
    if (event === 'answer') {
      var k = mod + '|' + cs + '|' + stage;
      if (!M.answered[k]) { M.answered[k] = opt; if (ok === 'yes') M.right++; }
      if (Number(att) === 1) {
        var a = answersFirst[k] || (answersFirst[k] = {});
        a[opt] = (a[opt] || 0) + 1;
      }
    }
  });
  var codes = Object.keys(learners);
  function inMod(c, m) { return !!learners[c].mods[m]; }

  // ---- Dashboard tab
  dash.clear(); dash.getCharts().forEach(function (c) { dash.removeChart(c); });
  dash.getRange('A1').setValue('Neurosurgery Intelligent Learning – Dashboard').setFontSize(16).setFontWeight('bold');
  dash.getRange('A2').setValue('Last rebuilt: ' + Utilities.formatDate(new Date(), 'Europe/London', 'd MMM yyyy, HH:mm') + ' (UK time). To refresh, run buildDashboard in Apps Script.');
  dash.getRange('A3').setValue('Codes left out (tests):'); dash.getRange('B3').setValue(excludeText).setBackground('#fff8e6');
  var row = 5;
  function title(t) { dash.getRange(row, 1).setValue(t).setFontWeight('bold').setFontSize(12); row++; }
  function table(rows, boldFirst) {
    dash.getRange(row, 1, rows.length, rows[0].length).setValues(rows);
    if (boldFirst) dash.getRange(row, 1, 1, rows[0].length).setFontWeight('bold').setBackground('#e8eef8');
    var start = row; row += rows.length + 1; return start;
  }

  title('1. Learners per module');
  var t1 = [['Module', 'Learners who started', 'Completed at least one case', 'Cases completed (total)', 'Questions in module']];
  mods.forEach(function (m) {
    var started = codes.filter(function (c) { return inMod(c, m); });
    var comp = started.filter(function (c) { return Object.keys(learners[c].mods[m].done).length > 0; });
    var nDone = started.reduce(function (s, c) { return s + Object.keys(learners[c].mods[m].done).length; }, 0);
    t1.push([NIL_MOD_NAME[m], started.length, comp.length, nDone, NIL_QKEY.totals[m]]);
  });
  t1.push(['Any module', codes.length, '', '', '']);
  table(t1, true);

  title('2. Learners who attempted both modules');
  var both = codes.filter(function (c) { return inMod(c, 'hydrocephalus') && inMod(c, 'aneurysms'); });
  dash.getRange(row, 1).setValue('Number: ' + both.length); row++;
  if (both.length) { table([['Learner code']].concat(both.map(function (c) { return [c]; })), true); } else row++;

  title('3. How much of each module learners answered (share of the module\'s questions)');
  var bands = ['1–10%', '11–20%', '21–30%', '31–40%', '41–50%', '51–60%', '61–70%', '71–80%', '81–90%', '91–100%'];
  var t3 = [['Questions answered'].concat(mods.map(function (m) { return NIL_MOD_NAME[m] + ' (learners)'; }))];
  var counts = mods.map(function () { return bands.map(function () { return 0; }); });
  mods.forEach(function (m, mi) {
    codes.forEach(function (c) {
      if (!inMod(c, m)) return;
      var n = Object.keys(learners[c].mods[m].answered).length;
      if (!n) return;
      var pct = 100 * n / NIL_QKEY.totals[m];
      var b = Math.min(9, Math.max(0, Math.ceil(pct / 10) - 1));
      counts[mi][b]++;
    });
  });
  bands.forEach(function (b, i) { t3.push([b].concat(counts.map(function (c) { return c[i]; }))); });
  var t3row = table(t3, true);
  var chart = dash.newChart().asColumnChart().addRange(dash.getRange(t3row, 1, t3.length, 3))
    .setPosition(t3row, 5, 0, 0).setOption('title', 'Learners by share of module answered')
    .setOption('legend', { position: 'top' }).setOption('vAxis', { title: 'Learners', format: '0' }).setOption('width', 560).setOption('height', 300).build();
  dash.insertChart(chart);

  title('4. Answers');
  dash.getRange(row, 1).setValue('Per-question answers are in the "Answers" tab; each learner\'s progress is in the "Learners" tab.'); row += 2;

  title('5. Discussion comments');
  var disc = ss.getSheetByName('Discussion');
  var dv = disc && disc.getLastRow() > 1 ? disc.getRange(2, 1, disc.getLastRow() - 1, 9).getValues().filter(function (r) { return r[0] && !exclude[String(r[1]).toUpperCase()]; }) : [];
  var waiting = dv.filter(function (r) { return r[7] !== true; }).length;
  var t5 = [['Comments posted', 'Awaiting your approval', 'Approved (public)', 'Approved with your reply'],
            [dv.length, waiting, dv.length - waiting, dv.filter(function (r) { return r[7] === true && String(r[8] || '').trim(); }).length]];
  var t5row = table(t5, true);
  if (waiting) dash.getRange(t5row + 1, 2).setBackground('#fde2e1').setFontWeight('bold');
  dash.getRange(row - 1, 1).setValue('Approve or reply in the "Discussion" tab. All comments, by question, are in the "Comments" tab.'); row++;

  title('6. Feedback forms');
  var fbSummary = buildFeedback_(ss);
  table([['Module', 'Responses', 'Mean overall rating (1–10)', 'Reported a possible error']].concat(fbSummary), true);
  dash.getRange(row - 1, 1).setValue('Details are in the "Feedback" tab.'); row++;

  dash.setColumnWidth(1, 260); for (var ci = 2; ci <= 5; ci++) dash.setColumnWidth(ci, 170);
  dash.setFrozenRows(0);

  // ---- Answers tab
  var ans = ss.getSheetByName('Answers') || ss.insertSheet('Answers');
  ans.clear();
  var at = [['Module', 'Case', 'Case title', 'Question (stage)', 'Question', 'Learners (first attempt)', 'Chose team\'s answer (A)', '% matched team', 'B', 'C', 'D', 'E', 'Option A (team)', 'Option B', 'Option C', 'Option D', 'Option E']];
  NIL_QKEY.questions.forEach(function (q) {
    var k = q[0] + '|' + q[1] + '|' + q[4], a = answersFirst[k] || {};
    var n = Object.keys(a).reduce(function (s, x) { return s + a[x]; }, 0);
    var o = q[6];
    at.push([NIL_MOD_NAME[q[0]], q[2], q[3], q[4], q[5], n, a.A || 0, n ? Math.round(100 * (a.A || 0) / n) + '%' : '', a.B || 0, a.C || 0, a.D || 0, a.E || 0,
      o[0] || '', o[1] || '', o[2] || '', o[3] || '', o[4] || '']);
  });
  ans.getRange(1, 1, at.length, at[0].length).setValues(at);
  ans.getRange(1, 1, 1, at[0].length).setFontWeight('bold').setBackground('#e8eef8');
  ans.setFrozenRows(1); ans.setColumnWidth(3, 240); ans.setColumnWidth(5, 320);
  ans.getRange(2, 5, at.length - 1, 1).setWrap(true); ans.getRange(2, 13, at.length - 1, 5).setWrap(true);
  for (var oc = 13; oc <= 17; oc++) ans.setColumnWidth(oc, 220);
  ans.getRange(1, 19).setValue('A is always the treating team\'s choice. Counts are first attempts only; options appear to learners in random order.');

  // ---- Learners tab
  var ln = ss.getSheetByName('Learners') || ss.insertSheet('Learners');
  ln.clear();
  var lt = [['Learner code', 'Role', 'Modules', 'Hydrocephalus: questions answered', 'Hydrocephalus: % of module', 'Hydrocephalus: matched team', 'Hydrocephalus: cases completed',
             'Aneurysms: questions answered', 'Aneurysms: % of module', 'Aneurysms: matched team', 'Aneurysms: cases completed']];
  codes.sort().forEach(function (c) {
    var L = learners[c], r = [c, L.role, Object.keys(L.mods).map(function (m) { return NIL_MOD_NAME[m]; }).join(' + ')];
    mods.forEach(function (m) {
      var M = L.mods[m];
      if (!M) { r.push('', '', '', ''); return; }
      var n = Object.keys(M.answered).length;
      r.push(n, Math.round(100 * n / NIL_QKEY.totals[m]) + '%', M.right + ' / ' + n, Object.keys(M.done).length);
    });
    lt.push(r);
  });
  ln.getRange(1, 1, lt.length, lt[0].length).setValues(lt);
  ln.getRange(1, 1, 1, lt[0].length).setFontWeight('bold').setBackground('#e8eef8').setWrap(true);
  ln.setFrozenRows(1);

  // ---- Comments tab (by question)
  var cm = ss.getSheetByName('Comments') || ss.insertSheet('Comments');
  cm.clear();
  var ct = [['Module', 'Case', 'Case title', 'Question (stage)', 'Question', 'Posted (UTC)', 'Nickname', 'Comment', 'Status', 'Your reply']];
  dv.slice().sort(function (x, y) { return (x[2] + x[3] + ('0' + x[4]).slice(-2)).localeCompare(y[2] + y[3] + ('0' + y[4]).slice(-2)) || (x[0] - y[0]); })
    .forEach(function (r) {
      var q = qByKey[r[2] + '|' + r[3] + '|' + r[4]] || [];
      ct.push([NIL_MOD_NAME[r[2]] || r[2], q[2] || '', q[3] || r[3], r[4], q[5] || '', r[0], r[5], r[6], r[7] === true ? 'Approved' : 'Awaiting approval', r[8] || '']);
    });
  cm.getRange(1, 1, ct.length, ct[0].length).setValues(ct);
  cm.getRange(1, 1, 1, ct[0].length).setFontWeight('bold').setBackground('#e8eef8');
  cm.setFrozenRows(1); cm.setColumnWidth(3, 220); cm.setColumnWidth(5, 280); cm.setColumnWidth(8, 360); cm.setColumnWidth(10, 300);
  if (ct.length > 1) {
    cm.getRange(2, 1, ct.length - 1, ct[0].length).setWrap(true);
    for (var i = 2; i <= ct.length; i++) if (ct[i - 1][8] !== 'Approved') cm.getRange(i, 9).setBackground('#fde2e1');
  } else cm.getRange(2, 1).setValue('No comments yet.');
  cm.getRange(1, 12).setValue('This tab is a read-only view. Approve and reply in the "Discussion" tab, then run buildDashboard again.');

  ['Dashboard', 'Answers', 'Learners', 'Comments', 'Feedback'].forEach(function (n, i) { var sh = ss.getSheetByName(n); if (sh) { ss.setActiveSheet(sh); ss.moveActiveSheet(i + 1); } });
  ss.setActiveSheet(dash);
  Logger.log('Dashboard rebuilt: ' + ss.getUrl());
}

/* Feedback forms: summary rows for the Dashboard, details in the Feedback tab. Email addresses are never copied. */
function buildFeedback_(ss) {
  var fb = ss.getSheetByName('Feedback') || ss.insertSheet('Feedback');
  fb.clear();
  var likert = { 'Strongly disagree': 1, 'Disagree': 2, 'Neutral': 3, 'Agree': 4, 'Strongly agree': 5 };
  var summary = [], out = [], r = 1;
  ['hydrocephalus', 'aneurysms'].forEach(function (m) {
    var v = [];
    try { v = SpreadsheetApp.openById(NIL_FORM_SHEETS[m]).getSheets()[0].getDataRange().getValues(); } catch (e) { }
    var head = v[0] || [], rows = v.slice(1).filter(function (x) { return x[0]; });
    function col(re) { for (var i = 0; i < head.length; i++) if (re.test(head[i])) return i; return -1; }
    var cOverall = col(/overall, how would you rate/i), cErr = col(/notice anything that seemed inaccurate/i), cErrTxt = col(/if yes or not sure/i),
        cUseful = col(/most useful/i), cImprove = col(/should be improved/i), cRole = col(/current role/i), cCode = col(/^learner code$/i);
    var overall = rows.map(function (x) { return Number(x[cOverall]); }).filter(function (x) { return x > 0; });
    var mean = overall.length ? Math.round(10 * overall.reduce(function (s, x) { return s + x; }, 0) / overall.length) / 10 : '';
    var errs = cErr >= 0 ? rows.filter(function (x) { return /^(yes|not sure)/i.test(x[cErr]); }).length : 0;
    summary.push([NIL_MOD_NAME[m], rows.length, mean, errs]);

    fb.getRange(r, 1).setValue(NIL_MOD_NAME[m] + ' – ' + rows.length + ' responses').setFontWeight('bold').setFontSize(12); r += 1;
    // agreement statements
    var stm = [['Statement', 'Responses', 'Mean (1 = strongly disagree … 5 = strongly agree)', '% agree or strongly agree']];
    head.forEach(function (h, i) {
      var mm = String(h).match(/each statement\?\s*\[(.*)\]$/i);
      if (!mm) return;
      var vals = rows.map(function (x) { return likert[x[i]]; }).filter(function (x) { return x; });
      stm.push([mm[1], vals.length, vals.length ? Math.round(100 * vals.reduce(function (s, x) { return s + x; }, 0) / vals.length) / 100 : '',
        vals.length ? Math.round(100 * vals.filter(function (x) { return x >= 4; }).length / vals.length) + '%' : '']);
    });
    if (stm.length > 1) {
      fb.getRange(r, 1, stm.length, 4).setValues(stm); fb.getRange(r, 1, 1, 4).setFontWeight('bold').setBackground('#e8eef8'); r += stm.length + 1;
    }
    // free text
    var txt = [['Learner code', 'Role', 'Overall (1–10)', 'Possible error reported', 'Error details', 'Most useful', 'Should be improved']];
    rows.forEach(function (x) {
      function g(c) { return c >= 0 ? x[c] : ''; }
      txt.push([g(cCode), g(cRole), g(cOverall), g(cErr), g(cErrTxt), g(cUseful), g(cImprove)]);
    });
    fb.getRange(r, 1, txt.length, 7).setValues(txt); fb.getRange(r, 1, 1, 7).setFontWeight('bold').setBackground('#e8eef8');
    if (txt.length > 1) fb.getRange(r + 1, 1, txt.length - 1, 7).setWrap(true);
    r += txt.length + 2;
  });
  fb.setColumnWidth(1, 300); [5, 6, 7].forEach(function (c) { fb.setColumnWidth(c, 300); });
  fb.getRange(1, 9).setValue('Email addresses from the forms are not copied here. Full responses: open each form\'s linked Sheet.');
  return summary;
}

/* Optional: rebuild the dashboard every hour by itself (asks you once for permission to run on a schedule). */
function installHourlyDashboard() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'buildDashboard') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('buildDashboard').timeBased().everyHours(1).create();
  Logger.log('Dashboard will rebuild every hour.');
}
