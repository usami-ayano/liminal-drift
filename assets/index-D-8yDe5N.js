(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const Ph={yellow_office:{hum:.088,fixtureBuzz:.068,air:.095,airFreq:215,airQ:.85,sub:.032,waterBed:0,suburbNight:0,tapePad:.008,reverbTight:.34,reverbHall:.08,reverbCavern:0},poolrooms:{hum:.01,fixtureBuzz:.008,air:.11,airFreq:380,airQ:.65,sub:.028,waterBed:.095,suburbNight:0,tapePad:.022,reverbTight:.08,reverbHall:.44,reverbCavern:.36},sub_transit:{hum:.052,fixtureBuzz:.044,air:.135,airFreq:165,airQ:.72,sub:.062,waterBed:.012,suburbNight:0,tapePad:.01,reverbTight:.1,reverbHall:.46,reverbCavern:.16},grand_hotel:{hum:.018,fixtureBuzz:.014,air:.072,airFreq:175,airQ:1.05,sub:.026,waterBed:0,suburbNight:0,tapePad:.024,reverbTight:.36,reverbHall:.18,reverbCavern:.05},dead_mall:{hum:.032,fixtureBuzz:.022,air:.105,airFreq:245,airQ:.75,sub:.034,waterBed:.026,suburbNight:0,tapePad:.022,reverbTight:.06,reverbHall:.24,reverbCavern:.5},megablock:{hum:.016,fixtureBuzz:.012,air:.165,airFreq:118,airQ:.68,sub:.072,waterBed:.018,suburbNight:0,tapePad:.028,reverbTight:.02,reverbHall:.22,reverbCavern:.62},parking_garage:{hum:.058,fixtureBuzz:.052,air:.125,airFreq:138,airQ:.8,sub:.058,waterBed:0,suburbNight:0,tapePad:.008,reverbTight:.08,reverbHall:.54,reverbCavern:.24},empty_hospital:{hum:.074,fixtureBuzz:.058,air:.088,airFreq:230,airQ:.92,sub:.026,waterBed:0,suburbNight:0,tapePad:.014,reverbTight:.14,reverbHall:.44,reverbCavern:.08},empty_airport:{hum:.034,fixtureBuzz:.024,air:.132,airFreq:265,airQ:.7,sub:.054,waterBed:0,suburbNight:0,tapePad:.02,reverbTight:.04,reverbHall:.28,reverbCavern:.54},liminal_suburb:{hum:.014,fixtureBuzz:.048,air:.138,airFreq:310,airQ:.58,sub:.024,waterBed:0,suburbNight:.082,tapePad:.022,reverbTight:.28,reverbHall:.16,reverbCavern:.04},empty_school:{hum:.022,fixtureBuzz:.016,air:.095,airFreq:265,airQ:.78,sub:.02,waterBed:0,suburbNight:.036,tapePad:.02,reverbTight:.24,reverbHall:.42,reverbCavern:.12},empty_supermarket:{hum:.064,fixtureBuzz:.056,air:.118,airFreq:240,airQ:.82,sub:.054,waterBed:0,suburbNight:0,tapePad:.012,reverbTight:.08,reverbHall:.44,reverbCavern:.34},infinite_library:{hum:.01,fixtureBuzz:.008,air:.064,airFreq:165,airQ:1.05,sub:.026,waterBed:0,suburbNight:0,tapePad:.026,reverbTight:.38,reverbHall:.24,reverbCavern:.08},indoor_playplace:{hum:.04,fixtureBuzz:.03,air:.115,airFreq:275,airQ:.74,sub:.036,waterBed:0,suburbNight:0,tapePad:.022,reverbTight:.14,reverbHall:.44,reverbCavern:.24},mist_greenhouse:{hum:.014,fixtureBuzz:.02,air:.132,airFreq:340,airQ:.62,sub:.03,waterBed:.088,suburbNight:.052,tapePad:.024,reverbTight:.08,reverbHall:.44,reverbCavern:.46}};class Lh{ctx=null;master=null;busInput=null;micHpf=null;micPresence=null;micLpf=null;reverbTightSend=null;reverbHallSend=null;reverbCavernSend=null;pinkNoiseBuf=null;whiteNoiseBuf=null;humGain=null;fixtureBuzzGain=null;fixtureBuzzPan=null;airGain=null;airFilterL=null;airFilterR=null;subDroneGain=null;waterBedGain=null;suburbNightGain=null;tapePadGain=null;camHissGain=null;dripTimer=2.6;ballastTimer=7.2;signatureTimer=6.5;secondaryTimer=13;groanTimer=17.5;clockTimer=1;clockPhase=0;stepFootSide=1;dripCooldown=0;curBiome="yellow_office";muted=!1;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=18,e.ratio.value=4.2,e.attack.value=.004,e.release.value=.22,this.micHpf=this.ctx.createBiquadFilter(),this.micHpf.type="highpass",this.micHpf.frequency.value=30,this.micHpf.Q.value=.7,this.micPresence=this.ctx.createBiquadFilter(),this.micPresence.type="peaking",this.micPresence.frequency.value=2150,this.micPresence.Q.value=.9,this.micPresence.gain.value=2.4,this.micLpf=this.ctx.createBiquadFilter(),this.micLpf.type="lowpass",this.micLpf.frequency.value=11800,this.micLpf.Q.value=.7,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.84,this.busInput=this.ctx.createGain(),this.busInput.gain.value=1,this.busInput.connect(this.micHpf),this.micHpf.connect(this.micPresence),this.micPresence.connect(this.micLpf),this.micLpf.connect(e),e.connect(this.master),this.master.connect(this.ctx.destination),this.buildNoiseBuffers(),this.buildArchitecturalReverbBank(),this.startAmbientBeds()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.84,this.ctx.currentTime,.05)}setBackgroundPaused(t){!this.ctx||!this.master||this.master.gain.setTargetAtTime(t||this.muted?0:.84,this.ctx.currentTime,.08)}onBiomeChanged(t){this.curBiome=t,this.signatureTimer=2.4+Math.random()*2,this.secondaryTimer=7.5+Math.random()*5,this.dripTimer=t==="poolrooms"?1.1:3.2}buildNoiseBuffers(){if(!this.ctx)return;const t=this.ctx.sampleRate,e=Math.floor(t*4),n=this.ctx.createBuffer(2,e,t);for(let o=0;o<2;o++){const a=n.getChannelData(o);let r=0,l=0,c=0,h=0,u=0,f=0;for(let v=0;v<e;v++){const x=Math.random()*2-1;r=.99886*r+x*.0555179,l=.99332*l+x*.0750759,c=.969*c+x*.153852,h=.8665*h+x*.3104856,u=.55*u+x*.5329522,f=-.7616*f-x*.016898,a[v]=Math.max(-1,Math.min(1,(r+l+c+h+u+f+x*.5362)*.11))}const d=Math.min(2048,e>>3);for(let v=0;v<d;v++){const x=v/d;a[e-d+v]=a[e-d+v]*(1-x)+a[v]*x}}this.pinkNoiseBuf=n;const i=this.ctx.createBuffer(2,Math.floor(t*2),t);for(let o=0;o<2;o++){const a=i.getChannelData(o);for(let r=0;r<a.length;r++)a[r]=(Math.random()*2-1)*.8}this.whiteNoiseBuf=i}createArchitecturalIR(t,e,n,i,o){const a=this.ctx.sampleRate,r=Math.floor(a*t),l=this.ctx.createBuffer(2,r,a);for(let c=0;c<2;c++){const h=l.getChannelData(c);let u=0,f=0;for(let d=0;d<r;d++){const v=d/r,x=Math.pow(1-v,e),g=(Math.random()*2-1)*x,p=Math.min(.95,n+v*(1-n)*.55);u=u*p+g*(1-p),f=f*.42+u*.58,h[d]=f*o}for(let d=0;d<i.length;d++){const v=(c===0?1:-1)*(d%2===0?1.8:-1.4),x=Math.floor((i[d]+v)/1e3*a);if(x>8&&x<r-16){const g=d%2===0?1:-1,p=.42/(1+d*.28)*o*g;h[x]+=p,h[x+1]+=p*.55,h[x+2]+=p*.25}}}return l}buildArchitecturalReverbBank(){if(!this.ctx||!this.busInput)return;const t=(o,a)=>{const r=this.ctx.createGain();r.gain.value=a;const l=this.ctx.createConvolver();return l.buffer=o,r.connect(l),l.connect(this.busInput),r},e=this.createArchitecturalIR(.72,3.1,.78,[9,17,29,43,61],.56);this.reverbTightSend=t(e,.3);const n=this.createArchitecturalIR(2.15,2.5,.62,[14,28,46,74,112,165],.62);this.reverbHallSend=t(n,.12);const i=this.createArchitecturalIR(3.75,2.25,.58,[26,54,92,145,215,310],.68);this.reverbCavernSend=t(i,.02)}connectOut(t,e=1,n=1){if(!(!this.ctx||!this.busInput)){if(n>0)if(n===1)t.connect(this.busInput);else{const i=this.ctx.createGain();i.gain.value=n,t.connect(i),i.connect(this.busInput)}if(e>0){const i=e===1?t:(()=>{const o=this.ctx.createGain();return o.gain.value=e,t.connect(o),o})();this.reverbTightSend&&i.connect(this.reverbTightSend),this.reverbHallSend&&i.connect(this.reverbHallSend),this.reverbCavernSend&&i.connect(this.reverbCavernSend)}}}startAmbientBeds(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=59.88;const n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.value=60.12;const i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=120.18;const o=this.ctx.createOscillator();o.type="sine",o.frequency.value=179.75;const a=this.ctx.createGain();a.gain.value=.22;const r=this.ctx.createStereoPanner();r.pan.value=-.68;const l=this.ctx.createStereoPanner();l.pan.value=.68;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=285;const h=this.ctx.createOscillator();h.type="sine",h.frequency.value=.14;const u=this.ctx.createGain();u.gain.value=34,h.connect(u),u.connect(c.frequency),h.start(),this.humGain=this.ctx.createGain(),this.humGain.gain.setValueAtTime(5e-4,t),e.connect(r),n.connect(l),r.connect(c),l.connect(c),i.connect(c),o.connect(a),a.connect(c),c.connect(this.humGain),this.humGain.connect(this.busInput),e.start(),n.start(),i.start(),o.start();const f=this.ctx.createOscillator();f.type="sawtooth",f.frequency.value=120;const d=this.ctx.createOscillator();d.type="triangle",d.frequency.value=240.35;const v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.value=340,v.Q.value=1.6,this.fixtureBuzzGain=this.ctx.createGain(),this.fixtureBuzzGain.gain.setValueAtTime(1e-4,t),this.fixtureBuzzPan=this.ctx.createStereoPanner(),this.fixtureBuzzPan.pan.value=0,f.connect(v),d.connect(v),v.connect(this.fixtureBuzzGain),this.fixtureBuzzGain.connect(this.fixtureBuzzPan),this.fixtureBuzzPan.connect(this.busInput),f.start(),d.start();const x=this.ctx.createBufferSource();x.buffer=this.pinkNoiseBuf,x.loop=!0;const g=this.ctx.createBufferSource();g.buffer=this.pinkNoiseBuf,g.loop=!0,this.airFilterL=this.ctx.createBiquadFilter(),this.airFilterL.type="bandpass",this.airFilterL.frequency.value=205,this.airFilterL.Q.value=.85,this.airFilterR=this.ctx.createBiquadFilter(),this.airFilterR.type="bandpass",this.airFilterR.frequency.value=235,this.airFilterR.Q.value=.85;const p=this.ctx.createStereoPanner();p.pan.value=-.55;const S=this.ctx.createStereoPanner();S.pan.value=.55;const _=this.ctx.createOscillator();_.frequency.value=.085;const m=this.ctx.createGain();m.gain.value=42,_.connect(m),m.connect(this.airFilterL.frequency),_.start();const y=this.ctx.createOscillator();y.frequency.value=.115;const M=this.ctx.createGain();M.gain.value=48,y.connect(M),M.connect(this.airFilterR.frequency),y.start(),this.airGain=this.ctx.createGain(),this.airGain.gain.setValueAtTime(5e-4,t),x.connect(this.airFilterL),this.airFilterL.connect(p),p.connect(this.airGain),g.connect(this.airFilterR),this.airFilterR.connect(S),S.connect(this.airGain),this.airGain.connect(this.busInput),x.start(0,0),g.start(0,1.73);const b=this.ctx.createOscillator();b.type="sine",b.frequency.value=36.7;const A=this.ctx.createOscillator();A.type="sine",A.frequency.value=55.08;const T=this.ctx.createGain();T.gain.value=.34,this.subDroneGain=this.ctx.createGain(),this.subDroneGain.gain.setValueAtTime(5e-4,t),b.connect(this.subDroneGain),A.connect(T),T.connect(this.subDroneGain),this.subDroneGain.connect(this.busInput),b.start(),A.start();const w=this.ctx.createBufferSource();w.buffer=this.pinkNoiseBuf,w.loop=!0;const L=this.ctx.createBiquadFilter();L.type="bandpass",L.frequency.value=820,L.Q.value=1.4;const D=this.ctx.createOscillator();D.frequency.value=.28;const B=this.ctx.createGain();B.gain.value=260,D.connect(B),B.connect(L.frequency),D.start(),this.waterBedGain=this.ctx.createGain(),this.waterBedGain.gain.setValueAtTime(1e-4,t),w.connect(L),L.connect(this.waterBedGain),this.connectOut(this.waterBedGain,.75,.65),w.start(0,.6);const W=this.ctx.createOscillator();W.type="sine",W.frequency.value=4180;const V=this.ctx.createOscillator();V.type="sine",V.frequency.value=4345;const H=this.ctx.createGain();H.gain.value=.06;const F=this.ctx.createOscillator();F.type="sine",F.frequency.value=4.6;const U=this.ctx.createGain();U.gain.value=.055,F.connect(U),U.connect(H.gain),F.start();const z=this.ctx.createBufferSource();z.buffer=this.pinkNoiseBuf,z.loop=!0;const Q=this.ctx.createBiquadFilter();Q.type="bandpass",Q.frequency.value=540,Q.Q.value=.9;const nt=this.ctx.createOscillator();nt.frequency.value=.07;const rt=this.ctx.createGain();rt.gain.value=180,nt.connect(rt),rt.connect(Q.frequency),nt.start();const mt=this.ctx.createGain();mt.gain.value=.45,this.suburbNightGain=this.ctx.createGain(),this.suburbNightGain.gain.setValueAtTime(1e-4,t),W.connect(H),V.connect(H),H.connect(this.suburbNightGain),z.connect(Q),Q.connect(mt),mt.connect(this.suburbNightGain),this.connectOut(this.suburbNightGain,.35,.75),W.start(),V.start(),z.start(0,2.1);const tt=this.ctx.createOscillator();tt.type="sine",tt.frequency.value=110;const ut=this.ctx.createOscillator();ut.type="triangle",ut.frequency.value=164.81;const bt=this.ctx.createOscillator();bt.frequency.value=.17;const vt=this.ctx.createGain();vt.gain.value=.55,bt.connect(vt),vt.connect(tt.frequency),vt.connect(ut.frequency),bt.start();const Nt=this.ctx.createBiquadFilter();Nt.type="lowpass",Nt.frequency.value=340,this.tapePadGain=this.ctx.createGain(),this.tapePadGain.gain.setValueAtTime(1e-4,t),tt.connect(Nt),ut.connect(Nt),Nt.connect(this.tapePadGain),this.connectOut(this.tapePadGain,.85,.35),tt.start(),ut.start();const ie=this.ctx.createBufferSource();ie.buffer=this.whiteNoiseBuf,ie.loop=!0;const Gt=this.ctx.createBiquadFilter();Gt.type="bandpass",Gt.frequency.value=5400,Gt.Q.value=.65,this.camHissGain=this.ctx.createGain(),this.camHissGain.gain.setValueAtTime(1e-4,t),ie.connect(Gt),Gt.connect(this.camHissGain),this.camHissGain.connect(this.busInput),ie.start()}tickAmbience(t,e,n=0,i=!1,o){if(this.curBiome=e,this.dripCooldown>0&&(this.dripCooldown=Math.max(0,this.dripCooldown-t)),!this.ctx||this.ctx.state!=="running"||!this.humGain||!this.airGain||!this.airFilterL||!this.airFilterR||!this.subDroneGain||!this.waterBedGain||!this.suburbNightGain||!this.tapePadGain||!this.camHissGain||!this.fixtureBuzzGain||!this.fixtureBuzzPan)return;const a=this.ctx.currentTime,r=Ph[e],l=o?o.bodycam:!0,c=o?o.wading:!1,h=o?o.speedNorm:0;this.micPresence&&this.micLpf&&(this.micPresence.gain.setTargetAtTime(l?2.4:0,a,.2),this.micLpf.frequency.setTargetAtTime(l?11600:19500,a,.2)),this.camHissGain.gain.setTargetAtTime(l?.0055:1e-4,a,.25),this.reverbTightSend&&this.reverbTightSend.gain.setTargetAtTime(r.reverbTight,a,.55),this.reverbHallSend&&this.reverbHallSend.gain.setTargetAtTime(r.reverbHall,a,.55),this.reverbCavernSend&&this.reverbCavernSend.gain.setTargetAtTime(r.reverbCavern,a,.55),this.humGain.gain.setTargetAtTime(r.hum,a,.45),this.airGain.gain.setTargetAtTime(r.air*(1+h*.18),a,.45),this.airFilterL.frequency.setTargetAtTime(r.airFreq*.94,a,.55),this.airFilterR.frequency.setTargetAtTime(r.airFreq*1.07,a,.55),this.airFilterL.Q.setTargetAtTime(r.airQ,a,.55),this.airFilterR.Q.setTargetAtTime(r.airQ,a,.55),this.subDroneGain.gain.setTargetAtTime(r.sub,a,.6),this.waterBedGain.gain.setTargetAtTime(r.waterBed+(c?.055+h*.045:0),a,.35),this.suburbNightGain.gain.setTargetAtTime(r.suburbNight,a,.6),this.tapePadGain.gain.setTargetAtTime(r.tapePad,a,.8);const u=o?o.nearestLightDist:9,f=o?o.nearestLightPan:0,d=Math.max(0,1-Math.min(14,u)/14),v=r.fixtureBuzz*(d*d);this.fixtureBuzzGain.gain.setTargetAtTime(Math.max(1e-4,v),a,.14),this.fixtureBuzzPan.pan.setTargetAtTime(Math.max(-.9,Math.min(.9,f)),a,.12),(e==="poolrooms"||e==="sub_transit"||e==="megablock"||e==="yellow_office"||e==="parking_garage"||e==="mist_greenhouse")&&(this.dripTimer-=t,this.dripTimer<=0&&(this.dripTimer=(e==="poolrooms"||e==="mist_greenhouse"?1.5:e==="yellow_office"?6.4:3.2)+Math.random()*4.4,this.playEchoWaterDrip())),(e==="yellow_office"||e==="sub_transit"||e==="dead_mall"||e==="parking_garage"||e==="empty_hospital"||e==="empty_supermarket"||e==="empty_school")&&(this.ballastTimer-=t,this.ballastTimer<=0&&(this.ballastTimer=8+Math.random()*14,this.playBallastFlicker((Math.random()-.5)*1.6))),(e==="yellow_office"||e==="grand_hotel"||e==="empty_school"||e==="infinite_library")&&(this.clockTimer-=t,this.clockTimer<=0&&(this.clockTimer=1,this.clockPhase=1-this.clockPhase,Math.random()<.72&&this.playMuffledWallClockTick(this.clockPhase===0))),this.signatureTimer-=t,this.signatureTimer<=0&&this.triggerBiomeSignatureEvent(e),this.secondaryTimer-=t,this.secondaryTimer<=0&&this.triggerBiomeSecondaryEvent(e),this.groanTimer-=t,this.groanTimer<=0&&(this.groanTimer=20+Math.random()*26,this.playDistantStructuralGroan())}triggerBiomeSignatureEvent(t){switch(t){case"yellow_office":this.signatureTimer=14+Math.random()*16,this.playHvacDamperSigh();break;case"poolrooms":this.signatureTimer=9+Math.random()*12,this.playPoolDrainGlug();break;case"sub_transit":this.signatureTimer=16+Math.random()*18,this.playPhantomSubwayRumble();break;case"grand_hotel":this.signatureTimer=13+Math.random()*16,Math.random()<.55?this.playHotelElevatorBell():this.playDistantBallroomChord();break;case"dead_mall":this.signatureTimer=10+Math.random()*12,this.playDistantMallsoftChord();break;case"megablock":this.signatureTimer=14+Math.random()*16,this.playCavernWindHowl();break;case"parking_garage":this.signatureTimer=15+Math.random()*16,Math.random()<.55?this.playDistantGarageTireChirp():this.playDistantSteelDoorLatch();break;case"empty_hospital":this.signatureTimer=9+Math.random()*12,Math.random()<.62?this.playHospitalMonitorBeep():this.playHospitalNurseChime();break;case"empty_airport":this.signatureTimer=14+Math.random()*15,this.playAirportTerminalChime();break;case"liminal_suburb":this.signatureTimer=18+Math.random()*20,this.playDistantSuburbTrainHorn();break;case"empty_school":this.signatureTimer=15+Math.random()*18,this.playSchoolWestminsterChime();break;case"empty_supermarket":this.signatureTimer=11+Math.random()*14,Math.random()<.58?this.playSupermarketScannerBeep():this.playDistantMallsoftChord();break;case"infinite_library":this.signatureTimer=14+Math.random()*16,this.playLibraryGrandfatherClock();break;case"indoor_playplace":this.signatureTimer=12+Math.random()*15,this.playPlayplaceMusicBox();break;case"mist_greenhouse":this.signatureTimer=13+Math.random()*16,this.playGreenhouseMistHiss();break}}triggerBiomeSecondaryEvent(t){this.secondaryTimer=15+Math.random()*18,t==="empty_airport"?Math.random()<.62?this.playDistantJetTurbineSpool():this.playPaIntercomStaticClick():t==="sub_transit"||t==="empty_hospital"||t==="empty_supermarket"?this.playPaIntercomStaticClick():t==="liminal_suburb"||t==="empty_school"?this.playSuburbSwingCreak():t==="grand_hotel"?this.playRadiatorPipeTink():t==="infinite_library"?this.playLibraryPageTurn():t==="indoor_playplace"?this.playBallPitShift():t==="poolrooms"||t==="mist_greenhouse"?this.playPoolSunlitShimmer():(t==="parking_garage"||t==="megablock")&&this.playDistantSteelDoorLatch()}playSpatialWaterDrip(t,e){if(!this.ctx||!this.busInput||this.dripCooldown>0||e>16)return;this.dripCooldown=.28;const n=Math.max(.08,1-e/16);this.playEchoWaterDrip(t,n*n*1.15)}playBallastFlicker(t=0){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const e=this.ctx.currentTime,n=this.ctx.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,t)),this.connectOut(n,.55,.85);const i=2+Math.floor(Math.random()*3);for(let o=0;o<i;o++){const a=e+o*(.055+Math.random()*.05),r=this.ctx.createBufferSource();r.buffer=this.whiteNoiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2800+Math.random()*1800,l.Q.value=3.8;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.058,a+.006),c.gain.exponentialRampToValueAtTime(1e-4,a+.042),r.connect(l),l.connect(c),c.connect(n),r.start(a,Math.random(),.05)}}playEchoWaterDrip(t,e=1){if(!this.ctx||!this.busInput)return;const n=this.ctx.currentTime,i=t!==void 0?t:(Math.random()-.5)*1.6,o=(this.curBiome==="poolrooms"?760:940)+Math.random()*720,a=this.ctx.createOscillator(),r=this.ctx.createGain(),l=this.ctx.createStereoPanner();l.pan.value=Math.max(-1,Math.min(1,i)),a.type="sine",a.frequency.setValueAtTime(o*.66,n),a.frequency.exponentialRampToValueAtTime(o*1.68,n+.048);const c=(this.curBiome==="poolrooms"?.062:.036)*e;r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(c,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.13),a.connect(r),r.connect(l),this.connectOut(l,1.55,.72),a.start(n),a.stop(n+.15)}playMuffledWallClockTick(t){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.whiteNoiseBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=t?1680:1380,i.Q.value=5.5;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.011,e+.003),o.gain.exponentialRampToValueAtTime(1e-4,e+.022);const a=this.ctx.createStereoPanner();a.pan.value=.42,n.connect(i),i.connect(o),o.connect(a),this.connectOut(a,.45,.45),n.start(e,Math.random(),.028)}playHvacDamperSigh(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.4,this.connectOut(e,.85,.65);const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(165,t),n.frequency.exponentialRampToValueAtTime(62,t+.09),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.032,t+.008),i.gain.exponentialRampToValueAtTime(1e-4,t+.14),n.connect(i),i.connect(e),n.start(t),n.stop(t+.16);const o=this.ctx.createBufferSource();o.buffer=this.pinkNoiseBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(420,t),a.frequency.exponentialRampToValueAtTime(190,t+2.4),a.Q.value=2;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t+.04),r.gain.linearRampToValueAtTime(.036,t+.5),r.gain.exponentialRampToValueAtTime(1e-4,t+2.6),o.connect(a),a.connect(r),r.connect(e),o.start(t+.04,Math.random(),2.7)}playPoolDrainGlug(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.5,this.connectOut(e,1.8,.45);for(let n=0;n<3;n++){const i=t+n*(.16+Math.random()*.09),o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine";const r=190+n*55+Math.random()*45;o.frequency.setValueAtTime(r*.72,i),o.frequency.exponentialRampToValueAtTime(r*1.45,i+.09),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.035,i+.015),a.gain.exponentialRampToValueAtTime(1e-4,i+.14),o.connect(a),a.connect(e),o.start(i),o.stop(i+.16)}}playPoolSunlitShimmer(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.2,this.connectOut(e,2,.2),[523.25,659.25,783.99,1046.5].forEach((n,i)=>{if(!this.ctx)return;const o=t+i*.24,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.value=n,r.gain.setValueAtTime(1e-4,o),r.gain.linearRampToValueAtTime(.0085,o+.45),r.gain.exponentialRampToValueAtTime(1e-4,o+3.2),a.connect(r),r.connect(e),a.start(o),a.stop(o+3.4)})}playPhantomSubwayRumble(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=Math.random()<.5?1:-1,n=this.ctx.createStereoPanner();n.pan.setValueAtTime(-.85*e,t),n.pan.linearRampToValueAtTime(.85*e,t+6.8),this.connectOut(n,1.5,.55);const i=this.ctx.createBufferSource();i.buffer=this.pinkNoiseBuf,i.loop=!0;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(75,t),o.frequency.linearRampToValueAtTime(165,t+3.2),o.frequency.linearRampToValueAtTime(68,t+6.8);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.11,t+2.8),a.gain.exponentialRampToValueAtTime(1e-4,t+6.9),i.connect(o),o.connect(a),a.connect(n),i.start(t,Math.random()),i.stop(t+7.1);const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(640,t+1.4),r.frequency.exponentialRampToValueAtTime(495,t+5.2);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,t+1.4),l.gain.linearRampToValueAtTime(.008,t+3.1),l.gain.exponentialRampToValueAtTime(1e-4,t+5.4),r.connect(l),l.connect(n),r.start(t+1.4),r.stop(t+5.5)}playHotelElevatorBell(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.4;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=3400,n.connect(e),this.connectOut(e,1.9,.35);const i=[[1174.66,.034,2.2],[2349.3,.015,1.4],[3230,.007,.85]];for(const[o,a,r]of i){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.value=o,c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(a,t+.006),c.gain.exponentialRampToValueAtTime(1e-4,t+r),l.connect(c),c.connect(n),l.start(t),l.stop(t+r+.08)}}playDistantBallroomChord(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=[[196,246.94,293.66,369.99],[164.81,196,246.94,293.66],[146.83,185,220,261.63]],n=e[Math.floor(Math.random()*e.length)],i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=460,i.Q.value=1.2;const o=this.ctx.createStereoPanner();o.pan.value=(Math.random()-.5)*1.2,i.connect(o),this.connectOut(o,2.1,.2),n.forEach((a,r)=>{if(!this.ctx)return;const l=t+r*.22,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle";const u=a*(.992+Math.random()*.016);c.frequency.setValueAtTime(u,l),c.frequency.linearRampToValueAtTime(u*.996,l+4.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(.014,l+.8),h.gain.exponentialRampToValueAtTime(1e-4,l+5),c.connect(h),h.connect(i),c.start(l),c.stop(l+5.2)})}playRadiatorPipeTink(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.5,this.connectOut(e,1.1,.5);for(let n=0;n<2;n++){const i=t+n*(.18+Math.random()*.14),o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.value=1850+Math.random()*420,a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.014,i+.004),a.gain.exponentialRampToValueAtTime(1e-4,i+.18),o.connect(a),a.connect(e),o.start(i),o.stop(i+.2)}}playDistantMallsoftChord(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[293.66,349.23,440,523.25]],n=e[Math.floor(Math.random()*e.length)],i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=840,i.Q.value=.85;const o=this.ctx.createStereoPanner();o.pan.value=(Math.random()-.5)*1.1,i.connect(o),this.connectOut(o,2.2,.18),n.forEach((a,r)=>{if(!this.ctx)return;const l=t+r*.18,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine";const u=a*(.993+Math.random()*.014);c.frequency.setValueAtTime(u,l),c.frequency.linearRampToValueAtTime(u*.994,l+4.4),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(.016,l+.6),h.gain.exponentialRampToValueAtTime(1e-4,l+4.6),c.connect(h),h.connect(i),c.start(l),c.stop(l+4.8)})}playCavernWindHowl(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkNoiseBuf,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="bandpass";const i=155+Math.random()*85;n.frequency.setValueAtTime(i*.72,t),n.frequency.exponentialRampToValueAtTime(i*1.45,t+2.6),n.frequency.exponentialRampToValueAtTime(i*.68,t+6.4),n.Q.value=5.2;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.055,t+2.4),o.gain.exponentialRampToValueAtTime(1e-4,t+6.5);const a=this.ctx.createStereoPanner();a.pan.setValueAtTime(-.6,t),a.pan.linearRampToValueAtTime(.6,t+6.4),e.connect(n),n.connect(o),o.connect(a),this.connectOut(a,2.2,.35),e.start(t,Math.random()),e.stop(t+6.7)}playDistantGarageTireChirp(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.5;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1150,n.Q.value=2.4,n.connect(e),this.connectOut(e,2,.22);const i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(1020+Math.random()*240,t),i.frequency.exponentialRampToValueAtTime(760,t+.42),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.013,t+.04),o.gain.exponentialRampToValueAtTime(1e-4,t+.48),i.connect(o),o.connect(n),i.start(t),i.stop(t+.52)}playDistantSteelDoorLatch(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.6,this.connectOut(e,2.1,.24);const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(92,t),n.frequency.exponentialRampToValueAtTime(34,t+.22),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.055,t+.012),i.gain.exponentialRampToValueAtTime(1e-4,t+.28),n.connect(i),i.connect(e),n.start(t),n.stop(t+.3);const o=this.ctx.createBufferSource();o.buffer=this.pinkNoiseBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=820,a.Q.value=3.2;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.032,t+.008),r.gain.exponentialRampToValueAtTime(1e-4,t+.12),o.connect(a),a.connect(r),r.connect(e),o.start(t,Math.random(),.14)}playHospitalMonitorBeep(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.5,this.connectOut(e,1.85,.26);const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.value=2093,i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.015,t+.008),i.gain.setValueAtTime(.015,t+.11),i.gain.exponentialRampToValueAtTime(1e-4,t+.16),n.connect(i),i.connect(e),n.start(t),n.stop(t+.18)}playHospitalNurseChime(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.3;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=1600,n.connect(e),this.connectOut(e,1.9,.22),[659.25,523.25].forEach((i,o)=>{if(!this.ctx)return;const a=t+o*.34,r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.value=i,l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.018,a+.018),l.gain.exponentialRampToValueAtTime(1e-4,a+1.15),r.connect(l),l.connect(n),r.start(a),r.stop(a+1.25)})}playAirportTerminalChime(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*.9;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1100,n.Q.value=.7,n.connect(e),this.connectOut(e,2.35,.25),(Math.random()<.5?[622.25,783.99,932.33,1174.66]:[587.33,739.99,880]).forEach((o,a)=>{if(!this.ctx)return;const r=t+a*.32,l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),h=this.ctx.createGain(),u=this.ctx.createGain();l.type="sine",l.frequency.value=o,c.type="triangle",c.frequency.value=o*2,u.gain.value=.16,h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(.026,r+.014),h.gain.exponentialRampToValueAtTime(1e-4,r+1.9),l.connect(h),c.connect(u),u.connect(h),h.connect(n),l.start(r),c.start(r),l.stop(r+2),c.stop(r+2)})}playDistantJetTurbineSpool(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=-.78,this.connectOut(e,1.35,.38);const n=this.ctx.createBufferSource();n.buffer=this.pinkNoiseBuf,n.loop=!0;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(140,t),i.frequency.linearRampToValueAtTime(320,t+3.2),i.frequency.linearRampToValueAtTime(130,t+6.5);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.055,t+2.8),o.gain.exponentialRampToValueAtTime(1e-4,t+6.7),n.connect(i),i.connect(o),o.connect(e),n.start(t,Math.random()),n.stop(t+6.9)}playPaIntercomStaticClick(){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.2,this.connectOut(e,1.6,.3);const n=.75+Math.random()*.9,i=this.ctx.createBufferSource();i.buffer=this.whiteNoiseBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1850,o.Q.value=1.6;const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.012,t+.015),a.gain.setValueAtTime(.011,t+n),a.gain.exponentialRampToValueAtTime(1e-4,t+n+.03),i.connect(o),o.connect(a),a.connect(e),i.start(t,Math.random(),n+.05);for(const r of[0,n]){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="square",l.frequency.setValueAtTime(720,t+r),l.frequency.exponentialRampToValueAtTime(140,t+r+.018),c.gain.setValueAtTime(.022,t+r),c.gain.exponentialRampToValueAtTime(1e-4,t+r+.024),l.connect(c),c.connect(e),l.start(t+r),l.stop(t+r+.03)}}playDistantSuburbTrainHorn(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.4;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=520,n.connect(e),this.connectOut(e,1.9,.2),[311.13,369.99,493.88].forEach(i=>{if(!this.ctx)return;const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(i,t),o.frequency.linearRampToValueAtTime(i*.988,t+3.6),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.009,t+.65),a.gain.setValueAtTime(.0085,t+2.2),a.gain.exponentialRampToValueAtTime(1e-4,t+3.8),o.connect(a),a.connect(n),o.start(t),o.stop(t+4)})}playSuburbSwingCreak(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.5,this.connectOut(e,1.15,.35);for(let n=0;n<2;n++){const i=t+n*.85,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine";const r=n===0?1420:1280;o.frequency.setValueAtTime(r,i),o.frequency.exponentialRampToValueAtTime(r*(n===0?1.12:.9),i+.28),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.008,i+.08),a.gain.exponentialRampToValueAtTime(1e-4,i+.32),o.connect(a),a.connect(e),o.start(i),o.stop(i+.36)}}playSchoolWestminsterChime(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=-.45;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=980,n.Q.value=.85,n.connect(e),this.connectOut(e,2,.22),[659.25,523.25,587.33,392].forEach((i,o)=>{if(!this.ctx)return;const a=t+o*.62,r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.value=i,l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.022,a+.025),l.gain.exponentialRampToValueAtTime(1e-4,a+1.8),r.connect(l),l.connect(n),r.start(a),r.stop(a+1.9)})}playSupermarketScannerBeep(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.4,this.connectOut(e,1.75,.3);const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.value=2640,i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.016,t+.006),i.gain.setValueAtTime(.016,t+.085),i.gain.exponentialRampToValueAtTime(1e-4,t+.12),n.connect(i),i.connect(e),n.start(t),n.stop(t+.14)}playLibraryGrandfatherClock(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.3,this.connectOut(e,2,.35);for(const[n,i,o]of[[146.83,.032,3.8],[293.66,.014,2.4],[440,.008,1.6]]){const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.value=n,r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(r),r.connect(e),a.start(t),a.stop(t+o+.1)}}playLibraryPageTurn(){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.4,this.connectOut(e,1.1,.45);const n=this.ctx.createBufferSource();n.buffer=this.whiteNoiseBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(2400,t),i.frequency.exponentialRampToValueAtTime(4200,t+.16),i.Q.value=1.8;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.018,t+.045),o.gain.exponentialRampToValueAtTime(1e-4,t+.22),n.connect(i),i.connect(o),o.connect(e),n.start(t,Math.random(),.25)}playPlayplaceMusicBox(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.3,this.connectOut(e,2.1,.28),[783.99,987.77,1174.66,987.77,880].forEach((i,o)=>{if(!this.ctx)return;const a=t+o*.42,r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.value=i*(.988+Math.random()*.022),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.017,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+1.65),r.connect(l),l.connect(e),r.start(a),r.stop(a+1.75)})}playBallPitShift(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.5,this.connectOut(e,1.35,.5);for(let n=0;n<4;n++){const i=t+n*(.07+Math.random()*.09),o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle";const r=320+Math.random()*240;o.frequency.setValueAtTime(r,i),o.frequency.exponentialRampToValueAtTime(r*.65,i+.055),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.022,i+.006),a.gain.exponentialRampToValueAtTime(1e-4,i+.068),o.connect(a),a.connect(e),o.start(i),o.stop(i+.08)}}playGreenhouseMistHiss(){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createStereoPanner();e.pan.value=(Math.random()-.5)*1.2,this.connectOut(e,1.85,.45);const n=this.ctx.createBufferSource();n.buffer=this.whiteNoiseBuf,n.loop=!0;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3400,t),i.frequency.linearRampToValueAtTime(2600,t+3.2),i.Q.value=1.1;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.026,t+.45),o.gain.setValueAtTime(.024,t+2.2),o.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(o),o.connect(e),n.start(t,Math.random()),n.stop(t+3.5)}playDistantStructuralGroan(){if(!this.ctx||!this.busInput)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),i=this.ctx.createStereoPanner();i.pan.value=(Math.random()-.5)*1.4,e.type="triangle";const o=44+Math.random()*26;e.frequency.setValueAtTime(o,t),e.frequency.exponentialRampToValueAtTime(o*.76,t+3),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.026,t+.95),n.gain.exponentialRampToValueAtTime(1e-4,t+3.4),e.connect(n),n.connect(i),this.connectOut(i,1.5,.45),e.start(t),e.stop(t+3.6)}playFootstep(t,e,n=!1){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf||!this.whiteNoiseBuf)return;const i=this.ctx.currentTime;this.stepFootSide*=-1;const o=this.ctx.createStereoPanner();o.pan.value=this.stepFootSide*.13;const a=n?.068:e?.195:.125,r=.9+Math.random()*.22;if(t==="water"){this.connectOut(o,1.45,.85);const d=this.ctx.createBufferSource();d.buffer=this.whiteNoiseBuf;const v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(1450*r,i),v.frequency.exponentialRampToValueAtTime(620,i+.26),v.Q.value=1.05;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,i),x.gain.linearRampToValueAtTime(a*1.15,i+.018),x.gain.exponentialRampToValueAtTime(5e-4,i+.29),d.connect(v),v.connect(x),x.connect(o),d.start(i,Math.random()*.8,.32);const g=this.ctx.createOscillator(),p=this.ctx.createGain();g.type="sine",g.frequency.setValueAtTime(340*r,i+.06),g.frequency.exponentialRampToValueAtTime(760*r,i+.13),p.gain.setValueAtTime(1e-4,i+.06),p.gain.linearRampToValueAtTime(a*.24,i+.072),p.gain.exponentialRampToValueAtTime(1e-4,i+.15),g.connect(p),p.connect(o),g.start(i+.06),g.stop(i+.16);return}if(t==="tile"||t==="marble"){this.connectOut(o,1.35,.88);const d=this.ctx.createBufferSource();d.buffer=this.whiteNoiseBuf;const v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.value=1850*r,v.Q.value=1.4;const x=this.ctx.createGain();x.gain.setValueAtTime(a*.85,i),x.gain.exponentialRampToValueAtTime(5e-4,i+.048),d.connect(v),v.connect(x),x.connect(o),d.start(i,Math.random(),.06);const g=this.ctx.createOscillator(),p=this.ctx.createGain();g.type="sine",g.frequency.setValueAtTime(145*r,i),g.frequency.exponentialRampToValueAtTime(52,i+.055),p.gain.setValueAtTime(a*.55,i),p.gain.exponentialRampToValueAtTime(5e-4,i+.065),g.connect(p),p.connect(o),g.start(i),g.stop(i+.075);const S=this.ctx.createBufferSource();S.buffer=this.pinkNoiseBuf;const _=this.ctx.createBiquadFilter();_.type="highpass",_.frequency.value=1100;const m=this.ctx.createGain();m.gain.setValueAtTime(1e-4,i+.055),m.gain.linearRampToValueAtTime(a*.34,i+.068),m.gain.exponentialRampToValueAtTime(5e-4,i+.12),S.connect(_),_.connect(m),m.connect(o),S.start(i+.055,Math.random(),.075);return}if(t==="carpet"){this.connectOut(o,.42,.94);const d=this.ctx.createOscillator(),v=this.ctx.createGain();d.type="sine",d.frequency.setValueAtTime(102*r,i),d.frequency.exponentialRampToValueAtTime(42,i+.085),v.gain.setValueAtTime(a*.65,i),v.gain.exponentialRampToValueAtTime(5e-4,i+.095),d.connect(v),v.connect(o),d.start(i),d.stop(i+.11);const x=this.ctx.createBufferSource();x.buffer=this.pinkNoiseBuf;const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=390*r;const p=this.ctx.createGain();if(p.gain.setValueAtTime(a*.92,i),p.gain.exponentialRampToValueAtTime(5e-4,i+.11),x.connect(g),g.connect(p),p.connect(o),x.start(i,Math.random(),.13),this.curBiome==="yellow_office"){const S=this.ctx.createBufferSource();S.buffer=this.whiteNoiseBuf;const _=this.ctx.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(1120*r,i+.02),_.frequency.exponentialRampToValueAtTime(1780,i+.08),_.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(1e-4,i+.02),m.gain.linearRampToValueAtTime(a*.16,i+.036),m.gain.exponentialRampToValueAtTime(5e-4,i+.09),S.connect(_),_.connect(m),m.connect(o),S.start(i+.02,Math.random(),.08)}return}this.connectOut(o,1.15,.9);const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(124*r,i),l.frequency.exponentialRampToValueAtTime(48,i+.075),c.gain.setValueAtTime(a*.62,i),c.gain.exponentialRampToValueAtTime(5e-4,i+.085),l.connect(c),c.connect(o),l.start(i),l.stop(i+.095);const h=this.ctx.createBufferSource();h.buffer=this.whiteNoiseBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=(this.curBiome==="liminal_suburb"?1450:960)*r,u.Q.value=1.15;const f=this.ctx.createGain();f.gain.setValueAtTime(a*.72,i),f.gain.exponentialRampToValueAtTime(5e-4,i+.088),h.connect(u),u.connect(f),f.connect(o),h.start(i,Math.random(),.1)}playJump(t){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkNoiseBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t?920:480,e),i.frequency.exponentialRampToValueAtTime(t?1500:760,e+.11),i.Q.value=1.2;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(t?.13:.065,e+.02),o.gain.exponentialRampToValueAtTime(5e-4,e+.14),n.connect(i),i.connect(o),this.connectOut(o,t?1.3:.45,.85),n.start(e,Math.random(),.16)}playLand(t,e){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf||!this.pinkNoiseBuf)return;const n=this.ctx.currentTime,i=Math.max(.35,Math.min(1.45,e/6.5));if(t==="water"){const h=this.ctx.createBufferSource();h.buffer=this.whiteNoiseBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1250,n),u.frequency.exponentialRampToValueAtTime(420,n+.36),u.Q.value=.85;const f=this.ctx.createGain();f.gain.setValueAtTime(.001,n),f.gain.linearRampToValueAtTime(.24*i,n+.015),f.gain.exponentialRampToValueAtTime(5e-4,n+.38),h.connect(u),u.connect(f),this.connectOut(f,1.75,.85),h.start(n,Math.random(),.42);return}const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(t==="carpet"?92:118,n),o.frequency.exponentialRampToValueAtTime(34,n+.14),a.gain.setValueAtTime(.18*i,n),a.gain.exponentialRampToValueAtTime(5e-4,n+.16),o.connect(a),this.connectOut(a,t==="carpet"?.45:1.15,.9),o.start(n),o.stop(n+.18);const r=this.ctx.createBufferSource();r.buffer=this.pinkNoiseBuf;const l=this.ctx.createBiquadFilter();l.type=t==="carpet"?"lowpass":"bandpass",l.frequency.value=t==="carpet"?360:1200;const c=this.ctx.createGain();c.gain.setValueAtTime(.13*i,n),c.gain.exponentialRampToValueAtTime(5e-4,n+.12),r.connect(l),l.connect(c),this.connectOut(c,.85,.85),r.start(n,Math.random(),.14)}playCrouchRustle(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkNoiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=680,n.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.042,t+.045),i.gain.exponentialRampToValueAtTime(5e-4,t+.16),e.connect(n),n.connect(i),this.connectOut(i,.25,.9),e.start(t,Math.random(),.18)}playMantle(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(98,t),e.frequency.exponentialRampToValueAtTime(165,t+.13),n.gain.setValueAtTime(.13,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),this.connectOut(n,.5,.85),e.start(t),e.stop(t+.18),this.playCrouchRustle()}playStrobePulse(){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.whiteNoiseBuf;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1600;const i=this.ctx.createGain();i.gain.setValueAtTime(.34,t),i.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(i),this.connectOut(i,1.25,.9),e.start(t,0,.14);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(128,t),o.frequency.exponentialRampToValueAtTime(34,t+.24),a.gain.setValueAtTime(.26,t),a.gain.exponentialRampToValueAtTime(.001,t+.26),o.connect(a),this.connectOut(a,1,.85),o.start(t),o.stop(t+.28);const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(1850,t+.08),r.frequency.exponentialRampToValueAtTime(5400,t+.78),l.gain.setValueAtTime(1e-4,t+.08),l.gain.linearRampToValueAtTime(.024,t+.22),l.gain.exponentialRampToValueAtTime(1e-4,t+.82),r.connect(l),l.connect(this.busInput),r.start(t+.08),r.stop(t+.86)}playFlashlightClick(){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(2100,t),e.frequency.exponentialRampToValueAtTime(480,t+.022),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.028),e.connect(n),this.connectOut(n,.45,.85),e.start(t),e.stop(t+.032)}playRelaySync(){if(!this.ctx||!this.busInput||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkNoiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1400,t),n.frequency.exponentialRampToValueAtTime(220,t+.65),n.Q.value=1.8;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.085,t+.08),i.gain.exponentialRampToValueAtTime(1e-4,t+.72),e.connect(n),n.connect(i),this.connectOut(i,1.4,.6),e.start(t,Math.random(),.78),[220,329.63,493.88].forEach((o,a)=>{if(!this.ctx)return;const r=t+a*.12,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(o*.994,r),l.frequency.linearRampToValueAtTime(o,r+.45),c.gain.setValueAtTime(5e-4,r),c.gain.linearRampToValueAtTime(.068,r+.14),c.gain.exponentialRampToValueAtTime(1e-4,r+1.9),l.connect(c),this.connectOut(c,1.85,.45),l.start(r),l.stop(r+2)})}playCameraShutter(){if(!this.ctx||!this.busInput||!this.whiteNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.whiteNoiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=2800,n.Q.value=.9;const i=this.ctx.createGain();i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.048),e.connect(n),n.connect(i),this.connectOut(i,.6,.9),e.start(t,0,.055);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(420,t+.055),o.frequency.linearRampToValueAtTime(640,t+.16),a.gain.setValueAtTime(1e-4,t+.055),a.gain.linearRampToValueAtTime(.022,t+.075),a.gain.exponentialRampToValueAtTime(1e-4,t+.17),o.connect(a),a.connect(this.busInput),o.start(t+.055),o.stop(t+.19)}fadeAmbienceToSilence(){if(!this.ctx||this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.humGain?.gain.setTargetAtTime(1e-4,t,.55),this.airGain?.gain.setTargetAtTime(1e-4,t,.75),this.subDroneGain?.gain.setTargetAtTime(1e-4,t,.65),this.waterBedGain?.gain.setTargetAtTime(1e-4,t,.65),this.suburbNightGain?.gain.setTargetAtTime(1e-4,t,.75),this.fixtureBuzzGain?.gain.setTargetAtTime(1e-4,t,.3),this.camHissGain?.gain.setTargetAtTime(1e-4,t,.85),this.tapePadGain?.gain.setTargetAtTime(1e-4,t,1.8)}playEndingChord(){if(this.fadeAmbienceToSilence(),!this.ctx||!this.busInput||!this.whiteNoiseBuf||!this.pinkNoiseBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.whiteNoiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850,n.Q.value=1.4;const i=this.ctx.createGain();i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(5e-4,t+.042),e.connect(n),n.connect(i),this.connectOut(i,.4,.85),e.start(t,0,.05);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(132,t),o.frequency.exponentialRampToValueAtTime(48,t+.09),a.gain.setValueAtTime(.16,t),a.gain.exponentialRampToValueAtTime(5e-4,t+.11),o.connect(a),this.connectOut(a,.5,.85),o.start(t),o.stop(t+.12);const r=this.ctx.createBufferSource();r.buffer=this.pinkNoiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(420,t+.12),l.frequency.exponentialRampToValueAtTime(1180,t+2.4),l.frequency.exponentialRampToValueAtTime(520,t+6.4),l.Q.value=.7;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,t+.12),c.gain.linearRampToValueAtTime(.055,t+1.5),c.gain.exponentialRampToValueAtTime(1e-4,t+6.8),r.connect(l),l.connect(c),this.connectOut(c,1.5,.55),r.start(t+.12,Math.random()*1.5,6.8),[146.83,220,293.66,369.99,440,659.25].forEach((u,f)=>{if(!this.ctx)return;const d=t+.16+f*.14,v=this.ctx.createOscillator(),x=this.ctx.createBiquadFilter(),g=this.ctx.createGain();v.type=f%2===0?"sine":"triangle",v.frequency.setValueAtTime(u*.996,d),v.frequency.linearRampToValueAtTime(u,d+1.4),x.type="lowpass",x.frequency.value=f>=4?1150:780;const p=f===0?.085:f>=4?.032:.054;g.gain.setValueAtTime(2e-4,d),g.gain.linearRampToValueAtTime(p,d+1.15),g.gain.exponentialRampToValueAtTime(1e-4,d+6.8),v.connect(x),x.connect(g),this.connectOut(g,2.2,.42),v.start(d),v.stop(d+7)})}}const yn=["yellow_office","poolrooms","sub_transit","grand_hotel","dead_mall","megablock","parking_garage","empty_hospital","empty_airport","liminal_suburb","empty_school","empty_supermarket","infinite_library","indoor_playplace","mist_greenhouse"],io={yellow_office:{shadowTint:[.96,.94,.78],midTint:[1.06,1.02,.84],saturation:.94,contrast:.46,halation:.16,vignette:.34,exposure:1.08,bloomStrength:.3,dustColor:"#f5e8a6",dustOpacity:.24,dustSize:1,dustDriftY:.04},poolrooms:{shadowTint:[.84,1.02,1.08],midTint:[.97,1.03,1.04],saturation:1.06,contrast:.34,halation:.12,vignette:.18,exposure:.88,bloomStrength:.24,dustColor:"#d4faf8",dustOpacity:.3,dustSize:1.85,dustDriftY:.32},sub_transit:{shadowTint:[.78,.88,1.08],midTint:[1.1,.98,.86],saturation:1.04,contrast:.56,halation:.2,vignette:.36,exposure:1.04,bloomStrength:.36,dustColor:"#ffd296",dustOpacity:.22,dustSize:.95,dustDriftY:-.05},grand_hotel:{shadowTint:[1.06,.8,.82],midTint:[1.08,.96,.86],saturation:1.12,contrast:.52,halation:.22,vignette:.38,exposure:1.02,bloomStrength:.34,dustColor:"#ffcf94",dustOpacity:.26,dustSize:1.15,dustDriftY:.06},dead_mall:{shadowTint:[.96,.92,1.08],midTint:[1.05,.99,1.04],saturation:1.05,contrast:.32,halation:.2,vignette:.2,exposure:.88,bloomStrength:.32,dustColor:"#f4e0ff",dustOpacity:.24,dustSize:1.25,dustDriftY:.08},megablock:{shadowTint:[.88,.94,1.02],midTint:[.95,.98,1.02],saturation:.62,contrast:.54,halation:.1,vignette:.32,exposure:1.04,bloomStrength:.22,dustColor:"#cbd8e6",dustOpacity:.32,dustSize:1.45,dustDriftY:-.26},parking_garage:{shadowTint:[.82,.98,.86],midTint:[.96,1.04,.92],saturation:.84,contrast:.58,halation:.18,vignette:.38,exposure:1.08,bloomStrength:.34,dustColor:"#d8f2d4",dustOpacity:.24,dustSize:1.05,dustDriftY:-.06},empty_hospital:{shadowTint:[.76,1.04,1],midTint:[.94,1.05,1.02],saturation:.88,contrast:.44,halation:.14,vignette:.3,exposure:.96,bloomStrength:.26,dustColor:"#ccfff4",dustOpacity:.2,dustSize:.9,dustDriftY:.03},empty_airport:{shadowTint:[.76,.88,1.14],midTint:[.94,1,1.08],saturation:1.02,contrast:.48,halation:.18,vignette:.26,exposure:.98,bloomStrength:.34,dustColor:"#b8dcff",dustOpacity:.2,dustSize:1,dustDriftY:-.04},liminal_suburb:{shadowTint:[.88,.82,1.16],midTint:[1.08,.96,.94],saturation:1.1,contrast:.52,halation:.24,vignette:.32,exposure:1.06,bloomStrength:.4,dustColor:"#ffd4a6",dustOpacity:.34,dustSize:1.55,dustDriftY:-.34},empty_school:{shadowTint:[1.08,.86,.78],midTint:[1.14,.97,.82],saturation:1.16,contrast:.48,halation:.26,vignette:.28,exposure:.96,bloomStrength:.4,dustColor:"#ffd394",dustOpacity:.36,dustSize:1.35,dustDriftY:.08},empty_supermarket:{shadowTint:[.94,.99,1.04],midTint:[1.02,1.02,1.04],saturation:1.14,contrast:.3,halation:.12,vignette:.14,exposure:.92,bloomStrength:.22,dustColor:"#f2fbff",dustOpacity:.14,dustSize:.8,dustDriftY:.02},infinite_library:{shadowTint:[.96,.9,.76],midTint:[1.1,.98,.8],saturation:1.02,contrast:.56,halation:.22,vignette:.42,exposure:1.06,bloomStrength:.34,dustColor:"#ffdfa4",dustOpacity:.38,dustSize:1.3,dustDriftY:.05},indoor_playplace:{shadowTint:[1.04,.84,1.14],midTint:[1.06,.98,1.08],saturation:1.24,contrast:.4,halation:.22,vignette:.24,exposure:.96,bloomStrength:.38,dustColor:"#ffc8f5",dustOpacity:.3,dustSize:1.4,dustDriftY:.14},mist_greenhouse:{shadowTint:[.76,1.04,.94],midTint:[.96,1.04,.96],saturation:1.08,contrast:.46,halation:.2,vignette:.3,exposure:1.04,bloomStrength:.36,dustColor:"#a8f2de",dustOpacity:.42,dustSize:2.15,dustDriftY:.36}},De={yellow_office:{id:"yellow_office",levelCode:"LEVEL 00",nameEn:"THE YELLOW ROOMS",nameJp:"蛍光灯の無限オフィス",subtitleJp:"60Hzの蛍光灯と湿った絨毯が四方へ無限に続く無音区画",surface:"carpet",fogColor:"#1e1b0b",fogDensity:.008,ambientSky:"#ded2a4",ambientGround:"#4d4424",ambientIntensity:.19,fixtureColor:"#fff7d4",fixtureIntensity:3.45,accentColor:"#eab308",hasWater:!1,waterLevelY:-99,ceilingHeight:3.25,emoji:"🟨"},poolrooms:{id:"poolrooms",levelCode:"LEVEL 01",nameEn:"THE POOLROOMS",nameJp:"無人タイル・プールドーム",subtitleJp:"斜光と白磁タイル、透明な浅水が果てなく連なる静寂回廊",surface:"tile",fogColor:"#82b2bd",fogDensity:.0036,ambientSky:"#e4f8fb",ambientGround:"#72a2ad",ambientIntensity:.4,fixtureColor:"#f8ffff",fixtureIntensity:1.75,accentColor:"#2dd4bf",hasWater:!0,waterLevelY:-.1,ceilingHeight:8.6,emoji:"🟦"},sub_transit:{id:"sub_transit",levelCode:"LEVEL 02",nameEn:"SUB-LEVEL TRANSIT",nameJp:"深夜の地下連絡通路",subtitleJp:"水たまりとナトリウム灯が四方へ伸びる無人の地下網",surface:"concrete",fogColor:"#111b2a",fogDensity:.0074,ambientSky:"#84a6d4",ambientGround:"#3e2d1e",ambientIntensity:.48,fixtureColor:"#ffaa4f",fixtureIntensity:3.7,accentColor:"#fb923c",hasWater:!1,waterLevelY:-99,ceilingHeight:5.4,emoji:"🟧"},grand_hotel:{id:"grand_hotel",levelCode:"LEVEL 03",nameEn:"THE GRAND CORRIDOR",nameJp:"紅い絨毯の無限ホテル",subtitleJp:"真鍮の壁灯と番号扉が果てなく交差する静寂の客室棟",surface:"carpet",fogColor:"#36131a",fogDensity:.0078,ambientSky:"#ffd9aa",ambientGround:"#78262e",ambientIntensity:.56,fixtureColor:"#ffc878",fixtureIntensity:3.3,accentColor:"#f87171",hasWater:!1,waterLevelY:-99,ceilingHeight:4.8,emoji:"🟥"},dead_mall:{id:"dead_mall",levelCode:"LEVEL 04",nameEn:"DEAD ATRIUM 1996",nameJp:"曇天の無人ショッピングモール",subtitleJp:"磨き上げられた大理石と天窓の凍った巨大商業アトリウム",surface:"marble",fogColor:"#b0abc2",fogDensity:.0034,ambientSky:"#f4ebff",ambientGround:"#887f98",ambientIntensity:.58,fixtureColor:"#fff0fb",fixtureIntensity:2.25,accentColor:"#c084fc",hasWater:!1,waterLevelY:-99,ceilingHeight:10.4,emoji:"🟪"},megablock:{id:"megablock",levelCode:"LEVEL 05",nameEn:"THE MEGABLOCK VOID",nameJp:"巨構造ブルータリズム深淵",subtitleJp:"霧の向こうまでコンクリート列柱が林立する無音の巨大空間",surface:"concrete",fogColor:"#485461",fogDensity:.0046,ambientSky:"#ced8e2",ambientGround:"#343e48",ambientIntensity:.62,fixtureColor:"#dde8f2",fixtureIntensity:3.1,accentColor:"#94a3b8",hasWater:!0,waterLevelY:-3.2,ceilingHeight:17.2,emoji:"⬛"},parking_garage:{id:"parking_garage",levelCode:"LEVEL 06",nameEn:"PARKING DECK B4",nameJp:"深夜の無限地下駐車場",subtitleJp:"車止めとトラ柄柱、湿ったコンクリート車路が果てなく連なる地下B4階",surface:"concrete",fogColor:"#132018",fogDensity:.0078,ambientSky:"#8cb096",ambientGround:"#29352c",ambientIntensity:.3,fixtureColor:"#dcffe4",fixtureIntensity:3.55,accentColor:"#facc15",hasWater:!1,waterLevelY:-99,ceilingHeight:4,emoji:"🅿️"},empty_hospital:{id:"empty_hospital",levelCode:"LEVEL 07",nameEn:"WARD 09 SANATORIUM",nameJp:"深夜の無人廃病棟",subtitleJp:"ワックス床と白い病床、点滴スタンドとX線シャーカステンが佇む無音の病棟",surface:"tile",fogColor:"#1a3634",fogDensity:.007,ambientSky:"#c6f6ee",ambientGround:"#436e68",ambientIntensity:.4,fixtureColor:"#dcfff9",fixtureIntensity:3.55,accentColor:"#34d399",hasWater:!1,waterLevelY:-99,ceilingHeight:3.55,emoji:"🏥"},empty_airport:{id:"empty_airport",levelCode:"LEVEL 08",nameEn:"TERMINAL GATE 00",nameJp:"午前3時の無人国際空港",subtitleJp:"動く歩道と搭乗待合席、夜の滑走路を望む巨大なアーチ天井コンコース",surface:"marble",fogColor:"#0c1934",fogDensity:.0038,ambientSky:"#80a8e6",ambientGround:"#22314e",ambientIntensity:.54,fixtureColor:"#dff0ff",fixtureIntensity:3.7,accentColor:"#38bdf8",hasWater:!1,waterLevelY:-99,ceilingHeight:12.4,emoji:"✈️"},liminal_suburb:{id:"liminal_suburb",levelCode:"LEVEL 09",nameEn:"SUNSET SUBURBIA",nameJp:"宵闇の無人住宅街",subtitleJp:"濡れたアスファルトとナトリウム街灯、同じ家が霧の彼方へ続く宵闇の街",surface:"concrete",fogColor:"#2a2042",fogDensity:.0046,ambientSky:"#7c6aad",ambientGround:"#2c2238",ambientIntensity:.46,fixtureColor:"#ffa84c",fixtureIntensity:4.5,accentColor:"#fb7185",hasWater:!1,waterLevelY:-99,ceilingHeight:18,emoji:"🏘️"},empty_school:{id:"empty_school",levelCode:"LEVEL 10",nameEn:"SCHOOL CORRIDOR 1998",nameJp:"夕暮れの無人校舎",subtitleJp:"茜色の斜光が差し込む木床の廊下と黒板、下駄箱と体育館が連なる放課後の校舎",surface:"tile",fogColor:"#562919",fogDensity:.0044,ambientSky:"#ffa664",ambientGround:"#59301e",ambientIntensity:.6,fixtureColor:"#ffc886",fixtureIntensity:3.4,accentColor:"#f97316",hasWater:!1,waterLevelY:-99,ceilingHeight:4.3,emoji:"🏫"},empty_supermarket:{id:"empty_supermarket",levelCode:"LEVEL 11",nameEn:"SUPERMARKET 03:14",nameJp:"深夜の無人スーパー",subtitleJp:"眩い蛍光灯の下、陳列棚・レジレーン・冷凍ケースが果てなく並ぶ午前3時の量販店",surface:"tile",fogColor:"#b4c6d0",fogDensity:.0036,ambientSky:"#f4fbff",ambientGround:"#8899a4",ambientIntensity:.54,fixtureColor:"#ffffff",fixtureIntensity:2.8,accentColor:"#22d3ee",hasWater:!1,waterLevelY:-99,ceilingHeight:7,emoji:"🛒"},infinite_library:{id:"infinite_library",levelCode:"LEVEL 12",nameEn:"ARCHIVE LIBRARY B2",nameJp:"無終の古書大図書館",subtitleJp:"見上げるほど高い木製書架と緑のバンカーズランプが微睡む、静寂の大書庫迷宮",surface:"carpet",fogColor:"#24150a",fogDensity:.0068,ambientSky:"#e8bc76",ambientGround:"#3d2411",ambientIntensity:.38,fixtureColor:"#ffce78",fixtureIntensity:3.55,accentColor:"#d97706",hasWater:!1,waterLevelY:-99,ceilingHeight:9.8,emoji:"📚"},indoor_playplace:{id:"indoor_playplace",levelCode:"LEVEL 13",nameEn:"INDOOR PLAYGROUND 99",nameJp:"無人の巨大屋内遊具",subtitleJp:"原色のマットと巨大な潜りチューブ、ボールプールと筐体が凍りついた夢の遊戯施設",surface:"carpet",fogColor:"#452861",fogDensity:.0046,ambientSky:"#f0d6ff",ambientGround:"#634085",ambientIntensity:.62,fixtureColor:"#fff2e8",fixtureIntensity:3.3,accentColor:"#ec4899",hasWater:!1,waterLevelY:-99,ceilingHeight:9,emoji:"🎪"},mist_greenhouse:{id:"mist_greenhouse",levelCode:"LEVEL 14",nameEn:"NOCTURNAL CONSERVATORY",nameJp:"霧の深夜巨大植物園",subtitleJp:"月光と霧に煙る鉄骨ガラスドーム、湿った石畳と熱帯植物が静かに息づく深夜の温室",surface:"concrete",fogColor:"#122f2a",fogDensity:.0056,ambientSky:"#74c4b8",ambientGround:"#163028",ambientIntensity:.48,fixtureColor:"#ffda96",fixtureIntensity:3.8,accentColor:"#10b981",hasWater:!0,waterLevelY:-.55,ceilingHeight:13.4,emoji:"🌿"}},x0="liminal_drift_explore_v2";function Ih(){const s={bestWalkedM:0,bestAreas:0,totalPhotos:0,discoveredBiomes:["yellow_office"],totalPlaySec:0,clearCount:0,bestClearSec:null,lastSession:null};try{const t=localStorage.getItem(x0);if(!t)return s;const e=JSON.parse(t),n=new Set(yn),i=Array.isArray(e.discoveredBiomes)?Array.from(new Set(e.discoveredBiomes.filter(a=>n.has(a)))):["yellow_office"];i.length===0&&i.push("yellow_office");let o=null;if(e.lastSession&&typeof e.lastSession=="object"){const a=e.lastSession;if(typeof a.biomeId=="string"&&n.has(a.biomeId)&&typeof a.posX=="number"&&Number.isFinite(a.posX)&&typeof a.posY=="number"&&Number.isFinite(a.posY)&&typeof a.posZ=="number"&&Number.isFinite(a.posZ)&&typeof a.yaw=="number"&&Number.isFinite(a.yaw)&&typeof a.pitch=="number"&&Number.isFinite(a.pitch)){const r=Array.isArray(a.visitedChunks)?a.visitedChunks.filter(c=>typeof c=="string").slice(-500):[],l=Array.isArray(a.biomesVisited)?Array.from(new Set(a.biomesVisited.filter(c=>n.has(c)))):[a.biomeId];l.length===0&&l.push(a.biomeId),o={biomeId:a.biomeId,posX:a.posX,posY:a.posY,posZ:a.posZ,yaw:a.yaw,pitch:Math.max(-1.42,Math.min(1.42,a.pitch)),walkedM:typeof a.walkedM=="number"&&Number.isFinite(a.walkedM)?Math.max(0,a.walkedM):0,areasVisited:typeof a.areasVisited=="number"&&Number.isFinite(a.areasVisited)?Math.max(1,Math.round(a.areasVisited)):Math.max(1,r.length),visitedChunks:r,biomesVisited:l,elapsedRunSec:typeof a.elapsedRunSec=="number"&&Number.isFinite(a.elapsedRunSec)?Math.max(0,a.elapsedRunSec):0,flashlightOn:typeof a.flashlightOn=="boolean"?a.flashlightOn:!0,crouching:typeof a.crouching=="boolean"?a.crouching:!1,savedAt:typeof a.savedAt=="number"&&Number.isFinite(a.savedAt)?a.savedAt:Date.now()}}}return{bestWalkedM:typeof e.bestWalkedM=="number"?e.bestWalkedM:0,bestAreas:typeof e.bestAreas=="number"?e.bestAreas:0,totalPhotos:typeof e.totalPhotos=="number"?e.totalPhotos:0,discoveredBiomes:i,totalPlaySec:typeof e.totalPlaySec=="number"?e.totalPlaySec:0,clearCount:typeof e.clearCount=="number"&&Number.isFinite(e.clearCount)?Math.max(0,Math.floor(e.clearCount)):0,bestClearSec:typeof e.bestClearSec=="number"&&Number.isFinite(e.bestClearSec)&&e.bestClearSec>0?Math.round(e.bestClearSec):null,lastSession:o}}catch{return s}}function za(s){try{localStorage.setItem(x0,JSON.stringify(s))}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Al="174",Dh=0,Ql=1,Uh=2,S0=1,_0=2,di=3,Ii=0,bn=1,Dn=2,pn=0,Us=1,wo=2,tc=3,ec=4,M0=5,Wn=100,Nh=101,Fh=102,Oh=103,Bh=104,mo=200,kh=201,Hh=202,Gh=203,Ar=204,Cr=205,Rr=206,zh=207,Pr=208,Vh=209,Wh=210,Xh=211,qh=212,Yh=213,Zh=214,Lr=0,Ir=1,Dr=2,Hs=3,Ur=4,Nr=5,Fr=6,Or=7,y0=0,$h=1,Jh=2,Pi=0,b0=1,w0=2,T0=3,Cl=4,E0=5,A0=6,C0=7,R0=300,Gs=301,zs=302,Br=303,kr=304,Ua=306,ln=1e3,ji=1001,Hr=1002,wn=1003,jh=1004,Fo=1005,ti=1006,Va=1007,Ki=1008,ei=1009,P0=1010,L0=1011,To=1012,Rl=1013,is=1014,mi=1015,Yn=1016,Pl=1017,Ll=1018,ss=1020,I0=35902,D0=1021,U0=1022,Fn=1023,N0=1024,F0=1025,Ns=1026,os=1027,O0=1028,Il=1029,B0=1030,Dl=1031,Ul=1033,ma=33776,ga=33777,va=33778,xa=33779,Gr=35840,zr=35841,Vr=35842,Wr=35843,Xr=36196,qr=37492,Yr=37496,Zr=37808,$r=37809,Jr=37810,jr=37811,Kr=37812,Qr=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,ol=37819,al=37820,rl=37821,Sa=36492,ll=36494,cl=36495,k0=36283,hl=36284,ul=36285,fl=36286,Kh=3200,Qh=3201,Nl=0,tu=1,Ci="",xe="srgb",Vs="srgb-linear",ba="linear",Fe="srgb",ps=7680,nc=519,eu=512,nu=513,iu=514,H0=515,su=516,ou=517,au=518,ru=519,ic=35044,sc="300 es",gi=2e3,wa=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wa=Math.PI/180,Ta=180/Math.PI;function Zs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function lu(s,t){return(s%t+t)%t}function Xa(s,t,e){return(1-e)*s+e*t}function so(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Z{constructor(t=0,e=0){Z.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*i+t.x,this.y=o*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,i,o,a,r,l,c){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,l,c)}set(t,e,n,i,o,a,r,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],x=i[0],g=i[3],p=i[6],S=i[1],_=i[4],m=i[7],y=i[2],M=i[5],b=i[8];return o[0]=a*x+r*S+l*y,o[3]=a*g+r*_+l*M,o[6]=a*p+r*m+l*b,o[1]=c*x+h*S+u*y,o[4]=c*g+h*_+u*M,o[7]=c*p+h*m+u*b,o[2]=f*x+d*S+v*y,o[5]=f*g+d*_+v*M,o[8]=f*p+d*m+v*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*r*c-n*o*h+n*r*l+i*o*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=h*a-r*c,f=r*l-h*o,d=c*o-a*l,v=e*u+n*f+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(r*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-r*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-i*c,i*l,-i*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qa=new ye;function G0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cu(){const s=Ea("canvas");return s.style.display="block",s}const oc={};function qi(s){s in oc||(oc[s]=!0,console.warn(s))}function hu(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function uu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ac=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function du(){const s={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(i,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Fe&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?ba:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,a){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vs]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),s}const Le=du();function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ms;class pu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Ea("canvas")),ms.width=t.width,ms.height=t.height;const n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=Si(o[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mu=0;class Fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push(Ya(i[a].image)):o.push(Ya(i[a]))}else o=Ya(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ya(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gu=0;class _n extends Ys{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,n=ji,i=ji,o=ti,a=Ki,r=Fn,l=ei,c=_n.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Zs(),this.name="",this.source=new Fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==R0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=R0;_n.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,n=0,i=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,m=(d+1)/2,y=(p+1)/2,M=(h+f)/4,b=(u+x)/4,A=(v+g)/4;return _>m&&_>y?_<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(_),i=M/n,o=b/n):m>y?m<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(m),n=M/i,o=A/i):y<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(y),n=b/o,i=A/o),this.set(n,i,o,e),this}let S=Math.sqrt((g-v)*(g-v)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vu extends Ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class z0 extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xu extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Io{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,a,r){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=o[a+0],d=o[a+1],v=o[a+2],x=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(r===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==v){let g=1-r;const p=l*f+c*d+h*v+u*x,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const y=Math.sqrt(_),M=Math.atan2(y,p*S);g=Math.sin(g*M)/y,r=Math.sin(r*M)/y}const m=r*S;if(l=l*g+f*m,c=c*g+d*m,h=h*g+v*m,u=u*g+x*m,g===1-r){const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,a){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[a],f=o[a+1],d=o[a+2],v=o[a+3];return t[e]=r*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-r*d,t[e+2]=c*v+h*d+r*f-l*u,t[e+3]=h*v-r*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),u=r(o/2),f=l(n/2),d=l(i/2),v=l(o/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+r+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(a-i)*d}else if(n>r&&n>u){const d=2*Math.sqrt(1+n-r-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(o+c)/d}else if(r>u){const d=2*Math.sqrt(1+r-n-u);this._w=(o-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-r);this._w=(a-i)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*r+i*c-o*l,this._y=i*h+a*l+o*r-n*c,this._z=o*h+a*c+n*l-i*r,this._w=a*h-n*r-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*i-r*n),h=2*(r*e-o*i),u=2*(o*n-a*e);return this.x=e+l*c+a*u-r*h,this.y=n+l*h+r*c-o*u,this.z=i+l*u+o*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=i*l-o*r,this.y=o*a-n*l,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Za=new G,lc=new Io;class Do{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(o,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}const i=t.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),Bo.subVectors(this.max,oo),gs.subVectors(t.a,oo),vs.subVectors(t.b,oo),xs.subVectors(t.c,oo),Mi.subVectors(vs,gs),yi.subVectors(xs,vs),ki.subVectors(gs,xs);let e=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-ki.y,ki.x,0];return!$a(e,gs,vs,xs,Bo)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,gs,vs,xs,Bo))?!1:(ko.crossVectors(Mi,yi),e=[ko.x,ko.y,ko.z],$a(e,gs,vs,xs,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const li=[new G,new G,new G,new G,new G,new G,new G,new G],kn=new G,Oo=new Do,gs=new G,vs=new G,xs=new G,Mi=new G,yi=new G,ki=new G,oo=new G,Bo=new G,ko=new G,Hi=new G;function $a(s,t,e,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){Hi.fromArray(s,o);const r=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Su=new Do,ao=new G,Ja=new G;class Na{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Su.setFromPoints(t).getCenter(n);let i=0;for(let o=0,a=t.length;o<a;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);const e=ao.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(Ja)),this.expandByPoint(ao.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new G,ja=new G,Ho=new G,bi=new G,Ka=new G,Go=new G,Qa=new G;class V0{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ja.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(ja);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),r=bi.dot(this.direction),l=-bi.dot(Ho),c=bi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,v;if(h>0)if(u=a*l-r,f=a*r-l,v=o*h,u>=0)if(f>=-v)if(f<=v){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*r)+f*(a*u+f+2*l)+c}else f=o,u=Math.max(0,-(a*f+r)),d=-u*u+f*(f+2*l)+c;else f=-o,u=Math.max(0,-(a*f+r)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*o+r)),f=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-o,-l),o),d=f*(f+2*l)+c):(u=Math.max(0,-(a*o+r)),f=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c);else f=a>0?-o:o,u=Math.max(0,-(a*f+r)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ja).addScaledVector(Ho,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),i=ci.dot(ci)-n*n,o=t.radius*t.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),u>=0?(r=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(r=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,o){Ka.subVectors(e,t),Go.subVectors(n,t),Qa.crossVectors(Ka,Go);let a=this.direction.dot(Qa),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;bi.subVectors(this.origin,t);const l=r*this.direction.dot(Go.crossVectors(bi,Go));if(l<0)return null;const c=r*this.direction.dot(Ka.cross(bi));if(c<0||l+c>a)return null;const h=-r*bi.dot(Qa);return h<0?null:this.at(h/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(t,e,n,i,o,a,r,l,c,h,u,f,d,v,x,g){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,l,c,h,u,f,d,v,x,g)}set(t,e,n,i,o,a,r,l,c,h,u,f,d,v,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=v,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ss.setFromMatrixColumn(t,0).length(),o=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=a*h,d=a*u,v=r*h,x=r*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-x*c,e[9]=-r*l,e[2]=x-f*c,e[6]=v+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,v=c*h,x=c*u;e[0]=f+x*r,e[4]=v*r-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-r,e[2]=d*r-v,e[6]=x+f*r,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,v=c*h,x=c*u;e[0]=f-x*r,e[4]=-a*u,e[8]=v+d*r,e[1]=d+v*r,e[5]=a*h,e[9]=x-f*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,v=r*h,x=r*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-v,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,v=r*l,x=r*c;e[0]=l*h,e[4]=x-f*u,e[8]=v*u+d,e[1]=u,e[5]=a*h,e[9]=-r*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,v=r*l,x=r*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=r*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,Mu)}lookAt(t,e,n){const i=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),wi.crossVectors(n,Ln),wi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),wi.crossVectors(n,Ln)),wi.normalize(),zo.crossVectors(Ln,wi),i[0]=wi.x,i[4]=zo.x,i[8]=Ln.x,i[1]=wi.y,i[5]=zo.y,i[9]=Ln.y,i[2]=wi.z,i[6]=zo.z,i[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],x=n[6],g=n[10],p=n[14],S=n[3],_=n[7],m=n[11],y=n[15],M=i[0],b=i[4],A=i[8],T=i[12],w=i[1],L=i[5],D=i[9],B=i[13],W=i[2],V=i[6],H=i[10],F=i[14],U=i[3],z=i[7],Q=i[11],nt=i[15];return o[0]=a*M+r*w+l*W+c*U,o[4]=a*b+r*L+l*V+c*z,o[8]=a*A+r*D+l*H+c*Q,o[12]=a*T+r*B+l*F+c*nt,o[1]=h*M+u*w+f*W+d*U,o[5]=h*b+u*L+f*V+d*z,o[9]=h*A+u*D+f*H+d*Q,o[13]=h*T+u*B+f*F+d*nt,o[2]=v*M+x*w+g*W+p*U,o[6]=v*b+x*L+g*V+p*z,o[10]=v*A+x*D+g*H+p*Q,o[14]=v*T+x*B+g*F+p*nt,o[3]=S*M+_*w+m*W+y*U,o[7]=S*b+_*L+m*V+y*z,o[11]=S*A+_*D+m*H+y*Q,o[15]=S*T+_*B+m*F+y*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],x=t[7],g=t[11],p=t[15];return v*(+o*l*u-i*c*u-o*r*f+n*c*f+i*r*d-n*l*d)+x*(+e*l*d-e*c*f+o*a*f-i*a*d+i*c*h-o*l*h)+g*(+e*c*u-e*r*d-o*a*u+n*a*d+o*r*h-n*c*h)+p*(-i*r*h-e*l*u+e*r*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],x=t[13],g=t[14],p=t[15],S=u*g*c-x*f*c+x*l*d-r*g*d-u*l*p+r*f*p,_=v*f*c-h*g*c-v*l*d+a*g*d+h*l*p-a*f*p,m=h*x*c-v*u*c+v*r*d-a*x*d-h*r*p+a*u*p,y=v*u*l-h*x*l-v*r*f+a*x*f+h*r*g-a*u*g,M=e*S+n*_+i*m+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/M;return t[0]=S*b,t[1]=(x*f*o-u*g*o-x*i*d+n*g*d+u*i*p-n*f*p)*b,t[2]=(r*g*o-x*l*o+x*i*c-n*g*c-r*i*p+n*l*p)*b,t[3]=(u*l*o-r*f*o-u*i*c+n*f*c+r*i*d-n*l*d)*b,t[4]=_*b,t[5]=(h*g*o-v*f*o+v*i*d-e*g*d-h*i*p+e*f*p)*b,t[6]=(v*l*o-a*g*o-v*i*c+e*g*c+a*i*p-e*l*p)*b,t[7]=(a*f*o-h*l*o+h*i*c-e*f*c-a*i*d+e*l*d)*b,t[8]=m*b,t[9]=(v*u*o-h*x*o-v*n*d+e*x*d+h*n*p-e*u*p)*b,t[10]=(a*x*o-v*r*o+v*n*c-e*x*c-a*n*p+e*r*p)*b,t[11]=(h*r*o-a*u*o-h*n*c+e*u*c+a*n*d-e*r*d)*b,t[12]=y*b,t[13]=(h*x*i-v*u*i+v*n*f-e*x*f-h*n*g+e*u*g)*b,t[14]=(v*r*i-a*x*i-v*n*l+e*x*l+a*n*g-e*r*g)*b,t[15]=(a*u*i-h*r*i+h*n*l-e*u*l-a*n*f+e*r*f)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,h=o*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*a,0,c*l-i*r,h*l+i*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,a){return this.set(1,n,o,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,h=a+a,u=r+r,f=o*c,d=o*h,v=o*u,x=a*h,g=a*u,p=r*u,S=l*c,_=l*h,m=l*u,y=n.x,M=n.y,b=n.z;return i[0]=(1-(x+p))*y,i[1]=(d+m)*y,i[2]=(v-_)*y,i[3]=0,i[4]=(d-m)*M,i[5]=(1-(f+p))*M,i[6]=(g+S)*M,i[7]=0,i[8]=(v+_)*b,i[9]=(g-S)*b,i[10]=(1-(f+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ss.set(i[0],i[1],i[2]).length();const a=Ss.set(i[4],i[5],i[6]).length(),r=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Hn.copy(this);const c=1/o,h=1/a,u=1/r;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,i,o,a,r=gi){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,v;if(r===gi)d=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(r===wa)d=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,a,r=gi){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-o),f=(e+t)*c,d=(n+i)*h;let v,x;if(r===gi)v=(a+o)*u,x=-2*u;else if(r===wa)v=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ss=new G,Hn=new Oe,_u=new G(0,0,0),Mu=new G(1,1,1),wi=new G,zo=new G,Ln=new G,cc=new Oe,hc=new Io;class ni{constructor(t=0,e=0,n=0,i=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],a=i[4],r=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(we(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class W0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yu=0;const uc=new G,_s=new Io,hi=new Oe,Vo=new G,ro=new G,bu=new G,wu=new Io,fc=new G(1,0,0),dc=new G(0,1,0),pc=new G(0,0,1),mc={type:"added"},Tu={type:"removed"},Ms={type:"childadded",child:null},tr={type:"childremoved",child:null};class Ke extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new G,e=new ni,n=new Io,i=new G(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ye}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new W0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ro,Vo,this.up):hi.lookAt(Vo,ro,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(hi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tu),tr.child=t,this.dispatchEvent(tr),tr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));i.material=r}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),v=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ke.DEFAULT_UP=new G(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new G,ui=new G,er=new G,fi=new G,ys=new G,bs=new G,gc=new G,nr=new G,ir=new G,sr=new G,or=new ke,ar=new ke,rr=new ke;class Xn{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Gn.subVectors(i,e),ui.subVectors(n,e),er.subVectors(t,e);const a=Gn.dot(Gn),r=Gn.dot(ui),l=Gn.dot(er),c=ui.dot(ui),h=ui.dot(er),u=a*c-r*r;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(c*l-r*h)*f,v=(a*h-r*l)*f;return o.set(1-d-v,v,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,o,a,r,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(r,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,o,a){return or.setScalar(0),ar.setScalar(0),rr.setScalar(0),or.fromBufferAttribute(t,e),ar.fromBufferAttribute(t,n),rr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(or,o.x),a.addScaledVector(ar,o.y),a.addScaledVector(rr,o.z),a}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),ui.subVectors(t,e),Gn.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Gn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return Xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let a,r;ys.subVectors(i,n),bs.subVectors(o,n),nr.subVectors(t,n);const l=ys.dot(nr),c=bs.dot(nr);if(l<=0&&c<=0)return e.copy(n);ir.subVectors(t,i);const h=ys.dot(ir),u=bs.dot(ir);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ys,a);sr.subVectors(t,o);const d=ys.dot(sr),v=bs.dot(sr);if(v>=0&&d<=v)return e.copy(o);const x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return r=c/(c-v),e.copy(n).addScaledVector(bs,r);const g=h*v-d*u;if(g<=0&&u-h>=0&&d-v>=0)return gc.subVectors(o,i),r=(u-h)/(u-h+(d-v)),e.copy(i).addScaledVector(gc,r);const p=1/(g+x+f);return a=x*p,r=f*p,e.copy(n).addScaledVector(ys,a).addScaledVector(bs,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function lr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Le.workingColorSpace){if(t=lu(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=lr(a,o,t+1/3),this.g=lr(a,o,t),this.b=lr(a,o,t-1/3)}return Le.toWorkingColorSpace(this,i),this}setStyle(t,e=xe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const n=X0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Le.fromWorkingColorSpace(xn.copy(this),t),Math.round(we(xn.r*255,0,255))*65536+Math.round(we(xn.g*255,0,255))*256+Math.round(we(xn.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,i=xn.g,o=xn.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=h<=.5?u/(a+r):u/(2-a-r),a){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=xe){Le.fromWorkingColorSpace(xn.copy(this),t);const e=xn.r,n=xn.g,i=xn.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Wo);const n=Xa(Ti.h,Wo.h,e),i=Xa(Ti.s,Wo.s,e),o=Xa(Ti.l,Wo.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Dt;Dt.NAMES=X0;let Eu=0;class ls extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Us,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ar,this.blendDst=Cr,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ar&&(n.blendSrc=this.blendSrc),this.blendDst!==Cr&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=i(t.textures),a=i(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vn extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const an=new G,Xo=new Z;let Au=0;class Rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=so(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=so(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=so(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=so(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=so(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),i=Tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),i=Tn(i,this.array),o=Tn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}}class q0 extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Y0 extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Be extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cu=0;const Nn=new Oe,cr=new Ke,ws=new G,In=new Do,lo=new Do,un=new G;class dn extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Y0:q0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return cr.lookAt(t),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Do);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];In.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];lo.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(In.min,lo.min),In.expandByPoint(un),un.addVectors(In.max,lo.max),In.expandByPoint(un)):(In.expandByPoint(lo.min),In.expandByPoint(lo.max))}In.getCenter(n);let i=0;for(let o=0,a=t.count;o<a;o++)un.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(un));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)un.fromBufferAttribute(r,c),l&&(ws.fromBufferAttribute(t,c),un.add(ws)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<n.count;A++)r[A]=new G,l[A]=new G;const c=new G,h=new G,u=new G,f=new Z,d=new Z,v=new Z,x=new G,g=new G;function p(A,T,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),f.fromBufferAttribute(o,A),d.fromBufferAttribute(o,T),v.fromBufferAttribute(o,w),h.sub(c),u.sub(c),d.sub(f),v.sub(f);const L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(L),r[A].add(x),r[T].add(x),r[w].add(x),l[A].add(g),l[T].add(g),l[w].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,T=S.length;A<T;++A){const w=S[A],L=w.start,D=w.count;for(let B=L,W=L+D;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new G,m=new G,y=new G,M=new G;function b(A){y.fromBufferAttribute(i,A),M.copy(y);const T=r[A];_.copy(T),_.sub(y.multiplyScalar(y.dot(T))).normalize(),m.crossVectors(M,T);const L=m.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,T=S.length;A<T;++A){const w=S[A],L=w.start,D=w.count;for(let B=L,W=L+D;B<W;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new G,o=new G,a=new G,r=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){const v=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,o),u.subVectors(i,o),h.cross(u),r.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),r.add(h),l.add(h),c.add(h),n.setXYZ(v,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,o),u.subVectors(i,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,u=r.normalized,f=new c.constructor(l.length*h);let d=0,v=0;for(let x=0,g=l.length;x<g;x++){r.isInterleavedBufferAttribute?d=l[x]*r.data.stride+r.offset:d=l[x]*h;for(let p=0;p<h;p++)f[v++]=c[d++]}return new Rn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new dn,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vc=new Oe,Gi=new V0,qo=new Na,xc=new G,Yo=new G,Zo=new G,$o=new G,hr=new G,Jo=new G,Sc=new G,jo=new G;class ze extends Ke{constructor(t=new dn,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(o&&r){Jo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=r[l],u=o[l];h!==0&&(hr.fromBufferAttribute(u,t),a?Jo.addScaledVector(hr,h):Jo.addScaledVector(hr.sub(e),h))}e.add(Jo)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(o),Gi.copy(t.ray).recast(t.near),!(qo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(qo,xc)===null||Gi.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(vc.copy(o).invert(),Gi.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=a[g.materialIndex],S=Math.max(g.start,d.start),_=Math.min(r.count,Math.min(g.start+g.count,d.start+d.count));for(let m=S,y=_;m<y;m+=3){const M=r.getX(m),b=r.getX(m+1),A=r.getX(m+2);i=Ko(this,p,t,n,c,h,u,M,b,A),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),x=Math.min(r.count,d.start+d.count);for(let g=v,p=x;g<p;g+=3){const S=r.getX(g),_=r.getX(g+1),m=r.getX(g+2);i=Ko(this,a,t,n,c,h,u,S,_,m),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=a[g.materialIndex],S=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let m=S,y=_;m<y;m+=3){const M=m,b=m+1,A=m+2;i=Ko(this,p,t,n,c,h,u,M,b,A),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=v,p=x;g<p;g+=3){const S=g,_=g+1,m=g+2;i=Ko(this,a,t,n,c,h,u,S,_,m),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Ru(s,t,e,n,i,o,a,r){let l;if(t.side===bn?l=n.intersectTriangle(a,o,i,!0,r):l=n.intersectTriangle(i,o,a,t.side===Ii,r),l===null)return null;jo.copy(r),jo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:s}}function Ko(s,t,e,n,i,o,a,r,l,c){s.getVertexPosition(r,Yo),s.getVertexPosition(l,Zo),s.getVertexPosition(c,$o);const h=Ru(s,t,e,n,Yo,Zo,$o,Sc);if(h){const u=new G;Xn.getBarycoord(Sc,Yo,Zo,$o,u),i&&(h.uv=Xn.getInterpolatedAttribute(i,r,l,c,u,new Z)),o&&(h.uv1=Xn.getInterpolatedAttribute(o,r,l,c,u,new Z)),a&&(h.normal=Xn.getInterpolatedAttribute(a,r,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new G,materialIndex:0};Xn.getNormal(Yo,Zo,$o,f.normal),h.face=f,h.barycoord=u}return h}class Pt extends dn{constructor(t=1,e=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;v("z","y","x",-1,-1,n,e,t,a,o,0),v("z","y","x",1,-1,n,e,-t,a,o,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,o,4),v("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function v(x,g,p,S,_,m,y,M,b,A,T){const w=m/b,L=y/A,D=m/2,B=y/2,W=M/2,V=b+1,H=A+1;let F=0,U=0;const z=new G;for(let Q=0;Q<H;Q++){const nt=Q*L-B;for(let rt=0;rt<V;rt++){const mt=rt*w-D;z[x]=mt*S,z[g]=nt*_,z[p]=W,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(rt/b),u.push(1-Q/A),F+=1}}for(let Q=0;Q<A;Q++)for(let nt=0;nt<b;nt++){const rt=f+nt+V*Q,mt=f+nt+V*(Q+1),tt=f+(nt+1)+V*(Q+1),ut=f+(nt+1)+V*Q;l.push(rt,mt,ut),l.push(mt,tt,ut),U+=6}r.addGroup(d,U,T),d+=U,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ws(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Mn(s){const t={};for(let e=0;e<s.length;e++){const n=Ws(s[e]);for(const i in n)t[i]=n[i]}return t}function Pu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Z0(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const Qn={clone:Ws,merge:Mn};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $0 extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new G,_c=new Z,Mc=new Z;class Cn extends $0{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,_c,Mc),e.subVectors(Mc,_c)}setViewOffset(t,e,n,i,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,Es=1;class Du extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Cn(Ts,Es,t,e);i.layers=this.layers,this.add(i);const o=new Cn(Ts,Es,t,e);o.layers=this.layers,this.add(o);const a=new Cn(Ts,Es,t,e);a.layers=this.layers,this.add(a);const r=new Cn(Ts,Es,t,e);r.layers=this.layers,this.add(r);const l=new Cn(Ts,Es,t,e);l.layers=this.layers,this.add(l);const c=new Cn(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class J0 extends _n{constructor(t,e,n,i,o,a,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,n,i,o,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new J0(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Pt(5,5,5),o=new Ze({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:pn});o.uniforms.tEquirect.value=e;const a=new ze(i,o),r=e.minFilter;return e.minFilter===Ki&&(e.minFilter=ti),new Du(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(o)}}class go extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nu={type:"move"};class ur{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new go,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new go,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new go,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Nu)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new go;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ol{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yc extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class j0 extends _n{constructor(t=null,e=1,n=1,i,o,a,r,l,c=wn,h=wn,u,f){super(null,a,r,l,c,h,i,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fr=new G,Fu=new G,Ou=new ye;class Yi{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fr.subVectors(n,e).cross(Fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ou.getNormalMatrix(t),i=this.coplanarPoint(fr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Na,Qo=new G;class Bl{constructor(t=new Yi,e=new Yi,n=new Yi,i=new Yi,o=new Yi,a=new Yi){this.planes=[t,e,n,i,o,a]}set(t,e,n,i,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){const n=this.planes,i=t.elements,o=i[0],a=i[1],r=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],v=i[9],x=i[10],g=i[11],p=i[12],S=i[13],_=i[14],m=i[15];if(n[0].setComponents(l-o,f-c,g-d,m-p).normalize(),n[1].setComponents(l+o,f+c,g+d,m+p).normalize(),n[2].setComponents(l+a,f+h,g+v,m+S).normalize(),n[3].setComponents(l-a,f-h,g-v,m-S).normalize(),n[4].setComponents(l-r,f-u,g-x,m-_).normalize(),e===gi)n[5].setComponents(l+r,f+u,g+x,m+_).normalize();else if(e===wa)n[5].setComponents(r,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Qo.x=i.normal.x>0?t.max.x:t.min.x,Qo.y=i.normal.y>0?t.max.y:t.min.y,Qo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bu extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new Oe,dl=new V0,ta=new Na,ea=new G;class ku extends Ke{constructor(t=new dn,e=new Bu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=o,t.ray.intersectsSphere(ta)===!1)return;bc.copy(i).invert(),dl.copy(t.ray).applyMatrix4(bc);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,x=d;v<x;v++){const g=c.getX(v);ea.fromBufferAttribute(u,g),wc(ea,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,x=d;v<x;v++)ea.fromBufferAttribute(u,v),wc(ea,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function wc(s,t,e,n,i,o,a){const r=dl.distanceSqToPoint(s);if(r<e){const l=new G;dl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Re extends _n{constructor(t,e,n,i,o,a,r,l,c){super(t,e,n,i,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kl extends _n{constructor(t,e,n,i,o,a,r,l,c,h=Ns){if(h!==Ns&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ns&&(n=is),n===void 0&&h===os&&(n=ss),super(null,i,o,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(o-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const a=this.getPoint(i),r=this.getPoint(o),l=e||(a.isVector2?new Z:new G);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new G,i=[],o=[],a=[],r=new G,l=new Oe;for(let d=0;d<=t;d++){const v=d/t;i[d]=this.getTangentAt(v,new G)}o[0]=new G,a[0]=new G;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],r),a[0].crossVectors(i[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(i[d-1],i[d]),r.length()>Number.EPSILON){r.normalize();const v=Math.acos(we(i[d-1].dot(i[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,v))}a[d].crossVectors(i[d],o[d])}if(e===!0){let d=Math.acos(we(o[0].dot(o[t]),-1,1));d/=t,i[0].dot(r.crossVectors(o[0],o[t]))>0&&(d=-d);for(let v=1;v<=t;v++)o[v].applyMatrix4(l.makeRotationAxis(i[v],d*v)),a[v].crossVectors(i[v],o[v])}return{tangents:i,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hl extends ii{constructor(t=0,e=0,n=1,i=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new Z){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(a?o=0:o=i),this.aClockwise===!0&&!a&&(o===i?o=-i:o=o-i);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hu extends Hl{constructor(t,e,n,i,o,a){super(t,e,n,n,i,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let s=0,t=0,e=0,n=0;function i(o,a,r,l){s=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){i(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,h,u){let f=(a-o)/c-(r-o)/(c+h)+(r-a)/h,d=(r-a)/h-(l-a)/(h+u)+(l-r)/u;f*=h,d*=h,i(a,r,f,d)},calc:function(o){const a=o*o,r=a*o;return s+t*o+e*a+n*r}}}const na=new G,dr=new Gl,pr=new Gl,mr=new Gl;class K0 extends ii{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){const n=e,i=this.points,o=i.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,h;this.closed||r>0?c=i[(r-1)%o]:(na.subVectors(i[0],i[1]).add(i[0]),c=na);const u=i[r%o],f=i[(r+1)%o];if(this.closed||r+2<o?h=i[(r+2)%o]:(na.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),dr.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,x,g),pr.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,x,g),mr.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,x,g)}else this.curveType==="catmullrom"&&(dr.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),pr.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mr.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dr.calc(l),pr.calc(l),mr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tc(s,t,e,n,i){const o=(n-t)*.5,a=(i-e)*.5,r=s*s,l=s*r;return(2*e-2*n+o+a)*l+(-3*e+3*n-2*o-a)*r+o*s+e}function Gu(s,t){const e=1-s;return e*e*t}function zu(s,t){return 2*(1-s)*s*t}function Vu(s,t){return s*s*t}function xo(s,t,e,n){return Gu(s,t)+zu(s,e)+Vu(s,n)}function Wu(s,t){const e=1-s;return e*e*e*t}function Xu(s,t){const e=1-s;return 3*e*e*s*t}function qu(s,t){return 3*(1-s)*s*s*t}function Yu(s,t){return s*s*s*t}function So(s,t,e,n,i){return Wu(s,t)+Xu(s,e)+qu(s,n)+Yu(s,i)}class Q0 extends ii{constructor(t=new Z,e=new Z,n=new Z,i=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Z){const n=e,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(So(t,i.x,o.x,a.x,r.x),So(t,i.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends ii{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){const n=e,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(So(t,i.x,o.x,a.x,r.x),So(t,i.y,o.y,a.y,r.y),So(t,i.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class th extends ii{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends ii{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends ii{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,i=this.v0,o=this.v1,a=this.v2;return n.set(xo(t,i.x,o.x,a.x),xo(t,i.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends ii{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,i=this.v0,o=this.v1,a=this.v2;return n.set(xo(t,i.x,o.x,a.x),xo(t,i.y,o.y,a.y),xo(t,i.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){const n=e,i=this.points,o=(i.length-1)*t,a=Math.floor(o),r=o-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Tc(r,l.x,c.x,h.x,u.x),Tc(r,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Z().fromArray(i))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:Hu,CatmullRomCurve3:K0,CubicBezierCurve:Q0,CubicBezierCurve3:Zu,EllipseCurve:Hl,LineCurve:th,LineCurve3:$u,QuadraticBezierCurve:eh,QuadraticBezierCurve3:nh,SplineCurve:ih});class Ju extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const a=i[o]-n,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const a=o[i],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Aa[i.type]().fromJSON(i))}return this}}class pl extends Ju{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new th(this.currentPoint.clone(),new Z(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new eh(this.currentPoint.clone(),new Z(t,e),new Z(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,a){const r=new Q0(this.currentPoint.clone(),new Z(t,e),new Z(n,i),new Z(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ih(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,i,o,a),this}absarc(t,e,n,i,o,a){return this.absellipse(t,e,n,n,i,o,a),this}ellipse(t,e,n,i,o,a,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,a,r,l),this}absellipse(t,e,n,i,o,a,r,l){const c=new Hl(t,e,n,i,o,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ni extends dn{constructor(t=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=we(i,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],h=1/e,u=new G,f=new Z,d=new G,v=new G,x=new G;let g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(v)}for(let S=0;S<=e;S++){const _=n+S*h*i,m=Math.sin(_),y=Math.cos(_);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*m,u.y=t[M].y,u.z=t[M].x*y,a.push(u.x,u.y,u.z),f.x=S/e,f.y=M/(t.length-1),r.push(f.x,f.y);const b=l[3*M+0]*m,A=l[3*M+1],T=l[3*M+0]*y;c.push(b,A,T)}}for(let S=0;S<e;S++)for(let _=0;_<t.length-1;_++){const m=_+S*t.length,y=m,M=m+t.length,b=m+t.length+1,A=m+1;o.push(y,M,A),o.push(b,A,M)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(r,2)),this.setAttribute("normal",new Be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.points,t.segments,t.phiStart,t.phiLength)}}class dt extends dn{constructor(t=1,e=1,n=1,i=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],f=[],d=[];let v=0;const x=[],g=n/2;let p=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(d,2));function S(){const m=new G,y=new G;let M=0;const b=(e-t)/n;for(let A=0;A<=o;A++){const T=[],w=A/o,L=w*(e-t)+t;for(let D=0;D<=i;D++){const B=D/i,W=B*l+r,V=Math.sin(W),H=Math.cos(W);y.x=L*V,y.y=-w*n+g,y.z=L*H,u.push(y.x,y.y,y.z),m.set(V,b,H).normalize(),f.push(m.x,m.y,m.z),d.push(B,1-w),T.push(v++)}x.push(T)}for(let A=0;A<i;A++)for(let T=0;T<o;T++){const w=x[T][A],L=x[T+1][A],D=x[T+1][A+1],B=x[T][A+1];(t>0||T!==0)&&(h.push(w,L,B),M+=3),(e>0||T!==o-1)&&(h.push(L,D,B),M+=3)}c.addGroup(p,M,0),p+=M}function _(m){const y=v,M=new Z,b=new G;let A=0;const T=m===!0?t:e,w=m===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),v++;const L=v;for(let D=0;D<=i;D++){const W=D/i*l+r,V=Math.cos(W),H=Math.sin(W);b.x=T*H,b.y=g*w,b.z=T*V,u.push(b.x,b.y,b.z),f.push(0,w,0),M.x=V*.5+.5,M.y=H*.5*w+.5,d.push(M.x,M.y),v++}for(let D=0;D<i;D++){const B=y+D,W=L+D;m===!0?h.push(W,W+1,B):h.push(W+1,W,B),A+=3}c.addGroup(p,A,m===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bn extends dt{constructor(t=1,e=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Bn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fa extends dn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],a=[];r(i),c(n),h(),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(o.slice(),3)),this.setAttribute("uv",new Be(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(S){const _=new G,m=new G,y=new G;for(let M=0;M<e.length;M+=3)d(e[M+0],_),d(e[M+1],m),d(e[M+2],y),l(_,m,y,S)}function l(S,_,m,y){const M=y+1,b=[];for(let A=0;A<=M;A++){b[A]=[];const T=S.clone().lerp(m,A/M),w=_.clone().lerp(m,A/M),L=M-A;for(let D=0;D<=L;D++)D===0&&A===M?b[A][D]=T:b[A][D]=T.clone().lerp(w,D/L)}for(let A=0;A<M;A++)for(let T=0;T<2*(M-A)-1;T++){const w=Math.floor(T/2);T%2===0?(f(b[A][w+1]),f(b[A+1][w]),f(b[A][w])):(f(b[A][w+1]),f(b[A+1][w+1]),f(b[A+1][w]))}}function c(S){const _=new G;for(let m=0;m<o.length;m+=3)_.x=o[m+0],_.y=o[m+1],_.z=o[m+2],_.normalize().multiplyScalar(S),o[m+0]=_.x,o[m+1]=_.y,o[m+2]=_.z}function h(){const S=new G;for(let _=0;_<o.length;_+=3){S.x=o[_+0],S.y=o[_+1],S.z=o[_+2];const m=g(S)/2/Math.PI+.5,y=p(S)/Math.PI+.5;a.push(m,1-y)}v(),u()}function u(){for(let S=0;S<a.length;S+=6){const _=a[S+0],m=a[S+2],y=a[S+4],M=Math.max(_,m,y),b=Math.min(_,m,y);M>.9&&b<.1&&(_<.2&&(a[S+0]+=1),m<.2&&(a[S+2]+=1),y<.2&&(a[S+4]+=1))}}function f(S){o.push(S.x,S.y,S.z)}function d(S,_){const m=S*3;_.x=t[m+0],_.y=t[m+1],_.z=t[m+2]}function v(){const S=new G,_=new G,m=new G,y=new G,M=new Z,b=new Z,A=new Z;for(let T=0,w=0;T<o.length;T+=9,w+=6){S.set(o[T+0],o[T+1],o[T+2]),_.set(o[T+3],o[T+4],o[T+5]),m.set(o[T+6],o[T+7],o[T+8]),M.set(a[w+0],a[w+1]),b.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),y.copy(S).add(_).add(m).divideScalar(3);const L=g(y);x(M,w+0,S,L),x(b,w+2,_,L),x(A,w+4,m,L)}}function x(S,_,m,y){y<0&&S.x===1&&(a[_]=S.x-1),m.x===0&&m.z===0&&(a[_]=y/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fa(t.vertices,t.indices,t.radius,t.details)}}class Eo extends Fa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Eo(t.radius,t.detail)}}class as extends pl{constructor(t){super(t),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new pl().fromJSON(i))}return this}}class ju{static triangulate(t,e,n=2){const i=e&&e.length,o=i?e[0]*n:t.length;let a=sh(t,0,o,n,!0);const r=[];if(!a||a.next===a.prev)return r;let l,c,h,u,f,d,v;if(i&&(a=nf(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let x=n;x<o;x+=n)f=t[x],d=t[x+1],f<l&&(l=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);v=Math.max(h-l,u-c),v=v!==0?32767/v:0}return Ao(a,r,n,l,c,v,0),r}}function sh(s,t,e,n,i){let o,a;if(i===pf(s,t,e,n)>0)for(o=t;o<e;o+=n)a=Ec(o,s[o],s[o+1],a);else for(o=e-n;o>=t;o-=n)a=Ec(o,s[o],s[o+1],a);return a&&Oa(a,a.next)&&(Ro(a),a=a.next),a}function rs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||$e(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ao(s,t,e,n,i,o,a){if(!s)return;!a&&o&&lf(s,n,i,o);let r=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Qu(s,n,i,o):Ku(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ro(s),s=c.next,r=c.next;continue}if(s=c,s===r){a?a===1?(s=tf(rs(s),t,e),Ao(s,t,e,n,i,o,2)):a===2&&ef(s,t,e,n,i,o):Ao(rs(s),t,e,n,i,o,1);break}}}function Ku(s){const t=s.prev,e=s,n=s.next;if($e(t,e,n)>=0)return!1;const i=t.x,o=e.x,a=n.x,r=t.y,l=e.y,c=n.y,h=i<o?i<a?i:a:o<a?o:a,u=r<l?r<c?r:c:l<c?l:c,f=i>o?i>a?i:a:o>a?o:a,d=r>l?r>c?r:c:l>c?l:c;let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&Is(i,r,o,l,a,c,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Qu(s,t,e,n){const i=s.prev,o=s,a=s.next;if($e(i,o,a)>=0)return!1;const r=i.x,l=o.x,c=a.x,h=i.y,u=o.y,f=a.y,d=r<l?r<c?r:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,x=r>l?r>c?r:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=ml(d,v,t,e,n),S=ml(x,g,t,e,n);let _=s.prevZ,m=s.nextZ;for(;_&&_.z>=p&&m&&m.z<=S;){if(_.x>=d&&_.x<=x&&_.y>=v&&_.y<=g&&_!==i&&_!==a&&Is(r,h,l,u,c,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,m.x>=d&&m.x<=x&&m.y>=v&&m.y<=g&&m!==i&&m!==a&&Is(r,h,l,u,c,f,m.x,m.y)&&$e(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=v&&_.y<=g&&_!==i&&_!==a&&Is(r,h,l,u,c,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;m&&m.z<=S;){if(m.x>=d&&m.x<=x&&m.y>=v&&m.y<=g&&m!==i&&m!==a&&Is(r,h,l,u,c,f,m.x,m.y)&&$e(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function tf(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!Oa(i,o)&&oh(i,n,n.next,o)&&Co(i,o)&&Co(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ro(n),Ro(n.next),n=s=o),n=n.next}while(n!==s);return rs(n)}function ef(s,t,e,n,i,o){let a=s;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&uf(a,r)){let l=ah(a,r);a=rs(a,a.next),l=rs(l,l.next),Ao(a,t,e,n,i,o,0),Ao(l,t,e,n,i,o,0);return}r=r.next}a=a.next}while(a!==s)}function nf(s,t,e,n){const i=[];let o,a,r,l,c;for(o=0,a=t.length;o<a;o++)r=t[o]*n,l=o<a-1?t[o+1]*n:s.length,c=sh(s,r,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hf(c));for(i.sort(sf),o=0;o<i.length;o++)e=of(i[o],e);return e}function sf(s,t){return s.x-t.x}function of(s,t){const e=af(s,t);if(!e)return t;const n=ah(e,s);return rs(n,n.next),rs(e,e.next)}function af(s,t){let e=t,n=-1/0,i;const o=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===o))return i}e=e.next}while(e!==t);if(!i)return null;const r=i,l=i.x,c=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=l&&o!==e.x&&Is(a<c?o:n,a,l,c,a<c?n:o,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(o-e.x),Co(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&rf(i,e)))&&(i=e,h=u)),e=e.next;while(e!==r);return i}function rf(s,t){return $e(s.prev,s,t.prev)<0&&$e(t.next,s,s.next)<0}function lf(s,t,e,n){let i=s;do i.z===0&&(i.z=ml(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cf(i)}function cf(s){let t,e,n,i,o,a,r,l,c=1;do{for(e=s,s=null,o=null,a=0;e;){for(a++,n=e,r=0,t=0;t<c&&(r++,n=n.nextZ,!!n);t++);for(l=c;r>0||l>0&&n;)r!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,r--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,c*=2}while(a>1);return s}function ml(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Is(s,t,e,n,i,o,a,r){return(i-a)*(t-r)>=(s-a)*(o-r)&&(s-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(o-r)>=(i-a)*(n-r)}function uf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ff(s,t)&&(Co(s,t)&&Co(t,s)&&df(s,t)&&($e(s.prev,s,t.prev)||$e(s,t.prev,t))||Oa(s,t)&&$e(s.prev,s,s.next)>0&&$e(t.prev,t,t.next)>0)}function $e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oa(s,t){return s.x===t.x&&s.y===t.y}function oh(s,t,e,n){const i=sa($e(s,t,e)),o=sa($e(s,t,n)),a=sa($e(e,n,s)),r=sa($e(e,n,t));return!!(i!==o&&a!==r||i===0&&ia(s,e,t)||o===0&&ia(s,n,t)||a===0&&ia(e,s,n)||r===0&&ia(e,t,n))}function ia(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function sa(s){return s>0?1:s<0?-1:0}function ff(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Co(s,t){return $e(s.prev,s,s.next)<0?$e(s,t,s.next)>=0&&$e(s,s.prev,t)>=0:$e(s,t,s.prev)<0||$e(s,s.next,t)<0}function df(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ah(s,t){const e=new gl(s.i,s.x,s.y),n=new gl(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ec(s,t,e,n){const i=new gl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ro(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pf(s,t,e,n){let i=0;for(let o=t,a=e-n;o<e;o+=n)i+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return i}class _o{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return _o.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Ac(t),Cc(n,t);let a=t.length;e.forEach(Ac);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Cc(n,e[l]);const r=ju.triangulate(n,i);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function Ac(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Cc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Di extends dn{constructor(t=new as([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];a(c)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(o,2)),this.computeVertexNormals();function a(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:mf;let _,m=!1,y,M,b,A;p&&(_=p.getSpacedPoints(h),m=!0,f=!1,y=p.computeFrenetFrames(h,!1),M=new G,b=new G,A=new G),f||(g=0,d=0,v=0,x=0);const T=r.extractPoints(c);let w=T.shape;const L=T.holes;if(!_o.isClockWise(w)){w=w.reverse();for(let wt=0,Mt=L.length;wt<Mt;wt++){const O=L[wt];_o.isClockWise(O)&&(L[wt]=O.reverse())}}const B=_o.triangulateShape(w,L),W=w;for(let wt=0,Mt=L.length;wt<Mt;wt++){const O=L[wt];w=w.concat(O)}function V(wt,Mt,O){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),wt.clone().addScaledVector(Mt,O)}const H=w.length,F=B.length;function U(wt,Mt,O){let Jt,Et,$t;const Lt=wt.x-Mt.x,re=wt.y-Mt.y,zt=O.x-wt.x,N=O.y-wt.y,R=Lt*Lt+re*re,ot=Lt*N-re*zt;if(Math.abs(ot)>Number.EPSILON){const ft=Math.sqrt(R),St=Math.sqrt(zt*zt+N*N),pt=Mt.x-re/ft,te=Mt.y+Lt/ft,Bt=O.x-N/St,Wt=O.y+zt/St,de=((Bt-pt)*N-(Wt-te)*zt)/(Lt*N-re*zt);Jt=pt+Lt*de-wt.x,Et=te+re*de-wt.y;const At=Jt*Jt+Et*Et;if(At<=2)return new Z(Jt,Et);$t=Math.sqrt(At/2)}else{let ft=!1;Lt>Number.EPSILON?zt>Number.EPSILON&&(ft=!0):Lt<-Number.EPSILON?zt<-Number.EPSILON&&(ft=!0):Math.sign(re)===Math.sign(N)&&(ft=!0),ft?(Jt=-re,Et=Lt,$t=Math.sqrt(R)):(Jt=Lt,Et=re,$t=Math.sqrt(R/2))}return new Z(Jt/$t,Et/$t)}const z=[];for(let wt=0,Mt=W.length,O=Mt-1,Jt=wt+1;wt<Mt;wt++,O++,Jt++)O===Mt&&(O=0),Jt===Mt&&(Jt=0),z[wt]=U(W[wt],W[O],W[Jt]);const Q=[];let nt,rt=z.concat();for(let wt=0,Mt=L.length;wt<Mt;wt++){const O=L[wt];nt=[];for(let Jt=0,Et=O.length,$t=Et-1,Lt=Jt+1;Jt<Et;Jt++,$t++,Lt++)$t===Et&&($t=0),Lt===Et&&(Lt=0),nt[Jt]=U(O[Jt],O[$t],O[Lt]);Q.push(nt),rt=rt.concat(nt)}for(let wt=0;wt<g;wt++){const Mt=wt/g,O=d*Math.cos(Mt*Math.PI/2),Jt=v*Math.sin(Mt*Math.PI/2)+x;for(let Et=0,$t=W.length;Et<$t;Et++){const Lt=V(W[Et],z[Et],Jt);vt(Lt.x,Lt.y,-O)}for(let Et=0,$t=L.length;Et<$t;Et++){const Lt=L[Et];nt=Q[Et];for(let re=0,zt=Lt.length;re<zt;re++){const N=V(Lt[re],nt[re],Jt);vt(N.x,N.y,-O)}}}const mt=v+x;for(let wt=0;wt<H;wt++){const Mt=f?V(w[wt],rt[wt],mt):w[wt];m?(b.copy(y.normals[0]).multiplyScalar(Mt.x),M.copy(y.binormals[0]).multiplyScalar(Mt.y),A.copy(_[0]).add(b).add(M),vt(A.x,A.y,A.z)):vt(Mt.x,Mt.y,0)}for(let wt=1;wt<=h;wt++)for(let Mt=0;Mt<H;Mt++){const O=f?V(w[Mt],rt[Mt],mt):w[Mt];m?(b.copy(y.normals[wt]).multiplyScalar(O.x),M.copy(y.binormals[wt]).multiplyScalar(O.y),A.copy(_[wt]).add(b).add(M),vt(A.x,A.y,A.z)):vt(O.x,O.y,u/h*wt)}for(let wt=g-1;wt>=0;wt--){const Mt=wt/g,O=d*Math.cos(Mt*Math.PI/2),Jt=v*Math.sin(Mt*Math.PI/2)+x;for(let Et=0,$t=W.length;Et<$t;Et++){const Lt=V(W[Et],z[Et],Jt);vt(Lt.x,Lt.y,u+O)}for(let Et=0,$t=L.length;Et<$t;Et++){const Lt=L[Et];nt=Q[Et];for(let re=0,zt=Lt.length;re<zt;re++){const N=V(Lt[re],nt[re],Jt);m?vt(N.x,N.y+_[h-1].y,_[h-1].x+O):vt(N.x,N.y,u+O)}}}tt(),ut();function tt(){const wt=i.length/3;if(f){let Mt=0,O=H*Mt;for(let Jt=0;Jt<F;Jt++){const Et=B[Jt];Nt(Et[2]+O,Et[1]+O,Et[0]+O)}Mt=h+g*2,O=H*Mt;for(let Jt=0;Jt<F;Jt++){const Et=B[Jt];Nt(Et[0]+O,Et[1]+O,Et[2]+O)}}else{for(let Mt=0;Mt<F;Mt++){const O=B[Mt];Nt(O[2],O[1],O[0])}for(let Mt=0;Mt<F;Mt++){const O=B[Mt];Nt(O[0]+H*h,O[1]+H*h,O[2]+H*h)}}n.addGroup(wt,i.length/3-wt,0)}function ut(){const wt=i.length/3;let Mt=0;bt(W,Mt),Mt+=W.length;for(let O=0,Jt=L.length;O<Jt;O++){const Et=L[O];bt(Et,Mt),Mt+=Et.length}n.addGroup(wt,i.length/3-wt,1)}function bt(wt,Mt){let O=wt.length;for(;--O>=0;){const Jt=O;let Et=O-1;Et<0&&(Et=wt.length-1);for(let $t=0,Lt=h+g*2;$t<Lt;$t++){const re=H*$t,zt=H*($t+1),N=Mt+Jt+re,R=Mt+Et+re,ot=Mt+Et+zt,ft=Mt+Jt+zt;ie(N,R,ot,ft)}}}function vt(wt,Mt,O){l.push(wt),l.push(Mt),l.push(O)}function Nt(wt,Mt,O){Gt(wt),Gt(Mt),Gt(O);const Jt=i.length/3,Et=S.generateTopUV(n,i,Jt-3,Jt-2,Jt-1);me(Et[0]),me(Et[1]),me(Et[2])}function ie(wt,Mt,O,Jt){Gt(wt),Gt(Mt),Gt(Jt),Gt(Mt),Gt(O),Gt(Jt);const Et=i.length/3,$t=S.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);me($t[0]),me($t[1]),me($t[3]),me($t[1]),me($t[2]),me($t[3])}function Gt(wt){i.push(l[wt*3+0]),i.push(l[wt*3+1]),i.push(l[wt*3+2])}function me(wt){o.push(wt.x),o.push(wt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gf(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,a=t.shapes.length;o<a;o++){const r=e[t.shapes[o]];n.push(r)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Aa[i.type]().fromJSON(i)),new Di(n,t.options)}}const mf={generateTopUV:function(s,t,e,n,i){const o=t[e*3],a=t[e*3+1],r=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Z(o,a),new Z(r,l),new Z(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const a=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],v=t[i*3+2],x=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(r-h)<Math.abs(a-c)?[new Z(a,1-l),new Z(c,1-u),new Z(f,1-v),new Z(x,1-p)]:[new Z(r,1-l),new Z(h,1-u),new Z(d,1-v),new Z(g,1-p)]}};function gf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zl extends Fa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zl(t.radius,t.detail)}}class fn extends dn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,u=t/r,f=e/l,d=[],v=[],x=[],g=[];for(let p=0;p<h;p++){const S=p*f-a;for(let _=0;_<c;_++){const m=_*u-o;v.push(m,-S,0),x.push(0,0,1),g.push(_/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<r;S++){const _=S+c*p,m=S+c*(p+1),y=S+1+c*(p+1),M=S+1+c*p;d.push(_,m,M),d.push(m,y,M)}this.setIndex(d),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class nn extends dn{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],u=new G,f=new G,d=[],v=[],x=[],g=[];for(let p=0;p<=n;p++){const S=[],_=p/n;let m=0;p===0&&a===0?m=.5/e:p===n&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){const M=y/e;u.x=-t*Math.cos(i+M*o)*Math.sin(a+_*r),u.y=t*Math.cos(a+_*r),u.z=t*Math.sin(i+M*o)*Math.sin(a+_*r),v.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+m,1-_),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const _=h[p][S+1],m=h[p][S],y=h[p+1][S],M=h[p+1][S+1];(p!==0||a>0)&&d.push(_,m,M),(p!==n-1||l<Math.PI)&&d.push(m,y,M)}this.setIndex(d),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sn extends dn{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],h=new G,u=new G,f=new G;for(let d=0;d<=n;d++)for(let v=0;v<=i;v++){const x=v/i*o,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),r.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=i;v++){const x=(i+1)*d+v-1,g=(i+1)*(d-1)+v-1,p=(i+1)*(d-1)+v,S=(i+1)*d+v;a.push(x,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vl extends dn{constructor(t=new nh(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new G,l=new G,c=new Z;let h=new G;const u=[],f=[],d=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(d,2));function x(){for(let _=0;_<e;_++)g(_);g(o===!1?e:0),S(),p()}function g(_){h=t.getPointAt(_/e,h);const m=a.normals[_],y=a.binormals[_];for(let M=0;M<=i;M++){const b=M/i*Math.PI*2,A=Math.sin(b),T=-Math.cos(b);l.x=T*m.x+A*y.x,l.y=T*m.y+A*y.y,l.z=T*m.z+A*y.z,l.normalize(),f.push(l.x,l.y,l.z),r.x=h.x+n*l.x,r.y=h.y+n*l.y,r.z=h.z+n*l.z,u.push(r.x,r.y,r.z)}}function p(){for(let _=1;_<=e;_++)for(let m=1;m<=i;m++){const y=(i+1)*(_-1)+(m-1),M=(i+1)*_+(m-1),b=(i+1)*_+m,A=(i+1)*(_-1)+m;v.push(y,M,A),v.push(M,b,A)}}function S(){for(let _=0;_<=e;_++)for(let m=0;m<=i;m++)c.x=_/e,c.y=m/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vl(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vf extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class et extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xf extends ls{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Sf extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _f extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ba extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mf extends Ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const gr=new Oe,Rc=new G,Pc=new G;class Wl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rc),Pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pc),e.updateMatrixWorld(),gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class yf extends Wl{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ta*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class bf extends Ba{constructor(t,e,n=0,i=Math.PI/3,o=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=i,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new yf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Lc=new Oe,co=new G,vr=new G;class wf extends Wl{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),co.setFromMatrixPosition(t.matrixWorld),n.position.copy(co),vr.copy(n.position),vr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vr),n.updateMatrixWorld(),i.makeTranslation(-co.x,-co.y,-co.z),Lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc)}}class Tf extends Ba{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xl extends $0{constructor(t=-1,e=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ef extends Wl{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Af extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Ef}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Cf extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Rf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ic(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ic();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ic(){return performance.now()}function Dc(s,t,e,n){const i=Pf(n);switch(e){case D0:return s*t;case N0:return s*t;case F0:return s*t*2;case O0:return s*t/i.components*i.byteLength;case Il:return s*t/i.components*i.byteLength;case B0:return s*t*2/i.components*i.byteLength;case Dl:return s*t*2/i.components*i.byteLength;case U0:return s*t*3/i.components*i.byteLength;case Fn:return s*t*4/i.components*i.byteLength;case Ul:return s*t*4/i.components*i.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zr:case Wr:return Math.max(s,16)*Math.max(t,8)/4;case Gr:case Vr:return Math.max(s,8)*Math.max(t,8)/2;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $r:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case jr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sa:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case k0:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ul:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(s){switch(s){case ei:case P0:return{byteLength:1,components:1};case To:case L0:case Yn:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case is:case Rl:case mi:return{byteLength:4,components:1};case I0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rh(){let s=null,t=!1,e=null,n=null;function i(o,a){e(o,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Lf(s){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),r.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,r),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){const v=u[f],x=u[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:o,update:a}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ed=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,id=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ld=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ep=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ip=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Jp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,be={alphahash_fragment:If,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:Hf,batching_vertex:Gf,begin_vertex:zf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Jf,color_fragment:jf,color_pars_fragment:Kf,color_pars_vertex:Qf,color_vertex:td,common:ed,cube_uv_reflection_fragment:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:od,emissivemap_fragment:ad,emissivemap_pars_fragment:rd,colorspace_fragment:ld,colorspace_pars_fragment:cd,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:dd,envmap_physical_pars_fragment:wd,envmap_vertex:pd,fog_vertex:md,fog_pars_vertex:gd,fog_fragment:vd,fog_pars_fragment:xd,gradientmap_pars_fragment:Sd,lightmap_pars_fragment:_d,lights_lambert_fragment:Md,lights_lambert_pars_fragment:yd,lights_pars_begin:bd,lights_toon_fragment:Td,lights_toon_pars_fragment:Ed,lights_phong_fragment:Ad,lights_phong_pars_fragment:Cd,lights_physical_fragment:Rd,lights_physical_pars_fragment:Pd,lights_fragment_begin:Ld,lights_fragment_maps:Id,lights_fragment_end:Dd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Od,map_fragment:Bd,map_pars_fragment:kd,map_particle_fragment:Hd,map_particle_pars_fragment:Gd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Vd,morphinstance_vertex:Wd,morphcolor_vertex:Xd,morphnormal_vertex:qd,morphtarget_pars_vertex:Yd,morphtarget_vertex:Zd,normal_fragment_begin:$d,normal_fragment_maps:Jd,normal_pars_fragment:jd,normal_pars_vertex:Kd,normal_vertex:Qd,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:op,packing:ap,premultiplied_alpha_fragment:rp,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:vp,skinning_pars_vertex:xp,skinning_vertex:Sp,skinnormal_vertex:_p,specularmap_fragment:Mp,specularmap_pars_fragment:yp,tonemapping_fragment:bp,tonemapping_pars_fragment:wp,transmission_fragment:Tp,transmission_pars_fragment:Ep,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Pp,background_vert:Lp,background_frag:Ip,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distanceRGBA_vert:kp,distanceRGBA_frag:Hp,equirect_vert:Gp,equirect_frag:zp,linedashed_vert:Vp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:$p,meshmatcap_frag:Jp,meshnormal_vert:jp,meshnormal_frag:Kp,meshphong_vert:Qp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:om,points_frag:am,shadow_vert:rm,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},Zt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Zn={basic:{uniforms:Mn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Mn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Mn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Mn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Mn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Mn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Mn([Zt.points,Zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Mn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Mn([Zt.common,Zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Mn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Mn([Zt.sprite,Zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Mn([Zt.common,Zt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Mn([Zt.lights,Zt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Zn.physical={uniforms:Mn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};const oa={r:0,b:0,g:0},Vi=new ni,um=new Oe;function fm(s,t,e,n,i,o,a){const r=new Dt(0);let l=o===!0?0:1,c,h,u=null,f=0,d=null;function v(_){let m=_.isScene===!0?_.background:null;return m&&m.isTexture&&(m=(_.backgroundBlurriness>0?e:t).get(m)),m}function x(_){let m=!1;const y=v(_);y===null?p(r,l):y&&y.isColor&&(p(y,1),m=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,m){const y=v(m);y&&(y.isCubeTexture||y.mapping===Ua)?(h===void 0&&(h=new ze(new Pt(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ws(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Vi.copy(m.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(Vi)),h.material.toneMapped=Le.getTransfer(y.colorSpace)!==Fe,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ze(new fn(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ws(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Le.getTransfer(y.colorSpace)!==Fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,m){_.getRGB(oa,Z0(s)),n.buffers.color.setClear(oa.r,oa.g,oa.b,m,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,m=1){r.set(_),l=m,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(r,l)},render:x,addToRenderList:g,dispose:S}}function dm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let o=i,a=!1;function r(w,L,D,B,W){let V=!1;const H=u(B,D,L);o!==H&&(o=H,c(o.object)),V=d(w,B,D,W),V&&v(w,B,D,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,m(w,L,D,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,D){const B=D.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let V=W[L.id];V===void 0&&(V={},W[L.id]=V);let H=V[B];return H===void 0&&(H=f(l()),V[B]=H),H}function f(w){const L=[],D=[],B=[];for(let W=0;W<e;W++)L[W]=0,D[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:B,object:w,attributes:{},index:null}}function d(w,L,D,B){const W=o.attributes,V=L.attributes;let H=0;const F=D.getAttributes();for(const U in F)if(F[U].location>=0){const Q=W[U];let nt=V[U];if(nt===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),Q===void 0||Q.attribute!==nt||nt&&Q.data!==nt.data)return!0;H++}return o.attributesNum!==H||o.index!==B}function v(w,L,D,B){const W={},V=L.attributes;let H=0;const F=D.getAttributes();for(const U in F)if(F[U].location>=0){let Q=V[U];Q===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));const nt={};nt.attribute=Q,Q&&Q.data&&(nt.data=Q.data),W[U]=nt,H++}o.attributes=W,o.attributesNum=H,o.index=B}function x(){const w=o.newAttributes;for(let L=0,D=w.length;L<D;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){const D=o.newAttributes,B=o.enabledAttributes,W=o.attributeDivisors;D[w]=1,B[w]===0&&(s.enableVertexAttribArray(w),B[w]=1),W[w]!==L&&(s.vertexAttribDivisor(w,L),W[w]=L)}function S(){const w=o.newAttributes,L=o.enabledAttributes;for(let D=0,B=L.length;D<B;D++)L[D]!==w[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function _(w,L,D,B,W,V,H){H===!0?s.vertexAttribIPointer(w,L,D,W,V):s.vertexAttribPointer(w,L,D,B,W,V)}function m(w,L,D,B){x();const W=B.attributes,V=D.getAttributes(),H=L.defaultAttributeValues;for(const F in V){const U=V[F];if(U.location>=0){let z=W[F];if(z===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){const Q=z.normalized,nt=z.itemSize,rt=t.get(z);if(rt===void 0)continue;const mt=rt.buffer,tt=rt.type,ut=rt.bytesPerElement,bt=tt===s.INT||tt===s.UNSIGNED_INT||z.gpuType===Rl;if(z.isInterleavedBufferAttribute){const vt=z.data,Nt=vt.stride,ie=z.offset;if(vt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<U.locationSize;Gt++)p(U.location+Gt,vt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Gt=0;Gt<U.locationSize;Gt++)g(U.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Gt=0;Gt<U.locationSize;Gt++)_(U.location+Gt,nt/U.locationSize,tt,Q,Nt*ut,(ie+nt/U.locationSize*Gt)*ut,bt)}else{if(z.isInstancedBufferAttribute){for(let vt=0;vt<U.locationSize;vt++)p(U.location+vt,z.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let vt=0;vt<U.locationSize;vt++)g(U.location+vt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let vt=0;vt<U.locationSize;vt++)_(U.location+vt,nt/U.locationSize,tt,Q,nt*ut,nt/U.locationSize*vt*ut,bt)}}else if(H!==void 0){const Q=H[F];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(U.location,Q);break;case 3:s.vertexAttrib3fv(U.location,Q);break;case 4:s.vertexAttrib4fv(U.location,Q);break;default:s.vertexAttrib1fv(U.location,Q)}}}}S()}function y(){A();for(const w in n){const L=n[w];for(const D in L){const B=L[D];for(const W in B)h(B[W].object),delete B[W];delete L[D]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const D in L){const B=L[D];for(const W in B)h(B[W].object),delete B[W];delete L[D]}delete n[w.id]}function b(w){for(const L in n){const D=n[L];if(D[w.id]===void 0)continue;const B=D[w.id];for(const W in B)h(B[W].object),delete B[W];delete D[w.id]}}function A(){T(),a=!0,o!==i&&(o=i,c(o.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:A,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function pm(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function r(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x]*f[x];e.update(v,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function mm(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==Fn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(b){const A=b===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ei&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==mi&&!A)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),m=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=v>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:m,vertexTextures:y,maxSamples:M}}function gm(s){const t=this;let e=null,n=0,i=!1,o=!1;const a=new Yi,r=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const v=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||v===null||v.length===0||o&&!g)o?h(null):c();else{const S=o?0:n,_=S*4;let m=p.clippingState||null;l.value=m,m=h(v,f,_,d);for(let y=0;y!==_;++y)m[y]=e[y];p.clippingState=m,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,v){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,v!==!0||g===null){const p=d+x*4,S=f.matrixWorldInverse;r.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,m=d;_!==x;++_,m+=4)a.copy(u[_]).applyMatrix4(S,r),a.normal.toArray(g,m),g[m+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function vm(s){let t=new WeakMap;function e(a,r){return r===Br?a.mapping=Gs:r===kr&&(a.mapping=zs),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Br||r===kr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Uu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Ds=4,Uc=[.125,.215,.35,.446,.526,.582],$i=20,xr=new Xl,Nc=new Dt;let Sr=null,_r=0,Mr=0,yr=!1;const Zi=(1+Math.sqrt(5))/2,As=1/Zi,Fc=[new G(-Zi,As,0),new G(Zi,As,0),new G(-As,0,Zi),new G(As,0,Zi),new G(0,Zi,-As),new G(0,Zi,As),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],xm=new G;class vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:a=256,position:r=xm}=o;Sr=this._renderer.getRenderTarget(),_r=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sr,_r,Mr),this._renderer.xr.enabled=yr,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sr=this._renderer.getRenderTarget(),_r=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Yn,format:Fn,colorSpace:Vs,depthBuffer:!1},i=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(o)),this._blurMaterial=_m(o,t,e)}return i}_compileMaterial(t){const e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,xr)}_sceneToCubeUV(t,e,n,i,o){const l=new Cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nc),u.toneMapping=Pi,u.autoClear=!1;const v=new Vn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),x=new ze(new Pt,v);let g=!1;const p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,g=!0):(v.color.copy(Nc),g=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(l.up.set(0,c[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[S],o.y,o.z)):_===1?(l.up.set(0,0,c[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[S],o.z)):(l.up.set(0,c[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[S]));const m=this._cubeSize;aa(i,_*m,S>2?m:0,m,m),u.setRenderTarget(i),g&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gs||t.mapping===zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,xr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Fc[(i-o-1)%Fc.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",o),this._halfBlur(a,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ze(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*$i-1),x=o/v,g=isFinite(o)?1+Math.floor(h*x):$i;g>$i&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);const p=[];let S=0;for(let b=0;b<$i;++b){const A=b/x,T=Math.exp(-A*A/2);p.push(T),b===0?S+=T:b<g&&(S+=2*T)}for(let b=0;b<p.length;b++)p[b]=p[b]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:_}=this;f.dTheta.value=v,f.mipInt.value=_-n;const m=this._sizeLods[i],y=3*m*(i>_-Ds?i-_+Ds:0),M=4*(this._cubeSize-m);aa(e,y,M,3*m,2*m),l.setRenderTarget(e),l.render(u,xr)}}function Sm(s){const t=[],e=[],n=[];let i=s;const o=s-Ds+1+Uc.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);e.push(r);let l=1/r;a>s-Ds?l=Uc[a-s+Ds-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,x=3,g=2,p=1,S=new Float32Array(x*v*d),_=new Float32Array(g*v*d),m=new Float32Array(p*v*d);for(let M=0;M<d;M++){const b=M%3*2/3-1,A=M>2?0:-1,T=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];S.set(T,x*v*M),_.set(f,g*v*M);const w=[M,M,M,M,M,M];m.set(w,p*v*M)}const y=new dn;y.setAttribute("position",new Rn(S,x)),y.setAttribute("uv",new Rn(_,g)),y.setAttribute("faceIndex",new Rn(m,p)),t.push(y),i>Ds&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(s,t,e){const n=new Un(s,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _m(s,t,e){const n=new Float32Array($i),i=new G(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function Bc(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function kc(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mm(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Br||l===kr,h=l===Gs||l===zs;if(c||h){let u=t.get(r);const f=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new vl(s)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const d=r.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new vl(s)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ym(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bm(s,t,e,n){const i={},o=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete i[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,v=u.attributes.position;let x=0;if(d!==null){const S=d.array;x=d.version;for(let _=0,m=S.length;_<m;_+=3){const y=S[_+0],M=S[_+1],b=S[_+2];f.push(y,M,M,b,b,y)}}else if(v!==void 0){const S=v.array;x=v.version;for(let _=0,m=S.length/3-1;_<m;_+=3){const y=_+0,M=_+1,b=_+2;f.push(y,M,M,b,b,y)}}else return;const g=new(G0(f)?Y0:q0)(f,1);g.version=x;const p=o.get(u);p&&t.remove(p),o.set(u,g)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function wm(s,t,e){let n;function i(f){n=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,o,f*a),e.update(d,n,1)}function c(f,d,v){v!==0&&(s.drawElementsInstanced(n,d,o,f*a,v),e.update(d,n,v))}function h(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,v);let g=0;for(let p=0;p<v;p++)g+=d[p];e.update(g,n,1)}function u(f,d,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,x,0,v);let p=0;for(let S=0;S<v;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=r*(o/3);break;case s.LINES:e.lines+=r*(o/2);break;case s.LINE_STRIP:e.lines+=r*(o-1);break;case s.LINE_LOOP:e.lines+=r*o;break;case s.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Em(s,t,e){const n=new WeakMap,i=new ke;function o(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(r);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const v=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],S=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let m=0;v===!0&&(m=1),x===!0&&(m=2),g===!0&&(m=3);let y=r.attributes.position.count*m,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const b=new Float32Array(y*M*4*u),A=new z0(b,y,M,u);A.type=mi,A.needsUpdate=!0;const T=m*4;for(let L=0;L<u;L++){const D=p[L],B=S[L],W=_[L],V=y*M*4*L;for(let H=0;H<D.count;H++){const F=H*T;v===!0&&(i.fromBufferAttribute(D,H),b[V+F+0]=i.x,b[V+F+1]=i.y,b[V+F+2]=i.z,b[V+F+3]=0),x===!0&&(i.fromBufferAttribute(B,H),b[V+F+4]=i.x,b[V+F+5]=i.y,b[V+F+6]=i.z,b[V+F+7]=0),g===!0&&(i.fromBufferAttribute(W,H),b[V+F+8]=i.x,b[V+F+9]=i.y,b[V+F+10]=i.z,b[V+F+11]=W.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Z(y,M)},n.set(r,f),r.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const x=r.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function Am(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}const lh=new _n,Hc=new kl(1,1),ch=new z0,hh=new xu,uh=new J0,Gc=[],zc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function $s(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Gc[i];if(o===void 0&&(o=new Float32Array(i),Gc[i]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,s[a].toArray(o,r)}return o}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ka(s,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function Im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Xc.set(n),s.uniformMatrix2fv(this.addr,!1,Xc),hn(e,n)}}function Dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Wc.set(n),s.uniformMatrix3fv(this.addr,!1,Wc),hn(e,n)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Vc.set(n),s.uniformMatrix4fv(this.addr,!1,Vc),hn(e,n)}}function Nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function km(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function Vm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Hc.compareFunction=H0,o=Hc):o=lh,e.setTexture2D(t||o,i)}function Wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||uh,i)}function qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ch,i)}function Ym(s){switch(s){case 5126:return Cm;case 35664:return Rm;case 35665:return Pm;case 35666:return Lm;case 35674:return Im;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return Hm;case 36295:return Gm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(s,t){s.uniform1fv(this.addr,t)}function $m(s,t){const e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function Jm(s,t){const e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function jm(s,t){const e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function Km(s,t){const e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qm(s,t){const e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function t1(s,t){const e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function e1(s,t){s.uniform1iv(this.addr,t)}function n1(s,t){s.uniform2iv(this.addr,t)}function i1(s,t){s.uniform3iv(this.addr,t)}function s1(s,t){s.uniform4iv(this.addr,t)}function o1(s,t){s.uniform1uiv(this.addr,t)}function a1(s,t){s.uniform2uiv(this.addr,t)}function r1(s,t){s.uniform3uiv(this.addr,t)}function l1(s,t){s.uniform4uiv(this.addr,t)}function c1(s,t,e){const n=this.cache,i=t.length,o=ka(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||lh,o[a])}function h1(s,t,e){const n=this.cache,i=t.length,o=ka(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||hh,o[a])}function u1(s,t,e){const n=this.cache,i=t.length,o=ka(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||uh,o[a])}function f1(s,t,e){const n=this.cache,i=t.length,o=ka(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ch,o[a])}function d1(s){switch(s){case 5126:return Zm;case 35664:return $m;case 35665:return Jm;case 35666:return jm;case 35674:return Km;case 35675:return Qm;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return o1;case 36294:return a1;case 36295:return r1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}class p1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}}class m1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d1(e.type)}}class g1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(t,e[r.id],n)}}}const br=/(\w+)(\])?(\[|\.)?/g;function qc(s,t){s.seq.push(t),s.map[t.id]=t}function v1(s,t,e){const n=s.name,i=n.length;for(br.lastIndex=0;;){const o=br.exec(n),a=br.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){qc(e,c===void 0?new p1(r,s,t):new m1(r,s,t));break}else{let u=e.map[r];u===void 0&&(u=new g1(r),qc(e,u)),e=u}}}class _a{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),a=t.getUniformLocation(e,o.name);v1(o,a,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Yc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const x1=37297;let S1=0;function _1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Zc=new ye;function M1(s){Le._getMatrix(Zc,Le.workingColorSpace,s);const t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(s)){case ba:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $c(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+_1(s.getShaderSource(t),a)}else return i}function y1(s,t){const e=M1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b1(s,t){let e;switch(t){case b0:e="Linear";break;case w0:e="Reinhard";break;case T0:e="Cineon";break;case Cl:e="ACESFilmic";break;case A0:e="AgX";break;case C0:e="Neutral";break;case E0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new G;function w1(){Le.getLuminanceCoefficients(ra);const s=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function E1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:r}}return e}function vo(s){return s!==""}function Jc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(s){return s.replace(C1,P1)}const R1=new Map;function P1(s,t){let e=be[t];if(e===void 0){const n=R1.get(t);if(n!==void 0)e=be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xl(e)}const L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(s){return s.replace(L1,I1)}function I1(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Qc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function D1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===S0?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_0?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function U1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gs:case zs:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function F1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case y0:t="ENVMAP_BLENDING_MULTIPLY";break;case $h:t="ENVMAP_BLENDING_MIX";break;case Jh:t="ENVMAP_BLENDING_ADD";break}return t}function O1(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B1(s,t,e,n){const i=s.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=D1(e),c=U1(e),h=N1(e),u=F1(e),f=O1(e),d=T1(e),v=E1(o),x=i.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(vo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(g=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?be.tonemapping_pars_fragment:"",e.toneMapping!==Pi?b1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,y1("linearToOutputTexel",e.outputColorSpace),w1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=xl(a),a=Jc(a,e),a=jc(a,e),r=xl(r),r=Jc(r,e),r=jc(r,e),a=Kc(a),r=Kc(r),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=S+g+a,m=S+p+r,y=Yc(i,i.VERTEX_SHADER,_),M=Yc(i,i.FRAGMENT_SHADER,m);i.attachShader(x,y),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(L){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(x).trim(),B=i.getShaderInfoLog(y).trim(),W=i.getShaderInfoLog(M).trim();let V=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,y,M);else{const F=$c(i,y,"vertex"),U=$c(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+F+`
`+U)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||W==="")&&(H=!1);H&&(L.diagnostics={runnable:V,programLog:D,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:p}})}i.deleteShader(y),i.deleteShader(M),A=new _a(i,x),T=A1(i,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,x1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=M,this}let k1=0;class H1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new G1(t),e.set(t,n)),n}}class G1{constructor(t){this.id=k1++,this.code=t,this.usedTimes=0}}function z1(s,t,e,n,i,o,a){const r=new W0,l=new H1,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,w,L,D,B){const W=D.fog,V=B.geometry,H=T.isMeshStandardMaterial?D.environment:null,F=(T.isMeshStandardMaterial?e:t).get(T.envMap||H),U=F&&F.mapping===Ua?F.image.height:null,z=v[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nt=Q!==void 0?Q.length:0;let rt=0;V.morphAttributes.position!==void 0&&(rt=1),V.morphAttributes.normal!==void 0&&(rt=2),V.morphAttributes.color!==void 0&&(rt=3);let mt,tt,ut,bt;if(z){const Ce=Zn[z];mt=Ce.vertexShader,tt=Ce.fragmentShader}else mt=T.vertexShader,tt=T.fragmentShader,l.update(T),ut=l.getVertexShaderID(T),bt=l.getFragmentShaderID(T);const vt=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),ie=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,me=!!T.map,wt=!!T.matcap,Mt=!!F,O=!!T.aoMap,Jt=!!T.lightMap,Et=!!T.bumpMap,$t=!!T.normalMap,Lt=!!T.displacementMap,re=!!T.emissiveMap,zt=!!T.metalnessMap,N=!!T.roughnessMap,R=T.anisotropy>0,ot=T.clearcoat>0,ft=T.dispersion>0,St=T.iridescence>0,pt=T.sheen>0,te=T.transmission>0,Bt=R&&!!T.anisotropyMap,Wt=ot&&!!T.clearcoatMap,de=ot&&!!T.clearcoatNormalMap,At=ot&&!!T.clearcoatRoughnessMap,Qt=St&&!!T.iridescenceMap,le=St&&!!T.iridescenceThicknessMap,ce=pt&&!!T.sheenColorMap,jt=pt&&!!T.sheenRoughnessMap,_e=!!T.specularMap,ue=!!T.specularColorMap,Ee=!!T.specularIntensityMap,$=te&&!!T.transmissionMap,kt=te&&!!T.thicknessMap,ht=!!T.gradientMap,_t=!!T.alphaMap,qt=T.alphaTest>0,Yt=!!T.alphaHash,pe=!!T.extensions;let He=Pi;T.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(He=s.toneMapping);const Qe={shaderID:z,shaderType:T.type,shaderName:T.name,vertexShader:mt,fragmentShader:tt,defines:T.defines,customVertexShaderID:ut,customFragmentShaderID:bt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:ie,instancingColor:ie&&B.instanceColor!==null,instancingMorph:ie&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Vs,alphaToCoverage:!!T.alphaToCoverage,map:me,matcap:wt,envMap:Mt,envMapMode:Mt&&F.mapping,envMapCubeUVHeight:U,aoMap:O,lightMap:Jt,bumpMap:Et,normalMap:$t,displacementMap:f&&Lt,emissiveMap:re,normalMapObjectSpace:$t&&T.normalMapType===tu,normalMapTangentSpace:$t&&T.normalMapType===Nl,metalnessMap:zt,roughnessMap:N,anisotropy:R,anisotropyMap:Bt,clearcoat:ot,clearcoatMap:Wt,clearcoatNormalMap:de,clearcoatRoughnessMap:At,dispersion:ft,iridescence:St,iridescenceMap:Qt,iridescenceThicknessMap:le,sheen:pt,sheenColorMap:ce,sheenRoughnessMap:jt,specularMap:_e,specularColorMap:ue,specularIntensityMap:Ee,transmission:te,transmissionMap:$,thicknessMap:kt,gradientMap:ht,opaque:T.transparent===!1&&T.blending===Us&&T.alphaToCoverage===!1,alphaMap:_t,alphaTest:qt,alphaHash:Yt,combine:T.combine,mapUv:me&&x(T.map.channel),aoMapUv:O&&x(T.aoMap.channel),lightMapUv:Jt&&x(T.lightMap.channel),bumpMapUv:Et&&x(T.bumpMap.channel),normalMapUv:$t&&x(T.normalMap.channel),displacementMapUv:Lt&&x(T.displacementMap.channel),emissiveMapUv:re&&x(T.emissiveMap.channel),metalnessMapUv:zt&&x(T.metalnessMap.channel),roughnessMapUv:N&&x(T.roughnessMap.channel),anisotropyMapUv:Bt&&x(T.anisotropyMap.channel),clearcoatMapUv:Wt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(T.sheenRoughnessMap.channel),specularMapUv:_e&&x(T.specularMap.channel),specularColorMapUv:ue&&x(T.specularColorMap.channel),specularIntensityMapUv:Ee&&x(T.specularIntensityMap.channel),transmissionMapUv:$&&x(T.transmissionMap.channel),thicknessMapUv:kt&&x(T.thicknessMap.channel),alphaMapUv:_t&&x(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($t||R),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(me||_t),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,decodeVideoTexture:me&&T.map.isVideoTexture===!0&&Le.getTransfer(T.map.colorSpace)===Fe,decodeVideoTextureEmissive:re&&T.emissiveMap.isVideoTexture===!0&&Le.getTransfer(T.emissiveMap.colorSpace)===Fe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Dn,flipSided:T.side===bn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:pe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&T.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)w.push(L),w.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(S(w,T),_(w,T),w.push(s.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function _(T,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),T.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),T.push(r.mask)}function m(T){const w=v[T.type];let L;if(w){const D=Zn[w];L=Qn.clone(D.uniforms)}else L=T.uniforms;return L}function y(T,w){let L;for(let D=0,B=h.length;D<B;D++){const W=h[D];if(W.cacheKey===w){L=W,++L.usedTimes;break}}return L===void 0&&(L=new B1(s,w,T,o),h.push(L)),L}function M(T){if(--T.usedTimes===0){const w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function b(T){l.remove(T)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:m,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:h,dispose:A}}function V1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,l){s.get(a)[r]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function W1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function t0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function e0(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,v,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function r(u,f,d,v,x,g){const p=a(u,f,d,v,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,v,x,g){const p=a(u,f,d,v,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||W1),n.length>1&&n.sort(f||t0),i.length>1&&i.sort(f||t0)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:r,unshift:l,finish:h,sort:c}}function X1(){let s=new WeakMap;function t(n,i){const o=s.get(n);let a;return o===void 0?(a=new e0,s.set(n,[a])):i>=o.length?(a=new e0,o.push(a)):a=o[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function q1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Dt};break;case"SpotLight":e={position:new G,direction:new G,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Y1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Z1=0;function $1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J1(s){const t=new q1,e=Y1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const i=new G,o=new Oe,a=new Oe;function r(c){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,v=0,x=0,g=0,p=0,S=0,_=0,m=0,y=0,M=0,b=0;c.sort($1);for(let T=0,w=c.length;T<w;T++){const L=c[T],D=L.color,B=L.intensity,W=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*B,u+=D.g*B,f+=D.b*B;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],B);b++}else if(L.isDirectionalLight){const H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,U=e.get(L);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=L.shadow.matrix,S++}n.directional[d]=H,d++}else if(L.isSpotLight){const H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(D).multiplyScalar(B),H.distance=W,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[x]=H;const F=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,F.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[x]=F.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=V,m++}x++}else if(L.isRectAreaLight){const H=t.get(L);H.color.copy(D).multiplyScalar(B),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=H,g++}else if(L.isPointLight){const H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const F=L.shadow,U=e.get(L);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,U.shadowCameraNear=F.camera.near,U.shadowCameraFar=F.camera.far,n.pointShadow[v]=U,n.pointShadowMap[v]=V,n.pointShadowMatrix[v]=L.shadow.matrix,_++}n.point[v]=H,v++}else if(L.isHemisphereLight){const H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(B),H.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=H,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==v||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==_||A.numSpotShadows!==m||A.numSpotMaps!==y||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=m+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=b,A.directionalLength=d,A.pointLength=v,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=_,A.numSpotShadows=m,A.numSpotMaps=y,A.numLightProbes=b,n.version=Z1++)}function l(c,h){let u=0,f=0,d=0,v=0,x=0;const g=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const _=c[p];if(_.isDirectionalLight){const m=n.directional[u];m.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(i),m.direction.transformDirection(g),u++}else if(_.isSpotLight){const m=n.spot[d];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(i),m.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const m=n.rectArea[v];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(g),a.identity(),o.copy(_.matrixWorld),o.premultiply(g),a.extractRotation(o),m.halfWidth.set(_.width*.5,0,0),m.halfHeight.set(0,_.height*.5,0),m.halfWidth.applyMatrix4(a),m.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const m=n.point[f];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const m=n.hemi[x];m.direction.setFromMatrixPosition(_.matrixWorld),m.direction.transformDirection(g),x++}}}return{setup:r,setupView:l,state:n}}function n0(s){const t=new J1(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function j1(s){let t=new WeakMap;function e(i,o=0){const a=t.get(i);let r;return a===void 0?(r=new n0(s),t.set(i,[r])):o>=a.length?(r=new n0(s),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tg(s,t,e){let n=new Bl;const i=new Z,o=new Z,a=new ke,r=new Sf({depthPacking:Qh}),l=new _f,c={},h=e.maxTextureSize,u={[Ii]:bn,[bn]:Ii,[Dn]:Dn},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:K1,fragmentShader:Q1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new dn;v.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ze(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S0;let p=this.type;this.render=function(M,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const T=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(pn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=p!==di&&this.type===di,W=p===di&&this.type!==di;for(let V=0,H=M.length;V<H;V++){const F=M[V],U=F.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const z=U.getFrameExtents();if(i.multiply(z),o.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/z.x),i.x=o.x*z.x,U.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/z.y),i.y=o.y*z.y,U.mapSize.y=o.y)),U.map===null||B===!0||W===!0){const nt=this.type!==di?{minFilter:wn,magFilter:wn}:{};U.map!==null&&U.map.dispose(),U.map=new Un(i.x,i.y,nt),U.map.texture.name=F.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const Q=U.getViewportCount();for(let nt=0;nt<Q;nt++){const rt=U.getViewport(nt);a.set(o.x*rt.x,o.y*rt.y,o.x*rt.z,o.y*rt.w),D.viewport(a),U.updateMatrices(F,nt),n=U.getFrustum(),m(b,A,U.camera,F,this.type)}U.isPointLightShadow!==!0&&this.type===di&&S(U,A),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,w,L)};function S(M,b){const A=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Un(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(b,null,A,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(b,null,A,d,x,null)}function _(M,b,A,T){let w=null;const L=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)w=L;else if(w=A.isPointLight===!0?l:r,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const D=w.uuid,B=b.uuid;let W=c[D];W===void 0&&(W={},c[D]=W);let V=W[B];V===void 0&&(V=w.clone(),W[B]=V,b.addEventListener("dispose",y)),w=V}if(w.visible=b.visible,w.wireframe=b.wireframe,T===di?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:u[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=s.properties.get(w);D.light=A}return w}function m(M,b,A,T,w){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===di)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const B=t.update(M),W=M.material;if(Array.isArray(W)){const V=B.groups;for(let H=0,F=V.length;H<F;H++){const U=V[H],z=W[U.materialIndex];if(z&&z.visible){const Q=_(M,z,T,w);M.onBeforeShadow(s,M,b,A,B,Q,U),s.renderBufferDirect(A,null,B,Q,M,U),M.onAfterShadow(s,M,b,A,B,Q,U)}}}else if(W.visible){const V=_(M,W,T,w);M.onBeforeShadow(s,M,b,A,B,V,null),s.renderBufferDirect(A,null,B,V,M,null),M.onAfterShadow(s,M,b,A,B,V,null)}}const D=M.children;for(let B=0,W=D.length;B<W;B++)m(D[B],b,A,T,w)}function y(M){M.target.removeEventListener("dispose",y);for(const A in c){const T=c[A],w=M.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const eg={[Lr]:Ir,[Dr]:Fr,[Ur]:Or,[Hs]:Nr,[Ir]:Lr,[Fr]:Dr,[Or]:Ur,[Nr]:Hs};function ng(s,t){function e(){let $=!1;const kt=new ke;let ht=null;const _t=new ke(0,0,0,0);return{setMask:function(qt){ht!==qt&&!$&&(s.colorMask(qt,qt,qt,qt),ht=qt)},setLocked:function(qt){$=qt},setClear:function(qt,Yt,pe,He,Qe){Qe===!0&&(qt*=He,Yt*=He,pe*=He),kt.set(qt,Yt,pe,He),_t.equals(kt)===!1&&(s.clearColor(qt,Yt,pe,He),_t.copy(kt))},reset:function(){$=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let $=!1,kt=!1,ht=null,_t=null,qt=null;return{setReversed:function(Yt){if(kt!==Yt){const pe=t.get("EXT_clip_control");kt?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT);const He=qt;qt=null,this.setClear(He)}kt=Yt},getReversed:function(){return kt},setTest:function(Yt){Yt?vt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(Yt){ht!==Yt&&!$&&(s.depthMask(Yt),ht=Yt)},setFunc:function(Yt){if(kt&&(Yt=eg[Yt]),_t!==Yt){switch(Yt){case Lr:s.depthFunc(s.NEVER);break;case Ir:s.depthFunc(s.ALWAYS);break;case Dr:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case Ur:s.depthFunc(s.EQUAL);break;case Nr:s.depthFunc(s.GEQUAL);break;case Fr:s.depthFunc(s.GREATER);break;case Or:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Yt}},setLocked:function(Yt){$=Yt},setClear:function(Yt){qt!==Yt&&(kt&&(Yt=1-Yt),s.clearDepth(Yt),qt=Yt)},reset:function(){$=!1,ht=null,_t=null,qt=null,kt=!1}}}function i(){let $=!1,kt=null,ht=null,_t=null,qt=null,Yt=null,pe=null,He=null,Qe=null;return{setTest:function(Ce){$||(Ce?vt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Ce){kt!==Ce&&!$&&(s.stencilMask(Ce),kt=Ce)},setFunc:function(Ce,fe,Ht){(ht!==Ce||_t!==fe||qt!==Ht)&&(s.stencilFunc(Ce,fe,Ht),ht=Ce,_t=fe,qt=Ht)},setOp:function(Ce,fe,Ht){(Yt!==Ce||pe!==fe||He!==Ht)&&(s.stencilOp(Ce,fe,Ht),Yt=Ce,pe=fe,He=Ht)},setLocked:function(Ce){$=Ce},setClear:function(Ce){Qe!==Ce&&(s.clearStencil(Ce),Qe=Ce)},reset:function(){$=!1,kt=null,ht=null,_t=null,qt=null,Yt=null,pe=null,He=null,Qe=null}}}const o=new e,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],v=null,x=!1,g=null,p=null,S=null,_=null,m=null,y=null,M=null,b=new Dt(0,0,0),A=0,T=!1,w=null,L=null,D=null,B=null,W=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,F=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=F>=2);let z=null,Q={};const nt=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),mt=new ke().fromArray(nt),tt=new ke().fromArray(rt);function ut($,kt,ht,_t){const qt=new Uint8Array(4),Yt=s.createTexture();s.bindTexture($,Yt),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pe=0;pe<ht;pe++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(kt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,qt):s.texImage2D(kt+pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,qt);return Yt}const bt={};bt[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),vt(s.DEPTH_TEST),a.setFunc(Hs),Et(!1),$t(Ql),vt(s.CULL_FACE),O(pn);function vt($){h[$]!==!0&&(s.enable($),h[$]=!0)}function Nt($){h[$]!==!1&&(s.disable($),h[$]=!1)}function ie($,kt){return u[$]!==kt?(s.bindFramebuffer($,kt),u[$]=kt,$===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=kt),$===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=kt),!0):!1}function Gt($,kt){let ht=d,_t=!1;if($){ht=f.get(kt),ht===void 0&&(ht=[],f.set(kt,ht));const qt=$.textures;if(ht.length!==qt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Yt=0,pe=qt.length;Yt<pe;Yt++)ht[Yt]=s.COLOR_ATTACHMENT0+Yt;ht.length=qt.length,_t=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,_t=!0);_t&&s.drawBuffers(ht)}function me($){return v!==$?(s.useProgram($),v=$,!0):!1}const wt={[Wn]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};wt[Oh]=s.MIN,wt[Bh]=s.MAX;const Mt={[mo]:s.ZERO,[kh]:s.ONE,[Hh]:s.SRC_COLOR,[Ar]:s.SRC_ALPHA,[Wh]:s.SRC_ALPHA_SATURATE,[Pr]:s.DST_COLOR,[Rr]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[Cr]:s.ONE_MINUS_SRC_ALPHA,[Vh]:s.ONE_MINUS_DST_COLOR,[zh]:s.ONE_MINUS_DST_ALPHA,[Xh]:s.CONSTANT_COLOR,[qh]:s.ONE_MINUS_CONSTANT_COLOR,[Yh]:s.CONSTANT_ALPHA,[Zh]:s.ONE_MINUS_CONSTANT_ALPHA};function O($,kt,ht,_t,qt,Yt,pe,He,Qe,Ce){if($===pn){x===!0&&(Nt(s.BLEND),x=!1);return}if(x===!1&&(vt(s.BLEND),x=!0),$!==M0){if($!==g||Ce!==T){if((p!==Wn||m!==Wn)&&(s.blendEquation(s.FUNC_ADD),p=Wn,m=Wn),Ce)switch($){case Us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wo:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ec:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ec:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}S=null,_=null,y=null,M=null,b.set(0,0,0),A=0,g=$,T=Ce}return}qt=qt||kt,Yt=Yt||ht,pe=pe||_t,(kt!==p||qt!==m)&&(s.blendEquationSeparate(wt[kt],wt[qt]),p=kt,m=qt),(ht!==S||_t!==_||Yt!==y||pe!==M)&&(s.blendFuncSeparate(Mt[ht],Mt[_t],Mt[Yt],Mt[pe]),S=ht,_=_t,y=Yt,M=pe),(He.equals(b)===!1||Qe!==A)&&(s.blendColor(He.r,He.g,He.b,Qe),b.copy(He),A=Qe),g=$,T=!1}function Jt($,kt){$.side===Dn?Nt(s.CULL_FACE):vt(s.CULL_FACE);let ht=$.side===bn;kt&&(ht=!ht),Et(ht),$.blending===Us&&$.transparent===!1?O(pn):O($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),o.setMask($.colorWrite);const _t=$.stencilWrite;r.setTest(_t),_t&&(r.setMask($.stencilWriteMask),r.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),r.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),re($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et($){w!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),w=$)}function $t($){$!==Dh?(vt(s.CULL_FACE),$!==L&&($===Ql?s.cullFace(s.BACK):$===Uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),L=$}function Lt($){$!==D&&(H&&s.lineWidth($),D=$)}function re($,kt,ht){$?(vt(s.POLYGON_OFFSET_FILL),(B!==kt||W!==ht)&&(s.polygonOffset(kt,ht),B=kt,W=ht)):Nt(s.POLYGON_OFFSET_FILL)}function zt($){$?vt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function N($){$===void 0&&($=s.TEXTURE0+V-1),z!==$&&(s.activeTexture($),z=$)}function R($,kt,ht){ht===void 0&&(z===null?ht=s.TEXTURE0+V-1:ht=z);let _t=Q[ht];_t===void 0&&(_t={type:void 0,texture:void 0},Q[ht]=_t),(_t.type!==$||_t.texture!==kt)&&(z!==ht&&(s.activeTexture(ht),z=ht),s.bindTexture($,kt||bt[$]),_t.type=$,_t.texture=kt)}function ot(){const $=Q[z];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ft(){try{s.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{s.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pt(){try{s.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function te(){try{s.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{s.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{s.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qt(){try{s.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function le(){try{s.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ce($){mt.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),mt.copy($))}function jt($){tt.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),tt.copy($))}function _e($,kt){let ht=c.get(kt);ht===void 0&&(ht=new WeakMap,c.set(kt,ht));let _t=ht.get($);_t===void 0&&(_t=s.getUniformBlockIndex(kt,$.name),ht.set($,_t))}function ue($,kt){const _t=c.get(kt).get($);l.get(kt)!==_t&&(s.uniformBlockBinding(kt,_t,$.__bindingPointIndex),l.set(kt,_t))}function Ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,Q={},u={},f=new WeakMap,d=[],v=null,x=!1,g=null,p=null,S=null,_=null,m=null,y=null,M=null,b=new Dt(0,0,0),A=0,T=!1,w=null,L=null,D=null,B=null,W=null,mt.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:vt,disable:Nt,bindFramebuffer:ie,drawBuffers:Gt,useProgram:me,setBlending:O,setMaterial:Jt,setFlipSided:Et,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:re,setScissorTest:zt,activeTexture:N,bindTexture:R,unbindTexture:ot,compressedTexImage2D:ft,compressedTexImage3D:St,texImage2D:Qt,texImage3D:le,updateUBOMapping:_e,uniformBlockBinding:ue,texStorage2D:de,texStorage3D:At,texSubImage2D:pt,texSubImage3D:te,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:ce,viewport:jt,reset:Ee}}function ig(s,t,e,n,i,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Z,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,R){return d?new OffscreenCanvas(N,R):Ea("canvas")}function x(N,R,ot){let ft=1;const St=zt(N);if((St.width>ot||St.height>ot)&&(ft=ot/Math.max(St.width,St.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pt=Math.floor(ft*St.width),te=Math.floor(ft*St.height);u===void 0&&(u=v(pt,te));const Bt=R?v(pt,te):u;return Bt.width=pt,Bt.height=te,Bt.getContext("2d").drawImage(N,0,0,pt,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+pt+"x"+te+")."),Bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(N,R,ot,ft,St=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pt=R;if(R===s.RED&&(ot===s.FLOAT&&(pt=s.R32F),ot===s.HALF_FLOAT&&(pt=s.R16F),ot===s.UNSIGNED_BYTE&&(pt=s.R8)),R===s.RED_INTEGER&&(ot===s.UNSIGNED_BYTE&&(pt=s.R8UI),ot===s.UNSIGNED_SHORT&&(pt=s.R16UI),ot===s.UNSIGNED_INT&&(pt=s.R32UI),ot===s.BYTE&&(pt=s.R8I),ot===s.SHORT&&(pt=s.R16I),ot===s.INT&&(pt=s.R32I)),R===s.RG&&(ot===s.FLOAT&&(pt=s.RG32F),ot===s.HALF_FLOAT&&(pt=s.RG16F),ot===s.UNSIGNED_BYTE&&(pt=s.RG8)),R===s.RG_INTEGER&&(ot===s.UNSIGNED_BYTE&&(pt=s.RG8UI),ot===s.UNSIGNED_SHORT&&(pt=s.RG16UI),ot===s.UNSIGNED_INT&&(pt=s.RG32UI),ot===s.BYTE&&(pt=s.RG8I),ot===s.SHORT&&(pt=s.RG16I),ot===s.INT&&(pt=s.RG32I)),R===s.RGB_INTEGER&&(ot===s.UNSIGNED_BYTE&&(pt=s.RGB8UI),ot===s.UNSIGNED_SHORT&&(pt=s.RGB16UI),ot===s.UNSIGNED_INT&&(pt=s.RGB32UI),ot===s.BYTE&&(pt=s.RGB8I),ot===s.SHORT&&(pt=s.RGB16I),ot===s.INT&&(pt=s.RGB32I)),R===s.RGBA_INTEGER&&(ot===s.UNSIGNED_BYTE&&(pt=s.RGBA8UI),ot===s.UNSIGNED_SHORT&&(pt=s.RGBA16UI),ot===s.UNSIGNED_INT&&(pt=s.RGBA32UI),ot===s.BYTE&&(pt=s.RGBA8I),ot===s.SHORT&&(pt=s.RGBA16I),ot===s.INT&&(pt=s.RGBA32I)),R===s.RGB&&ot===s.UNSIGNED_INT_5_9_9_9_REV&&(pt=s.RGB9_E5),R===s.RGBA){const te=St?ba:Le.getTransfer(ft);ot===s.FLOAT&&(pt=s.RGBA32F),ot===s.HALF_FLOAT&&(pt=s.RGBA16F),ot===s.UNSIGNED_BYTE&&(pt=te===Fe?s.SRGB8_ALPHA8:s.RGBA8),ot===s.UNSIGNED_SHORT_4_4_4_4&&(pt=s.RGBA4),ot===s.UNSIGNED_SHORT_5_5_5_1&&(pt=s.RGB5_A1)}return(pt===s.R16F||pt===s.R32F||pt===s.RG16F||pt===s.RG32F||pt===s.RGBA16F||pt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function m(N,R){let ot;return N?R===null||R===is||R===ss?ot=s.DEPTH24_STENCIL8:R===mi?ot=s.DEPTH32F_STENCIL8:R===To&&(ot=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===is||R===ss?ot=s.DEPTH_COMPONENT24:R===mi?ot=s.DEPTH_COMPONENT32F:R===To&&(ot=s.DEPTH_COMPONENT16),ot}function y(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==wn&&N.minFilter!==ti?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function M(N){const R=N.target;R.removeEventListener("dispose",M),A(R),R.isVideoTexture&&h.delete(R)}function b(N){const R=N.target;R.removeEventListener("dispose",b),w(R)}function A(N){const R=n.get(N);if(R.__webglInit===void 0)return;const ot=N.source,ft=f.get(ot);if(ft){const St=ft[R.__cacheKey];St.usedTimes--,St.usedTimes===0&&T(N),Object.keys(ft).length===0&&f.delete(ot)}n.remove(N)}function T(N){const R=n.get(N);s.deleteTexture(R.__webglTexture);const ot=N.source,ft=f.get(ot);delete ft[R.__cacheKey],a.memory.textures--}function w(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(R.__webglFramebuffer[ft]))for(let St=0;St<R.__webglFramebuffer[ft].length;St++)s.deleteFramebuffer(R.__webglFramebuffer[ft][St]);else s.deleteFramebuffer(R.__webglFramebuffer[ft]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ft])}else{if(Array.isArray(R.__webglFramebuffer))for(let ft=0;ft<R.__webglFramebuffer.length;ft++)s.deleteFramebuffer(R.__webglFramebuffer[ft]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ft=0;ft<R.__webglColorRenderbuffer.length;ft++)R.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ft]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=N.textures;for(let ft=0,St=ot.length;ft<St;ft++){const pt=n.get(ot[ft]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(ot[ft])}n.remove(N)}let L=0;function D(){L=0}function B(){const N=L;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),L+=1,N}function W(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function V(N,R){const ot=n.get(N);if(N.isVideoTexture&&Lt(N),N.isRenderTargetTexture===!1&&N.version>0&&ot.__version!==N.version){const ft=N.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(ot,N,R);return}}e.bindTexture(s.TEXTURE_2D,ot.__webglTexture,s.TEXTURE0+R)}function H(N,R){const ot=n.get(N);if(N.version>0&&ot.__version!==N.version){tt(ot,N,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,ot.__webglTexture,s.TEXTURE0+R)}function F(N,R){const ot=n.get(N);if(N.version>0&&ot.__version!==N.version){tt(ot,N,R);return}e.bindTexture(s.TEXTURE_3D,ot.__webglTexture,s.TEXTURE0+R)}function U(N,R){const ot=n.get(N);if(N.version>0&&ot.__version!==N.version){ut(ot,N,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture,s.TEXTURE0+R)}const z={[ln]:s.REPEAT,[ji]:s.CLAMP_TO_EDGE,[Hr]:s.MIRRORED_REPEAT},Q={[wn]:s.NEAREST,[jh]:s.NEAREST_MIPMAP_NEAREST,[Fo]:s.NEAREST_MIPMAP_LINEAR,[ti]:s.LINEAR,[Va]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},nt={[eu]:s.NEVER,[ru]:s.ALWAYS,[nu]:s.LESS,[H0]:s.LEQUAL,[iu]:s.EQUAL,[au]:s.GEQUAL,[su]:s.GREATER,[ou]:s.NOTEQUAL};function rt(N,R){if(R.type===mi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ti||R.magFilter===Va||R.magFilter===Fo||R.magFilter===Ki||R.minFilter===ti||R.minFilter===Va||R.minFilter===Fo||R.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,z[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,z[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,z[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Q[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Q[R.minFilter]),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,nt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wn||R.minFilter!==Fo&&R.minFilter!==Ki||R.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function mt(N,R){let ot=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",M));const ft=R.source;let St=f.get(ft);St===void 0&&(St={},f.set(ft,St));const pt=W(R);if(pt!==N.__cacheKey){St[pt]===void 0&&(St[pt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),St[pt].usedTimes++;const te=St[N.__cacheKey];te!==void 0&&(St[N.__cacheKey].usedTimes--,te.usedTimes===0&&T(R)),N.__cacheKey=pt,N.__webglTexture=St[pt].texture}return ot}function tt(N,R,ot){let ft=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=s.TEXTURE_3D);const St=mt(N,R),pt=R.source;e.bindTexture(ft,N.__webglTexture,s.TEXTURE0+ot);const te=n.get(pt);if(pt.version!==te.__version||St===!0){e.activeTexture(s.TEXTURE0+ot);const Bt=Le.getPrimaries(Le.workingColorSpace),Wt=R.colorSpace===Ci?null:Le.getPrimaries(R.colorSpace),de=R.colorSpace===Ci||Bt===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let At=x(R.image,!1,i.maxTextureSize);At=re(R,At);const Qt=o.convert(R.format,R.colorSpace),le=o.convert(R.type);let ce=_(R.internalFormat,Qt,le,R.colorSpace,R.isVideoTexture);rt(ft,R);let jt;const _e=R.mipmaps,ue=R.isVideoTexture!==!0,Ee=te.__version===void 0||St===!0,$=pt.dataReady,kt=y(R,At);if(R.isDepthTexture)ce=m(R.format===os,R.type),Ee&&(ue?e.texStorage2D(s.TEXTURE_2D,1,ce,At.width,At.height):e.texImage2D(s.TEXTURE_2D,0,ce,At.width,At.height,0,Qt,le,null));else if(R.isDataTexture)if(_e.length>0){ue&&Ee&&e.texStorage2D(s.TEXTURE_2D,kt,ce,_e[0].width,_e[0].height);for(let ht=0,_t=_e.length;ht<_t;ht++)jt=_e[ht],ue?$&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,jt.width,jt.height,Qt,le,jt.data):e.texImage2D(s.TEXTURE_2D,ht,ce,jt.width,jt.height,0,Qt,le,jt.data);R.generateMipmaps=!1}else ue?(Ee&&e.texStorage2D(s.TEXTURE_2D,kt,ce,At.width,At.height),$&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At.width,At.height,Qt,le,At.data)):e.texImage2D(s.TEXTURE_2D,0,ce,At.width,At.height,0,Qt,le,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ue&&Ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,ce,_e[0].width,_e[0].height,At.depth);for(let ht=0,_t=_e.length;ht<_t;ht++)if(jt=_e[ht],R.format!==Fn)if(Qt!==null)if(ue){if($)if(R.layerUpdates.size>0){const qt=Dc(jt.width,jt.height,R.format,R.type);for(const Yt of R.layerUpdates){const pe=jt.data.subarray(Yt*qt/jt.data.BYTES_PER_ELEMENT,(Yt+1)*qt/jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Yt,jt.width,jt.height,1,Qt,pe)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,jt.width,jt.height,At.depth,Qt,jt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,ce,jt.width,jt.height,At.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?$&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,jt.width,jt.height,At.depth,Qt,le,jt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,ce,jt.width,jt.height,At.depth,0,Qt,le,jt.data)}else{ue&&Ee&&e.texStorage2D(s.TEXTURE_2D,kt,ce,_e[0].width,_e[0].height);for(let ht=0,_t=_e.length;ht<_t;ht++)jt=_e[ht],R.format!==Fn?Qt!==null?ue?$&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,jt.width,jt.height,Qt,jt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,ce,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?$&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,jt.width,jt.height,Qt,le,jt.data):e.texImage2D(s.TEXTURE_2D,ht,ce,jt.width,jt.height,0,Qt,le,jt.data)}else if(R.isDataArrayTexture)if(ue){if(Ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,ce,At.width,At.height,At.depth),$)if(R.layerUpdates.size>0){const ht=Dc(At.width,At.height,R.format,R.type);for(const _t of R.layerUpdates){const qt=At.data.subarray(_t*ht/At.data.BYTES_PER_ELEMENT,(_t+1)*ht/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,Qt,le,qt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Qt,le,At.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,At.width,At.height,At.depth,0,Qt,le,At.data);else if(R.isData3DTexture)ue?(Ee&&e.texStorage3D(s.TEXTURE_3D,kt,ce,At.width,At.height,At.depth),$&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Qt,le,At.data)):e.texImage3D(s.TEXTURE_3D,0,ce,At.width,At.height,At.depth,0,Qt,le,At.data);else if(R.isFramebufferTexture){if(Ee)if(ue)e.texStorage2D(s.TEXTURE_2D,kt,ce,At.width,At.height);else{let ht=At.width,_t=At.height;for(let qt=0;qt<kt;qt++)e.texImage2D(s.TEXTURE_2D,qt,ce,ht,_t,0,Qt,le,null),ht>>=1,_t>>=1}}else if(_e.length>0){if(ue&&Ee){const ht=zt(_e[0]);e.texStorage2D(s.TEXTURE_2D,kt,ce,ht.width,ht.height)}for(let ht=0,_t=_e.length;ht<_t;ht++)jt=_e[ht],ue?$&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,Qt,le,jt):e.texImage2D(s.TEXTURE_2D,ht,ce,Qt,le,jt);R.generateMipmaps=!1}else if(ue){if(Ee){const ht=zt(At);e.texStorage2D(s.TEXTURE_2D,kt,ce,ht.width,ht.height)}$&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Qt,le,At)}else e.texImage2D(s.TEXTURE_2D,0,ce,Qt,le,At);g(R)&&p(ft),te.__version=pt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ut(N,R,ot){if(R.image.length!==6)return;const ft=mt(N,R),St=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+ot);const pt=n.get(St);if(St.version!==pt.__version||ft===!0){e.activeTexture(s.TEXTURE0+ot);const te=Le.getPrimaries(Le.workingColorSpace),Bt=R.colorSpace===Ci?null:Le.getPrimaries(R.colorSpace),Wt=R.colorSpace===Ci||te===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const de=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,Qt=[];for(let _t=0;_t<6;_t++)!de&&!At?Qt[_t]=x(R.image[_t],!0,i.maxCubemapSize):Qt[_t]=At?R.image[_t].image:R.image[_t],Qt[_t]=re(R,Qt[_t]);const le=Qt[0],ce=o.convert(R.format,R.colorSpace),jt=o.convert(R.type),_e=_(R.internalFormat,ce,jt,R.colorSpace),ue=R.isVideoTexture!==!0,Ee=pt.__version===void 0||ft===!0,$=St.dataReady;let kt=y(R,le);rt(s.TEXTURE_CUBE_MAP,R);let ht;if(de){ue&&Ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,_e,le.width,le.height);for(let _t=0;_t<6;_t++){ht=Qt[_t].mipmaps;for(let qt=0;qt<ht.length;qt++){const Yt=ht[qt];R.format!==Fn?ce!==null?ue?$&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Yt.width,Yt.height,ce,Yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,_e,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?$&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Yt.width,Yt.height,ce,jt,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,_e,Yt.width,Yt.height,0,ce,jt,Yt.data)}}}else{if(ht=R.mipmaps,ue&&Ee){ht.length>0&&kt++;const _t=zt(Qt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,_e,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){ue?$&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Qt[_t].width,Qt[_t].height,ce,jt,Qt[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,_e,Qt[_t].width,Qt[_t].height,0,ce,jt,Qt[_t].data);for(let qt=0;qt<ht.length;qt++){const pe=ht[qt].image[_t].image;ue?$&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,pe.width,pe.height,ce,jt,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,_e,pe.width,pe.height,0,ce,jt,pe.data)}}else{ue?$&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ce,jt,Qt[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,_e,ce,jt,Qt[_t]);for(let qt=0;qt<ht.length;qt++){const Yt=ht[qt];ue?$&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,ce,jt,Yt.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,_e,ce,jt,Yt.image[_t])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),pt.__version=St.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function bt(N,R,ot,ft,St,pt){const te=o.convert(ot.format,ot.colorSpace),Bt=o.convert(ot.type),Wt=_(ot.internalFormat,te,Bt,ot.colorSpace),de=n.get(R),At=n.get(ot);if(At.__renderTarget=R,!de.__hasExternalTextures){const Qt=Math.max(1,R.width>>pt),le=Math.max(1,R.height>>pt);St===s.TEXTURE_3D||St===s.TEXTURE_2D_ARRAY?e.texImage3D(St,pt,Wt,Qt,le,R.depth,0,te,Bt,null):e.texImage2D(St,pt,Wt,Qt,le,0,te,Bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),$t(R)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,St,At.__webglTexture,0,Et(R)):(St===s.TEXTURE_2D||St>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,St,At.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(N,R,ot){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer){const ft=R.depthTexture,St=ft&&ft.isDepthTexture?ft.type:null,pt=m(R.stencilBuffer,St),te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=Et(R);$t(R)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt,pt,R.width,R.height):ot?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,pt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,N)}else{const ft=R.textures;for(let St=0;St<ft.length;St++){const pt=ft[St],te=o.convert(pt.format,pt.colorSpace),Bt=o.convert(pt.type),Wt=_(pt.internalFormat,te,Bt,pt.colorSpace),de=Et(R);ot&&$t(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,Wt,R.width,R.height):$t(R)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,Wt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Wt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=n.get(R.depthTexture);ft.__renderTarget=R,(!ft.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),V(R.depthTexture,0);const St=ft.__webglTexture,pt=Et(R);if(R.depthTexture.format===Ns)$t(R)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,St,0,pt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,St,0);else if(R.depthTexture.format===os)$t(R)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,St,0,pt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function ie(N){const R=n.get(N),ot=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const ft=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){const St=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",St)};ft.addEventListener("dispose",St),R.__depthDisposeCallback=St}R.__boundDepthTexture=ft}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");Nt(R.__webglFramebuffer,N)}else if(ot){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=s.createRenderbuffer(),vt(R.__webglDepthbuffer[ft],N,!1);else{const St=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),vt(R.__webglDepthbuffer,N,!1);else{const ft=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(N,R,ot){const ft=n.get(N);R!==void 0&&bt(ft.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ot!==void 0&&ie(N)}function me(N){const R=N.texture,ot=n.get(N),ft=n.get(R);N.addEventListener("dispose",b);const St=N.textures,pt=N.isWebGLCubeRenderTarget===!0,te=St.length>1;if(te||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=R.version,a.memory.textures++),pt){ot.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[Bt]=[];for(let Wt=0;Wt<R.mipmaps.length;Wt++)ot.__webglFramebuffer[Bt][Wt]=s.createFramebuffer()}else ot.__webglFramebuffer[Bt]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Bt=0;Bt<R.mipmaps.length;Bt++)ot.__webglFramebuffer[Bt]=s.createFramebuffer()}else ot.__webglFramebuffer=s.createFramebuffer();if(te)for(let Bt=0,Wt=St.length;Bt<Wt;Bt++){const de=n.get(St[Bt]);de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&$t(N)===!1){ot.__webglMultisampledFramebuffer=s.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Bt=0;Bt<St.length;Bt++){const Wt=St[Bt];ot.__webglColorRenderbuffer[Bt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ot.__webglColorRenderbuffer[Bt]);const de=o.convert(Wt.format,Wt.colorSpace),At=o.convert(Wt.type),Qt=_(Wt.internalFormat,de,At,Wt.colorSpace,N.isXRRenderTarget===!0),le=Et(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Qt,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[Bt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(ot.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(ot.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),rt(s.TEXTURE_CUBE_MAP,R);for(let Bt=0;Bt<6;Bt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)bt(ot.__webglFramebuffer[Bt][Wt],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Wt);else bt(ot.__webglFramebuffer[Bt],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);g(R)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(te){for(let Bt=0,Wt=St.length;Bt<Wt;Bt++){const de=St[Bt],At=n.get(de);e.bindTexture(s.TEXTURE_2D,At.__webglTexture),rt(s.TEXTURE_2D,de),bt(ot.__webglFramebuffer,N,de,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,0),g(de)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Bt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Bt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Bt,ft.__webglTexture),rt(Bt,R),R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)bt(ot.__webglFramebuffer[Wt],N,R,s.COLOR_ATTACHMENT0,Bt,Wt);else bt(ot.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,Bt,0);g(R)&&p(Bt),e.unbindTexture()}N.depthBuffer&&ie(N)}function wt(N){const R=N.textures;for(let ot=0,ft=R.length;ot<ft;ot++){const St=R[ot];if(g(St)){const pt=S(N),te=n.get(St).__webglTexture;e.bindTexture(pt,te),p(pt),e.unbindTexture()}}}const Mt=[],O=[];function Jt(N){if(N.samples>0){if($t(N)===!1){const R=N.textures,ot=N.width,ft=N.height;let St=s.COLOR_BUFFER_BIT;const pt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=n.get(N),Bt=R.length>1;if(Bt)for(let Wt=0;Wt<R.length;Wt++)e.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Wt=0;Wt<R.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(St|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(St|=s.STENCIL_BUFFER_BIT)),Bt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,te.__webglColorRenderbuffer[Wt]);const de=n.get(R[Wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,ot,ft,0,0,ot,ft,St,s.NEAREST),l===!0&&(Mt.length=0,O.length=0,Mt.push(s.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Mt.push(pt),O.push(pt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Bt)for(let Wt=0;Wt<R.length;Wt++){e.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.RENDERBUFFER,te.__webglColorRenderbuffer[Wt]);const de=n.get(R[Wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.TEXTURE_2D,de,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const R=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Et(N){return Math.min(i.maxSamples,N.samples)}function $t(N){const R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(N){const R=a.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function re(N,R){const ot=N.colorSpace,ft=N.format,St=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ot!==Vs&&ot!==Ci&&(Le.getTransfer(ot)===Fe?(ft!==Fn||St!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),R}function zt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=F,this.setTextureCube=U,this.rebindTextures=Gt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=$t}function sg(s,t){function e(n,i=Ci){let o;const a=Le.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===I0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===P0)return s.BYTE;if(n===L0)return s.SHORT;if(n===To)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===is)return s.UNSIGNED_INT;if(n===mi)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===D0)return s.ALPHA;if(n===U0)return s.RGB;if(n===Fn)return s.RGBA;if(n===N0)return s.LUMINANCE;if(n===F0)return s.LUMINANCE_ALPHA;if(n===Ns)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===O0)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===B0)return s.RG;if(n===Dl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===ma||n===ga||n===va||n===xa)if(a===Fe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gr||n===zr||n===Vr||n===Wr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Gr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xr||n===qr||n===Yr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Xr||n===qr)return a===Fe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Yr)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zr||n===$r||n===Jr||n===jr||n===Kr||n===Qr||n===tl||n===el||n===nl||n===il||n===sl||n===ol||n===al||n===rl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Zr)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$r)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jr)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jr)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kr)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qr)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===ll||n===cl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Sa)return a===Fe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===k0||n===hl||n===ul||n===fl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Sa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new _n,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:og,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lg extends Ys{constructor(t,e){super();const n=this;let i=null,o=1,a=null,r="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null;const x=new rg,g=e.getContextAttributes();let p=null,S=null;const _=[],m=[],y=new Z;let M=null;const b=new Cn;b.viewport=new ke;const A=new Cn;A.viewport=new ke;const T=[b,A],w=new Cf;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ut=_[tt];return ut===void 0&&(ut=new ur,_[tt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(tt){let ut=_[tt];return ut===void 0&&(ut=new ur,_[tt]=ut),ut.getGripSpace()},this.getHand=function(tt){let ut=_[tt];return ut===void 0&&(ut=new ur,_[tt]=ut),ut.getHandSpace()};function B(tt){const ut=m.indexOf(tt.inputSource);if(ut===-1)return;const bt=_[ut];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,c||a),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",V);for(let tt=0;tt<_.length;tt++){const ut=m[tt];ut!==null&&(m[tt]=null,_[tt].disconnect(ut))}L=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,S=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",W),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,vt=null,Nt=null;g.depth&&(Nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=g.stencil?os:Ns,vt=g.stencil?ss:is);const ie={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(ie),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Un(f.textureWidth,f.textureHeight,{format:Fn,type:ei,depthTexture:new kl(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const bt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Un(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(tt){for(let ut=0;ut<tt.removed.length;ut++){const bt=tt.removed[ut],vt=m.indexOf(bt);vt>=0&&(m[vt]=null,_[vt].disconnect(bt))}for(let ut=0;ut<tt.added.length;ut++){const bt=tt.added[ut];let vt=m.indexOf(bt);if(vt===-1){for(let ie=0;ie<_.length;ie++)if(ie>=m.length){m.push(bt),vt=ie;break}else if(m[ie]===null){m[ie]=bt,vt=ie;break}if(vt===-1)break}const Nt=_[vt];Nt&&Nt.connect(bt)}}const H=new G,F=new G;function U(tt,ut,bt){H.setFromMatrixPosition(ut.matrixWorld),F.setFromMatrixPosition(bt.matrixWorld);const vt=H.distanceTo(F),Nt=ut.projectionMatrix.elements,ie=bt.projectionMatrix.elements,Gt=Nt[14]/(Nt[10]-1),me=Nt[14]/(Nt[10]+1),wt=(Nt[9]+1)/Nt[5],Mt=(Nt[9]-1)/Nt[5],O=(Nt[8]-1)/Nt[0],Jt=(ie[8]+1)/ie[0],Et=Gt*O,$t=Gt*Jt,Lt=vt/(-O+Jt),re=Lt*-O;if(ut.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(re),tt.translateZ(Lt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Nt[10]===-1)tt.projectionMatrix.copy(ut.projectionMatrix),tt.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const zt=Gt+Lt,N=me+Lt,R=Et-re,ot=$t+(vt-re),ft=wt*me/N*zt,St=Mt*me/N*zt;tt.projectionMatrix.makePerspective(R,ot,ft,St,zt,N),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function z(tt,ut){ut===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ut.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let ut=tt.near,bt=tt.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),w.near=A.near=b.near=ut,w.far=A.far=b.far=bt,(L!==w.near||D!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,D=w.far),b.layers.mask=tt.layers.mask|2,A.layers.mask=tt.layers.mask|4,w.layers.mask=b.layers.mask|A.layers.mask;const vt=tt.parent,Nt=w.cameras;z(w,vt);for(let ie=0;ie<Nt.length;ie++)z(Nt[ie],vt);Nt.length===2?U(w,b,A):w.projectionMatrix.copy(b.projectionMatrix),Q(tt,w,vt)};function Q(tt,ut,bt){bt===null?tt.matrix.copy(ut.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ut.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ut.projectionMatrix),tt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ta*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let nt=null;function rt(tt,ut){if(h=ut.getViewerPose(c||a),v=ut,h!==null){const bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let vt=!1;bt.length!==w.cameras.length&&(w.cameras.length=0,vt=!0);for(let Gt=0;Gt<bt.length;Gt++){const me=bt[Gt];let wt=null;if(d!==null)wt=d.getViewport(me);else{const O=u.getViewSubImage(f,me);wt=O.viewport,Gt===0&&(t.setRenderTargetTextures(S,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(S))}let Mt=T[Gt];Mt===void 0&&(Mt=new Cn,Mt.layers.enable(Gt),Mt.viewport=new ke,T[Gt]=Mt),Mt.matrix.fromArray(me.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(me.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(wt.x,wt.y,wt.width,wt.height),Gt===0&&(w.matrix.copy(Mt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),vt===!0&&w.cameras.push(Mt)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Gt=u.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,i.renderState)}}for(let bt=0;bt<_.length;bt++){const vt=m[bt],Nt=_[bt];vt!==null&&Nt!==void 0&&Nt.update(vt,ut,c||a)}nt&&nt(tt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),v=null}const mt=new rh;mt.setAnimationLoop(rt),this.setAnimationLoop=function(tt){nt=tt},this.dispose=function(){}}}const Wi=new ni,cg=new Oe;function hg(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Z0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,S,_,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),u(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,m)):p.isMeshMatcapMaterial?(o(g,p),v(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),x(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,S,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),_=S.envMap,m=S.envMapRotation;_&&(g.envMap.value=_,Wi.copy(m),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(Wi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ug(s,t,e,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){const m=_.program;n.uniformBlockBinding(S,m)}function c(S,_){let m=i[S.id];m===void 0&&(v(S),m=h(S),i[S.id]=m,S.addEventListener("dispose",g));const y=_.program;n.updateUBOMapping(S,y);const M=t.render.frame;o[S.id]!==M&&(f(S),o[S.id]=M)}function h(S){const _=u();S.__bindingPointIndex=_;const m=s.createBuffer(),y=S.__size,M=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,m),s.bufferData(s.UNIFORM_BUFFER,y,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,m),m}function u(){for(let S=0;S<r;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const _=i[S.id],m=S.uniforms,y=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,b=m.length;M<b;M++){const A=Array.isArray(m[M])?m[M]:[m[M]];for(let T=0,w=A.length;T<w;T++){const L=A[T];if(d(L,M,T,y)===!0){const D=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let V=0;V<B.length;V++){const H=B[V],F=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,D+W,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,W),W+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,_,m,y){const M=S.value,b=_+"_"+m;if(y[b]===void 0)return typeof M=="number"||typeof M=="boolean"?y[b]=M:y[b]=M.clone(),!0;{const A=y[b];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return y[b]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function v(S){const _=S.uniforms;let m=0;const y=16;for(let b=0,A=_.length;b<A;b++){const T=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,L=T.length;w<L;w++){const D=T[w],B=Array.isArray(D.value)?D.value:[D.value];for(let W=0,V=B.length;W<V;W++){const H=B[W],F=x(H),U=m%y,z=U%F.boundary,Q=U+z;m+=z,Q!==0&&y-Q<F.storage&&(m+=y-Q),D.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=m,m+=F.storage}}}const M=m%y;return M>0&&(m+=y-M),S.__size=m,S.__cache={},this}function x(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){const _=S.target;_.removeEventListener("dispose",g);const m=a.indexOf(_.__bindingPointIndex);a.splice(m,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete o[_.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},o={}}return{bind:l,update:c,dispose:p}}class fg{constructor(t={}){const{canvas:e=cu(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=Pi,this.toneMappingExposure=1;const m=this;let y=!1,M=0,b=0,A=null,T=-1,w=null;const L=new ke,D=new ke;let B=null;const W=new Dt(0);let V=0,H=e.width,F=e.height,U=1,z=null,Q=null;const nt=new ke(0,0,H,F),rt=new ke(0,0,H,F);let mt=!1;const tt=new Bl;let ut=!1,bt=!1;this.transmissionResolutionScale=1;const vt=new Oe,Nt=new Oe,ie=new G,Gt=new ke,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Mt(){return A===null?U:1}let O=n;function Jt(I,X){return e.getContext(I,X)}try{const I={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),O===null){const X="webgl2";if(O=Jt(X,I),O===null)throw Jt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Et,$t,Lt,re,zt,N,R,ot,ft,St,pt,te,Bt,Wt,de,At,Qt,le,ce,jt,_e,ue,Ee,$;function kt(){Et=new ym(O),Et.init(),ue=new sg(O,Et),$t=new mm(O,Et,t,ue),Lt=new ng(O,Et),$t.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),re=new Tm(O),zt=new V1,N=new ig(O,Et,Lt,zt,$t,ue,re),R=new vm(m),ot=new Mm(m),ft=new Lf(O),Ee=new dm(O,ft),St=new bm(O,ft,re,Ee),pt=new Am(O,St,ft,re),ce=new Em(O,$t,N),At=new gm(zt),te=new z1(m,R,ot,Et,$t,Ee,At),Bt=new hg(m,zt),Wt=new X1,de=new j1(Et),le=new fm(m,R,ot,Lt,pt,d,l),Qt=new tg(m,pt,$t),$=new ug(O,re,$t,Lt),jt=new pm(O,Et,re),_e=new wm(O,Et,re),re.programs=te.programs,m.capabilities=$t,m.extensions=Et,m.properties=zt,m.renderLists=Wt,m.shadowMap=Qt,m.state=Lt,m.info=re}kt();const ht=new lg(m,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=Et.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Et.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(H,F,!1))},this.getSize=function(I){return I.set(H,F)},this.setSize=function(I,X,at=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,F=X,e.width=Math.floor(I*U),e.height=Math.floor(X*U),at===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(H*U,F*U).floor()},this.setDrawingBufferSize=function(I,X,at){H=I,F=X,U=at,e.width=Math.floor(I*at),e.height=Math.floor(X*at),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(nt)},this.setViewport=function(I,X,at,lt){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,X,at,lt),Lt.viewport(L.copy(nt).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(rt)},this.setScissor=function(I,X,at,lt){I.isVector4?rt.set(I.x,I.y,I.z,I.w):rt.set(I,X,at,lt),Lt.scissor(D.copy(rt).multiplyScalar(U).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(I){Lt.setScissorTest(mt=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){Q=I},this.getClearColor=function(I){return I.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,at=!0){let lt=0;if(I){let it=!1;if(A!==null){const Rt=A.texture.format;it=Rt===Ul||Rt===Dl||Rt===Il}if(it){const Rt=A.texture.type,Xt=Rt===ei||Rt===is||Rt===To||Rt===ss||Rt===Pl||Rt===Ll,Kt=le.getClearColor(),se=le.getClearAlpha(),yt=Kt.r,P=Kt.g,C=Kt.b;Xt?(v[0]=yt,v[1]=P,v[2]=C,v[3]=se,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=yt,x[1]=P,x[2]=C,x[3]=se,O.clearBufferiv(O.COLOR,0,x))}else lt|=O.COLOR_BUFFER_BIT}X&&(lt|=O.DEPTH_BUFFER_BIT),at&&(lt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),le.dispose(),Wt.dispose(),de.dispose(),zt.dispose(),R.dispose(),ot.dispose(),pt.dispose(),Ee.dispose(),$.dispose(),te.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ye),ht.removeEventListener("sessionend",Ct),rn.stop()};function _t(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const I=re.autoReset,X=Qt.enabled,at=Qt.autoUpdate,lt=Qt.needsUpdate,it=Qt.type;kt(),re.autoReset=I,Qt.enabled=X,Qt.autoUpdate=at,Qt.needsUpdate=lt,Qt.type=it}function Yt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function pe(I){const X=I.target;X.removeEventListener("dispose",pe),He(X)}function He(I){Qe(I),zt.remove(I)}function Qe(I){const X=zt.get(I).programs;X!==void 0&&(X.forEach(function(at){te.releaseProgram(at)}),I.isShaderMaterial&&te.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,at,lt,it,Rt){X===null&&(X=me);const Xt=it.isMesh&&it.matrixWorld.determinant()<0,Kt=Fi(I,X,at,lt,it);Lt.setMaterial(lt,Xt);let se=at.index,yt=1;if(lt.wireframe===!0){if(se=St.getWireframeAttribute(at),se===void 0)return;yt=2}const P=at.drawRange,C=at.attributes.position;let E=P.start*yt,k=(P.start+P.count)*yt;Rt!==null&&(E=Math.max(E,Rt.start*yt),k=Math.min(k,(Rt.start+Rt.count)*yt)),se!==null?(E=Math.max(E,0),k=Math.min(k,se.count)):C!=null&&(E=Math.max(E,0),k=Math.min(k,C.count));const J=k-E;if(J<0||J===1/0)return;Ee.setup(it,lt,Kt,at,se);let q,ct=jt;if(se!==null&&(q=ft.get(se),ct=_e,ct.setIndex(q)),it.isMesh)lt.wireframe===!0?(Lt.setLineWidth(lt.wireframeLinewidth*Mt()),ct.setMode(O.LINES)):ct.setMode(O.TRIANGLES);else if(it.isLine){let st=lt.linewidth;st===void 0&&(st=1),Lt.setLineWidth(st*Mt()),it.isLineSegments?ct.setMode(O.LINES):it.isLineLoop?ct.setMode(O.LINE_LOOP):ct.setMode(O.LINE_STRIP)}else it.isPoints?ct.setMode(O.POINTS):it.isSprite&&ct.setMode(O.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))ct.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const st=it._multiDrawStarts,xt=it._multiDrawCounts,Tt=it._multiDrawCount,ee=se?ft.get(se).bytesPerElement:1,he=zt.get(lt).currentProgram.getUniforms();for(let Me=0;Me<Tt;Me++)he.setValue(O,"_gl_DrawID",Me),ct.render(st[Me]/ee,xt[Me])}else if(it.isInstancedMesh)ct.renderInstances(E,J,it.count);else if(at.isInstancedBufferGeometry){const st=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,xt=Math.min(at.instanceCount,st);ct.renderInstances(E,J,xt)}else ct.render(E,J)};function Ce(I,X,at){I.transparent===!0&&I.side===Dn&&I.forceSinglePass===!1?(I.side=bn,I.needsUpdate=!0,ai(I,X,at),I.side=Ii,I.needsUpdate=!0,ai(I,X,at),I.side=Dn):ai(I,X,at)}this.compile=function(I,X,at=null){at===null&&(at=I),p=de.get(at),p.init(X),_.push(p),at.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),I!==at&&I.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),p.setupLights();const lt=new Set;return I.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Rt=it.material;if(Rt)if(Array.isArray(Rt))for(let Xt=0;Xt<Rt.length;Xt++){const Kt=Rt[Xt];Ce(Kt,at,it),lt.add(Kt)}else Ce(Rt,at,it),lt.add(Rt)}),p=_.pop(),lt},this.compileAsync=function(I,X,at=null){const lt=this.compile(I,X,at);return new Promise(it=>{function Rt(){if(lt.forEach(function(Xt){zt.get(Xt).currentProgram.isReady()&&lt.delete(Xt)}),lt.size===0){it(I);return}setTimeout(Rt,10)}Et.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let fe=null;function Ht(I){fe&&fe(I)}function Ye(){rn.stop()}function Ct(){rn.start()}const rn=new rh;rn.setAnimationLoop(Ht),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(I){fe=I,ht.setAnimationLoop(I),I===null?rn.stop():rn.start()},ht.addEventListener("sessionstart",Ye),ht.addEventListener("sessionend",Ct),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(X),X=ht.getCamera()),I.isScene===!0&&I.onBeforeRender(m,I,X,A),p=de.get(I,_.length),p.init(X),_.push(p),Nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),tt.setFromProjectionMatrix(Nt),bt=this.localClippingEnabled,ut=At.init(this.clippingPlanes,bt),g=Wt.get(I,S.length),g.init(),S.push(g),ht.enabled===!0&&ht.isPresenting===!0){const Rt=m.xr.getDepthSensingMesh();Rt!==null&&_i(Rt,X,-1/0,m.sortObjects)}_i(I,X,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(z,Q),wt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,wt&&le.addToRenderList(g,I),this.info.render.frame++,ut===!0&&At.beginShadows();const at=p.state.shadowsArray;Qt.render(at,I,X),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=g.opaque,it=g.transmissive;if(p.setupLights(),X.isArrayCamera){const Rt=X.cameras;if(it.length>0)for(let Xt=0,Kt=Rt.length;Xt<Kt;Xt++){const se=Rt[Xt];hs(lt,it,I,se)}wt&&le.render(I);for(let Xt=0,Kt=Rt.length;Xt<Kt;Xt++){const se=Rt[Xt];si(g,I,se,se.viewport)}}else it.length>0&&hs(lt,it,I,X),wt&&le.render(I),si(g,I,X);A!==null&&b===0&&(N.updateMultisampleRenderTarget(A),N.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(m,I,X),Ee.resetDefaultState(),T=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],ut===!0&&At.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function _i(I,X,at,lt){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||tt.intersectsSprite(I)){lt&&Gt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Nt);const Xt=pt.update(I),Kt=I.material;Kt.visible&&g.push(I,Xt,Kt,at,Gt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||tt.intersectsObject(I))){const Xt=pt.update(I),Kt=I.material;if(lt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Gt.copy(I.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Gt.copy(Xt.boundingSphere.center)),Gt.applyMatrix4(I.matrixWorld).applyMatrix4(Nt)),Array.isArray(Kt)){const se=Xt.groups;for(let yt=0,P=se.length;yt<P;yt++){const C=se[yt],E=Kt[C.materialIndex];E&&E.visible&&g.push(I,Xt,E,at,Gt.z,C)}}else Kt.visible&&g.push(I,Xt,Kt,at,Gt.z,null)}}const Rt=I.children;for(let Xt=0,Kt=Rt.length;Xt<Kt;Xt++)_i(Rt[Xt],X,at,lt)}function si(I,X,at,lt){const it=I.opaque,Rt=I.transmissive,Xt=I.transparent;p.setupLightsView(at),ut===!0&&At.setGlobalState(m.clippingPlanes,at),lt&&Lt.viewport(L.copy(lt)),it.length>0&&je(it,X,at),Rt.length>0&&je(Rt,X,at),Xt.length>0&&je(Xt,X,at),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function hs(I,X,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new Un(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Yn:ei,minFilter:Ki,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Rt=p.state.transmissionRenderTarget[lt.id],Xt=lt.viewport||L;Rt.setSize(Xt.z*m.transmissionResolutionScale,Xt.w*m.transmissionResolutionScale);const Kt=m.getRenderTarget();m.setRenderTarget(Rt),m.getClearColor(W),V=m.getClearAlpha(),V<1&&m.setClearColor(16777215,.5),m.clear(),wt&&le.render(at);const se=m.toneMapping;m.toneMapping=Pi;const yt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),ut===!0&&At.setGlobalState(m.clippingPlanes,lt),je(I,at,lt),N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let P=!1;for(let C=0,E=X.length;C<E;C++){const k=X[C],J=k.object,q=k.geometry,ct=k.material,st=k.group;if(ct.side===Dn&&J.layers.test(lt.layers)){const xt=ct.side;ct.side=bn,ct.needsUpdate=!0,oi(J,at,lt,q,ct,st),ct.side=xt,ct.needsUpdate=!0,P=!0}}P===!0&&(N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt))}m.setRenderTarget(Kt),m.setClearColor(W,V),yt!==void 0&&(lt.viewport=yt),m.toneMapping=se}function je(I,X,at){const lt=X.isScene===!0?X.overrideMaterial:null;for(let it=0,Rt=I.length;it<Rt;it++){const Xt=I[it],Kt=Xt.object,se=Xt.geometry,yt=lt===null?Xt.material:lt,P=Xt.group;Kt.layers.test(at.layers)&&oi(Kt,X,at,se,yt,P)}}function oi(I,X,at,lt,it,Rt){I.onBeforeRender(m,X,at,lt,it,Rt),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),it.onBeforeRender(m,X,at,lt,I,Rt),it.transparent===!0&&it.side===Dn&&it.forceSinglePass===!1?(it.side=bn,it.needsUpdate=!0,m.renderBufferDirect(at,X,lt,it,I,Rt),it.side=Ii,it.needsUpdate=!0,m.renderBufferDirect(at,X,lt,it,I,Rt),it.side=Dn):m.renderBufferDirect(at,X,lt,it,I,Rt),I.onAfterRender(m,X,at,lt,it,Rt)}function ai(I,X,at){X.isScene!==!0&&(X=me);const lt=zt.get(I),it=p.state.lights,Rt=p.state.shadowsArray,Xt=it.state.version,Kt=te.getParameters(I,it.state,Rt,X,at),se=te.getProgramCacheKey(Kt);let yt=lt.programs;lt.environment=I.isMeshStandardMaterial?X.environment:null,lt.fog=X.fog,lt.envMap=(I.isMeshStandardMaterial?ot:R).get(I.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,yt===void 0&&(I.addEventListener("dispose",pe),yt=new Map,lt.programs=yt);let P=yt.get(se);if(P!==void 0){if(lt.currentProgram===P&&lt.lightsStateVersion===Xt)return us(I,Kt),P}else Kt.uniforms=te.getUniforms(I),I.onBeforeCompile(Kt,m),P=te.acquireProgram(Kt,se),yt.set(se,P),lt.uniforms=Kt.uniforms;const C=lt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(C.clippingPlanes=At.uniform),us(I,Kt),lt.needsLights=fs(I),lt.lightsStateVersion=Xt,lt.needsLights&&(C.ambientLightColor.value=it.state.ambient,C.lightProbe.value=it.state.probe,C.directionalLights.value=it.state.directional,C.directionalLightShadows.value=it.state.directionalShadow,C.spotLights.value=it.state.spot,C.spotLightShadows.value=it.state.spotShadow,C.rectAreaLights.value=it.state.rectArea,C.ltc_1.value=it.state.rectAreaLTC1,C.ltc_2.value=it.state.rectAreaLTC2,C.pointLights.value=it.state.point,C.pointLightShadows.value=it.state.pointShadow,C.hemisphereLights.value=it.state.hemi,C.directionalShadowMap.value=it.state.directionalShadowMap,C.directionalShadowMatrix.value=it.state.directionalShadowMatrix,C.spotShadowMap.value=it.state.spotShadowMap,C.spotLightMatrix.value=it.state.spotLightMatrix,C.spotLightMap.value=it.state.spotLightMap,C.pointShadowMap.value=it.state.pointShadowMap,C.pointShadowMatrix.value=it.state.pointShadowMatrix),lt.currentProgram=P,lt.uniformsList=null,P}function ri(I){if(I.uniformsList===null){const X=I.currentProgram.getUniforms();I.uniformsList=_a.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function us(I,X){const at=zt.get(I);at.outputColorSpace=X.outputColorSpace,at.batching=X.batching,at.batchingColor=X.batchingColor,at.instancing=X.instancing,at.instancingColor=X.instancingColor,at.instancingMorph=X.instancingMorph,at.skinning=X.skinning,at.morphTargets=X.morphTargets,at.morphNormals=X.morphNormals,at.morphColors=X.morphColors,at.morphTargetsCount=X.morphTargetsCount,at.numClippingPlanes=X.numClippingPlanes,at.numIntersection=X.numClipIntersection,at.vertexAlphas=X.vertexAlphas,at.vertexTangents=X.vertexTangents,at.toneMapping=X.toneMapping}function Fi(I,X,at,lt,it){X.isScene!==!0&&(X=me),N.resetTextureUnits();const Rt=X.fog,Xt=lt.isMeshStandardMaterial?X.environment:null,Kt=A===null?m.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vs,se=(lt.isMeshStandardMaterial?ot:R).get(lt.envMap||Xt),yt=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,P=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),C=!!at.morphAttributes.position,E=!!at.morphAttributes.normal,k=!!at.morphAttributes.color;let J=Pi;lt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(J=m.toneMapping);const q=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ct=q!==void 0?q.length:0,st=zt.get(lt),xt=p.state.lights;if(ut===!0&&(bt===!0||I!==w)){const Ne=I===w&&lt.id===T;At.setState(lt,I,Ne)}let Tt=!1;lt.version===st.__version?(st.needsLights&&st.lightsStateVersion!==xt.state.version||st.outputColorSpace!==Kt||it.isBatchedMesh&&st.batching===!1||!it.isBatchedMesh&&st.batching===!0||it.isBatchedMesh&&st.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&st.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&st.instancing===!1||!it.isInstancedMesh&&st.instancing===!0||it.isSkinnedMesh&&st.skinning===!1||!it.isSkinnedMesh&&st.skinning===!0||it.isInstancedMesh&&st.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&st.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&st.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&st.instancingMorph===!1&&it.morphTexture!==null||st.envMap!==se||lt.fog===!0&&st.fog!==Rt||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==At.numPlanes||st.numIntersection!==At.numIntersection)||st.vertexAlphas!==yt||st.vertexTangents!==P||st.morphTargets!==C||st.morphNormals!==E||st.morphColors!==k||st.toneMapping!==J||st.morphTargetsCount!==ct)&&(Tt=!0):(Tt=!0,st.__version=lt.version);let ee=st.currentProgram;Tt===!0&&(ee=ai(lt,X,it));let he=!1,Me=!1,Ue=!1;const ve=ee.getUniforms(),Ge=st.uniforms;if(Lt.useProgram(ee.program)&&(he=!0,Me=!0,Ue=!0),lt.id!==T&&(T=lt.id,Me=!0),he||w!==I){Lt.buffers.depth.getReversed()?(vt.copy(I.projectionMatrix),uu(vt),fu(vt),ve.setValue(O,"projectionMatrix",vt)):ve.setValue(O,"projectionMatrix",I.projectionMatrix),ve.setValue(O,"viewMatrix",I.matrixWorldInverse);const tn=ve.map.cameraPosition;tn!==void 0&&tn.setValue(O,ie.setFromMatrixPosition(I.matrixWorld)),$t.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ve.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,Me=!0,Ue=!0)}if(it.isSkinnedMesh){ve.setOptional(O,it,"bindMatrix"),ve.setOptional(O,it,"bindMatrixInverse");const Ne=it.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(O,"boneTexture",Ne.boneTexture,N))}it.isBatchedMesh&&(ve.setOptional(O,it,"batchingTexture"),ve.setValue(O,"batchingTexture",it._matricesTexture,N),ve.setOptional(O,it,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",it._indirectTexture,N),ve.setOptional(O,it,"batchingColorTexture"),it._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",it._colorsTexture,N));const Ft=at.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&ce.update(it,at,ee),(Me||st.receiveShadow!==it.receiveShadow)&&(st.receiveShadow=it.receiveShadow,ve.setValue(O,"receiveShadow",it.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Ge.envMap.value=se,Ge.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&X.environment!==null&&(Ge.envMapIntensity.value=X.environmentIntensity),Me&&(ve.setValue(O,"toneMappingExposure",m.toneMappingExposure),st.needsLights&&Oi(Ge,Ue),Rt&&lt.fog===!0&&Bt.refreshFogUniforms(Ge,Rt),Bt.refreshMaterialUniforms(Ge,lt,U,F,p.state.transmissionRenderTarget[I.id]),_a.upload(O,ri(st),Ge,N)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(_a.upload(O,ri(st),Ge,N),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ve.setValue(O,"center",it.center),ve.setValue(O,"modelViewMatrix",it.modelViewMatrix),ve.setValue(O,"normalMatrix",it.normalMatrix),ve.setValue(O,"modelMatrix",it.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Ne=lt.uniformsGroups;for(let tn=0,j=Ne.length;tn<j;tn++){const K=Ne[tn];$.update(K,ee),$.bind(K,ee)}}return ee}function Oi(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function fs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,X,at){zt.get(I.texture).__webglTexture=X,zt.get(I.depthTexture).__webglTexture=at;const lt=zt.get(I);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=at===void 0,lt.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,X){const at=zt.get(I);at.__webglFramebuffer=X,at.__useDefaultFramebuffer=X===void 0};const ds=O.createFramebuffer();this.setRenderTarget=function(I,X=0,at=0){A=I,M=X,b=at;let lt=!0,it=null,Rt=!1,Xt=!1;if(I){const se=zt.get(I);if(se.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),lt=!1;else if(se.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(se.__hasExternalTextures)N.rebindTextures(I,zt.get(I.texture).__webglTexture,zt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const C=I.depthTexture;if(se.__boundDepthTexture!==C){if(C!==null&&zt.has(C)&&(I.width!==C.image.width||I.height!==C.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}const yt=I.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(Xt=!0);const P=zt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(P[X])?it=P[X][at]:it=P[X],Rt=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?it=zt.get(I).__webglMultisampledFramebuffer:Array.isArray(P)?it=P[at]:it=P,L.copy(I.viewport),D.copy(I.scissor),B=I.scissorTest}else L.copy(nt).multiplyScalar(U).floor(),D.copy(rt).multiplyScalar(U).floor(),B=mt;if(at!==0&&(it=ds),Lt.bindFramebuffer(O.FRAMEBUFFER,it)&&lt&&Lt.drawBuffers(I,it),Lt.viewport(L),Lt.scissor(D),Lt.setScissorTest(B),Rt){const se=zt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,se.__webglTexture,at)}else if(Xt){const se=zt.get(I.texture),yt=X;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,se.__webglTexture,at,yt)}else if(I!==null&&at!==0){const se=zt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,se.__webglTexture,at)}T=-1},this.readRenderTargetPixels=function(I,X,at,lt,it,Rt,Xt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=zt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xt!==void 0&&(Kt=Kt[Xt]),Kt){Lt.bindFramebuffer(O.FRAMEBUFFER,Kt);try{const se=I.texture,yt=se.format,P=se.type;if(!$t.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(P)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-lt&&at>=0&&at<=I.height-it&&O.readPixels(X,at,lt,it,ue.convert(yt),ue.convert(P),Rt)}finally{const se=A!==null?zt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(I,X,at,lt,it,Rt,Xt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=zt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xt!==void 0&&(Kt=Kt[Xt]),Kt){const se=I.texture,yt=se.format,P=se.type;if(!$t.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(P))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=I.width-lt&&at>=0&&at<=I.height-it){Lt.bindFramebuffer(O.FRAMEBUFFER,Kt);const C=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,C),O.bufferData(O.PIXEL_PACK_BUFFER,Rt.byteLength,O.STREAM_READ),O.readPixels(X,at,lt,it,ue.convert(yt),ue.convert(P),0);const E=A!==null?zt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,E);const k=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hu(O,k,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,C),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Rt),O.deleteBuffer(C),O.deleteSync(k),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,X=null,at=0){I.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,I=arguments[1]);const lt=Math.pow(2,-at),it=Math.floor(I.image.width*lt),Rt=Math.floor(I.image.height*lt),Xt=X!==null?X.x:0,Kt=X!==null?X.y:0;N.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,at,0,0,Xt,Kt,it,Rt),Lt.unbindTexture()};const js=O.createFramebuffer(),Ks=O.createFramebuffer();this.copyTextureToTexture=function(I,X,at=null,lt=null,it=0,Rt=null){I.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,I=arguments[1],X=arguments[2],Rt=arguments[3]||0,at=null),Rt===null&&(it!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=it,it=0):Rt=0);let Xt,Kt,se,yt,P,C,E,k,J;const q=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(at!==null)Xt=at.max.x-at.min.x,Kt=at.max.y-at.min.y,se=at.isBox3?at.max.z-at.min.z:1,yt=at.min.x,P=at.min.y,C=at.isBox3?at.min.z:0;else{const Ft=Math.pow(2,-it);Xt=Math.floor(q.width*Ft),Kt=Math.floor(q.height*Ft),I.isDataArrayTexture?se=q.depth:I.isData3DTexture?se=Math.floor(q.depth*Ft):se=1,yt=0,P=0,C=0}lt!==null?(E=lt.x,k=lt.y,J=lt.z):(E=0,k=0,J=0);const ct=ue.convert(X.format),st=ue.convert(X.type);let xt;X.isData3DTexture?(N.setTexture3D(X,0),xt=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(N.setTexture2DArray(X,0),xt=O.TEXTURE_2D_ARRAY):(N.setTexture2D(X,0),xt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const Tt=O.getParameter(O.UNPACK_ROW_LENGTH),ee=O.getParameter(O.UNPACK_IMAGE_HEIGHT),he=O.getParameter(O.UNPACK_SKIP_PIXELS),Me=O.getParameter(O.UNPACK_SKIP_ROWS),Ue=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,q.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,q.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,yt),O.pixelStorei(O.UNPACK_SKIP_ROWS,P),O.pixelStorei(O.UNPACK_SKIP_IMAGES,C);const ve=I.isDataArrayTexture||I.isData3DTexture,Ge=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){const Ft=zt.get(I),Ne=zt.get(X),tn=zt.get(Ft.__renderTarget),j=zt.get(Ne.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,tn.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let K=0;K<se;K++)ve&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(I).__webglTexture,it,C+K),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(X).__webglTexture,Rt,J+K)),O.blitFramebuffer(yt,P,Xt,Kt,E,k,Xt,Kt,O.DEPTH_BUFFER_BIT,O.NEAREST);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(it!==0||I.isRenderTargetTexture||zt.has(I)){const Ft=zt.get(I),Ne=zt.get(X);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,js),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ks);for(let tn=0;tn<se;tn++)ve?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,it,C+tn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ft.__webglTexture,it),Ge?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.__webglTexture,Rt,J+tn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,Rt),it!==0?O.blitFramebuffer(yt,P,Xt,Kt,E,k,Xt,Kt,O.COLOR_BUFFER_BIT,O.NEAREST):Ge?O.copyTexSubImage3D(xt,Rt,E,k,J+tn,yt,P,Xt,Kt):O.copyTexSubImage2D(xt,Rt,E,k,yt,P,Xt,Kt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ge?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(xt,Rt,E,k,J,Xt,Kt,se,ct,st,q.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(xt,Rt,E,k,J,Xt,Kt,se,ct,q.data):O.texSubImage3D(xt,Rt,E,k,J,Xt,Kt,se,ct,st,q):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Rt,E,k,Xt,Kt,ct,st,q.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Rt,E,k,q.width,q.height,ct,q.data):O.texSubImage2D(O.TEXTURE_2D,Rt,E,k,Xt,Kt,ct,st,q);O.pixelStorei(O.UNPACK_ROW_LENGTH,Tt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),O.pixelStorei(O.UNPACK_SKIP_PIXELS,he),O.pixelStorei(O.UNPACK_SKIP_ROWS,Me),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ue),Rt===0&&X.generateMipmaps&&O.generateMipmap(xt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(I,X,at=null,lt=null,it=0){return I.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,lt=arguments[1]||null,I=arguments[2],X=arguments[3],it=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,X,at,lt,it)},this.initRenderTarget=function(I){zt.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),Lt.unbindTexture()},this.resetState=function(){M=0,b=0,A=null,Lt.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}}const Mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dg=new Xl(-1,1,1,-1,0,1);class pg extends dn{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}}const mg=new pg;class Ha{constructor(t){this._mesh=new ze(mg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fh extends cs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qn.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ha(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class i0 extends cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class gg extends cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Z);this._width=n.width,this._height=n.height,e=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fh(Mo),this.copyPass.material.blending=pn,this.clock=new Rf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}i0!==void 0&&(a instanceof i0?n=!0:a instanceof gg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xg extends cs{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const la={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Z},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Oe},cameraProjectionMatrixInverse:{value:new Oe},cameraWorldMatrix:{value:new Oe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new G(-1,-1,-1)},sceneBoxMax:{value:new G(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ca={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},wr={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Sg(s=5){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=_g(t),n=e.length,i=new Uint8Array(n*4);for(let a=0;a<n;++a){const r=e[a],l=2*Math.PI*r/n,c=new G(Math.cos(l),Math.sin(l),0).normalize();i[a*4]=(c.x*.5+.5)*255,i[a*4+1]=(c.y*.5+.5)*255,i[a*4+2]=127,i[a*4+3]=255}const o=new j0(i,t,t);return o.wrapS=ln,o.wrapT=ln,o.needsUpdate=!0,o}function _g(s){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,n=Array(e).fill(0);let i=Math.floor(t/2),o=t-1;for(let a=1;a<=e;){if(i===-1&&o===t?(o=t-2,i=0):(o===t&&(o=0),i<0&&(i=t-1)),n[i*t+o]!==0){o-=2,i++;continue}else n[i*t+o]=a++;o++,i--}return n}const ha={defines:{SAMPLES:16,SAMPLE_VECTORS:dh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Z},cameraProjectionMatrixInverse:{value:new Oe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function dh(s,t,e){const n=Mg(s,t,e);let i="vec3[SAMPLES](";for(let o=0;o<s;o++){const a=n[o];i+=`vec3(${a.x}, ${a.y}, ${a.z})${o<s-1?",":")"}`}return i}function Mg(s,t,e){const n=[];for(let i=0;i<s;i++){const o=2*Math.PI*t*i/s,a=Math.pow(i/(s-1),e);n.push(new G(Math.cos(o),Math.sin(o),a))}return n}class yg{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,o){return t[0]*e+t[1]*n+t[2]*i+t[3]*o}noise(t,e){let n,i,o;const a=.5*(Math.sqrt(3)-1),r=(t+e)*a,l=Math.floor(t+r),c=Math.floor(e+r),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,v=t-f,x=e-d;let g,p;v>x?(g=1,p=0):(g=0,p=1);const S=v-g+h,_=x-p+h,m=v-1+2*h,y=x-1+2*h,M=l&255,b=c&255,A=this.perm[M+this.perm[b]]%12,T=this.perm[M+g+this.perm[b+p]]%12,w=this.perm[M+1+this.perm[b+1]]%12;let L=.5-v*v-x*x;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[A],v,x));let D=.5-S*S-_*_;D<0?i=0:(D*=D,i=D*D*this.dot(this.grad3[T],S,_));let B=.5-m*m-y*y;return B<0?o=0:(B*=B,o=B*B*this.dot(this.grad3[w],m,y)),70*(n+i+o)}noise3d(t,e,n){let i,o,a,r;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,v=(h+u+f)*d,x=h-v,g=u-v,p=f-v,S=t-x,_=e-g,m=n-p;let y,M,b,A,T,w;S>=_?_>=m?(y=1,M=0,b=0,A=1,T=1,w=0):S>=m?(y=1,M=0,b=0,A=1,T=0,w=1):(y=0,M=0,b=1,A=1,T=0,w=1):_<m?(y=0,M=0,b=1,A=0,T=1,w=1):S<m?(y=0,M=1,b=0,A=0,T=1,w=1):(y=0,M=1,b=0,A=1,T=1,w=0);const L=S-y+d,D=_-M+d,B=m-b+d,W=S-A+2*d,V=_-T+2*d,H=m-w+2*d,F=S-1+3*d,U=_-1+3*d,z=m-1+3*d,Q=h&255,nt=u&255,rt=f&255,mt=this.perm[Q+this.perm[nt+this.perm[rt]]]%12,tt=this.perm[Q+y+this.perm[nt+M+this.perm[rt+b]]]%12,ut=this.perm[Q+A+this.perm[nt+T+this.perm[rt+w]]]%12,bt=this.perm[Q+1+this.perm[nt+1+this.perm[rt+1]]]%12;let vt=.6-S*S-_*_-m*m;vt<0?i=0:(vt*=vt,i=vt*vt*this.dot3(this.grad3[mt],S,_,m));let Nt=.6-L*L-D*D-B*B;Nt<0?o=0:(Nt*=Nt,o=Nt*Nt*this.dot3(this.grad3[tt],L,D,B));let ie=.6-W*W-V*V-H*H;ie<0?a=0:(ie*=ie,a=ie*ie*this.dot3(this.grad3[ut],W,V,H));let Gt=.6-F*F-U*U-z*z;return Gt<0?r=0:(Gt*=Gt,r=Gt*Gt*this.dot3(this.grad3[bt],F,U,z)),32*(i+o+a+r)}noise4d(t,e,n,i){const o=this.grad4,a=this.simplex,r=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,v;const x=(t+e+n+i)*l,g=Math.floor(t+x),p=Math.floor(e+x),S=Math.floor(n+x),_=Math.floor(i+x),m=(g+p+S+_)*c,y=g-m,M=p-m,b=S-m,A=_-m,T=t-y,w=e-M,L=n-b,D=i-A,B=T>w?32:0,W=T>L?16:0,V=w>L?8:0,H=T>D?4:0,F=w>D?2:0,U=L>D?1:0,z=B+W+V+H+F+U,Q=a[z][0]>=3?1:0,nt=a[z][1]>=3?1:0,rt=a[z][2]>=3?1:0,mt=a[z][3]>=3?1:0,tt=a[z][0]>=2?1:0,ut=a[z][1]>=2?1:0,bt=a[z][2]>=2?1:0,vt=a[z][3]>=2?1:0,Nt=a[z][0]>=1?1:0,ie=a[z][1]>=1?1:0,Gt=a[z][2]>=1?1:0,me=a[z][3]>=1?1:0,wt=T-Q+c,Mt=w-nt+c,O=L-rt+c,Jt=D-mt+c,Et=T-tt+2*c,$t=w-ut+2*c,Lt=L-bt+2*c,re=D-vt+2*c,zt=T-Nt+3*c,N=w-ie+3*c,R=L-Gt+3*c,ot=D-me+3*c,ft=T-1+4*c,St=w-1+4*c,pt=L-1+4*c,te=D-1+4*c,Bt=g&255,Wt=p&255,de=S&255,At=_&255,Qt=r[Bt+r[Wt+r[de+r[At]]]]%32,le=r[Bt+Q+r[Wt+nt+r[de+rt+r[At+mt]]]]%32,ce=r[Bt+tt+r[Wt+ut+r[de+bt+r[At+vt]]]]%32,jt=r[Bt+Nt+r[Wt+ie+r[de+Gt+r[At+me]]]]%32,_e=r[Bt+1+r[Wt+1+r[de+1+r[At+1]]]]%32;let ue=.6-T*T-w*w-L*L-D*D;ue<0?h=0:(ue*=ue,h=ue*ue*this.dot4(o[Qt],T,w,L,D));let Ee=.6-wt*wt-Mt*Mt-O*O-Jt*Jt;Ee<0?u=0:(Ee*=Ee,u=Ee*Ee*this.dot4(o[le],wt,Mt,O,Jt));let $=.6-Et*Et-$t*$t-Lt*Lt-re*re;$<0?f=0:($*=$,f=$*$*this.dot4(o[ce],Et,$t,Lt,re));let kt=.6-zt*zt-N*N-R*R-ot*ot;kt<0?d=0:(kt*=kt,d=kt*kt*this.dot4(o[jt],zt,N,R,ot));let ht=.6-ft*ft-St*St-pt*pt-te*te;return ht<0?v=0:(ht*=ht,v=ht*ht*this.dot4(o[_e],ft,St,pt,te)),27*(h+u+f+d+v)}}class zn extends cs{constructor(t,e,n,i,o,a,r){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Sg(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Un(this.width,this.height,{type:Yn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ze({defines:Object.assign({},la.defines),uniforms:Qn.clone(la.uniforms),vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,blending:pn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xf,this.normalMaterial.blending=pn,this.pdMaterial=new Ze({defines:Object.assign({},ha.defines),uniforms:Qn.clone(ha.uniforms),vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ze({defines:Object.assign({},ca.defines),uniforms:Qn.clone(ca.uniforms),vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,blending:pn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ze({uniforms:Qn.clone(Mo.uniforms),vertexShader:Mo.vertexShader,fragmentShader:Mo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pr,blendDst:mo,blendEquation:Wn,blendSrcAlpha:Rr,blendDstAlpha:mo,blendEquationAlpha:Wn}),this.blendMaterial=new Ze({uniforms:Qn.clone(wr.uniforms),vertexShader:wr.vertexShader,fragmentShader:wr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:M0,blendSrc:Pr,blendDst:mo,blendEquation:Wn,blendSrcAlpha:Rr,blendDstAlpha:mo,blendEquationAlpha:Wn}),this.fsQuad=new Ha(null),this.originalClearColor=new Dt,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),r!==void 0&&this.updatePdMaterial(r)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new kl,this.depthTexture.format=os,this.depthTexture.type=ss,this.normalRenderTarget=new Un(this.width,this.height,{minFilter:wn,magFilter:wn,type:Yn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=dh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case zn.OUTPUT.Off:break;case zn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=pn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case zn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=pn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case zn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=pn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case zn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case zn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=pn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case zn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=pn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,i,o){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),r=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(o||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=r,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,i,o){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),r=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,o=e.clearAlpha||o,i!=null&&(t.setClearColor(i),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=r,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}generateNoise(t=64){const e=new yg,n=t*t*4,i=new Uint8Array(n);for(let a=0;a<t;a++)for(let r=0;r<t;r++){const l=a,c=r;i[(a*t+r)*4]=(e.noise(l,c)*.5+.5)*255,i[(a*t+r)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(a*t+r)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(a*t+r)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const o=new j0(i,t,t,Fn,ei);return o.wrapS=ln,o.wrapT=ln,o.needsUpdate=!0,o}}zn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const bg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xs extends cs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Z(t.x,t.y):new Z(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(o,a,{type:Yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Un(o,a,{type:Yn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Un(o,a,{type:Yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),a=Math.round(a/2)}const r=bg;this.highPassUniforms=Qn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Z(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Mo;this.copyUniforms=Qn.clone(h.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:wo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Vn,this.fsQuad=new Ha(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Z(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Xs.BlurDirectionX=new Z(1,0);Xs.BlurDirectionY=new Z(0,1);const wg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Tg extends cs{constructor(){super();const t=wg;this.uniforms=Qn.clone(t.uniforms),this.material=new vf({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ha(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===b0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===w0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===T0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===A0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===C0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===E0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ae(s){let t=s|0;return()=>(t=t*1664525+1013904223|0,(t>>>0)%1e5/1e5)}function Ot(s=512,t=512){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return{cv:e,ctx:n}}function $n(s,t=32){const e=Ae(s),n=new Float32Array(t*t);for(let o=0;o<n.length;o++)n[o]=e();const i=(o,a,r)=>{const l=(o%r+r)%r,c=(a%r+r)%r,h=Math.floor(l),u=Math.floor(c),f=(h+1)%r,d=(u+1)%r,v=l-h,x=c-u,g=v*v*(3-2*v),p=x*x*(3-2*x),S=(y,M)=>n[M%t*t+y%t],_=S(h,u)*(1-g)+S(f,u)*g,m=S(h,d)*(1-g)+S(f,d)*g;return _*(1-p)+m*p};return(o,a)=>{let r=0,l=.52,c=4;for(let h=0;h<4;h++)r+=i(o*c,a*c,c)*l,c*=2,l*=.5;return r}}function ae(s,t,e,n,i){const o=new Re(s);return o.wrapS=ln,o.wrapT=ln,o.repeat.set(t,e),o.anisotropy=i,n&&(o.colorSpace=xe),o.needsUpdate=!0,o}function Xe(s,t=1.35){const e=s.width,n=s.height,o=s.getContext("2d").getImageData(0,0,e,n).data,a=document.createElement("canvas");a.width=e,a.height=n;const r=a.getContext("2d"),l=r.createImageData(e,n),c=l.data,h=1/255,u=t*h;for(let f=0;f<n;f++){const d=(f===0?n-1:f-1)*e,v=f*e,x=(f===n-1?0:f+1)*e;for(let g=0;g<e;g++){const p=g===0?e-1:g-1,S=g===e-1?0:g+1,_=o[d+p<<2],m=o[d+g<<2],y=o[d+S<<2],M=o[v+p<<2],b=o[v+S<<2],A=o[x+p<<2],T=o[x+g<<2],w=o[x+S<<2],L=-(y+(b<<1)+w-(_+(M<<1)+A))*u,D=(A+(T<<1)+w-(_+(m<<1)+y))*u,B=127.5/Math.sqrt(L*L+D*D+1),W=v+g<<2;c[W]=L*B+128|0,c[W+1]=D*B+128|0,c[W+2]=B+128|0,c[W+3]=255}}return r.putImageData(l,0,0),a}function Eg(){const{cv:s,ctx:t}=Ot(128,128),e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(6, 7, 4, 0.62)"),e.addColorStop(.45,"rgba(6, 7, 4, 0.34)"),e.addColorStop(.78,"rgba(6, 7, 4, 0.09)"),e.addColorStop(1,"rgba(6, 7, 4, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Re(s);return n.needsUpdate=!0,n}function ho(s,t,e,n,i,o,a,r=!0){const c=Ot(512,512),h=Ot(512,512),u=Ot(512,512),f=Ae(o);c.ctx.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,c.ctx.fillRect(0,0,512,512),h.ctx.fillStyle="#525252",h.ctx.fillRect(0,0,512,512),u.ctx.fillStyle="#dcdcdc",u.ctx.fillRect(0,0,512,512);const d=512/e,v=512/n,x=r?2:Math.max(2.5,Math.min(d,v)*.05);for(let p=0;p<n;p++)for(let S=0;S<e;S++){const _=S*d+x*.5,m=p*v+x*.5,y=d-x,M=v-x,b=(f()-.5)*9,A=(f()-.5)*4,T=Math.max(0,Math.min(255,Math.round(s[0]+b+A))),w=Math.max(0,Math.min(255,Math.round(s[1]+b))),L=Math.max(0,Math.min(255,Math.round(s[2]+b-A*.5))),D=c.ctx.createLinearGradient(_,m,_+y,m+M);D.addColorStop(0,`rgb(${Math.min(255,T+4)},${Math.min(255,w+4)},${Math.min(255,L+4)})`),D.addColorStop(.55,`rgb(${T},${w},${L})`),D.addColorStop(1,`rgb(${Math.max(0,T-5)},${Math.max(0,w-5)},${Math.max(0,L-5)})`),c.ctx.fillStyle=D,c.ctx.fillRect(_,m,y,M),f()<.25&&(c.ctx.fillStyle=`rgba(115, 136, 138, ${.03+f()*.035})`,c.ctx.fillRect(_+1,m+M-3,y-2,2.5)),h.ctx.fillStyle="#9c9c9c",h.ctx.fillRect(_,m,y,M),h.ctx.fillStyle="#d8d8d8",h.ctx.fillRect(_+1.5,m+1.5,y-3,M-3),h.ctx.fillStyle="#ededed",h.ctx.fillRect(_+3,m+3,y-6,M-6);const B=h.ctx.createRadialGradient(_+y*.5,m+M*.5,2,_+y*.5,m+M*.5,Math.max(y,M)*.6);B.addColorStop(0,"rgba(255,255,255,0.16)"),B.addColorStop(1,"rgba(255,255,255,0)"),h.ctx.fillStyle=B,h.ctx.fillRect(_+2,m+2,y-4,M-4);const W=Math.round((1-i)*78+20+(f()-.5)*18);u.ctx.fillStyle=`rgb(${W},${W},${W})`,u.ctx.fillRect(_,m,y,M)}for(let p=0;p<20;p++){const S=f()*512,_=f()*512,m=38+f()*110,y=u.ctx.createRadialGradient(S,_,6,S,_,m);y.addColorStop(0,`rgba(10, 10, 10, ${.52*i})`),y.addColorStop(1,"rgba(10, 10, 10, 0)"),u.ctx.fillStyle=y,u.ctx.beginPath(),u.ctx.arc(S,_,m,0,Math.PI*2),u.ctx.fill();const M=c.ctx.createRadialGradient(S,_,6,S,_,m);M.addColorStop(0,"rgba(42, 74, 82, 0.038)"),M.addColorStop(1,"rgba(42, 74, 82, 0)"),c.ctx.fillStyle=M,c.ctx.beginPath(),c.ctx.arc(S,_,m,0,Math.PI*2),c.ctx.fill()}const g=Xe(h.cv,r?1.05:1.75);return{map:ae(c.cv,1,1,!0,a),normalMap:ae(g,1,1,!1,a),roughnessMap:ae(u.cv,1,1,!1,a)}}function Cs(s,t,e){const i=Ot(512,512),o=Ot(512,512),a=Ae(t);i.ctx.fillStyle=`rgb(${s[0]},${s[1]},${s[2]})`,i.ctx.fillRect(0,0,512,512),o.ctx.fillStyle="#808080",o.ctx.fillRect(0,0,512,512);for(let l=0;l<65;l++){const c=a()*512,h=a()*512,u=32+a()*115,f=i.ctx.createRadialGradient(c,h,4,c,h,u),d=a()<.55;f.addColorStop(0,d?"rgba(65, 92, 98, 0.045)":"rgba(255, 255, 255, 0.05)"),f.addColorStop(1,"rgba(0, 0, 0, 0)"),i.ctx.fillStyle=f,i.ctx.beginPath(),i.ctx.arc(c,h,u,0,Math.PI*2),i.ctx.fill()}i.ctx.strokeStyle="rgba(85, 105, 112, 0.14)",i.ctx.lineWidth=2,i.ctx.strokeRect(1,1,510,510),o.ctx.strokeStyle="#626262",o.ctx.lineWidth=2,o.ctx.strokeRect(1,1,510,510);for(let l=0;l<8e3;l++){const c=a()*512,h=a()*512,u=a()<.5?255:0;i.ctx.fillStyle=`rgba(${u},${u},${u},0.022)`,i.ctx.fillRect(c,h,2,2),o.ctx.fillStyle=u?"#8c8c8c":"#747474",o.ctx.fillRect(c,h,2,2)}const r=Xe(o.cv,.9);return{map:ae(i.cv,1,1,!0,e),normalMap:ae(r,1,1,!1,e)}}function Ag(s){const e=Ot(1024,1024),n=Ot(1024,1024),i=Ot(1024,1024),o=$n(1998,32),a=Ae(1998),r=e.ctx.createImageData(1024,1024),l=n.ctx.createImageData(1024,1024),c=i.ctx.createImageData(1024,1024),h=r.data,u=l.data,f=c.data;for(let v=0;v<1024;v++){const x=v/1024,g=Math.max(0,(x-.84)/.16),p=Math.max(0,(.09-x)/.09);for(let S=0;S<1024;S++){const _=S/1024,m=o(_,x),y=o(_*3,x*3),M=o(_*4,x*.35),b=(a()-.5)*8,A=Math.sin(_*Math.PI*4+m*1.4)*5+Math.cos(x*Math.PI*2)*3,T=S%64,w=T/64,L=v%64,D=Math.sin(w*Math.PI*2)*4.2,B=Math.min(Math.abs(T-16),Math.abs(T-48)),W=Math.abs(L%16-8),V=B<2.1&&W<2.1?-8.5:0,H=Math.abs(T-32),F=Math.abs((L+Math.round(H*1.15))%32-16),U=H<10&&F<2?-9.5:0,z=S%256,Q=z===0?-13:z===1?4:0,nt=(m-.5)*24+(y-.5)*11+(M-.5)*14,rt=g*g*(28+M*24)+p*p*12,mt=Math.max(24,Math.min(246,Math.round(216+D+V+U+nt-rt+Q+b))),tt=Math.max(22,Math.min(238,Math.round(202+D*.92+V*.9+U*.88+nt*.93-rt*1.04+Q+b))),ut=Math.max(16,Math.min(212,Math.round(150+D*.75+V*.72+U*.68+nt*.76-rt*.92+Q+b*.75))),bt=(v*1024+S)*4;h[bt]=mt,h[bt+1]=tt,h[bt+2]=ut,h[bt+3]=255;const vt=Math.max(0,Math.min(255,Math.round(128+A*2.1+D*1.1+U*1+(m-.5)*26+(y-.5)*16+Q*2+b*1)));u[bt]=vt,u[bt+1]=vt,u[bt+2]=vt,u[bt+3]=255;const Nt=V<0||U<0||D>1.5?-34:0,ie=Math.max(132,Math.min(248,Math.round(206+Nt+(m-.5)*42+rt*.7+(a()-.5)*12)));f[bt]=ie,f[bt+1]=ie,f[bt+2]=ie,f[bt+3]=255}}e.ctx.putImageData(r,0,0),n.ctx.putImageData(l,0,0),i.ctx.putImageData(c,0,0);const d=Xe(n.cv,1.12);return{map:ae(e.cv,1,1,!0,s),normalMap:ae(d,1,1,!1,s),roughnessMap:ae(i.cv,1,1,!1,s)}}function Tr(s,t,e,n,i){const o=n?512:1024,a=Ot(o,o),r=Ot(o,o),l=Ae(n?404:101),c=$n(n?505:202,32);if(n){a.ctx.fillStyle=s,a.ctx.fillRect(0,0,o,o),r.ctx.fillStyle="#707070",r.ctx.fillRect(0,0,o,o);const h=64;for(let f=0;f<o;f+=h)for(let d=0;d<o;d+=h)a.ctx.strokeStyle=t,a.ctx.lineWidth=3.5,a.ctx.beginPath(),a.ctx.moveTo(d+h*.5,f+6),a.ctx.lineTo(d+h-6,f+h*.5),a.ctx.lineTo(d+h*.5,f+h-6),a.ctx.lineTo(d+6,f+h*.5),a.ctx.closePath(),a.ctx.stroke(),r.ctx.strokeStyle="#9c9c9c",r.ctx.lineWidth=3.5,r.ctx.stroke(),a.ctx.fillStyle=e,a.ctx.beginPath(),a.ctx.arc(d+h*.5,f+h*.5,5,0,Math.PI*2),a.ctx.fill();for(let f=0;f<16e3;f++){const d=l()*o,v=l()*o,x=l()<.5;a.ctx.fillStyle=x?"rgba(255,250,220,0.04)":"rgba(18,8,6,0.07)",a.ctx.fillRect(d,v,2,2),r.ctx.fillStyle=x?"#b4b4b4":"#4a4a4a",r.ctx.fillRect(d,v,2,2)}const u=Xe(r.cv,1.3);return{map:ae(a.cv,1,1,!0,i),normalMap:ae(u,1,1,!1,i)}}else{const h=Ot(o,o),u=a.ctx.createImageData(o,o),f=r.ctx.createImageData(o,o),d=h.ctx.createImageData(o,o),v=u.data,x=f.data,g=d.data;for(let S=0;S<o;S++){const _=S/o,m=(S&3)===0?-5:(S&3)===2?4:0;for(let y=0;y<o;y++){const M=y/o,b=c(M,_),A=c(M*4,_*4),T=(l()-.5)*30,w=(y&3)===0?-5:(y&3)===2?4:0,L=(c(M*5,_*.5)-.5)*10,D=(b-.5)*28+(A-.5)*18+L,B=(S*o+y)*4;v[B]=Math.max(18,Math.min(230,Math.round(154+D+m+w+T))),v[B+1]=Math.max(16,Math.min(215,Math.round(139+D*.92+m+w+T*.9))),v[B+2]=Math.max(10,Math.min(176,Math.round(98+D*.74+m*.7+T*.7))),v[B+3]=255;const W=Math.max(0,Math.min(255,Math.round(128+m*5.5+w*4.5+T*2.8)));x[B]=W,x[B+1]=W,x[B+2]=W,x[B+3]=255;const V=Math.max(185,Math.min(252,Math.round(234+(b-.5)*40+(l()-.5)*10)));g[B]=V,g[B+1]=V,g[B+2]=V,g[B+3]=255}}a.ctx.putImageData(u,0,0),r.ctx.putImageData(f,0,0),h.ctx.putImageData(d,0,0);const p=Xe(r.cv,1.55);return{map:ae(a.cv,1,1,!0,i),normalMap:ae(p,1,1,!1,i),roughnessMap:ae(h.cv,1,1,!1,i)}}}function Cg(s){const e=Ot(1024,1024),n=Ot(1024,1024),i=Ae(77),o=$n(707,32);e.ctx.fillStyle="#ddd9cc",e.ctx.fillRect(0,0,1024,1024),n.ctx.fillStyle="#555555",n.ctx.fillRect(0,0,1024,1024);const a=4,r=1024/a;for(let u=0;u<a;u++)for(let f=0;f<a;f++){const v=f*r+5,x=u*r+5,g=r-10,p=216+Math.round((i()-.5)*12);e.ctx.fillStyle=`rgb(${p},${p-4},${p-16})`,e.ctx.fillRect(v,x,g,g),n.ctx.fillStyle="#d8d8d8",n.ctx.fillRect(v,x,g,g),e.ctx.strokeStyle="rgba(42, 38, 28, 0.42)",e.ctx.lineWidth=2.5,e.ctx.strokeRect(v+1,x+1,g-2,g-2),n.ctx.strokeStyle="#383838",n.ctx.lineWidth=3,n.ctx.strokeRect(v+1,x+1,g-2,g-2);for(let S=0;S<520;S++){const _=v+6+i()*(g-12),m=x+6+i()*(g-12),y=i()<.16,M=y?1.5+i()*3.8:1.3,b=y?1.1:1.3;e.ctx.fillStyle=`rgba(68, 62, 48, ${.18+i()*.22})`,e.ctx.fillRect(_,m,M,b),n.ctx.fillStyle="#525252",n.ctx.fillRect(_,m,M,b)}if(i()<.22){const S=v+g*(.2+i()*.6),_=x+g*(.2+i()*.6),m=32+i()*58,y=e.ctx.createRadialGradient(S,_,m*.15,S,_,m);y.addColorStop(0,"rgba(116, 88, 42, 0.16)"),y.addColorStop(.75,"rgba(98, 72, 30, 0.24)"),y.addColorStop(.88,"rgba(84, 60, 24, 0.15)"),y.addColorStop(1,"rgba(84, 60, 24, 0)"),e.ctx.fillStyle=y,e.ctx.beginPath(),e.ctx.arc(S,_,m,0,Math.PI*2),e.ctx.fill()}}const l=e.ctx.getImageData(0,0,1024,1024),c=l.data;for(let u=0;u<1024;u++)for(let f=0;f<1024;f++){const d=(o(f/1024,u/1024)-.5)*16,v=(u*1024+f)*4;c[v]=Math.max(0,Math.min(255,c[v]+d)),c[v+1]=Math.max(0,Math.min(255,c[v+1]+d)),c[v+2]=Math.max(0,Math.min(255,c[v+2]+d*.88))}e.ctx.putImageData(l,0,0);const h=Xe(n.cv,1.15);return{map:ae(e.cv,1,1,!0,s),normalMap:ae(h,1,1,!1,s)}}function Rg(s){const{cv:t,ctx:e}=Ot(512,256);e.fillStyle="#ece6c8",e.fillRect(0,0,512,256);for(const r of[64,128,192]){const l=e.createLinearGradient(0,r-34,0,r+34);l.addColorStop(0,"rgba(255, 252, 232, 0)"),l.addColorStop(.32,"rgba(255, 254, 244, 0.85)"),l.addColorStop(.5,"rgba(255, 255, 252, 1.0)"),l.addColorStop(.68,"rgba(255, 254, 244, 0.85)"),l.addColorStop(1,"rgba(255, 252, 232, 0)"),e.fillStyle=l,e.fillRect(14,r-34,484,68)}const n=e.createLinearGradient(0,0,44,0);n.addColorStop(0,"rgba(135, 126, 98, 0.62)"),n.addColorStop(1,"rgba(135, 126, 98, 0)"),e.fillStyle=n,e.fillRect(0,0,44,256);const i=e.createLinearGradient(468,0,512,0);i.addColorStop(0,"rgba(135, 126, 98, 0)"),i.addColorStop(1,"rgba(135, 126, 98, 0.62)"),e.fillStyle=i,e.fillRect(468,0,44,256),e.strokeStyle="rgba(170, 165, 145, 0.14)",e.lineWidth=1;for(let r=0;r<512;r+=8)e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke();for(let r=0;r<256;r+=8)e.beginPath(),e.moveTo(0,r),e.lineTo(512,r),e.stroke();e.strokeStyle="rgba(85, 82, 72, 0.72)",e.lineWidth=10,e.strokeRect(5,5,502,246);const o=Ae(818);for(let r=0;r<28;r++)e.fillStyle=`rgba(60, 52, 34, ${.15+o()*.25})`,e.fillRect(20+o()*472,20+o()*216,2+o()*3,2+o()*3);const a=new Re(t);return a.colorSpace=xe,a.anisotropy=s,a.needsUpdate=!0,a}function Xi(s,t,e,n,i){const a=Ot(512,512),r=Ot(512,512),l=Ot(512,512),c=Ae(n);a.ctx.fillStyle=`rgb(${s[0]},${s[1]},${s[2]})`,a.ctx.fillRect(0,0,512,512),r.ctx.fillStyle="#848484",r.ctx.fillRect(0,0,512,512),l.ctx.fillStyle="#cecece",l.ctx.fillRect(0,0,512,512);for(let u=0;u<72;u++){const f=c()*512,d=c()*512,v=22+c()*88,x=c()<.55,g=a.ctx.createRadialGradient(f,d,2,f,d,v);g.addColorStop(0,x?"rgba(0,0,0,0.09)":"rgba(255,255,255,0.06)"),g.addColorStop(1,"rgba(0,0,0,0)"),a.ctx.fillStyle=g,a.ctx.beginPath(),a.ctx.arc(f,d,v,0,Math.PI*2),a.ctx.fill()}if(e)for(let d=0;d<4;d++){const v=d*128;a.ctx.fillStyle="rgba(0, 0, 0, 0.22)",a.ctx.fillRect(0,v,512,2.5),r.ctx.fillStyle="#323232",r.ctx.fillRect(0,v,512,2.5);for(let x=0;x<16;x++){const g=v+4+c()*120;a.ctx.fillStyle=c()<.5?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.035)",a.ctx.fillRect(0,g,512,1.5),r.ctx.fillStyle=c()<.5?"#727272":"#949494",r.ctx.fillRect(0,g,512,1.5)}for(const x of[512*.25,512*.75]){a.ctx.fillStyle="rgba(14, 18, 24, 0.48)",a.ctx.beginPath(),a.ctx.arc(x,v+128*.5,6,0,Math.PI*2),a.ctx.fill();const g=r.ctx.createRadialGradient(x,v+128*.5,1,x,v+128*.5,7.5);g.addColorStop(0,"#181818"),g.addColorStop(.7,"#484848"),g.addColorStop(1,"#848484"),r.ctx.fillStyle=g,r.ctx.beginPath(),r.ctx.arc(x,v+128*.5,7.5,0,Math.PI*2),r.ctx.fill()}}else a.ctx.strokeStyle="rgba(10, 14, 20, 0.28)",a.ctx.lineWidth=2.5,a.ctx.strokeRect(1.5,1.5,509,509),a.ctx.beginPath(),a.ctx.moveTo(512*.5,0),a.ctx.lineTo(512*.5,512),a.ctx.moveTo(0,512*.5),a.ctx.lineTo(512,512*.5),a.ctx.stroke(),r.ctx.strokeStyle="#3c3c3c",r.ctx.lineWidth=3,r.ctx.stroke();for(let u=0;u<11e3;u++){const f=c()*512,d=c()*512,v=c()<.5?255:0;a.ctx.fillStyle=`rgba(${v},${v},${v},0.042)`,a.ctx.fillRect(f,d,2,2),r.ctx.fillStyle=v?"#9e9e9e":"#646464",r.ctx.fillRect(f,d,2,2)}if(t>0){const u=$n(n+713,16),f=l.ctx.getImageData(0,0,512,512),d=a.ctx.getImageData(0,0,512,512),v=f.data,x=d.data;for(let g=0;g<512;g++)for(let p=0;p<512;p++){const S=u(p/512,g/512),_=Math.max(0,Math.min(1,(S-.44)*2.8))*t;if(_>.01){const m=(g*512+p)*4,y=Math.round(v[m]*(1-_*.62)+28*(_*.62));v[m]=y,v[m+1]=y,v[m+2]=y;const M=1-_*.22;x[m]=Math.round(x[m]*M),x[m+1]=Math.round(x[m+1]*M),x[m+2]=Math.round(x[m+2]*M)}}l.ctx.putImageData(f,0,0),a.ctx.putImageData(d,0,0)}const h=Xe(r.cv,1.65);return{map:ae(a.cv,1,1,!0,i),normalMap:ae(h,1,1,!1,i),roughnessMap:ae(l.cv,1,1,!1,i)}}function Pg(s){const e=Ot(512,512),n=Ot(512,512),i=Ae(303);e.ctx.fillStyle="#4e2d1d",e.ctx.fillRect(0,0,512,512),n.ctx.fillStyle="#808080",n.ctx.fillRect(0,0,512,512);for(let a=0;a<820;a++){const r=i()*512,l=1+i()*3.5;e.ctx.fillStyle=i()<.5?"rgba(28,14,7,0.22)":"rgba(134,84,48,0.13)",e.ctx.fillRect(r,0,l,512),n.ctx.fillStyle=i()<.5?"#727272":"#909090",n.ctx.fillRect(r,0,l,512)}for(let a=0;a<2;a++){const r=a*256+24,l=46,c=208,h=420;e.ctx.strokeStyle="#241109",e.ctx.lineWidth=6,e.ctx.strokeRect(r,l,c,h),e.ctx.strokeStyle="rgba(224, 180, 98, 0.28)",e.ctx.lineWidth=2,e.ctx.strokeRect(r+8,l+8,c-16,h-16),n.ctx.strokeStyle="#2c2c2c",n.ctx.lineWidth=8,n.ctx.strokeRect(r,l,c,h),n.ctx.strokeStyle="#c4c4c4",n.ctx.lineWidth=4,n.ctx.strokeRect(r+9,l+9,c-18,h-18)}e.ctx.fillStyle="#c49848",e.ctx.fillRect(0,0,512,14),e.ctx.fillRect(0,494,512,18),n.ctx.fillStyle="#dcdcdc",n.ctx.fillRect(0,0,512,14),n.ctx.fillRect(0,494,512,18);const o=Xe(n.cv,1.8);return{map:ae(e.cv,1,1,!0,s),normalMap:ae(o,1,1,!1,s)}}function Lg(s){const e=Ot(512,512),n=Ot(512,512),i=Ot(512,512),o=Ae(1996);e.ctx.fillStyle="#dcd8ce",e.ctx.fillRect(0,0,512,512),n.ctx.fillStyle="#909090",n.ctx.fillRect(0,0,512,512),i.ctx.fillStyle="#1c1c1c",i.ctx.fillRect(0,0,512,512);const a=["#a8a29e","#78716c","#f5f5f4","#b45309","#64748b","#93c5fd"];for(let l=0;l<3200;l++){const c=o()*512,h=o()*512,u=1.5+o()*4.5;e.ctx.fillStyle=a[Math.floor(o()*a.length)],e.ctx.globalAlpha=.45+o()*.42,e.ctx.fillRect(c,h,u,u*(.6+o()*.8))}e.ctx.globalAlpha=1,e.ctx.strokeStyle="#c89e48",e.ctx.lineWidth=2.5,e.ctx.strokeRect(1.5,1.5,509,509),e.ctx.beginPath(),e.ctx.moveTo(512*.5,0),e.ctx.lineTo(512*.5,512),e.ctx.moveTo(0,512*.5),e.ctx.lineTo(512,512*.5),e.ctx.stroke(),n.ctx.strokeStyle="#686868",n.ctx.lineWidth=2.5,n.ctx.strokeRect(1.5,1.5,509,509),n.ctx.beginPath(),n.ctx.moveTo(512*.5,0),n.ctx.lineTo(512*.5,512),n.ctx.moveTo(0,512*.5),n.ctx.lineTo(512,512*.5),n.ctx.stroke();for(let l=0;l<18;l++){const c=o()*512,h=o()*512,u=40+o()*96,f=i.ctx.createRadialGradient(c,h,4,c,h,u);f.addColorStop(0,"rgba(90, 90, 90, 0.36)"),f.addColorStop(1,"rgba(90, 90, 90, 0)"),i.ctx.fillStyle=f,i.ctx.beginPath(),i.ctx.arc(c,h,u,0,Math.PI*2),i.ctx.fill()}const r=Xe(n.cv,.85);return{map:ae(e.cv,1,1,!0,s),normalMap:ae(r,1,1,!1,s),roughnessMap:ae(i.cv,1,1,!1,s)}}function ua(s,t,e){const n=De[t],i=t==="poolrooms"?1:0,o=t==="yellow_office"||t==="sub_transit"||t==="grand_hotel"||t==="parking_garage"||t==="empty_hospital"?1:0,a=t==="liminal_suburb"?1:0,r=t==="empty_school"?1:0,l=t==="empty_hospital"||t==="empty_supermarket"||t==="dead_mall"||t==="empty_airport"?.44:t==="empty_school"?.36:t==="sub_transit"||t==="parking_garage"||t==="mist_greenhouse"||t==="megablock"?.28:0,c=t==="mist_greenhouse"?.34:t==="liminal_suburb"||t==="megablock"?.22:t==="empty_school"||t==="poolrooms"?.16:0,h=t==="empty_school"?new Dt("#c8763e"):t==="mist_greenhouse"?new Dt("#203b38"):new Dt(n.fogColor),u=t==="poolrooms"?1:t==="mist_greenhouse"?.72:t==="sub_transit"||t==="megablock"||t==="parking_garage"?.55:0,f=t==="poolrooms"?-.1:-99,d=new Dt(n.fixtureColor);s.customProgramCacheKey=()=>`liminal_photo_gi_v9_${t}`,s.onBeforeCompile=v=>{v.uniforms.uLimTime=e,v.uniforms.uLimCeilH={value:n.ceilingHeight},v.uniforms.uLimHasCaustics={value:i},v.uniforms.uLimHasOfficeGi={value:o},v.uniforms.uLimIsSuburb={value:a},v.uniforms.uLimIsSchool={value:r},v.uniforms.uLimFloorReflect={value:l},v.uniforms.uLimMistDensity={value:c},v.uniforms.uLimMistColor={value:h},v.uniforms.uLimGiColor={value:d},v.uniforms.uLimWaterY={value:f},v.uniforms.uLimWetBand={value:u},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vLimWorldPos;
        varying vec3 vLimWorldNormal;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 limWp = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          limWp = instanceMatrix * limWp;
        #endif
        limWp = modelMatrix * limWp;
        vLimWorldPos = limWp.xyz;
        vLimWorldNormal = normalize( mat3( modelMatrix ) * objectNormal );`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uLimTime;
        uniform float uLimCeilH;
        uniform float uLimHasCaustics;
        uniform float uLimHasOfficeGi;
        uniform float uLimIsSuburb;
        uniform float uLimIsSchool;
        uniform float uLimFloorReflect;
        uniform float uLimMistDensity;
        uniform vec3 uLimMistColor;
        uniform vec3 uLimGiColor;
        uniform float uLimWaterY;
        uniform float uLimWetBand;
        varying vec3 vLimWorldPos;
        varying vec3 vLimWorldNormal;

        float limHash(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        // Smooth value noise & 2-octave FBM for truly non-repeating organic real-world surface patina!
        float limNoise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          float a = limHash(i);
          float b = limHash(i + vec2(1.0, 0.0));
          float c = limHash(i + vec2(0.0, 1.0));
          float d = limHash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        float limFbm2(vec2 p) {
          return limNoise2(p) * 0.65 + limNoise2(p * 2.13 + vec2(7.3, 4.1)) * 0.35;
        }

        // Smooth artifact-free dual-layer cellular pool caustic web (zero dark star singularities!)
        float limCausticCell(vec2 uv, float t) {
          vec2 g = floor(uv);
          vec2 f = fract(uv);
          float d1 = 8.0;
          float d2 = 8.0;
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec2 o = vec2(float(x), float(y));
              float h = limHash(g + o);
              vec2 pt = o + 0.5 + 0.36 * sin(t + 6.2831 * vec2(h, fract(h * 19.37)));
              float d = length(pt - f);
              if (d < d1) { d2 = d1; d1 = d; }
              else if (d < d2) { d2 = d; }
            }
          }
          // Bright crisp ridge filaments strictly along Voronoi cell boundaries (real refracted water lens!)
          return pow(1.0 - smoothstep(0.0, 0.24, d2 - d1), 2.2);
        }

        float limCausticNet(vec2 p, float t) {
          float c1 = limCausticCell(p * 1.15 + vec2(t * 0.08, -t * 0.06), t * 0.95);
          float c2 = limCausticCell(p * 1.65 - vec2(t * 0.06, t * 0.09), t * 0.80);
          return clamp((c1 * 0.65 + c2 * 0.55), 0.0, 1.0);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        if (uLimWetBand > 0.01) {
          float inWading = smoothstep(-0.98, -0.68, vLimWorldPos.y);
          float wetProx = (1.0 - smoothstep(-0.22, 0.46, vLimWorldPos.y - uLimWaterY)) * inWading;
          roughnessFactor *= mix(1.0, 0.58, wetProx * uLimWetBand);
        }
        if (uLimIsSuburb > 0.5 && vLimWorldNormal.y > 0.65) {
          float rw1 = sin(vLimWorldPos.x * 0.27 + vLimWorldPos.z * 0.19) * cos(vLimWorldPos.z * 0.31 - vLimWorldPos.x * 0.14);
          float rw2 = sin(vLimWorldPos.x * 0.73 - vLimWorldPos.z * 0.58);
          float wetSlick = smoothstep(-0.15, 0.55, rw1 * 0.65 + rw2 * 0.35);
          roughnessFactor = mix(0.84, 0.28, wetSlick);
        }`).replace("#include <dithering_fragment>",`{
          vec3 wn = normalize(vLimWorldNormal);
          vec3 viewV = normalize(cameraPosition - vLimWorldPos);
          float isWall = 1.0 - smoothstep(0.45, 0.82, abs(wn.y));
          float isFloor = smoothstep(0.55, 0.92, wn.y);
          float isCeil = smoothstep(0.55, 0.92, -wn.y);

          // Deep realistic architectural contact AO & subtle floor-baseboard moisture/dust patina!
          float floorAO = mix(0.46, 1.0, smoothstep(0.0, 0.72, abs(vLimWorldPos.y)));
          float ceilAO = mix(0.56, 1.0, smoothstep(0.0, 0.62, max(0.0, uLimCeilH - vLimWorldPos.y)));
          float ao = mix(1.0, floorAO * ceilAO, isWall);

          // TRUE NON-REPEATING MULTI-SCALE ORGANIC FBM PATINA, FOOT-TRAFFIC POLISH LANES & CLOSE-RANGE MICRO-GRAIN!
          float viewDist = length(cameraPosition - vLimWorldPos);
          float fbmMacro = limFbm2(vLimWorldPos.xz * 0.14 + vec2(vLimWorldPos.y * 0.25));
          float fbmMid = limFbm2(vLimWorldPos.xz * 0.58 - vec2(vLimWorldPos.y * 0.42));
          float w1 = (fbmMacro - 0.5) * 2.0;
          float w2 = (fbmMid - 0.5) * 2.0;
          float w3 = sin(vLimWorldPos.x * 1.13 + vLimWorldPos.z * 1.49) * 0.5 + cos(vLimWorldPos.x * 2.17 - vLimWorldPos.z * 1.73) * 0.5;
          // Crisp high-frequency close-range micro-grain (eliminates smooth plastic CG look right in front of feet!)
          float nearFade = 1.0 - smoothstep(1.5, 11.5, viewDist);
          float microTuft = (limHash(floor(vLimWorldPos.xz * 36.0)) - 0.5) * 0.068 + (limHash(floor(vLimWorldPos.xz * 78.0)) - 0.5) * 0.048;
          float macroVar = 0.88 + 0.11 * w1 + 0.055 * w2 + 0.025 * w3 * isFloor + microTuft * nearFade * isFloor;
          gl_FragColor.rgb *= ao * macroVar;

          // REAL-TIME ANALYTICAL OVERHEAD AREA-LIGHT FLOOR REFLECTIONS (Fake SSR for Waxed Tiles, Wood, Terrazzo & Damp Stone!)
          if (uLimFloorReflect > 0.01 && isFloor > 0.5) {
            vec3 R = reflect(-viewV, wn);
            float tCeil = (uLimCeilH - vLimWorldPos.y) / max(0.06, R.y);
            vec2 hitXZ = vLimWorldPos.xz + R.xz * min(tCeil, 48.0);
            // Gentle organic tile/plank micro-imperfection warp so reflections shimmer naturally instead of flat CG mirrors!
            hitXZ += (vec2(fbmMid, limNoise2(vLimWorldPos.xz * 1.7)) - 0.5) * 0.85;
            vec2 fCell = mod(hitXZ + 4.5, 9.0) - 4.5;
            float panelRef = exp(-dot(fCell * vec2(0.85, 0.55), fCell * vec2(0.85, 0.55)) * 0.42);
            float ndv = max(0.0, dot(wn, viewV));
            float fresRef = 0.04 + 0.96 * pow(1.0 - ndv, 3.8);
            // Organic foot-traffic polish modulation across wide corridors!
            float polishMask = 0.55 + 0.45 * smoothstep(0.28, 0.72, fbmMacro);
            float distFade = 1.0 - smoothstep(22.0, 108.0, viewDist);
            gl_FragColor.rgb += uLimGiColor * panelRef * fresRef * uLimFloorReflect * polishMask * distFade;

            // LEVEL 10 SCHOOL: Diagonal Golden-Amber Sunset Window Reflections gleaming across the waxed parquet corridor!
            if (uLimIsSchool > 0.5) {
              float tWin = (-4.6 - vLimWorldPos.x) / min(-0.08, R.x - 0.001);
              if (tWin > 0.0 && tWin < 26.0 && R.x < -0.05) {
                vec3 wHit = vLimWorldPos + R * tWin;
                float winH = smoothstep(1.0, 1.3, wHit.y) * (1.0 - smoothstep(2.9, 3.2, wHit.y));
                float mullion = smoothstep(0.06, 0.14, abs(mod(wHit.z + 1.0, 2.0) - 1.0));
                gl_FragColor.rgb += vec3(0.68, 0.34, 0.12) * winH * mullion * fresRef * polishMask * 0.55;
              }
            }
          }

          // Physical grazing-angle wool-nylon carpet fiber sheen (gives foreground floor tactile real fabric depth!)
          if (uLimHasOfficeGi > 0.5 && isFloor > 0.5) {
            float fres = pow(1.0 - max(0.0, dot(wn, viewV)), 3.2);
            gl_FragColor.rgb += vec3(0.055, 0.050, 0.036) * fres * (0.65 + 0.35 * w3);
          }

          // TRUE CONTINUOUS 2×2 MULTI-FIXTURE ANALYTICAL AREA-LIGHT GLOBAL ILLUMINATION (ZERO CELL SEAMS!)
          // Smoothly sums physical inverse-square light from the 4 surrounding 7.2m fluorescent ceiling troffers + warm floor bounce!
          if (uLimHasOfficeGi > 0.5) {
            vec2 gCoord = vLimWorldPos.xz / 7.2;
            vec2 gBase = floor(gCoord);
            float poolIrrad = 0.0;
            for (int iz = 0; iz <= 1; iz++) {
              for (int ix = 0; ix <= 1; ix++) {
                vec2 fCell = gBase + vec2(float(ix), float(iz));
                vec2 fixWorldXZ = fCell * 7.2;
                float isOrigin = step(length(fCell), 0.5);
                float fHash = limHash(fCell * 29.7 + vec2(4.3, 9.1));
                float rHash = limHash(floor((fixWorldXZ + 21.0) / 42.0) * 13.7 + vec2(3.1, 7.4));
                float roomPower = max(mix(0.18, 1.12, smoothstep(0.18, 0.48, rHash)), isOrigin);
                float bulbOn = max(step(0.22, fHash), isOrigin);
                float lPower = roomPower * bulbOn;

                vec3 toL = vec3(fixWorldXZ.x - vLimWorldPos.x, max(0.08, uLimCeilH - vLimWorldPos.y), fixWorldXZ.y - vLimWorldPos.z);
                float d2 = dot(toL, toL);
                vec3 L = toL / sqrt(d2);
                // Smooth radius window ensures zero popping at cell handoff!
                float win = 1.0 - smoothstep(18.0, 96.0, d2);
                float atten = win / (1.0 + d2 * 0.20);
                float ndlFloor = max(0.0, dot(wn, L));
                float ceilSpill = step(wn.y, -0.5) * exp(-dot(toL.xz, toL.xz) * 0.34) * 0.94;
                float wallGraze = isWall * (0.22 + 0.78 * smoothstep(0.0, uLimCeilH, vLimWorldPos.y)) * atten * 1.18;
                poolIrrad += (ndlFloor * atten * 1.65 + wallGraze + ceilSpill) * lPower;
              }
            }
            // Real-camera deep dynamic range + subtle real-world warm carpet bounce onto lower walls & ceiling underside!
            float giScale = clamp(0.16 + poolIrrad * 1.08, 0.10, 1.66);
            vec3 bounceTint = mix(vec3(0.84, 0.85, 0.82), uLimGiColor * 1.08, clamp(poolIrrad, 0.0, 1.0));
            gl_FragColor.rgb *= bounceTint * giScale;
            // Subtle warm indirect carpet bounce lighting on ceiling & lower walls right under lit bays!
            float warmBounce = clamp(poolIrrad, 0.0, 1.0) * (isCeil * 0.045 + isWall * (1.0 - smoothstep(0.15, 1.45, vLimWorldPos.y)) * 0.034);
            gl_FragColor.rgb += vec3(0.76, 0.66, 0.42) * warmBounce;
            // Delicate real-world dusty stagnant-air depth separation between foreground, midground & far corridors!
            float airDust = smoothstep(16.0, 82.0, viewDist) * 0.14;
            gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.18, 0.17, 0.12), airDust);
          }

          if (uLimIsSuburb > 0.5 && isFloor > 0.5) {
            // Subtle warm sodium-vapor pools under streetlamps + wet indigo twilight sheen on damp asphalt!
            vec2 block = mod(vLimWorldPos.xz + 21.0, 42.0) - 21.0;
            float lp1 = exp(-dot(block - vec2(-2.4, -6.5), block - vec2(-2.4, -6.5)) * 0.028);
            float lp2 = exp(-dot(block - vec2(2.4, -14.5), block - vec2(2.4, -14.5)) * 0.028);
            float lp3 = exp(-dot(block - vec2(-2.4, 12.5), block - vec2(-2.4, 12.5)) * 0.028);
            float lp4 = exp(-dot(block - vec2(2.4, 5.5), block - vec2(2.4, 5.5)) * 0.028);
            float sodiumPool = clamp(lp1 + lp2 + lp3 + lp4, 0.0, 1.35);
            float fresRoad = pow(1.0 - max(0.0, dot(wn, viewV)), 3.0);
            gl_FragColor.rgb += vec3(0.18, 0.105, 0.042) * sodiumPool * (0.55 + 0.85 * fresRoad);
            gl_FragColor.rgb += vec3(0.026, 0.036, 0.068) * fresRoad * (0.55 + 0.45 * w1);
          }

          if (uLimHasCaustics > 0.5) {
            float hAbove = vLimWorldPos.y - uLimWaterY;
            float inWadingRange = smoothstep(-1.10, -0.78, vLimWorldPos.y);

            // Subtle real damp water-wicking patina right above pool waterline
            float dampZone = (1.0 - smoothstep(0.0, 0.28, max(0.0, hAbove))) * smoothstep(-0.08, 0.02, hAbove) * inWadingRange;
            gl_FragColor.rgb *= mix(1.0, 0.82, dampZone * isWall);

            // Rich realistic underwater Poolrooms Beer-Lambert turquoise absorption + crisp sunlight caustics on submerged tiles!
            float subWading = (1.0 - smoothstep(-0.04, 0.03, hAbove)) * inWadingRange;
            float subAbyss = 1.0 - smoothstep(-3.45, -3.28, vLimWorldPos.y);
            float subMask = max(subWading, subAbyss);
            if (subMask > 0.01) {
              float cSub = limCausticNet(vLimWorldPos.xz * 0.60, uLimTime * 0.9);
              float depthTint = clamp((-hAbove) * 1.45, 0.18, 1.0);
              vec3 subTint = mix(vec3(0.32, 0.72, 0.78), vec3(0.14, 0.52, 0.62), depthTint);
              gl_FragColor.rgb *= mix(vec3(1.0), subTint, subMask * 0.92);
              gl_FragColor.rgb += vec3(0.10, 0.32, 0.36) * cSub * subMask * 0.45;
            }
            // Delicate sunlit water-reflected caustics dancing gently up tiled walls & columns!
            if (isWall > 0.1 && hAbove > -0.06 && hAbove < 2.2) {
              float wallFade = smoothstep(-0.04, 0.14, hAbove) * (1.0 - smoothstep(0.35, 2.2, hAbove)) * inWadingRange;
              vec2 wallUv = vec2(vLimWorldPos.x + vLimWorldPos.z, vLimWorldPos.y * 1.25) * 0.48;
              float cWall = limCausticNet(wallUv, uLimTime * 0.85);
              gl_FragColor.rgb += vec3(0.08, 0.22, 0.26) * cWall * wallFade * isWall * 0.24;
            }
            // Gentle neutral-aqua bounce radiosity on ceiling plaster (ZERO blotches or cyan paint!)
            if (wn.y < -0.5) {
              float cCeil = limCausticNet(vLimWorldPos.xz * 0.26, uLimTime * 0.45);
              gl_FragColor.rgb += vec3(0.025, 0.055, 0.062) * (0.55 + 0.45 * cCeil);
            }
          }

          // HEIGHT-LAYERED VOLUMETRIC GROUND MIST & DUSTY ATMOSPHERIC DEPTH HAZE (Conservatory, Suburb, School, Megablock!)
          if (uLimMistDensity > 0.01) {
            float hLayer = 1.0 - smoothstep(-0.3, 2.8, vLimWorldPos.y);
            float mDist = smoothstep(14.0, 84.0, viewDist);
            float mSwirl = 0.72 + 0.28 * limNoise2(vLimWorldPos.xz * 0.16 + vec2(uLimTime * 0.04, -uLimTime * 0.03));
            float mFac = clamp(hLayer * mDist * uLimMistDensity * mSwirl, 0.0, 0.48);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, uLimMistColor, mFac);
          }

          // SUBTLE DEEP-DRIFT ARCHITECTURAL "LIGHTMAP SEAM / GENERATION DRIFT" DISCONTINUITY (>150m from origin!)
          float worldRadius = length(vLimWorldPos.xz);
          float deepDrift = smoothstep(145.0, 440.0, worldRadius);
          if (deepDrift > 0.01) {
            vec2 gCell = floor(vLimWorldPos.xz / 4.2);
            float gh = limHash(gCell * 17.3 + vec2(3.7, 11.9));
            if (gh > 1.0 - deepDrift * 0.15) {
              // Subtle uncanny chunk-boundary lighting mismatch & cold desaturated shadow block (ZERO neon/cartoon glitch!)
              float gLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
              vec3 coldBlock = mix(gl_FragColor.rgb, vec3(gLum * 0.88, gLum * 0.92, gLum * 0.96), 0.42) * (0.76 + 0.12 * fract(gh * 31.7));
              float flickerDip = 1.0 - 0.14 * step(0.92, sin(uLimTime * 19.0 + gh * 80.0)) * deepDrift;
              gl_FragColor.rgb = mix(gl_FragColor.rgb, coldBlock * flickerDip, deepDrift * 0.82);
            }
          }
        }
        #include <dithering_fragment>`)}}function Ig(s){return new Ze({transparent:!0,depthWrite:!1,side:Dn,uniforms:{uTime:s,uShallowColor:{value:new Dt("#1398a6")},uDeepColor:{value:new Dt("#063848")},uCausticColor:{value:new Dt("#7ee8ec")}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float w1 = sin(wp.x * 1.45 + uTime * 1.25) * 0.008;
        float w2 = cos(wp.z * 1.75 - uTime * 1.05) * 0.007;
        float w3 = sin((wp.x - wp.z) * 2.6 + uTime * 1.7) * 0.003;
        wp.y += w1 + w2 + w3;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform vec3 uCausticColor;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      float wHash(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float poolCausticLayer(vec2 uv, float t) {
        vec2 g = floor(uv);
        vec2 f = fract(uv);
        float d1 = 8.0;
        float d2 = 8.0;
        for (int y = -1; y <= 1; y++) {
          for (int x = -1; x <= 1; x++) {
            vec2 o = vec2(float(x), float(y));
            float h = wHash(g + o);
            vec2 pt = o + 0.5 + 0.36 * sin(t + 6.2831 * vec2(h, fract(h * 19.37)));
            float d = length(pt - f);
            if (d < d1) { d2 = d1; d1 = d; }
            else if (d < d2) { d2 = d; }
          }
        }
        return pow(1.0 - smoothstep(0.0, 0.22, d2 - d1), 2.3);
      }

      float poolCaustic(vec2 p, float t) {
        float c1 = poolCausticLayer(p * 1.15 + vec2(t * 0.08, -t * 0.06), t * 1.0);
        float c2 = poolCausticLayer(p * 1.70 - vec2(t * 0.06, t * 0.09), t * 0.85);
        return clamp(c1 * 0.65 + c2 * 0.55, 0.0, 1.0);
      }

        // Real-time analytical ray-trace of the infinite 42m x 42m 2D Poolrooms grid (skylights, beams, columns & arches!)
      vec3 tracePoolroomsReflection(vec3 origin, vec3 R) {
        float ceilY = 8.6;
        float tCeil = (ceilY - origin.y) / max(0.025, R.y);
        vec3 hit = origin + R * tCeil;
        vec2 cell = mod(hit.xz + 21.0, 42.0) - 21.0;

        // Sunlit plastered Poolrooms ceiling with balanced linear-HDR aqua bounce (NEVER blows out to white!)
        vec3 envCol = vec3(0.20, 0.34, 0.38);
        // Transverse grid beams at cell borders (±21m) & inner lines (±9.5m)
        float bx = min(abs(abs(cell.x) - 21.0), abs(abs(cell.x) - 9.5));
        float bz = min(abs(abs(cell.y) - 21.0), abs(abs(cell.y) - 9.5));
        float beam = min(bx, bz);
        envCol *= mix(0.62, 1.0, smoothstep(0.28, 0.56, beam));

        // Crisp recessed skylight well reflection at center of each 42m x 42m hall
        float skyX = 1.0 - smoothstep(3.2, 4.2, abs(cell.x));
        float skyZ = 1.0 - smoothstep(3.2, 4.2, abs(cell.y));
        float skyWindow = skyX * skyZ;
        envCol = mix(envCol, vec3(0.76, 0.84, 0.84), skyWindow);

        // Soft 2D repeating colonnade silhouette reflections along the ray!
        vec3 midPt = origin + R * min(tCeil * 0.48, 18.0);
        vec2 mCell = mod(midPt.xz + 21.0, 42.0) - 21.0;
        vec2 colD = abs(abs(mCell) - vec2(9.5));
        float colMask = smoothstep(0.50, 0.95, length(colD));
        envCol *= mix(0.68, 1.0, colMask);

        // Soft distance mist fade into Poolrooms distant horizon fog
        envCol = mix(envCol, vec3(0.22, 0.36, 0.40), smoothstep(34.0, 145.0, tCeil));
        return envCol;
      }

      void main() {
        vec2 wp = vWorldPos.xz;
        // Organic gentle liquid indoor-pool capillary ripples!
        float nx = cos(wp.x * 1.45 + uTime * 1.25) * 0.032
                 + cos(wp.x * 3.4 - wp.y * 2.1 + uTime * 1.85) * 0.020
                 + sin(wp.x * 6.2 + wp.y * 4.8 - uTime * 2.5) * 0.011;
        float nz = -sin(wp.y * 1.75 - uTime * 1.05) * 0.032
                 + sin(wp.x * 2.5 + wp.y * 3.8 - uTime * 1.65) * 0.019
                 + cos(wp.x * 5.4 - wp.y * 5.8 + uTime * 2.2) * 0.011;
        vec3 N = normalize(vec3(-nx, 1.0, -nz));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 R = reflect(-V, N);

        // True Physical Schlick Fresnel for clear water (IOR 1.333 -> F0 = 0.02)
        float ndotv = max(0.0, dot(N, V));
        float fresnel = 0.02 + 0.98 * pow(1.0 - ndotv, 4.4);

        // Real-time ray-traced rippling reflection of ceiling skylights, walls & columns!
        vec3 reflection = tracePoolroomsReflection(vWorldPos, R);

        // Shimmering analytical caustic filaments dancing on shallow water
        float caustic = poolCaustic(wp * 0.66, uTime * 0.66);

        // Crisp sunlit skylight specular glints dancing across micro-ripples
        vec3 L1 = normalize(vec3(0.22, 0.94, 0.24));
        float spec = pow(max(0.0, dot(N, normalize(L1 + V))), 150.0);

        // Crisp pool-edge meniscus line along tiled basin borders
        float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float meniscus = (1.0 - smoothstep(0.0, 0.018, edgeDist)) * 0.14;

        vec3 waterTint = mix(uDeepColor, uShallowColor, 0.34 + 0.36 * caustic);
        vec3 col = mix(waterTint, reflection, clamp(0.08 + fresnel * 0.64, 0.08, 0.74))
                 + uCausticColor * (caustic * 0.14 + meniscus * 0.7)
                 + vec3(0.86, 0.94, 0.94) * (spec * 0.48);
        col = min(col, vec3(0.74));

        // Crystal-clear aquamarine when looking down, rippling architectural mirror at grazing angles!
        float dist = length(cameraPosition - vWorldPos);
        float alpha = clamp(0.46 + fresnel * 0.44 + caustic * 0.07 + meniscus, 0.46, 0.90);
        alpha *= (1.0 - smoothstep(75.0, 165.0, dist));
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Dg(s){const t=Math.min(8,Math.max(1,s)),e={value:0},n=yt=>{let P;return()=>P!==void 0?P:P=yt()},i=n(()=>Rg(t)),o=n(()=>Pg(t)),a=n(()=>Cs([226,218,206],33,t)),r=n(()=>Lg(t)),l=n(()=>Xi([188,194,202],.1,!0,43,t)),c=n(()=>Xi([124,128,126],.25,!0,62,t)),h=n(()=>Cg(t)),u=n(()=>Cs([196,206,216],82,t)),f=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ot(512,512),k=Ae(919),J=$n(912,16);P.ctx.fillStyle="#26282d",P.ctx.fillRect(0,0,512,512),C.ctx.fillStyle="#808080",C.ctx.fillRect(0,0,512,512),E.ctx.fillStyle="#a8a8a8",E.ctx.fillRect(0,0,512,512);const q=P.ctx.getImageData(0,0,512,512),ct=C.ctx.getImageData(0,0,512,512),st=E.ctx.getImageData(0,0,512,512);for(let Tt=0;Tt<512;Tt++)for(let ee=0;ee<512;ee++){const he=(Tt*512+ee)*4,Me=J(ee/512,Tt/512),Ue=(k()-.5)*18,ve=k()<.07?20+k()*16:0,Ge=34+(Me-.5)*14+Ue+ve;q.data[he]=Math.max(12,Math.min(92,Math.round(Ge))),q.data[he+1]=Math.max(12,Math.min(94,Math.round(Ge+1))),q.data[he+2]=Math.max(14,Math.min(100,Math.round(Ge+3)));const Ft=Math.max(40,Math.min(220,Math.round(128+Ue*2.4+ve*1.4)));ct.data[he]=Ft,ct.data[he+1]=Ft,ct.data[he+2]=Ft;const Ne=Math.max(85,Math.min(225,Math.round(168-(Me-.5)*60+Ue*.8)));st.data[he]=Ne,st.data[he+1]=Ne,st.data[he+2]=Ne}P.ctx.putImageData(q,0,0),C.ctx.putImageData(ct,0,0),E.ctx.putImageData(st,0,0),P.ctx.strokeStyle="rgba(12, 13, 16, 0.42)",P.ctx.lineWidth=1.6;for(let Tt=0;Tt<4;Tt++){let ee=k()*512,he=k()*512;P.ctx.beginPath(),P.ctx.moveTo(ee,he);for(let Me=0;Me<8;Me++)ee+=(k()-.5)*48,he+=(k()-.5)*48,P.ctx.lineTo(ee,he);P.ctx.stroke()}const xt=Xe(C.cv,1.35);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(xt,1,1,!1,t),roughnessMap:ae(E.cv,1,1,!1,t)}},d=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ae(909),k=$n(907,16);P.ctx.fillStyle="#cbc6ba",P.ctx.fillRect(0,0,512,512),C.ctx.fillStyle="#808080",C.ctx.fillRect(0,0,512,512);const J=24;for(let ct=0;ct<512;ct+=J){const st=P.ctx.createLinearGradient(0,ct,0,ct+J);st.addColorStop(0,"#d2cdc2"),st.addColorStop(.86,"#c2bdb2"),st.addColorStop(.95,"#9d988e"),st.addColorStop(1,"#858078"),P.ctx.fillStyle=st,P.ctx.fillRect(0,ct,512,J),C.ctx.fillStyle="#bcbcbc",C.ctx.fillRect(0,ct,512,J-3),C.ctx.fillStyle="#4c4c4c",C.ctx.fillRect(0,ct+J-3,512,3)}for(let ct=0;ct<4200;ct++){const st=E()*512,xt=E()*512,Tt=k(st/512,xt/512);P.ctx.fillStyle=E()<.5?`rgba(28,30,32,${.03+Tt*.035})`:"rgba(255,255,255,0.02)",P.ctx.fillRect(st,xt,3,2)}const q=Xe(C.cv,.95);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(q,1,1,!1,t)}},v=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ot(512,512),k=Ae(19981);P.ctx.fillStyle="#9b6b3e",P.ctx.fillRect(0,0,512,512),C.ctx.fillStyle="#808080",C.ctx.fillRect(0,0,512,512),E.ctx.fillStyle="#5c5c5c",E.ctx.fillRect(0,0,512,512);const J=32,q=128;for(let st=0;st<512;st+=J){const xt=st/J%2*64;for(let Tt=-q;Tt<512+q;Tt+=q){const ee=(k()-.5)*28,he=Math.max(85,Math.min(205,Math.round(154+ee))),Me=Math.max(58,Math.min(156,Math.round(108+ee*.75))),Ue=Math.max(30,Math.min(96,Math.round(62+ee*.45)));P.ctx.fillStyle=`rgb(${he},${Me},${Ue})`,P.ctx.fillRect(st+1,Tt+xt+1,J-2,q-2);for(let Ge=0;Ge<5;Ge++)P.ctx.fillStyle=k()<.5?"rgba(54, 30, 12, 0.14)":"rgba(224, 184, 130, 0.10)",P.ctx.fillRect(st+2+k()*(J-5),Tt+xt+2,1.5,q-4);P.ctx.strokeStyle="rgba(42, 24, 10, 0.45)",P.ctx.lineWidth=1.5,P.ctx.strokeRect(st+.5,Tt+xt+.5,J-1,q-1),C.ctx.strokeStyle="#383838",C.ctx.lineWidth=2,C.ctx.strokeRect(st+.5,Tt+xt+.5,J-1,q-1);const ve=Math.round(64+k()*44);E.ctx.fillStyle=`rgb(${ve},${ve},${ve})`,E.ctx.fillRect(st+1,Tt+xt+1,J-2,q-2)}}const ct=Xe(C.cv,1.05);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(ct,1,1,!1,t),roughnessMap:ae(E.cv,1,1,!1,t)}},x=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ot(512,512),k=Ae(31411),J=8,q=512/J;for(let st=0;st<J;st++)for(let xt=0;xt<J;xt++){const ee=(xt+st)%2===0?228:206,he=(k()-.5)*8;P.ctx.fillStyle=`rgb(${Math.round(ee+he)},${Math.round(ee+he-2)},${Math.round(ee+he-6)})`,P.ctx.fillRect(xt*q,st*q,q,q),P.ctx.strokeStyle="rgba(130, 138, 144, 0.35)",P.ctx.lineWidth=1.5,P.ctx.strokeRect(xt*q+.5,st*q+.5,q-1,q-1),C.ctx.fillStyle="#cfcfcf",C.ctx.fillRect(xt*q+1,st*q+1,q-2,q-2),C.ctx.strokeStyle="#606060",C.ctx.strokeRect(xt*q+.5,st*q+.5,q-1,q-1);const Me=Math.round(42+k()*34);E.ctx.fillStyle=`rgb(${Me},${Me},${Me})`,E.ctx.fillRect(xt*q,st*q,q,q)}for(let st=0;st<65;st++){P.ctx.strokeStyle=`rgba(38, 42, 48, ${.06+k()*.08})`,P.ctx.lineWidth=1+k()*1.5,P.ctx.beginPath();const xt=k()*512,Tt=k()*512;P.ctx.moveTo(xt,Tt),P.ctx.lineTo(xt+(k()-.5)*32,Tt+(k()-.5)*32),P.ctx.stroke()}const ct=Xe(C.cv,.65);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(ct,1,1,!1,t),roughnessMap:ae(E.cv,1,1,!1,t)}},g=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ae(19993),k=["#3b6eb5","#c84b4b","#d4a634","#3d9970"],J=4,q=512/J;for(let st=0;st<J;st++)for(let xt=0;xt<J;xt++)P.ctx.fillStyle=k[(xt+st*2)%k.length],P.ctx.fillRect(xt*q,st*q,q,q),P.ctx.strokeStyle="rgba(20, 20, 28, 0.45)",P.ctx.lineWidth=3,P.ctx.strokeRect(xt*q+1.5,st*q+1.5,q-3,q-3),C.ctx.fillStyle="#b4b4b4",C.ctx.fillRect(xt*q+2,st*q+2,q-4,q-4),C.ctx.strokeStyle="#383838",C.ctx.lineWidth=4,C.ctx.strokeRect(xt*q+2,st*q+2,q-4,q-4);for(let st=0;st<512;st+=8)for(let xt=0;xt<512;xt+=8)C.ctx.fillStyle=(xt+st)%16===0?"#dcdcdc":"#969696",C.ctx.fillRect(xt,st,4,4),E()<.25&&(P.ctx.fillStyle="rgba(255,255,255,0.035)",P.ctx.fillRect(xt,st,4,4));const ct=Xe(C.cv,1.05);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(ct,1,1,!1,t)}},p=()=>{const P=Ot(512,512),C=Ae(19995),E=P.ctx.createLinearGradient(0,0,0,512);E.addColorStop(0,"#88b4d8"),E.addColorStop(.58,"#b9d6ec"),E.addColorStop(.6,"#e8d88a"),E.addColorStop(.66,"#d96e7a"),E.addColorStop(.68,"#d9d4c6"),E.addColorStop(1,"#c4bfb0"),P.ctx.fillStyle=E,P.ctx.fillRect(0,0,512,512),P.ctx.fillStyle="rgba(250, 250, 246, 0.65)";for(const[k,J,q]of[[110,120,48],[150,114,38],[360,170,52],[405,166,36]])P.ctx.beginPath(),P.ctx.arc(k,J,q,0,Math.PI*2),P.ctx.fill();for(let k=0;k<3200;k++)P.ctx.fillStyle=C()<.5?"rgba(0,0,0,0.025)":"rgba(255,255,255,0.02)",P.ctx.fillRect(C()*512,C()*512,2,2);return{map:ae(P.cv,1,1,!0,t)}},S=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ot(512,512),k=Ae(14001),J=$n(14002,16);P.ctx.fillStyle="#1b281e",P.ctx.fillRect(0,0,512,512),C.ctx.fillStyle="#383838",C.ctx.fillRect(0,0,512,512),E.ctx.fillStyle="#b4b4b4",E.ctx.fillRect(0,0,512,512);const q=6,ct=512/q;for(let xt=0;xt<q;xt++){const Tt=xt*ct;let ee=-(xt%2*44);for(;ee<512;){const he=68+Math.floor(k()*58),Me=48+Math.floor(k()*26),Ue=J((ee+30)/512,(Tt+30)/512);P.ctx.fillStyle=`rgb(${Me-Math.round(Ue*10)},${Me+6+Math.round(Ue*12)},${Me+4})`,P.ctx.fillRect(ee+3,Tt+3,he-6,ct-6),C.ctx.fillStyle="#c8c8c8",C.ctx.fillRect(ee+4,Tt+4,he-8,ct-8);const ve=Math.round(62+(1-Ue)*76);E.ctx.fillStyle=`rgb(${ve},${ve},${ve})`,E.ctx.fillRect(ee+3,Tt+3,he-6,ct-6),ee+=he}}const st=Xe(C.cv,1.55);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(st,1,1,!1,t),roughnessMap:ae(E.cv,1,1,!1,t)}},_=()=>{const P=Ot(512,512),C=Ot(512,512),E=Ae(14009);P.ctx.fillStyle="#2d322a",P.ctx.fillRect(0,0,512,512),C.ctx.fillStyle="#3c3c3c",C.ctx.fillRect(0,0,512,512);const k=32,J=96;for(let ct=0;ct<512/k;ct++){const st=ct*k,xt=ct%2*(J*.5);for(let Tt=-J;Tt<512+J;Tt+=J){const ee=(E()-.5)*26,he=E()<.24?18:0;P.ctx.fillStyle=`rgb(${Math.round(98+ee-he)},${Math.round(58+ee*.6+he)},${Math.round(46+ee*.4)})`,P.ctx.fillRect(Tt+xt+3,st+3,J-6,k-6),C.ctx.fillStyle="#c4c4c4",C.ctx.fillRect(Tt+xt+4,st+4,J-8,k-8)}}const q=Xe(C.cv,1.45);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(q,1,1,!1,t)}},m=yt=>{let P;switch(yt){case"poolrooms":{const C=ho([194,204,204],[116,134,138],10,10,.72,11,t,!1),E=ho([208,216,215],[134,150,152],10,10,.64,12,t,!0),k=ho([214,220,220],[148,162,164],12,12,.6,14,t,!0),J=Cs([204,212,212],13,t);P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.54,.54),roughnessMap:C.roughnessMap,roughness:.56,metalness:.04}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.42,.42),roughnessMap:E.roughnessMap,roughness:.48,metalness:.03}),ceiling:new et({map:J.map,normalMap:J.normalMap,normalScale:new Z(.32,.32),roughness:.82,metalness:0}),pillar:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.36,.36),roughnessMap:k.roughnessMap,roughness:.44,metalness:.03}),accent:new et({color:"#147a82",roughness:.28,metalness:.1}),trim:new et({color:"#aebbc4",roughness:.32,metalness:.42}),glass:new et({color:"#cceef2",roughness:.06,metalness:.24,transparent:!0,opacity:.28}),fixtureEmissive:new et({color:"#f4fbfc",emissive:new Dt("#e8f7fa"),emissiveIntensity:1.75,roughness:.22})};break}case"yellow_office":{const C=Ag(t),E=Tr("#8d7b48","rgba(72, 58, 24, 0.36)","#b8a056",!1,t),k=h(),J=i();P={floor:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.75,.75),roughnessMap:E.roughnessMap,roughness:1,metalness:0}),wall:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.46,.46),roughnessMap:C.roughnessMap,roughness:1,metalness:.02}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.55,.55),roughness:.94}),pillar:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.46,.46),roughnessMap:C.roughnessMap,roughness:1,metalness:.02}),accent:new et({color:"#6b5c34",roughness:.72,metalness:.1}),trim:new et({color:"#3b301c",roughness:.64,metalness:.06}),glass:new et({color:"#dde2d5",roughness:.06,metalness:.35,transparent:!0,opacity:.18}),fixtureEmissive:new et({map:J,emissiveMap:J,color:"#fffdf2",emissive:new Dt("#fff5cf"),emissiveIntensity:3.8,roughness:.22})};break}case"sub_transit":{const C=Xi([76,82,90],.98,!1,21,t),E=ho([222,226,228],[122,130,136],10,6,.74,22,t,!1),k=Xi([56,62,70],.25,!0,23,t);P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.75,.75),roughnessMap:C.roughnessMap,roughness:.5,metalness:.16}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.55,.55),roughnessMap:E.roughnessMap,roughness:.34,metalness:.08}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.65,.65),roughness:.84}),pillar:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.7,.7),roughness:.7}),accent:new et({color:"#d97706",roughness:.38,metalness:.32}),trim:new et({color:"#334155",roughness:.32,metalness:.76}),glass:new et({color:"#94a3b8",roughness:.12,metalness:.28,transparent:!0,opacity:.36}),fixtureEmissive:new et({color:"#ffedd5",emissive:new Dt("#fdba74"),emissiveIntensity:2.4,roughness:.2})};break}case"grand_hotel":{const C=Tr("#601921","#96472c","#d8a64e",!0,t),E=o(),k=a();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.72,.72),roughness:.94}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.7,.7),roughness:.44,metalness:.08}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.35,.35),roughness:.86}),pillar:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.68,.68),roughness:.42,metalness:.1}),accent:new et({color:"#c89b44",roughness:.24,metalness:.84}),trim:new et({color:"#2b160d",roughness:.38,metalness:.14}),glass:new et({color:"#fef3c7",roughness:.08,metalness:.28,transparent:!0,opacity:.32}),fixtureEmissive:new et({color:"#fff7ed",emissive:new Dt("#fde68a"),emissiveIntensity:2.35,roughness:.22})};break}case"dead_mall":{const C=r(),E=Cs([224,222,218],42,t),k=l();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.36,.36),roughnessMap:C.roughnessMap,roughness:.22,metalness:.14}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.4,.4),roughness:.64}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.55,.55),roughness:.78}),pillar:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.4,.4),roughness:.42,metalness:.08}),accent:new et({color:"#a855f7",emissive:new Dt("#7e22ce"),emissiveIntensity:.35,roughness:.32}),trim:new et({color:"#c49b4a",roughness:.24,metalness:.86}),glass:new et({color:"#e0f2fe",roughness:.05,metalness:.3,transparent:!0,opacity:.3}),fixtureEmissive:new et({color:"#faf5ff",emissive:new Dt("#f3e8ff"),emissiveIntensity:2.25,roughness:.2})};break}case"megablock":{const C=Xi([112,118,126],.5,!0,51,t),E=Xi([88,94,102],.8,!1,52,t);P={floor:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.75,.75),roughnessMap:E.roughnessMap,roughness:.44,metalness:.14}),wall:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.85,.85),roughnessMap:C.roughnessMap,roughness:.68,metalness:.06}),ceiling:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.7,.7),roughness:.84}),pillar:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.85,.85),roughness:.62,metalness:.08}),accent:new et({color:"#64748b",roughness:.38,metalness:.65}),trim:new et({color:"#1e293b",roughness:.3,metalness:.82}),glass:new et({color:"#cbd5e1",roughness:.1,metalness:.26,transparent:!0,opacity:.32}),fixtureEmissive:new et({color:"#f8fafc",emissive:new Dt("#e0f2fe"),emissiveIntensity:2.45,roughness:.18})};break}case"parking_garage":{const C=Xi([68,72,76],.9,!1,61,t),E=c();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.82,.82),roughnessMap:C.roughnessMap,roughness:.54,metalness:.12}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.75,.75),roughnessMap:E.roughnessMap,roughness:.78,metalness:.04}),ceiling:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.65,.65),roughness:.88}),pillar:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.75,.75),roughness:.74}),accent:new et({color:"#eab308",roughness:.58,metalness:.08}),trim:new et({color:"#334155",roughness:.45,metalness:.62}),glass:new et({color:"#cbd5e1",roughness:.1,metalness:.25,transparent:!0,opacity:.28}),fixtureEmissive:new et({color:"#f8fffe",emissive:new Dt("#e6fff5"),emissiveIntensity:3.2,roughness:.18})};break}case"empty_hospital":{const C=ho([210,222,214],[164,178,170],6,6,.92,71,t,!0),E=Cs([206,220,214],72,t),k=h(),J=i();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.32,.32),roughnessMap:C.roughnessMap,roughness:.22,metalness:.08}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.35,.35),roughness:.68,metalness:.02}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.5,.5),roughness:.92}),pillar:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.35,.35),roughness:.66}),accent:new et({color:"#478a7c",roughness:.44,metalness:.12}),trim:new et({color:"#475569",roughness:.36,metalness:.34}),glass:new et({color:"#d1fae5",roughness:.06,metalness:.24,transparent:!0,opacity:.26}),fixtureEmissive:new et({map:J,emissiveMap:J,color:"#f4fffd",emissive:new Dt("#dcfff8"),emissiveIntensity:3.4,roughness:.2})};break}case"empty_airport":{const C=r(),E=u();P={floor:new et({map:C.map,color:"#8894a2",normalMap:C.normalMap,normalScale:new Z(.34,.34),roughnessMap:C.roughnessMap,roughness:.18,metalness:.22}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.35,.35),roughness:.48,metalness:.24}),ceiling:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.3,.3),roughness:.62,metalness:.18}),pillar:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.35,.35),roughness:.36,metalness:.42}),accent:new et({color:"#0284c7",roughness:.32,metalness:.28}),trim:new et({color:"#334155",roughness:.26,metalness:.78}),glass:new et({color:"#0c192c",roughness:.04,metalness:.58,transparent:!0,opacity:.52}),fixtureEmissive:new et({color:"#f0f9ff",emissive:new Dt("#bae6fd"),emissiveIntensity:2.8,roughness:.18})};break}case"liminal_suburb":{const C=f(),E=d(),k=c();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.72,.72),roughnessMap:C.roughnessMap,roughness:.78,metalness:.06}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.45,.45),roughness:.8,metalness:.02}),ceiling:new et({color:"#1b1a2c",roughness:1,metalness:0}),pillar:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.6,.6),roughness:.84}),accent:new et({color:"#e2e8f0",roughness:.65,metalness:.04}),trim:new et({color:"#383b42",roughness:.72,metalness:.06}),glass:new et({color:"#fde68a",roughness:.08,metalness:.22,transparent:!0,opacity:.42}),fixtureEmissive:new et({color:"#fff4d6",emissive:new Dt("#ffaa44"),emissiveIntensity:3.4,roughness:.16})};break}case"empty_school":{const C=v(),E=Cs([228,221,206],101,t),k=h();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.55,.55),roughnessMap:C.roughnessMap,roughness:.34,metalness:.06}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.32,.32),roughness:.78,metalness:.02}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.45,.45),roughness:.92}),pillar:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.32,.32),roughness:.74}),accent:new et({color:"#6b8c7a",roughness:.68,metalness:.04}),trim:new et({color:"#5c3c24",roughness:.56,metalness:.06}),glass:new et({color:"#ffcf96",emissive:new Dt("#ff8e3c"),emissiveIntensity:1.45,roughness:.14,metalness:.12,transparent:!0,opacity:.68}),fixtureEmissive:new et({color:"#fff4e0",emissive:new Dt("#ffd394"),emissiveIntensity:2.8,roughness:.2})};break}case"empty_supermarket":{const C=x(),E=u(),k=l(),J=i();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.32,.32),roughnessMap:C.roughnessMap,roughness:.24,metalness:.1}),wall:new et({map:E.map,color:"#e8eaec",normalMap:E.normalMap,normalScale:new Z(.3,.3),roughness:.66}),ceiling:new et({map:k.map,color:"#dce2e8",normalMap:k.normalMap,normalScale:new Z(.42,.42),roughness:.8}),pillar:new et({color:"#d8dee4",roughness:.58,metalness:.12}),accent:new et({color:"#dc2626",roughness:.38,metalness:.14}),trim:new et({color:"#1d4ed8",roughness:.42,metalness:.12}),glass:new et({color:"#cffafe",emissive:new Dt("#67e8f9"),emissiveIntensity:.55,roughness:.08,metalness:.22,transparent:!0,opacity:.42}),fixtureEmissive:new et({map:J,emissiveMap:J,color:"#ffffff",emissive:new Dt("#f0f9ff"),emissiveIntensity:3.6,roughness:.18})};break}case"infinite_library":{const C=Tr("#252f44","#5c242b","#c69e54",!0,t),E=o(),k=a();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.68,.68),roughness:.94}),wall:new et({map:E.map,color:"#b89474",normalMap:E.normalMap,normalScale:new Z(.7,.7),roughness:.48,metalness:.08}),ceiling:new et({map:k.map,color:"#c9b89c",normalMap:k.normalMap,normalScale:new Z(.4,.4),roughness:.84}),pillar:new et({map:E.map,color:"#a88464",normalMap:E.normalMap,normalScale:new Z(.7,.7),roughness:.44,metalness:.1}),accent:new et({color:"#c49b44",roughness:.26,metalness:.82}),trim:new et({color:"#382012",roughness:.44,metalness:.12}),glass:new et({color:"#fde68a",roughness:.12,metalness:.2,transparent:!0,opacity:.34}),fixtureEmissive:new et({color:"#fff7e6",emissive:new Dt("#ffcc70"),emissiveIntensity:2.6,roughness:.22})};break}case"indoor_playplace":{const C=g(),E=p(),k=h();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.55,.55),roughness:.78,metalness:.02}),wall:new et({map:E.map,roughness:.76,metalness:.02}),ceiling:new et({map:k.map,normalMap:k.normalMap,normalScale:new Z(.45,.45),roughness:.9}),pillar:new et({color:"#d8b4fe",roughness:.62,metalness:.04}),accent:new et({color:"#ec4899",roughness:.34,metalness:.06}),trim:new et({color:"#2563eb",roughness:.32,metalness:.08}),glass:new et({color:"#e0f2fe",roughness:.1,metalness:.2,transparent:!0,opacity:.28}),fixtureEmissive:new et({color:"#fffef4",emissive:new Dt("#fef3c7"),emissiveIntensity:2.6,roughness:.2})};break}case"mist_greenhouse":{const C=S(),E=_();P={floor:new et({map:C.map,normalMap:C.normalMap,normalScale:new Z(.85,.85),roughnessMap:C.roughnessMap,roughness:.72,metalness:.04}),wall:new et({map:E.map,normalMap:E.normalMap,normalScale:new Z(.8,.8),roughness:.84,metalness:.02}),ceiling:new et({color:"#1b3533",roughness:.3,metalness:.24,transparent:!0,opacity:.44}),pillar:new et({color:"#1d2b28",roughness:.42,metalness:.72}),accent:new et({color:"#2d5a42",roughness:.68,metalness:.08}),trim:new et({color:"#1b2624",roughness:.36,metalness:.78}),glass:new et({color:"#88bfb8",emissive:new Dt("#2c5250"),emissiveIntensity:.45,roughness:.14,metalness:.26,transparent:!0,opacity:.34}),fixtureEmissive:new et({color:"#fff4d8",emissive:new Dt("#ffbe66"),emissiveIntensity:3.1,roughness:.18})};break}}return ua(P.floor,yt,e),ua(P.wall,yt,e),ua(P.ceiling,yt,e),ua(P.pillar,yt,e),P},y={},M=new Proxy(y,{get(yt,P){const C=P;return yt[C]||(yt[C]=m(C)),yt[C]}}),b=Ig(e),A=new et({color:"#20262e",roughness:.34,metalness:.84}),T=new et({color:"#e6edf2",roughness:.1,metalness:.96,envMapIntensity:1.55}),w=new et({color:"#cca052",roughness:.22,metalness:.92,envMapIntensity:1.48}),L=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(612);P.ctx.fillStyle="#6c4b2e",P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#808080",C.ctx.fillRect(0,0,256,256);for(let q=0;q<420;q++){const ct=E()*256,st=1+E()*3.5;P.ctx.fillStyle=E()<.5?"rgba(34, 18, 8, 0.24)":"rgba(155, 114, 72, 0.16)",P.ctx.fillRect(0,ct,256,st),C.ctx.fillStyle=E()<.5?"#6e6e6e":"#949494",C.ctx.fillRect(0,ct,256,st)}const k=P.ctx.createRadialGradient(256*.5,256*.5,256*.22,256*.5,256*.5,256*.65);k.addColorStop(0,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(22, 12, 5, 0.38)"),P.ctx.fillStyle=k,P.ctx.fillRect(0,0,256,256);const J=Xe(C.cv,1.25);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(J,1,1,!1,t)}})(),D=new et({map:L.map,normalMap:L.normalMap,normalScale:new Z(.45,.45),roughness:.62,metalness:.04}),B=(()=>{const C=Ot(256,512),E=Ot(256,512),k=Ae(831);C.ctx.fillStyle="#5b3c25",C.ctx.fillRect(0,0,256,512),E.ctx.fillStyle="#848484",E.ctx.fillRect(0,0,256,512);for(let ct=0;ct<620;ct++){const st=k()*256,xt=1+k()*3;C.ctx.fillStyle=k()<.5?"rgba(24, 12, 5, 0.24)":"rgba(132, 90, 54, 0.14)",C.ctx.fillRect(st,0,xt,512),E.ctx.fillStyle=k()<.5?"#727272":"#969696",E.ctx.fillRect(st,0,xt,512)}for(const[ct,st]of[[42,184],[254,152]])C.ctx.strokeStyle="rgba(20, 10, 4, 0.52)",C.ctx.lineWidth=4,C.ctx.strokeRect(32,ct,192,st),C.ctx.strokeStyle="rgba(148, 108, 72, 0.22)",C.ctx.lineWidth=2,C.ctx.strokeRect(36,ct+4,184,st-8),E.ctx.strokeStyle="#3c3c3c",E.ctx.lineWidth=5,E.ctx.strokeRect(32,ct,192,st);const J=C.ctx.createLinearGradient(0,444,0,512);J.addColorStop(0,"#8d9296"),J.addColorStop(.5,"#72777a"),J.addColorStop(1,"#585c60"),C.ctx.fillStyle=J,C.ctx.fillRect(8,448,240,58),C.ctx.strokeStyle="rgba(25,25,25,0.45)",C.ctx.lineWidth=2,C.ctx.strokeRect(8,448,240,58);for(let ct=0;ct<40;ct++)C.ctx.fillStyle="rgba(24,24,24,0.18)",C.ctx.fillRect(14+k()*228,454+k()*48,12+k()*28,1.5);C.ctx.fillStyle="#a89668",C.ctx.fillRect(212,512*.48,16,44),C.ctx.strokeStyle="rgba(10, 6, 3, 0.72)",C.ctx.lineWidth=6,C.ctx.strokeRect(3,3,250,506);const q=Xe(E.cv,1.35);return{map:ae(C.cv,1,1,!0,t),normalMap:ae(q,1,1,!1,t)}})(),W=new et({map:B.map,normalMap:B.normalMap,normalScale:new Z(.55,.55),roughness:.52,metalness:.08}),V=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(994);P.ctx.fillStyle="#9c7e52",P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#808080",C.ctx.fillRect(0,0,256,256);for(let J=0;J<256;J+=3)P.ctx.fillStyle=J%6===0?"rgba(54, 38, 18, 0.09)":"rgba(210, 182, 134, 0.06)",P.ctx.fillRect(0,J,256,1.5),C.ctx.fillStyle=J%6===0?"#747474":"#8c8c8c",C.ctx.fillRect(0,J,256,1.5);for(let J=0;J<2400;J++)P.ctx.fillStyle=E()<.5?"rgba(42, 28, 12, 0.08)":"rgba(220, 194, 146, 0.06)",P.ctx.fillRect(E()*256,E()*256,2,2);P.ctx.fillStyle="rgba(34, 24, 12, 0.45)",P.ctx.fillRect(0,125,256,4),P.ctx.fillStyle="rgba(204, 174, 108, 0.52)",P.ctx.fillRect(0,108,256,36),P.ctx.fillStyle="#d4ccb8",P.ctx.fillRect(26,26,78,42),P.ctx.fillStyle="#262420",P.ctx.fillRect(34,36,56,4),P.ctx.fillRect(34,46,42,3),P.ctx.fillRect(34,54,62,6),P.ctx.strokeStyle="rgba(36, 24, 10, 0.42)",P.ctx.lineWidth=6,P.ctx.strokeRect(3,3,250,250);const k=Xe(C.cv,1.1);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(k,1,1,!1,t)}})(),H=new et({map:V.map,normalMap:V.normalMap,normalScale:new Z(.42,.42),roughness:.88,metalness:0}),F=(()=>{const{cv:yt,ctx:P}=Ot(256,512),C=P.createLinearGradient(0,0,0,512);C.addColorStop(0,"#dfb01c"),C.addColorStop(.72,"#cfa016"),C.addColorStop(1,"#8c6e18"),P.fillStyle=C,P.fillRect(0,0,256,512);const E=P.createLinearGradient(0,390,0,512);E.addColorStop(0,"rgba(32, 26, 12, 0)"),E.addColorStop(1,"rgba(26, 22, 10, 0.55)"),P.fillStyle=E,P.fillRect(0,390,256,122),P.strokeStyle="#18181b",P.lineWidth=14,P.lineJoin="round",P.beginPath(),P.moveTo(128,128),P.lineTo(206,266),P.lineTo(50,266),P.closePath(),P.stroke(),P.fillStyle="#18181b",P.beginPath(),P.arc(136,180,12,0,Math.PI*2),P.fill(),P.strokeStyle="#18181b",P.lineWidth=9,P.lineCap="round",P.beginPath(),P.moveTo(132,195),P.lineTo(120,225),P.lineTo(148,245),P.moveTo(120,225),P.lineTo(94,248),P.moveTo(128,204),P.lineTo(100,208),P.moveTo(128,204),P.lineTo(156,214),P.stroke(),P.fillStyle="#18181b",P.font='900 32px "IBM Plex Mono", sans-serif',P.textAlign="center",P.fillText("CAUTION",128,86),P.font='900 34px "Noto Sans JP", sans-serif',P.fillText("足元注意",128,326),P.font='700 20px "IBM Plex Mono", sans-serif',P.fillText("WET FLOOR",128,366),P.fillStyle="rgba(255,255,255,0.06)",P.fillRect(18,0,6,512),P.fillRect(232,0,5,512);const k=new Re(yt);return k.colorSpace=xe,k.anisotropy=t,k.needsUpdate=!0,k})(),U=new et({map:F,roughness:.42,metalness:.04}),z=(()=>{const P=Ot(256,256),C=Ot(256,256),E=$n(9421,16),k=P.ctx.createImageData(256,256),J=C.ctx.createImageData(256,256);for(let st=0;st<256;st++)for(let xt=0;xt<256;xt++){const Tt=(xt/256-.5)*2,ee=(st/256-.5)*2,he=Math.sqrt(Tt*Tt+ee*ee),Me=Math.atan2(ee,Tt),Ue=E(xt/256,st/256),ve=.74+.11*Math.sin(Me*2+.7)+.08*Math.cos(Me*3-.5)+.05*Math.sin(Me*5+1.9)+(Ue-.5)*.24,Ge=he/Math.max(.25,ve),Ft=Math.max(0,Math.min(1,1-(Ge-.42)/.56)),Ne=Ft*Ft*(3-2*Ft),tn=Math.max(0,Math.min(1,1-(Ge-.16)/.36)),j=tn*tn*(3-2*tn),K=(st*256+xt)*4,gt=(Ue-.5)*14;k.data[K+0]=Math.max(0,Math.min(255,Math.round(34-j*14+gt))),k.data[K+1]=Math.max(0,Math.min(255,Math.round(31-j*12+gt))),k.data[K+2]=Math.max(0,Math.min(255,Math.round(14-j*4+gt*.6))),k.data[K+3]=Math.round(Math.min(1,Ne*.78+j*.14)*255);const It=Math.round((.92-j*.8)*255);J.data[K+0]=It,J.data[K+1]=It,J.data[K+2]=It,J.data[K+3]=255}P.ctx.putImageData(k,0,0),C.ctx.putImageData(J,0,0);const q=new Re(P.cv);q.colorSpace=xe,q.anisotropy=t,q.needsUpdate=!0;const ct=new Re(C.cv);return ct.anisotropy=t,ct.needsUpdate=!0,{map:q,roughnessMap:ct}})(),Q=new et({map:z.map,roughnessMap:z.roughnessMap,roughness:1,metalness:.04,envMapIntensity:.32,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),nt=(()=>{const{cv:P,ctx:C}=Ot(256,256),E=$n(4812,16),k=C.createImageData(256,256);for(let q=0;q<256;q++)for(let ct=0;ct<256;ct++){const st=(ct/256-.5)*2,xt=(q/256-.5)*2,Tt=Math.sqrt(st*st+xt*xt),ee=Math.atan2(xt,st),he=E(ct/256,q/256),Me=.72+.14*Math.sin(ee*2-.4)+.08*Math.cos(ee*4+1.1)+(he-.5)*.25,Ue=Tt/Math.max(.25,Me),ve=Math.max(0,Math.min(1,1-(Ue-.25)/.72)),Ge=ve*ve*(3-2*ve),Ft=Math.exp(-Math.pow((Ue-.62)/.14,2))*.42,Ne=(q*256+ct)*4;k.data[Ne+0]=62,k.data[Ne+1]=46,k.data[Ne+2]=22,k.data[Ne+3]=Math.round(Math.min(.84,(Ge*.62+Ft)*(Ue<.96?1:0))*255)}C.putImageData(k,0,0);const J=new Re(P);return J.colorSpace=xe,J.needsUpdate=!0,J})(),rt=new et({map:nt,roughness:.94,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),mt=(()=>{const{cv:yt,ctx:P}=Ot(256,64);P.fillStyle="#c84b31",P.fillRect(0,0,256,64),P.fillStyle="#e5e7eb";for(let E=0;E<4;E++)P.fillRect(E*64+10,0,14,64);P.fillStyle="rgba(255,255,255,0.08)";for(let E=0;E<64;E++)P.fillRect(E*37%256,E*19%64,4,2);const C=new Re(yt);return C.wrapS=ln,C.wrapT=ln,C.colorSpace=xe,C.needsUpdate=!0,C})(),tt=new et({map:mt,roughness:.36,metalness:.03}),ut=new et({color:"#fecaca",emissive:new Dt("#dc2626"),emissiveIntensity:2.6,roughness:.18}),bt=(()=>{const{cv:P,ctx:C}=Ot(256,256),E=Ae(8411),k=$n(8412,16);C.fillStyle="#dad7cd",C.fillRect(0,0,256,256);for(let ct=0;ct<4200;ct++){const st=E()*256,xt=E()*256,Tt=k(st/256,xt/256);C.fillStyle=E()<.5?`rgba(42,40,36,${.025+Tt*.035})`:"rgba(255,255,252,0.03)",C.fillRect(st,xt,2+E()*3,2)}const J=C.createLinearGradient(0,0,0,256);J.addColorStop(0,"rgba(255,255,255,0.05)"),J.addColorStop(.82,"rgba(0,0,0,0)"),J.addColorStop(1,"rgba(32,30,24,0.14)"),C.fillStyle=J,C.fillRect(0,0,256,256);const q=new Re(P);return q.colorSpace=xe,q.anisotropy=t,q.needsUpdate=!0,q})(),vt=new et({map:bt,roughness:.4,metalness:.06}),Nt=(()=>{const{cv:P,ctx:C}=Ot(256,256),E=Ae(1214);C.fillStyle="#6f736d",C.fillRect(0,0,256,256);for(let q=0;q<3600;q++){const ct=E()<.5?255:0;C.fillStyle=`rgba(${ct},${ct},${ct},0.035)`,C.fillRect(E()*256,E()*256,2,2)}const k=C.createLinearGradient(0,0,0,256);k.addColorStop(0,"rgba(255,255,255,0.05)"),k.addColorStop(.8,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(18,18,14,0.22)"),C.fillStyle=k,C.fillRect(0,0,256,256);const J=new Re(P);return J.colorSpace=xe,J.needsUpdate=!0,J})(),ie=new et({map:Nt,roughness:.42,metalness:.52}),Gt=(()=>{const{cv:P,ctx:C}=Ot(128,128),E=Ae(19945);C.fillStyle="#c8c0a6",C.fillRect(0,0,128,128);for(let J=0;J<2400;J++)C.fillStyle=E()<.5?"rgba(65,54,32,0.06)":"rgba(255,248,225,0.05)",C.fillRect(E()*128,E()*128,2,2);const k=new Re(P);return k.colorSpace=xe,k.needsUpdate=!0,k})(),me=new et({map:Gt,roughness:.48,metalness:.04}),wt=new et({color:"#9fd2df",roughness:.12,metalness:.08,transparent:!0,opacity:.62}),Mt=new et({color:"#1b221e",roughness:.09,metalness:.24}),O=new et({color:"#9e1c1c",roughness:.34,metalness:.28}),Jt=(()=>{const{cv:yt,ctx:P}=Ot(128,160);P.fillStyle="#ddd8c6",P.fillRect(0,0,128,160),P.fillStyle="rgba(42, 42, 38, 0.32)",P.fillRect(14,18,56,5);for(let E=34;E<138;E+=9){const k=68+E*37%34;P.fillRect(14,E,k,2.5)}const C=new Re(yt);return C.colorSpace=xe,C.needsUpdate=!0,C})(),Et=new et({map:Jt,roughness:.92,metalness:0,side:Dn}),$t=new et({color:"#cfb374",roughness:.88,metalness:0}),Lt=new et({color:"#d4d6cc",roughness:.18,metalness:.08}),re=new et({color:"#c6c3b4",roughness:.58,metalness:.22}),zt=new et({color:"#17191c",roughness:.86,metalness:.04}),N=(()=>{const{cv:C,ctx:E}=Ot(512,320),k=Ae(1997);E.fillStyle="#926d47",E.fillRect(0,0,512,320);for(let ct=0;ct<9500;ct++){const st=k()<.55;E.fillStyle=st?"rgba(54, 34, 16, 0.28)":"rgba(196, 158, 112, 0.22)",E.fillRect(k()*512,k()*320,2+k()*3,2+k()*2)}const J=(ct,st,xt,Tt,ee,he,Me)=>{E.save(),E.translate(ct,st),E.rotate(ee),E.fillStyle="rgba(18, 10, 4, 0.34)",E.fillRect(-xt*.5+4,-Tt*.5+5,xt,Tt),E.fillStyle=he,E.fillRect(-xt*.5,-Tt*.5,xt,Tt),E.fillStyle="rgba(32, 34, 38, 0.45)",E.fillRect(-xt*.38,-Tt*.32,xt*.65,5);for(let Ue=-Tt*.16;Ue<Tt*.38;Ue+=10)E.fillRect(-xt*.38,Ue,xt*(.48+(Ue*17&3)*.08),2.5);E.fillStyle=Me,E.beginPath(),E.arc(0,-Tt*.42,4.5,0,Math.PI*2),E.fill(),E.restore()};J(112,146,116,152,-.05,"#e2dfd2","#dc2626"),J(258,138,134,102,.04,"#dcdad0","#2563eb"),J(246,232,64,62,-.09,"#e7d56c","#ca8a04"),J(396,168,108,144,.06,"#ddd8c7","#16a34a"),J(332,236,58,56,.11,"#e8a8a8","#dc2626");const q=new Re(C);return q.colorSpace=xe,q.anisotropy=t,q.needsUpdate=!0,q})(),R=new et({map:N,roughness:.88,metalness:.02}),ot=(()=>{const{cv:C,ctx:E}=Ot(256,384),k=Ae(2401);E.fillStyle="#686d69",E.fillRect(0,0,256,384);for(let q=0;q<2600;q++)E.fillStyle=k()<.5?"rgba(0,0,0,0.04)":"rgba(255,255,255,0.03)",E.fillRect(k()*256,k()*384,2,2);E.strokeStyle="rgba(20, 22, 24, 0.72)",E.lineWidth=4,E.strokeRect(22,22,212,340),E.fillStyle="#c89e1c",E.fillRect(72,64,112,54),E.fillStyle="#991b1b",E.fillRect(72,64,112,18),E.fillStyle="#f8fafc",E.font='700 11px "IBM Plex Mono", sans-serif',E.textAlign="center",E.fillText("DANGER 240V",128,77),E.fillStyle="#18181b",E.font='700 12px "IBM Plex Mono", sans-serif',E.fillText("PANEL B-04",128,102),E.fillStyle="rgba(18, 18, 16, 0.25)",E.fillRect(198,174,18,36);const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),ft=new et({map:ot,roughness:.44,metalness:.58}),St=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(509);P.ctx.fillStyle="#202220",P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#606060",C.ctx.fillRect(0,0,256,256);for(let q=14;q<242;q+=8)P.ctx.fillStyle="#2d302c",P.ctx.fillRect(14,q,228,4),C.ctx.fillStyle="#d4d4d4",C.ctx.fillRect(14,q,228,4);const k=P.ctx.createRadialGradient(256*.5,256*.5,10,256*.5,256*.5,256*.45);k.addColorStop(0,"rgba(145, 136, 112, 0.16)"),k.addColorStop(1,"rgba(145, 136, 112, 0)"),P.ctx.fillStyle=k,P.ctx.fillRect(0,0,256,256);for(let q=0;q<1800;q++)P.ctx.fillStyle=E()<.5?"rgba(0,0,0,0.08)":"rgba(160,152,130,0.05)",P.ctx.fillRect(E()*256,E()*256,2,2);P.ctx.strokeStyle="#141615",P.ctx.lineWidth=14,P.ctx.strokeRect(7,7,242,242);const J=Xe(C.cv,1.45);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(J,1,1,!1,t)}})(),pt=new et({map:St.map,normalMap:St.normalMap,normalScale:new Z(.85,.85),roughness:.9,metalness:.02}),te=(()=>{const{cv:yt,ctx:P}=Ot(256,112);P.fillStyle="#c8c4b8",P.fillRect(0,0,256,112),P.fillStyle="#241010",P.fillRect(10,10,236,92);const C=P.createRadialGradient(128,56,12,128,56,110);C.addColorStop(0,"#ff453a"),C.addColorStop(.65,"#c81d18"),C.addColorStop(1,"#5a0e0e"),P.fillStyle=C,P.fillRect(16,16,224,80),P.fillStyle="#d4d0c4",P.fillRect(16,16,224,80),P.fillStyle="#ff382e",P.font='900 58px "IBM Plex Mono", sans-serif',P.textAlign="center",P.textBaseline="middle",P.fillText("EXIT",128,59);const E=new Re(yt);return E.colorSpace=xe,E.anisotropy=t,E.needsUpdate=!0,E})(),Bt=new et({map:te,emissiveMap:te,emissive:new Dt("#ff3b30"),emissiveIntensity:2.35,roughness:.25}),Wt=new et({color:"#0b0d10",roughness:.06,metalness:.42}),de=new et({color:"#86efac",emissive:new Dt("#22c55e"),emissiveIntensity:2.4,roughness:.2}),At=(()=>{const{cv:P,ctx:C}=Ot(128,128);C.fillStyle="#9c834c",C.fillRect(0,0,128,128),C.strokeStyle="#4a3d20",C.lineWidth=6,C.strokeRect(4,4,120,120);for(const k of[40,88])C.fillStyle="#846d3a",C.beginPath(),C.arc(k,64,18,0,Math.PI*2),C.fill(),C.strokeStyle="#3b3018",C.lineWidth=2.5,C.stroke(),C.fillStyle="#3b3018",C.fillRect(k-8,62,16,4);const E=new Re(P);return E.colorSpace=xe,E.needsUpdate=!0,E})(),Qt=new et({map:At,roughness:.36,metalness:.78}),le=(()=>{const{cv:C,ctx:E}=Ot(256,512);E.fillStyle="#d4d8dc",E.fillRect(0,0,256,512),E.fillStyle="#f4f8fc",E.fillRect(16,20,224,230);const k=["#dc2626","#2563eb","#16a34a","#ea580c","#eab308","#0284c7","#4f46e5","#7c2d12"];for(let q=0;q<3;q++){const ct=36+q*72;E.fillStyle="#cbd5e1",E.fillRect(18,ct+46,220,12),E.fillStyle=q===2?"#dc2626":"#0284c7",E.fillRect(20,ct+50,216,6);for(let st=0;st<8;st++){const xt=24+st*26;E.fillStyle=k[(q*5+st)%k.length],E.fillRect(xt,ct+6,18,38),E.fillStyle="rgba(255,255,255,0.45)",E.fillRect(xt+3,ct+12,4,24)}}E.fillStyle="#262b33",E.fillRect(148,272,86,86),E.fillStyle="#22c55e",E.fillRect(162,286,36,12),E.fillStyle="#94a3b8",E.fillRect(162,312,24,18),E.fillStyle="#1e3a5f",E.fillRect(16,272,118,86),E.fillStyle="#11151b",E.fillRect(24,386,208,76),E.strokeStyle="#64748b",E.lineWidth=4,E.strokeRect(24,386,208,76);const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),ce=new et({map:le,emissiveMap:le,emissive:new Dt("#eef6ff"),emissiveIntensity:.92,roughness:.28,metalness:.24}),jt=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(19960);P.ctx.fillStyle="#8b9096",P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#808080",C.ctx.fillRect(0,0,256,256);for(let q=0;q<256;q+=12)P.ctx.fillStyle="#9ba1a8",P.ctx.fillRect(0,q,256,7),P.ctx.fillStyle="#5d636a",P.ctx.fillRect(0,q+7,256,5),C.ctx.fillStyle="#dedede",C.ctx.fillRect(0,q,256,6),C.ctx.fillStyle="#2d2d2d",C.ctx.fillRect(0,q+6,256,6);const k=P.ctx.createLinearGradient(0,256*.65,0,256);k.addColorStop(0,"rgba(20, 22, 24, 0)"),k.addColorStop(1,"rgba(20, 22, 24, 0.36)"),P.ctx.fillStyle=k,P.ctx.fillRect(0,256*.65,256,256*.35);for(let q=0;q<1600;q++)P.ctx.fillStyle=E()<.5?"rgba(0,0,0,0.04)":"rgba(255,255,255,0.03)",P.ctx.fillRect(E()*256,E()*256,3,2);const J=Xe(C.cv,1.85);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(J,1,1,!1,t)}})(),_e=new et({map:jt.map,normalMap:jt.normalMap,normalScale:new Z(.85,.85),roughness:.42,metalness:.72}),ue=(()=>{const{cv:C,ctx:E}=Ot(256,512),k=E.createLinearGradient(0,0,256,0);k.addColorStop(0,"#8f6b2e"),k.addColorStop(.24,"#c49b4f"),k.addColorStop(.49,"#9e7736"),k.addColorStop(.5,"#181008"),k.addColorStop(.51,"#9e7736"),k.addColorStop(.76,"#c49b4f"),k.addColorStop(1,"#8f6b2e"),E.fillStyle=k,E.fillRect(0,0,256,512),E.strokeStyle="rgba(42, 24, 8, 0.52)",E.lineWidth=3,E.strokeRect(18,32,94,448),E.strokeRect(144,32,94,448),E.strokeStyle="rgba(255, 232, 170, 0.35)",E.lineWidth=2,E.strokeRect(26,40,78,432),E.strokeRect(152,40,78,432);for(let q=0;q<256;q+=2)E.fillStyle=q%4===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.03)",E.fillRect(q,0,1,512);const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),Ee=new et({map:ue,roughness:.28,metalness:.86}),$=(()=>{const{cv:C,ctx:E}=Ot(512,96),k=E.createLinearGradient(0,0,512,0);k.addColorStop(0,"#1e2438"),k.addColorStop(.5,"#2b2442"),k.addColorStop(1,"#1c2b3a"),E.fillStyle=k,E.fillRect(0,0,512,96),E.fillStyle="#38bdf8",E.fillRect(0,0,512,6),E.fillStyle="#e879f9",E.fillRect(0,90,512,6),E.fillStyle="#f1f5f9",E.font='700 34px "IBM Plex Mono", sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("GALLERIA  ·  FLOOR 01",512*.5,96*.52);const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),kt=new et({map:$,emissiveMap:$,emissive:new Dt("#e2d9f8"),emissiveIntensity:.85,roughness:.25}),ht=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(5141),k=P.ctx.createLinearGradient(0,0,256,0);k.addColorStop(0,"#1c3a22"),k.addColorStop(.46,"#2d5734"),k.addColorStop(.5,"#467346"),k.addColorStop(.54,"#2d5734"),k.addColorStop(1,"#1a3620"),P.ctx.fillStyle=k,P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#787878",C.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#e0e0e0",C.ctx.fillRect(256*.48,0,256*.04,256);for(let q=-256;q<256*2;q+=14)P.ctx.strokeStyle="rgba(18, 42, 22, 0.35)",P.ctx.lineWidth=2,P.ctx.beginPath(),P.ctx.moveTo(256*.5,q),P.ctx.lineTo(0,q+68),P.ctx.moveTo(256*.5,q),P.ctx.lineTo(256,q+68),P.ctx.stroke(),C.ctx.strokeStyle="#bcbcbc",C.ctx.lineWidth=2.5,C.ctx.beginPath(),C.ctx.moveTo(256*.5,q),C.ctx.lineTo(0,q+68),C.ctx.moveTo(256*.5,q),C.ctx.lineTo(256,q+68),C.ctx.stroke();for(let q=0;q<2400;q++)P.ctx.fillStyle=E()<.5?"rgba(10, 26, 12, 0.14)":"rgba(120, 168, 92, 0.08)",P.ctx.fillRect(E()*256,E()*256,3,2);const J=Xe(C.cv,1.35);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(J,1,1,!1,t)}})(),_t=new et({map:ht.map,normalMap:ht.normalMap,normalScale:new Z(.75,.75),roughness:.46,metalness:.04,side:Dn}),qt=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(8831);P.ctx.fillStyle="#242629",P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#585858",C.ctx.fillRect(0,0,256,256);for(let J=0;J<6500;J++){const q=E()*256,ct=E()*256,st=1.5+E()*3.8,xt=30+Math.floor(E()*54);P.ctx.fillStyle=`rgb(${xt},${xt+1},${xt+3})`,P.ctx.fillRect(q,ct,st,st*.85);const Tt=60+Math.floor(E()*170);C.ctx.fillStyle=`rgb(${Tt},${Tt},${Tt})`,C.ctx.fillRect(q,ct,st,st*.85)}const k=Xe(C.cv,2.2);return{map:ae(P.cv,1,1,!0,t),normalMap:ae(k,1,1,!1,t)}})(),Yt=new et({map:qt.map,normalMap:qt.normalMap,normalScale:new Z(1.15,1.15),roughness:.94,metalness:.04}),pe=(()=>{const{cv:C,ctx:E}=Ot(256,512);E.fillStyle="#3b1c12",E.fillRect(0,0,256,512);const k=Ae(237);for(let q=0;q<500;q++)E.fillStyle=k()<.5?"rgba(18, 6, 3, 0.28)":"rgba(98, 48, 28, 0.16)",E.fillRect(k()*256,0,1+k()*3,512);for(const[q,ct]of[[44,108],[176,134],[334,134]])for(const st of[28,136])E.strokeStyle="#1a0a05",E.lineWidth=4,E.strokeRect(st,q,92,ct),E.strokeStyle="rgba(186, 138, 72, 0.25)",E.lineWidth=2,E.strokeRect(st+5,q+5,82,ct-10);E.fillStyle="#c89e48",E.fillRect(88,132,80,34),E.fillStyle="#1c0f06",E.font='700 22px "IBM Plex Mono", serif',E.textAlign="center",E.textBaseline="middle",E.fillText("237",128,150);const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),He=new et({map:pe,roughness:.42,metalness:.12}),Qe=(()=>{const{cv:P,ctx:C}=Ot(128,128);C.fillStyle="#d9a514",C.fillRect(0,0,128,128),C.fillStyle="#18181b";for(let k=-128;k<256;k+=32)C.beginPath(),C.moveTo(k,0),C.lineTo(k+16,0),C.lineTo(k-128+16,128),C.lineTo(k-128,128),C.closePath(),C.fill();const E=new Re(P);return E.wrapS=ln,E.wrapT=ln,E.colorSpace=xe,E.needsUpdate=!0,E})(),Ce=new et({map:Qe,roughness:.62,metalness:.06}),fe=(()=>{const{cv:C,ctx:E}=Ot(256,160);E.fillStyle="#c8f0ee",E.fillRect(0,0,256,160);for(const J of[18,134]){E.fillStyle="#0c1c22",E.fillRect(J,14,104,132);const q=E.createRadialGradient(J+52,78,6,J+52,78,46);q.addColorStop(0,"rgba(186, 238, 245, 0.72)"),q.addColorStop(.55,"rgba(98, 152, 164, 0.28)"),q.addColorStop(1,"rgba(12, 28, 34, 0)"),E.fillStyle=q,E.fillRect(J+4,18,96,124),E.strokeStyle="rgba(204, 246, 250, 0.45)",E.lineWidth=3,E.beginPath(),E.moveTo(J+52,28),E.lineTo(J+52,132),E.stroke();for(let ct=0;ct<5;ct++)E.beginPath(),E.arc(J+52,52+ct*14,24+(ct===2?4:0),.2,Math.PI-.2),E.stroke()}const k=new Re(C);return k.colorSpace=xe,k.needsUpdate=!0,k})(),Ht=new et({map:fe,emissiveMap:fe,emissive:new Dt("#c8f6ff"),emissiveIntensity:1.85,roughness:.22}),Ye=(()=>{const{cv:C,ctx:E}=Ot(512,256);E.fillStyle="#09111f",E.fillRect(0,0,512,256),E.fillStyle="#0369a1",E.fillRect(0,0,512,38),E.fillStyle="#f8fafc",E.font='700 20px "IBM Plex Mono", sans-serif',E.fillText("DEPARTURES   //   03:14   //   TERMINAL 00",16,26),[["03:14","LD-000","UNKNOWN","G00","DELAYED"],["03:14","NH-404","NOWHERE","G01","BOARDING"],["03:14","JL-998","ARCHIVE","G02","DELAYED"],["03:14","UA-199","-------","G04","CANCELLED"],["03:14","KE-000","SECTOR 9","G08","DELAYED"]].forEach((q,ct)=>{const st=68+ct*36;E.fillStyle=ct%2===0?"rgba(30, 58, 95, 0.28)":"transparent",E.fillRect(8,st-22,496,30),E.fillStyle="#e0f2fe",E.font='600 17px "IBM Plex Mono", monospace',E.fillText(q[0],18,st),E.fillText(q[1],92,st),E.fillText(q[2],186,st),E.fillText(q[3],314,st),E.fillStyle=q[4]==="BOARDING"?"#4ade80":"#fbbf24",E.fillText(q[4],382,st)});const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),Ct=new et({map:Ye,emissiveMap:Ye,emissive:new Dt("#d8eeff"),emissiveIntensity:1.4,roughness:.24}),rn=(()=>{const{cv:P,ctx:C}=Ot(256,256),E=Ae(9940);C.fillStyle="#202d21",C.fillRect(0,0,256,256);for(let J=0;J<8e3;J++){const q=E()<.5;C.fillStyle=q?"rgba(14, 22, 16, 0.35)":"rgba(62, 84, 52, 0.25)",C.fillRect(E()*256,E()*256,2,3)}const k=new Re(P);return k.wrapS=ln,k.wrapT=ln,k.repeat.set(3,3),k.colorSpace=xe,k.needsUpdate=!0,k})(),_i=new et({map:rn,roughness:.96,metalness:0}),si=(()=>{const{cv:P,ctx:C}=Ot(128,128),E=C.createRadialGradient(64,68,8,64,64,68);E.addColorStop(0,"#ffe4a8"),E.addColorStop(.65,"#d49542"),E.addColorStop(1,"#5c3c16"),C.fillStyle=E,C.fillRect(0,0,128,128),C.fillStyle="rgba(42, 24, 8, 0.28)",C.fillRect(0,0,26,128),C.fillRect(102,0,26,128),C.fillStyle="#e5e2d8",C.fillRect(61,0,6,128),C.fillRect(0,61,128,6),C.strokeStyle="#e5e2d8",C.lineWidth=8,C.strokeRect(4,4,120,120);const k=new Re(P);return k.colorSpace=xe,k.needsUpdate=!0,k})(),hs=new et({map:si,emissiveMap:si,emissive:new Dt("#ffbe66"),emissiveIntensity:1.55,roughness:.22}),je=(()=>{const P=Ot(256,256),C=Ot(256,256),E=Ae(9948);P.ctx.fillStyle="#3b404c",P.ctx.fillRect(0,0,256,256),C.ctx.fillStyle="#7c7c7c",C.ctx.fillRect(0,0,256,256);const k=24,J=42;for(let ct=0;ct<Math.ceil(256/k);ct++){const st=ct*k,xt=ct%2*(J*.5);for(let Tt=-J;Tt<256+J;Tt+=J){const ee=52+Math.floor(E()*20);P.ctx.fillStyle=`rgb(${ee},${ee+3},${ee+9})`,P.ctx.fillRect(Tt+xt+1,st+1,J-2,k-3),P.ctx.fillStyle="rgba(12, 14, 20, 0.55)",P.ctx.fillRect(Tt+xt,st+k-3,J,3),C.ctx.fillStyle="#b4b4b4",C.ctx.fillRect(Tt+xt+1,st+1,J-2,k-3),C.ctx.fillStyle="#363636",C.ctx.fillRect(Tt+xt,st+k-3,J,3)}}const q=Xe(C.cv,1.15);return{map:ae(P.cv,3,3,!0,t),normalMap:ae(q,3,3,!1,t)}})(),oi=new et({map:je.map,normalMap:je.normalMap,normalScale:new Z(.55,.55),roughness:.84,metalness:.06}),ai=(()=>{const{cv:C,ctx:E}=Ot(512,192),k=Ae(10104);E.fillStyle="#1b382a",E.fillRect(0,0,512,192);for(let q=0;q<42;q++)E.fillStyle=`rgba(220, 232, 224, ${.025+k()*.045})`,E.fillRect(24+k()*416,20+k()*148,48+k()*90,14+k()*24);E.strokeStyle="rgba(235, 240, 235, 0.42)",E.lineWidth=2,E.strokeRect(426,18,66,152),E.fillStyle="rgba(240, 244, 240, 0.62)",E.font='700 18px "Noto Sans JP", sans-serif',E.textAlign="center",E.fillText("11/4",459,46),E.fillText("日直",459,84),E.strokeStyle="#7c5330",E.lineWidth=10,E.strokeRect(5,5,502,182);const J=new Re(C);return J.colorSpace=xe,J.anisotropy=t,J.needsUpdate=!0,J})(),ri=new et({map:ai,roughness:.88,metalness:.02}),us=(()=>{const{cv:P,ctx:C}=Ot(512,512),E=Ae(11031);C.fillStyle="#262b30",C.fillRect(0,0,512,512);const k=["#dc2626","#2563eb","#eab308","#16a34a","#ea580c","#7c3aed","#f8fafc","#0284c7"],J=5,q=512/J;for(let st=0;st<J;st++){const xt=st*q;C.fillStyle="#1b1f24",C.fillRect(0,xt,512,q-14);let Tt=6;for(;Tt<500;){const ee=20+Math.floor(E()*28),he=38+Math.floor(E()*(q-54)),Me=k[Math.floor(E()*k.length)];C.fillStyle=Me,C.fillRect(Tt,xt+q-14-he,ee-3,he),C.fillStyle="rgba(255, 255, 255, 0.72)",C.fillRect(Tt+2,xt+q-14-he*.62,ee-7,Math.max(6,he*.22)),Tt+=ee}C.fillStyle="#e2e8f0",C.fillRect(0,xt+q-14,512,14);for(let ee=14;ee<492;ee+=46)C.fillStyle=E()<.35?"#fde047":"#ffffff",C.fillRect(ee,xt+q-12,22,9)}const ct=new Re(P);return ct.wrapS=ln,ct.wrapT=ln,ct.colorSpace=xe,ct.anisotropy=t,ct.needsUpdate=!0,ct})(),Fi=new et({map:us,roughness:.44,metalness:.08}),Oi=(()=>{const{cv:C,ctx:E}=Ot(512,128);E.fillStyle="#1e3a8a",E.fillRect(0,0,512,128),E.fillStyle="#dc2626",E.fillRect(0,0,108,128),E.fillStyle="#ffffff",E.font='900 58px "IBM Plex Mono", sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("04",54,128*.54),E.textAlign="left",E.font='700 24px "IBM Plex Mono", sans-serif',E.fillText("BEVERAGES · CEREAL",128,44),E.fillStyle="#bae6fd",E.font='600 19px "Noto Sans JP", sans-serif',E.fillText("飲料 · シリアル · 冷凍食品",128,88);const k=new Re(C);return k.colorSpace=xe,k.anisotropy=t,k.needsUpdate=!0,k})(),fs=new et({map:Oi,emissiveMap:Oi,emissive:new Dt("#e0f2fe"),emissiveIntensity:.72,roughness:.3}),ds=(()=>{const{cv:P,ctx:C}=Ot(512,512),E=Ae(12088);C.fillStyle="#1b110a",C.fillRect(0,0,512,512);const k=["#6b2424","#263a52","#264532","#6b4f26","#4a2838","#3c3024","#7a3b24","#2d3748"],J=6,q=512/J;for(let st=0;st<J;st++){const xt=st*q;let Tt=4;for(;Tt<504;){if(E()<.05){Tt+=12+E()*14;continue}const ee=9+Math.floor(E()*14),he=Math.round(q*(.58+E()*.28));C.fillStyle=k[Math.floor(E()*k.length)],C.fillRect(Tt,xt+q-11-he,ee-1.5,he),E()<.65&&(C.fillStyle="rgba(218, 182, 102, 0.68)",C.fillRect(Tt+1,xt+q-11-he+9,ee-3.5,3),C.fillRect(Tt+1,xt+q-22,ee-3.5,2.5)),Tt+=ee}C.fillStyle="#4a2c18",C.fillRect(0,xt+q-11,512,11),C.fillStyle="rgba(0,0,0,0.45)",C.fillRect(0,xt+q-2,512,2)}const ct=new Re(P);return ct.wrapS=ln,ct.wrapT=ln,ct.colorSpace=xe,ct.anisotropy=t,ct.needsUpdate=!0,ct})(),js=new et({map:ds,roughness:.72,metalness:.04}),Ks=new et({color:"#10b981",emissive:new Dt("#059669"),emissiveIntensity:2.3,roughness:.16,metalness:.12}),I=new et({color:"#2563eb",roughness:.24,metalness:.06}),X=new et({color:"#eab308",roughness:.26,metalness:.06}),at=(()=>{const{cv:C,ctx:E}=Ot(256,256),k=E.createLinearGradient(0,0,0,256);k.addColorStop(0,"#0f172a"),k.addColorStop(.55,"#3b0764"),k.addColorStop(1,"#1e1b4b"),E.fillStyle=k,E.fillRect(0,0,256,256),E.strokeStyle="rgba(236, 72, 153, 0.55)",E.lineWidth=2;for(let q=152;q<256;q+=16)E.beginPath(),E.moveTo(0,q),E.lineTo(256,q),E.stroke();E.fillStyle="#38bdf8",E.font='900 26px "IBM Plex Mono", sans-serif',E.textAlign="center",E.fillText("STAR DRIFT",128,78),E.fillStyle="#fde047",E.font='700 18px "IBM Plex Mono", sans-serif',E.fillText("INSERT COIN",128,128);const J=new Re(C);return J.colorSpace=xe,J.needsUpdate=!0,J})(),lt=new et({map:at,emissiveMap:at,emissive:new Dt("#f0abfc"),emissiveIntensity:1.9,roughness:.14}),it=new et({color:"#9c4b32",roughness:.86,metalness:.02}),Rt=new Vn({map:Eg(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Xt=new et({color:"#d4a31e",roughness:.62,metalness:.04}),Kt=new et({color:"#bbf7d0",emissive:new Dt("#22c55e"),emissiveIntensity:1.85,roughness:.25});return{biomes:M,poolWater:b,darkMetal:A,chromeMetal:T,brassMetal:w,woodPropMat:D,doorMat:W,cardboardMat:H,cautionYellowMat:U,wetPuddleMat:Q,ceilingStainMat:rt,lifeRingMat:tt,redBeaconMat:ut,whitePlasticMat:vt,enamelCabinetMat:ie,beigePlasticMat:me,waterJugMat:wt,crtGlassMat:Mt,fireRedMat:O,paperMat:Et,manilaMat:$t,fluoTubeOffMat:Lt,blindSlatMat:re,rubberMat:zt,bulletinBoardMat:R,breakerPanelMat:ft,ribbedMatFloorMat:pt,redExitBoxMat:Bt,smokedDomeMat:Wt,ledGreenMat:de,brassFloorBoxMat:Qt,vendingMat:ce,shutterMat:_e,elevatorBrassMat:Ee,mallNeonMat:kt,foliageMat:_t,ballastMat:Yt,hotelDoorMat:He,hazardStripeMat:Ce,xrayViewerMat:Ht,fidsBoardMat:Ct,suburbGrassMat:_i,warmWindowMat:hs,roofShingleMat:oi,chalkboardMat:ri,supermarketShelfMat:Fi,aisleSignMat:fs,bookshelfMat:js,bankerLampMat:Ks,playTubeBlueMat:I,playTubeYellowMat:X,arcadeScreenMat:lt,terracottaMat:it,contactShadowMat:Rt,tactileYellowMat:Xt,exitSignMat:Kt,createLightShaftMat:(yt,P=.16)=>new Ze({transparent:!0,depthWrite:!1,blending:wo,side:Dn,uniforms:{uTime:e,uColor:{value:new Dt(yt)},uOpacity:{value:P}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNormal = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.55);
          float verticalFade = smoothstep(0.0, 0.36, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
          float dust = 0.82 + 0.18 * sin(vUv.y * 16.0 + uTime * 0.5 + vUv.x * 12.0);
          float a = edge * verticalFade * dust * uOpacity;
          gl_FragColor = vec4(uColor, a);
        }
      `}),updateShaders:yt=>{e.value=yt}}}function Ug(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},a={},r=s[0].morphTargetsRelative,l=new dn;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let v=0;v<d.count;++v)u.push(d.getX(v)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in o){const u=s0(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const v=s0(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function s0(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const a=new t(o),r=new Rn(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let v=0;v<e;v++){const x=h.getComponent(f,v);r.setComponent(f+u,v,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(r.gpuType=i),r}function Y(s,t,e,n=.012){const i=Math.min(n,s*.22,t*.22,e*.22),o=Math.max(.002,s*.5-i),a=Math.max(.002,t*.5-i),r=Math.max(.002,e-i*2),l=new as;l.moveTo(-o,-a),l.lineTo(o,-a),l.lineTo(o,a),l.lineTo(-o,a),l.closePath();const c=new Di(l,{depth:r,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:2});return c.translate(0,0,-r*.5),c}function Te(s,t,e=16,n=8){const i=new K0(s.map(([o,a,r])=>new G(o,a,r)));return new Vl(i,e,t,n,!1)}function Ve(s,t,e,n,i,o,a=0){const r=new fn(i,o);r.rotateX(-Math.PI*.5),t(s.contactShadow,r,e,.004,n,a)}function qs(s,t,e,n,i){const o=(h,u)=>{t(h,u,e,0,n,i)};for(const h of[-.215,.215]){const u=Te([[h,.02,-.24],[h,.39,-.2],[h,.435,-.14],[h,.435,.16],[h,.39,.21],[h,.02,.235]],.013,18,8);o(s.chrome,u);const f=Te([[h*.95,.43,-.18],[h*.95,.56,-.21],[h*.95,.78,-.255]],.012,10,8);o(s.chrome,f);for(const d of[-.24,.235]){const v=new dt(.017,.019,.026,8);v.translate(h,.013,d),o(s.rubber,v)}}for(const h of[-.14,.14]){const u=new dt(.01,.01,.43,8);u.rotateZ(Math.PI*.5),u.translate(0,.425,h),o(s.darkMetal,u)}const a=new as;a.moveTo(-.21,.016),a.quadraticCurveTo(0,-.012,.17,.008),a.quadraticCurveTo(.23,.01,.235,-.032),a.lineTo(.212,-.036),a.quadraticCurveTo(.2,-.01,.165,-.012),a.quadraticCurveTo(0,-.032,-.21,-.004),a.closePath();const r=new Di(a,{depth:.43,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2,curveSegments:8});r.translate(0,0,-.215),r.rotateY(-Math.PI*.5),r.translate(0,.465,.01),o(s.wood,r);const l=new as;l.moveTo(-.215,.024),l.quadraticCurveTo(0,-.032,.215,.024),l.lineTo(.215,.044),l.quadraticCurveTo(0,-.012,-.215,.044),l.closePath();const c=new Di(l,{depth:.23,bevelEnabled:!0,bevelThickness:.01,bevelSize:.007,bevelSegments:2,curveSegments:10});c.rotateX(Math.PI*.5),c.rotateX(-.11),c.translate(0,.85,-.235),o(s.wood,c);for(const h of[-.19,.19])for(const u of[.7,.79]){const f=new dt(.008,.008,.012,8);f.rotateX(Math.PI*.5),f.translate(h,u,-.26),o(s.chrome,f)}Ve(s,t,e,n,.82,.84,i)}function vi(s,t,e,n,i){const o=(y,M)=>{t(y,M,e,0,n,i)},a=Y(1.16,.085,.12,.012);a.translate(0,2.155,.015),o(s.trim,a);for(const y of[-.54,.54]){const M=Y(.082,2.18,.12,.012);M.translate(y,1.09,.015),o(s.trim,M)}const r=new Pt(1,.035,.09);r.translate(0,2.1,.01),o(s.darkMetal,r);const l=Y(.96,2.08,.052,.006);l.translate(0,1.045,.012),o(s.door,l);const c=(y,M)=>{const L=Y(.68,.028,.016,.004);L.translate(0,y+M*.5,.042),o(s.trim,L);const D=Y(.68,.028,.016,.004);D.translate(0,y-M*.5,.042),o(s.trim,D);for(const B of[-.68*.5+.028*.5,.68*.5-.028*.5]){const W=Y(.028,M,.016,.004);W.translate(B,y,.042),o(s.trim,W)}};c(1.54,.66),c(.68,.44);const h=Y(.18,.56,.02,.004);h.translate(.17,1.54,.042),o(s.darkMetal,h);const u=new Pt(.135,.51,.014);u.translate(.17,1.54,.046),o(s.crtGlass,u);const f=Y(.14,.052,.008,.002);f.translate(-.16,1.66,.044),o(s.brass,f);const d=Y(.9,.22,.01,.003);d.translate(0,.13,.041),o(s.chrome,d);for(const y of[.32,1.06,1.82]){const M=new dt(.012,.012,.095,10);M.translate(-.482,y,.052),o(s.brass,M)}const v=Y(.068,.21,.014,.004);v.translate(.365,1,.044),o(s.brass,v);const x=new dt(.028,.03,.022,12);x.rotateX(Math.PI*.5),x.translate(.365,.97,.055),o(s.brass,x);const g=Te([[.365,.97,.058],[.365,.97,.108],[.32,.97,.112],[.245,.97,.106],[.232,.97,.082]],.011,12,8);o(s.brass,g);const p=new dt(.018,.02,.024,10);p.rotateX(Math.PI*.5),p.translate(.365,1.065,.054),o(s.chrome,p);const S=Y(.24,.064,.056,.008);S.translate(-.22,1.98,.064),o(s.chrome,S);const _=Y(.09,.032,.042,.005);_.translate(-.02,2.13,.072),o(s.darkMetal,_);const m=Te([[-.29,2.01,.072],[-.18,2.06,.18],[-.14,2.08,.19],[-.02,2.12,.085]],.0085,12,6);o(s.darkMetal,m)}function Sl(s,t,e,n,i,o=2){const a=(f,d)=>{t(f,d,e,0,n,i)},r=new Pt(.43,.055,.58);r.translate(0,.0275,-.01),a(s.darkMetal,r);const l=Y(.46,1.27,.62,.012);l.translate(0,.055+.635,0),a(s.enamelCabinet,l);const c=.285;for(let f=0;f<4;f++){const d=f===o,v=d?.22:0,x=.085+f*.302+c*.5,g=Y(.415,c,.024,.006);g.translate(0,x,.312+v),a(s.enamelCabinet,g);const p=Y(.098,.048,.01,.002);p.translate(0,x+.068,.326+v),a(s.chrome,p);const S=new Pt(.082,.034,.006);S.translate(0,x+.068,.33+v),a(s.paper,S);const _=Te([[-.062,x-.015,.322+v],[-.06,x-.015,.355+v],[0,x-.015,.358+v],[.06,x-.015,.355+v],[.062,x-.015,.322+v]],.007,10,6);if(a(s.chrome,_),d){const m=new Pt(.37,.015,.24);m.translate(0,x-c*.42,.2+v*.5),a(s.darkMetal,m);for(const y of[-.185,.185]){const M=new Pt(.014,.19,.25);M.translate(y,x-.03,.2+v*.5),a(s.enamelCabinet,M)}for(let y=0;y<7;y++){const M=.22+y*.038,b=new Pt(.34,.22+y%3*.012,.01);b.rotateX(-.08+y%2*.05),b.translate((y%3-1)*.006,x+.008,M),a(y%3===1?s.paper:s.manila,b)}}}const h=new dt(.012,.012,.018,10);h.rotateX(Math.PI*.5),h.translate(.18,1.29,.312),a(s.chrome,h);const u=new Pt(.32,.012,.24);u.rotateY(.24),u.translate(-.02,1.332,.04),a(s.manila,u),Ve(s,t,e,n,.78,.94,i)}function ph(s,t,e,n,i){const o=(p,S)=>{t(p,S,e,0,n,i)},a=Y(.33,.045,.33,.008);a.translate(0,.0225,0),o(s.rubber,a);const r=Y(.35,.66,.35,.018);r.translate(0,.045+.33,0),o(s.beigePlastic,r);const l=Y(.35,.085,.35,.016);l.translate(0,.96,0),o(s.beigePlastic,l);const c=Y(.35,.24,.16,.014);c.translate(0,.81,-.095),o(s.beigePlastic,c);for(const p of[-.145,.145]){const S=Y(.06,.24,.2,.01);S.translate(p,.81,.075),o(s.beigePlastic,S)}const h=Y(.24,.024,.14,.005);h.translate(0,.715,.095),o(s.darkMetal,h);const u=new dt(.012,.01,.045,8);u.translate(-.055,.895,.095),o(s.whitePlastic,u);const f=new dt(.012,.01,.045,8);f.translate(.055,.895,.095),o(s.fireRed,f);const d=new dt(.125,.145,.055,16);d.translate(0,1.025,0),o(s.whitePlastic,d);const v=[new Z(.052,0),new Z(.056,.045),new Z(.115,.11),new Z(.136,.15),new Z(.136,.21),new Z(.124,.225),new Z(.136,.24),new Z(.136,.31),new Z(.124,.325),new Z(.136,.34),new Z(.136,.41),new Z(.122,.445),new Z(.06,.465),new Z(.001,.468)],x=new Ni(v,18);x.translate(0,1.02,0),o(s.waterJug,x);const g=new dt(.122,.105,.21,14);g.translate(0,1.15,0),o(s.waterJug,g),Ve(s,t,e,n,.62,.62,i)}function Os(s,t,e,n,i){const o=(T,w)=>{t(T,w,e,0,n,i)},a=Y(1.36,.042,.72,.009);a.translate(0,.74,0),o(s.wood,a);const r=new Pt(1.26,.4,.022);r.translate(0,.51,-.28),o(s.enamelCabinet,r);for(const T of[-.63,.63]){for(const L of[-.31,.31]){const D=new dt(.02,.02,.72,8);D.translate(T,.36,L),o(s.darkMetal,D);const B=new dt(.025,.025,.022,8);B.translate(T,.011,L),o(s.rubber,B)}const w=new Pt(.032,.036,.62);w.translate(T,.08,0),o(s.darkMetal,w)}const l=Y(.39,.52,.6,.01);l.translate(.41,.45,.02),o(s.enamelCabinet,l);for(let T=0;T<3;T++){const w=.29+T*.16,L=new Pt(.11,.014,.018);L.translate(.41,w,.328),o(s.chrome,L)}const c=.14,h=-.14,u=-.08,f=(T,w)=>{w.rotateY(c),w.translate(h,.761,u),o(T,w)},d=new dt(.13,.145,.028,16);d.translate(0,.014,0),f(s.beigePlastic,d);const v=new dt(.068,.085,.052,12);v.translate(0,.048,0),f(s.beigePlastic,v);const x=Y(.41,.35,.18,.02);x.translate(0,.245,.04),f(s.beigePlastic,x);const g=new dt(.14,.24,.24,4);g.rotateY(Math.PI*.25),g.rotateX(Math.PI*.5),g.scale(1.05,.88,1),g.translate(0,.245,-.14),f(s.beigePlastic,g);const p=new nn(.24,14,10,0,Math.PI*2,0,Math.PI*.5);p.rotateX(Math.PI*.5),p.scale(.72,.56,.14),p.translate(0,.252,.118),f(s.crtGlass,p);const S=new Pt(.012,.008,.008);S.translate(.145,.105,.131),f(s.ledGreen,S);const _=Y(.44,.028,.16,.007);_.rotateX(.08),_.rotateY(-.06),_.translate(-.12,.776,.2),o(s.beigePlastic,_);const m=Y(.39,.016,.11,.004);m.rotateX(.08),m.rotateY(-.06),m.translate(-.12,.793,.205),o(s.whitePlastic,m);const y=Y(.17,.052,.19,.008);y.rotateX(.18),y.rotateY(-.26),y.translate(-.49,.785,.05),o(s.beigePlastic,y);const M=Te([[-.55,.822,.11],[-.54,.842,.04],[-.52,.828,-.04]],.016,10,8);o(s.beigePlastic,M);for(let T=0;T<3;T++){const w=Y(.24,.042,.29,.004);w.rotateY(-.15+T*.12),w.translate(.42,.782+T*.043,-.06),o(T===1?s.fireRed:s.enamelCabinet,w)}const b=new Pt(.22,.004,.29);b.rotateY(-.32),b.translate(.22,.764,.16),o(s.paper,b);const A=Te([[-.14,.88,-.26],[-.12,.72,-.37],[-.08,.34,-.36],[-.04,.012,-.44],[.24,.01,-.58]],.008,14,6);o(s.rubber,A),Ve(s,t,e,n,1.68,1.02,i)}function mh(s,t,e,n,i){const o=(h,u)=>{t(h,u,e,0,n,i)},a=new as;a.moveTo(-.165,0),a.lineTo(-.12,0),a.lineTo(-.11,.04),a.lineTo(.11,.04),a.lineTo(.12,0),a.lineTo(.165,0),a.lineTo(.125,.63),a.lineTo(-.125,.63),a.closePath();const r=new pl;r.absellipse(0,.565,.048,.018,0,Math.PI*2,!1,0),a.holes.push(r);for(const h of[-1,1]){const u=new Di(a,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8}),f=u.attributes.uv;for(let d=0;d<f.count;d++){const v=(f.getX(d)+.165)/.33,x=f.getY(d)/.63;f.setXY(d,Math.max(0,Math.min(1,v)),Math.max(0,Math.min(1,x)))}f.needsUpdate=!0,u.translate(0,0,-.007),u.rotateX(-h*.21),u.translate(0,.005,h*.142),o(s.caution,u)}const l=new dt(.012,.012,.24,8);l.rotateZ(Math.PI*.5),l.translate(0,.625,0),o(s.darkMetal,l);const c=new Pt(.018,.012,.21);c.translate(0,.22,0),o(s.darkMetal,c),Ve(s,t,e,n,.54,.48,i)}function Ng(s,t,e,n,i){const o=(h,u)=>{t(h,u,e,0,n,i)},a=(h,u,f,d,v,x,g,p=0)=>{const S=Y(d,v-.04,x,.007);S.rotateY(g),S.translate(h,u+(v-.04)*.5,f),o(s.cardboard,S);const _=Y(d+.024,.058,x+.024,.007);_.rotateY(g+p),_.translate(h+p*.06,u+v-.025,f),o(s.cardboard,_);for(const m of[-d*.5-.003,d*.5+.003]){const y=new Pt(.008,.032,.095);y.translate(m,v*.62,0),y.rotateY(g),y.translate(h,u,f),o(s.rubber,y)}};a(0,0,0,.48,.32,.36,0,.02),a(.03,.32,-.02,.46,.3,.34,.19,-.14);const r=new fn(.21,.29);r.rotateX(-Math.PI*.5),r.rotateY(.65),r.translate(-.38,.009,.18),o(s.paper,r);const l=new fn(.21,.29);l.rotateX(-Math.PI*.5),l.rotateY(-.42),l.translate(-.24,.011,.32),o(s.paper,l);const c=new Pt(.24,.008,.31);c.rotateY(1.12),c.translate(.36,.007,.22),o(s.manila,c),Ve(s,t,e,n,.92,.8,i)}function Fg(s,t,e,n,i,o){const a=(g,p)=>{t(g,p,e,i,n,o)},c=(g,p)=>{p.rotateZ(.29),p.translate(0,-.26,0),a(g,p)},h=Y(1.58,.022,.56,.004);c(s.enamelCabinet,h);for(const g of[-.27,.27]){const p=new Pt(1.58,.068,.022);p.translate(0,-.028,g),c(s.blindSlat,p)}for(const g of[-.78,.78]){const p=new Pt(.024,.068,.56);p.translate(g,-.028,0),c(s.blindSlat,p)}const u=Y(.34,.042,.082,.005);u.translate(0,-.024,0),c(s.darkMetal,u);const f=new dt(.017,.017,1.48,10);f.rotateZ(Math.PI*.5),f.translate(0,-.044,-.14),c(s.fluoTubeOff,f);const d=new dt(.017,.017,1.48,10);d.rotateZ(Math.PI*.5+.14),d.rotateY(.09),d.translate(-.08,-.14,.13),c(s.fluoTubeOff,d);const v=Te([[-.68,.02,.12],[-.76,-.18,.16],[-.74,-.34,.12],[-.64,-.44,.08]],.007,12,6);a(s.rubber,v);const x=Te([[-.58,.02,-.08],[-.52,-.22,-.14],[-.46,-.36,-.06]],.0055,10,6);a(s.whitePlastic,x)}function Og(s,t,e,n,i,o,a,r){const l=i-.026;for(const f of[-a*.5,a*.5]){const d=Y(o+.06,.036,.036,.005);t(s.ceilGrid,d,e,l,n+f)}for(const f of[-o*.5,o*.5]){const d=Y(.036,.036,a+.06,.005);t(s.ceilGrid,d,e+f,l,n)}const c=4;for(let f=1;f<c;f++){const d=-o*.5+o/c*f,v=new Pt(.014,.038,a-.02);t(s.ceilGrid,v,e+d,l-.005,n)}const h=new Pt(o-.02,.038,.014);t(s.ceilGrid,h,e,l-.005,n);const u=new Pt(o-.04,.018,a-.04);t(r?s.ceilGrid:s.fixture,u,e,i-.014,n)}function _l(s,t,e,n,i,o,a){const r=Math.min(a-.14,2.74),l=r*.5+.07,c=i>=o,h=Math.max(i,o),u=c?0:Math.PI*.5,f=new Pt(h,r,.03);t(s.glass,f,e,l,n,u);const d=Y(h+.06,.11,.1,.008);t(s.darkMetal,d,e,.055,n,u);const v=Y(h+.06,.09,.1,.008);t(s.darkMetal,v,e,r+.07,n,u);const x=Y(h+.04,.052,.085,.006);t(s.darkMetal,x,e,r*.78,n,u);for(const _ of[-.5,0,.5]){const m=Y(.068,r+.08,.092,.006);m.translate(_*h,0,0),t(s.darkMetal,m,e,l,n,u)}const g=Y(h-.1,.048,.052,.005);t(s.blindSlat,g,e,r*.78-.055,n,u);const p=14;for(let _=0;_<p;_++){const m=r*.78-.105-_*.055,y=new Pt(h-.14,.005,.032);y.rotateX(.42),t(s.blindSlat,y,e,m,n,u)}const S=new dt(.0045,.0045,.85,6);S.translate(-h*.44,0,.045),t(s.whitePlastic,S,e,r*.52,n,u)}function Bg(s,t,e,n,i,o){const a=Y(.54,.32,.024,.005);t(s.blindSlat,a,e,n,i,o);const r=new Pt(.46,.24,.014);r.translate(0,0,.006),t(s.rubber,r,e,n,i,o);for(let l=-3;l<=3;l++){const c=new Pt(.46,.007,.022);c.rotateX(.45),c.translate(0,l*.031,.015),t(s.blindSlat,c,e,n,i,o)}}function kg(s,t,e,n,i,o){const a=Y(.082,.125,.012,.003);t(s.beigePlastic,a,e,n,i,o);const r=new Pt(.014,.028,.022);r.rotateX(-.35),r.translate(0,.004,.014),t(s.whitePlastic,r,e,n,i,o)}function Hg(s,t,e,n,i,o){const a=Y(.105,.145,.048,.008);t(s.fireRed,a,e,n,i,o);const r=Y(.072,.024,.016,.003);r.translate(0,-.014,.028),t(s.whitePlastic,r,e,n,i,o);const l=new dt(.01,.01,1.48,8);l.translate(0,.81,-.008),t(s.enamelCabinet,l,e,n,i,o)}function Jn(s,t,e,n,i,o){for(const a of[-.26,.26]){const r=Te([[a,-.45,.02],[a,.56,.02],[a,.86,.08],[a,.9,.28],[a,.72,.44],[a,0,.45]],.021,18,10);t(s.chrome,r,e,n,i,o);const l=new dt(.044,.048,.024,12);l.translate(a,.012,.45),t(s.chrome,l,e,n,i,o)}for(let a=0;a<4;a++){const r=Y(.5,.028,.085,.005);r.translate(0,-.34+a*.26,.02),t(s.chrome,r,e,n,i,o)}}function gh(s,t,e,n,i,o){const l=new Pt(1.13,.71,.018);l.translate(0,0,.01),t(s.bulletinBoard,l,e,n,i,o);for(const h of[-.76*.5,.76*.5]){const u=Y(1.18,.032,.032,.005);u.translate(0,h,.015),t(s.chrome,u,e,n,i,o)}for(const h of[-1.18*.5,1.18*.5]){const u=Y(.032,.76,.032,.005);u.translate(h,0,.015),t(s.chrome,u,e,n,i,o)}const c=Y(1.18*.72,.016,.058,.004);c.translate(0,-.76*.5-.004,.035),t(s.chrome,c,e,n,i,o)}function Gg(s,t,e,n,i,o,a){const c=Y(.54,.82,.11,.01);c.translate(0,0,.055),t(s.enamelCabinet,c,e,n,i,a);const h=new Pt(.54-.04,.82-.04,.016);h.translate(0,0,.11),t(s.breakerPanel,h,e,n,i,a);const u=Y(.032,.078,.022,.004);u.translate(.18,0,.122),t(s.chrome,u,e,n,i,a);const f=Math.max(.4,o-(n+.82*.5));for(const d of[-.14,0,.14]){const v=new dt(.016,.016,f,8);v.translate(d,.82*.5+f*.5,.036),t(s.chrome,v,e,n,i,a);const x=Y(.058,.024,.042,.004);x.translate(d,.82*.5+f*.45,.034),t(s.darkMetal,x,e,n,i,a)}}function yo(s,t,e,n,i){const o=Y(1.16,.014,.78,.005);t(s.ribbedMat,o,e,.008,n,i)}function o0(s,t,e,n,i){const o=[new Z(.001,0),new Z(.115,0),new Z(.122,.018),new Z(.152,.33),new Z(.16,.345),new Z(.146,.345),new Z(.138,.32),new Z(.11,.025),new Z(.001,.025)],a=new Ni(o,16);t(s.enamelCabinet,a,e,0,n,i);const r=new sn(.152,.012,6,16);r.rotateX(Math.PI*.5),t(s.rubber,r,e,.34,n,i);const l=new Eo(.045,0);l.translate(.03,.24,-.02),t(s.paper,l,e,0,n,i);const c=new Eo(.038,0);c.translate(-.04,.22,.03),t(s.paper,c,e,0,n,i),Ve(s,t,e,n,.42,.42,i)}function vh(s,t,e,n,i,o){const a=[new Z(.001,0),new Z(.072,0),new Z(.078,.025),new Z(.078,.37),new Z(.068,.42),new Z(.028,.455),new Z(.028,.48),new Z(.001,.48)],r=new Ni(a,14);r.translate(0,-.24,.095),t(s.fireRed,r,e,n,i,o);const l=Y(.08,.28,.024,.004);l.translate(0,-.04,.012),t(s.darkMetal,l,e,n,i,o);const c=new dt(.018,.022,.065,10);c.translate(0,.265,.095),t(s.brass,c,e,n,i,o);const h=Te([[0,.285,.095],[.065,.305,.095],[.105,.295,.095]],.007,8,6);t(s.chrome,h,e,n,i,o);const u=Te([[-.02,.275,.095],[-.095,.23,.11],[-.098,.06,.12],[-.082,-.1,.12]],.011,12,6);t(s.rubber,u,e,n,i,o);const f=new dt(.012,.028,.075,10);f.translate(-.082,-.14,.12),t(s.rubber,f,e,n,i,o)}function a0(s,t,e,n,i,o){const a=new fn(.68,.68);a.rotateX(Math.PI*.5),t(s.rubber,a,e,i-.005,n,o);const r=new dt(.085,.085,.64,12);r.rotateZ(Math.PI*.5),t(s.chrome,r,e,i-.025,n-.09,o);const l=Te([[-.14,0,.12],[-.16,-.14,.15],[-.12,-.26,.13]],.004,8,5);t(s.chrome,l,e,i,n,o);const c=Y(.6,.024,.6,.004);c.rotateX(.32),c.rotateZ(-.18),c.translate(.18,-.105,.2),t(s.ceilGrid,c,e,i,n,o)}function Ui(s,t,e,n,i,o=0){const r=i-.18-.105,l=Y(.28,.022,.09,.004);t(s.ceilGrid,l,e,i-.011,n,o);for(const h of[-.1,.1]){const u=new dt(.009,.009,.18,8);u.translate(h,0,0),t(s.chrome,u,e,i-.18*.5,n,o)}const c=Y(.42,.21,.068,.006);t(s.ceilGrid,c,e,r,n,o);for(const h of[-.036,.036]){const u=new fn(.38,.175);h<0&&u.rotateY(Math.PI),u.translate(0,0,h),t(s.redExitBox,u,e,r,n,o)}}function r0(s,t,e,n,i){const o=[new Z(.095,0),new Z(.095,-.022),new Z(.082,-.045),new Z(.068,-.048)],a=new Ni(o,16);t(s.whitePlastic,a,e,i-.004,n);const r=new nn(.068,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5);t(s.smokedDome,r,e,i-.042,n)}function l0(s,t,e,n,i=0){const o=Y(.19,.008,.19,.003);t(s.brassFloorBox,o,e,.004,n,i)}function zg(s,t,e){const n=Te(e,.0085,20,6);t(s.rubber,n,0,0,0)}function c0(s,t,e,n,i,o,a=0){for(const l of[-.032,.032]){const c=new dt(.013,.013,i,8);c.rotateZ(Math.PI*.5),c.translate(0,0,l),t(s.ceilGrid,c,e,o-.045,n,a)}const r=Y(.14,.06,.14,.005);t(s.ceilGrid,r,e,o-.042,n,a)}function Ml(s,t,e,n,i=0){const o=Y(.28,.94,1.48,.014);t(s.chrome,o,e,.47,n,i);const a=Y(.24,.035,1.38,.006);t(s.darkMetal,a,e,.95,n,i);const r=Y(.14,.025,.18,.004);r.rotateX(.26),r.translate(0,.965,.54),t(s.waterJug,r,e,0,n,i);const l=new Pt(.11,.075,.016);l.translate(0,.78,.742),t(s.ledGreen,l,e,0,n,i);for(const c of[-.26,.26]){const h=Y(.24,.52,.024,.005);h.translate(c,.58,0),t(s.fireRed,h,e,0,n,i)}Ve(s,t,e,n,.55,1.65,i)}function qn(s,t,e,n,i=0){const o=Y(1.12,1.84,.72,.018);t(s.whitePlastic,o,e,.92,n,i);const a=new Pt(1.06,1.76,.024);a.translate(0,.92,.362),t(s.vending,a,e,0,n,i);const r=new Pt(1.04,.08,.66);t(s.darkMetal,r,e,.04,n,i),Ve(s,t,e,n,1.35,.98,i)}function Ca(s,t,e,n,i=0){const o=Y(2.04,.16,.26,.016);o.translate(0,2.48,.05),t(s.trim,o,e,0,n,i);for(const h of[-.94,.94]){const u=Y(.18,2.52,.26,.016);u.translate(h,1.26,.05),t(s.trim,u,e,0,n,i)}const a=new Pt(1.72,2.38,.06);a.translate(0,1.19,-.02),t(s.elevatorBrass,a,e,0,n,i);const r=new dt(.36,.36,.045,16,1,!1,0,Math.PI);r.rotateZ(Math.PI*.5),r.rotateY(Math.PI*.5),r.translate(0,2.66,.12),t(s.brass,r,e,0,n,i);const l=new dt(.28,.28,.052,14,1,!1,0,Math.PI);l.rotateZ(Math.PI*.5),l.rotateY(Math.PI*.5),l.translate(0,2.66,.128),t(s.fixture,l,e,0,n,i);const c=Y(.1,.2,.02,.004);c.translate(1.16,1.15,.04),t(s.brass,c,e,0,n,i)}function Ji(s,t,e,n,i=0){const o=Y(1.18,.1,.14,.012);o.translate(0,2.24,.03),t(s.trim,o,e,0,n,i);for(const c of[-.54,.54]){const h=Y(.1,2.28,.14,.012);h.translate(c,1.14,.03),t(s.trim,h,e,0,n,i)}const a=Y(.98,2.18,.055,.006);a.translate(0,1.09,.01),t(s.hotelDoor,a,e,0,n,i);const r=Y(.06,.19,.012,.003);r.translate(.36,.98,.044),t(s.brass,r,e,0,n,i);const l=new nn(.034,10,8);l.translate(.36,.98,.085),t(s.brass,l,e,0,n,i)}function es(s,t,e,n,i){const o=i-1.15,a=new dt(.022,.032,1.12,10);t(s.brass,a,e,i-.56,n);const r=new nn(.12,12,10);t(s.brass,r,e,o,n);const l=new sn(.58,.022,8,20);l.rotateX(Math.PI*.5),t(s.brass,l,e,o+.08,n);for(let c=0;c<6;c++){const h=c/6*Math.PI*2,u=Math.cos(h)*.58,f=Math.sin(h)*.58,d=Te([[0,o,0],[u*.55,o-.12,f*.55],[u,o+.14,f]],.012,8,6);t(s.brass,d,e,0,n);const v=new nn(.085,10,8);t(s.fixture,v,e+u,o+.24,n+f)}}function Ra(s,t,e,n,i=0){const o=Y(1.16,.048,.44,.008);o.translate(0,.8,0),t(s.wood,o,e,0,n,i);for(const l of[-.5,.5])for(const c of[-.16,.16]){const h=new dt(.026,.016,.78,8);h.translate(l,.39,c),t(s.wood,h,e,0,n,i)}const a=new dt(.055,.082,.28,12);a.translate(0,.96,0),t(s.brass,a,e,0,n,i);const r=new dt(.11,.19,.22,14,1,!0);r.translate(0,1.18,0),t(s.fixture,r,e,0,n,i),Ve(s,t,e,n,1.32,.62,i)}function yl(s,t,e,n,i,o,a){const l=o/16,c=a/16,h=Y(1.36,.06,.72,.006);h.translate(0,.03,a*.5+.36),t(s.chrome,h,e,0,n,i);const u=Y(1.36,.08,.72,.006);u.translate(0,o-.04,-a*.5-.36),t(s.chrome,u,e,0,n,i);for(let v=0;v<16;v++){const x=(v+.5)*l,g=a*.5-(v+.5)*c,p=Y(1.12,l+.04,c+.06,.005);p.translate(0,x,g),t(s.darkMetal,p,e,0,n,i);const S=new Pt(1.1,.015,.03);S.translate(0,x+l*.5+.015,g+c*.44),t(s.caution,S,e,0,n,i)}const f=Math.atan2(o,a),d=Math.hypot(o,a);for(const v of[-.66,.66]){const x=Y(.14,.44,d+.6,.01);x.rotateX(f),x.translate(v,o*.5-.12,0),t(s.chrome,x,e,0,n,i);const g=new Pt(.03,.92,d+.2);g.rotateX(f),g.translate(v,o*.5+.54,0),t(s.glass,g,e,0,n,i);const p=Te([[v,.68,a*.5+.68],[v,.98,a*.5+.52],[v,.98,a*.5+.12],[v,o+.98,-a*.5-.12],[v,o+.98,-a*.5-.52],[v,o+.68,-a*.5-.68]],.036,20,8);t(s.rubber,p,e,0,n,i)}}function Bs(s,t,e,n,i=0){const o=Y(1.48,.64,1.48,.02);t(s.whitePlastic,o,e,.32,n,i);const a=Y(1.58,.08,1.58,.012);t(s.brass,a,e,.64,n,i);const r=new Pt(1.32,.06,1.32);t(s.rubber,r,e,.6,n,i);const l=Te([[-.08,.62,.04],[-.14,1.35,-.06],[-.22,2.15,-.14]],.055,10,8);t(s.wood,l,e,0,n,i);const c=Te([[.1,.62,-.04],[.18,1.25,.1],[.24,1.85,.18]],.042,10,8);t(s.wood,c,e,0,n,i);const h=[[-.22,2.3,-.14,.64],[.24,2.02,.18,.56],[.02,2.48,.04,.54],[-.45,2.08,.12,.46],[.42,1.88,-.16,.44]];for(const[u,f,d,v]of h){const x=new Eo(v,1);x.scale(1.15,.72,1.15),x.translate(u,f,d),t(s.foliage,x,e,0,n,i)}Ve(s,t,e,n,1.85,1.85,i)}function On(s,t,e,n,i,o,a){const r=Y(o,.68,.24,.014);r.translate(0,3.06,.12),t(s.mallNeon,r,e,n,i,a);const l=new Pt(o-.36,2.66,.08);l.translate(0,1.33,.02),t(s.shutter,l,e,n,i,a);const c=Y(o-.12,.26,.26,.01);c.translate(0,2.74,.1),t(s.enamelCabinet,c,e,n,i,a);for(const h of[-o*.5+.14,o*.5-.14]){const u=Y(.14,2.84,.16,.008);u.translate(h,1.42,.08),t(s.chrome,u,e,n,i,a)}}function Vg(s,t,e,n,i){const a=Y(1.86,1.44,.065,.008);a.translate(0,1.44*.5,-.78),t(s.enamelCabinet,a,e,0,n,i);const r=Y(1.88,.036,.075,.005);r.translate(0,1.44+.015,-.78),t(s.darkMetal,r,e,0,n,i);for(const c of[-.9,.9]){const h=Y(.065,1.44,1.48,.008);h.translate(c,1.44*.5,-.06),t(s.enamelCabinet,h,e,0,n,i);const u=Y(.075,.036,1.5,.005);u.translate(c,1.44+.015,-.06),t(s.darkMetal,u,e,0,n,i)}const l=(c,h,u,f,d,v=0)=>{v!==0&&h.rotateY(v),h.translate(u,f,d),t(c,h,e,0,n,i)};Os(s,l,0,-.34,0),qs(s,l,.08,.42,Math.PI+.22)}function pi(s,t,e,n){const i=Y(.36,.036,.36,.008);t(s.rubber,i,e,.018,n);const o=[new Z(.135,.03),new Z(.032,.68),new Z(.025,.69),new Z(.001,.69)],a=new Ni(o,14);t(s.fireRed,a,e,0,n);const r=new dt(.056,.074,.11,14,1,!0);t(s.whitePlastic,r,e,.47,n),Ve(s,t,e,n,.5,.5)}function Li(s,t,e,n,i){const o=(h,u)=>{t(h,u,e,0,n,i)},a=Y(.96,.07,2.08,.012);a.translate(0,.56,0),o(s.enamelCabinet,a);for(const h of[-.42,.42])for(const u of[-.92,.92]){const f=new dt(.022,.022,.48,8);f.translate(h,.3,u),o(s.chrome,f);const d=new dt(.055,.055,.036,10);d.rotateZ(Math.PI*.5),d.translate(h,.055,u),o(s.rubber,d)}for(const[h,u]of[[-1.02,1.06],[1.02,.88]]){const f=Te([[-.44,.56,h],[-.44,u,h],[0,u+.04,h],[.44,u,h],[.44,.56,h]],.018,14,8);o(s.chrome,f)}const r=Te([[.49,.58,-.68],[.49,.86,-.64],[.49,.86,.48],[.49,.58,.52]],.014,12,8);o(s.chrome,r);const l=Y(.9,.16,1.98,.032);l.translate(0,.67,0),o(s.whitePlastic,l);const c=Y(.58,.11,.36,.038);c.rotateY(.08),c.translate(.02,.78,-.7),o(s.paper,c),Ve(s,t,e,n,1.32,2.35,i)}function Qi(s,t,e,n){const i=new dt(.014,.018,1.88,8);t(s.chrome,i,e,.98,n);for(let r=0;r<4;r++){const l=r/4*Math.PI*2+.4,c=new Pt(.46,.024,.028);c.rotateY(l),t(s.chrome,c,e,.07,n);const h=new dt(.028,.028,.02,8);h.rotateZ(Math.PI*.5),t(s.rubber,h,e+Math.cos(l)*.22,.03,n+Math.sin(l)*.22)}const o=Te([[-.14,1.9,0],[-.08,1.96,0],[0,1.92,0],[.08,1.96,0],[.14,1.9,0]],.008,10,6);t(s.chrome,o,e,0,n);const a=Y(.09,.17,.038,.012);t(s.waterJug,a,e+.12,1.78,n),Ve(s,t,e,n,.52,.52)}function xi(s,t,e,n,i){const o=(r,l)=>{t(r,l,e,0,n,i)},a=Y(2.48,.065,.075,.01);a.translate(0,.34,0),o(s.chrome,a);for(const r of[-1.05,1.05]){const l=Te([[r,.02,-.26],[r,.34,-.04],[r,.34,.04],[r,.02,.26]],.022,10,8);o(s.chrome,l)}for(let r=0;r<4;r++){const l=-.93+r*.62,c=Y(.52,.048,.46,.012);c.translate(l,.42,.04),o(s.rubber,c);const h=Y(.52,.44,.045,.012);h.rotateX(-.14),h.translate(l,.66,-.2),o(s.rubber,h);const u=Te([[l-.28,.42,-.14],[l-.28,.62,-.1],[l-.28,.62,.2],[l-.28,.42,.2]],.012,8,6);o(s.chrome,u)}Ve(s,t,e,n,2.75,.85,i)}function xh(s,t,e,n,i){const o=Y(1.42,.06,i,.008);t(s.darkMetal,o,e,.03,n);for(const a of[-.66,.66]){const r=new Pt(.055,.016,i-.4);t(s.caution,r,e+a,.066,n);const l=Y(.18,.24,i+.6,.012);t(s.chrome,l,e+a*1.16,.12,n);const c=new Pt(.032,.84,i-.2);t(s.glass,c,e+a*1.16,.64,n);const h=Te([[a*1.16,.72,-i*.5-.35],[a*1.16,1.06,-i*.5-.15],[a*1.16,1.06,i*.5+.15],[a*1.16,.72,i*.5+.35]],.036,14,8);t(s.rubber,h,e,0,n)}}function Sh(s,t,e,n,i,o){const a=(_,m)=>{t(_,m,e,0,n,i)},h=new Pt(8.4,5.6,7.2);h.translate(0,5.6*.5,0),a(o,h);const u=new as;u.moveTo(-8.4*.5-.55,0),u.lineTo(8.4*.5+.55,0),u.lineTo(0,2.55),u.closePath();const f=new Di(u,{depth:7.2+.9,bevelEnabled:!1});f.translate(0,5.6-.05,-8.1*.5),a(s.roofShingle,f);const d=Y(8.4+1.15,.16,.18,.01);d.translate(0,5.6-.02,7.2*.5+.44),a(s.whitePlastic,d);const v=Y(.82,1.85,.82,.02);v.translate(8.4*.28,5.6+1.65,-7.2*.18),a(s.enamelCabinet,v);for(const _ of[-8.4*.5+.04,8.4*.5-.04]){const m=Y(.14,5.6,.14,.008);m.translate(_,5.6*.5,7.2*.5+.02),a(s.whitePlastic,m)}const x=Y(5.2,.38,2.2,.02);x.translate(0,.19,7.2*.5+1.05),a(s.enamelCabinet,x);const g=Y(5.5,.22,2.45,.015);g.rotateX(.14),g.translate(0,2.75,7.2*.5+1.15),a(s.roofShingle,g);for(const _ of[-2.35,-.85,.85,2.35]){const m=Y(.16,2.38,.16,.008);m.translate(_,1.56,7.2*.5+1.98),a(s.whitePlastic,m)}const p=Y(1.06,2.15,.08,.008);p.translate(0,1.44,7.2*.5+.02),a(s.door,p);const S=[[-2.45,4.15,1.28,1.48],[0,4.15,1.28,1.48],[2.45,4.15,1.28,1.48],[-2.55,1.68,1.38,1.48],[2.55,1.68,1.38,1.48]];for(const[_,m,y,M]of S){const b=new Pt(y,M,.08);b.translate(_,m,7.2*.5+.03),a(s.warmWindow,b);const A=Y(y+.18,.09,.16,.008);A.translate(_,m-M*.5-.04,7.2*.5+.08),a(s.whitePlastic,A)}}function ns(s,t,e,n,i){const o=new dt(.12,.18,.72,10);t(s.darkMetal,o,e,.36,n,i);const a=Te([[0,.6,0],[0,5.4,0],[0,6.45,.55],[0,6.82,1.75],[0,6.72,2.35]],.058,18,8);t(s.darkMetal,a,e,0,n,i);const r=Y(.32,.14,.62,.02);r.translate(0,6.72,2.48),t(s.enamelCabinet,r,e,0,n,i);const l=new Pt(.24,.06,.44);l.translate(0,6.64,2.48),t(s.fixture,l,e,0,n,i)}function ks(s,t,e,n,i){const o=(h,u)=>{t(h,u,e,0,n,i)},a=Y(.68,.028,.48,.006);a.translate(0,.72,0),o(s.wood,a);const r=Y(.58,.08,.4,.005);r.translate(0,.65,0),o(s.enamelCabinet,r);for(const h of[-.28,.28]){const u=Te([[h,.01,-.2],[h,.68,-.2],[h,.68,.2],[h,.01,.2]],.013,10,6);o(s.enamelCabinet,u)}const l=Y(.39,.024,.38,.006);l.translate(.03,.43,.42),o(s.wood,l);const c=Y(.39,.19,.022,.006);c.translate(.03,.73,.6),o(s.wood,c);for(const h of[-.16,.22]){const u=Te([[h,.01,.25],[h,.42,.25],[h,.42,.6],[h,.78,.6]],.011,10,6);o(s.chrome,u);const f=new dt(.011,.011,.42,6);f.translate(h,.21,.6),o(s.chrome,f)}Ve(s,t,e,n,.95,1.15,i)}function Pa(s,t,e,n,i){const o=(r,l)=>{t(r,l,e,0,n,i)},a=Y(2.4,1.65,.42,.012);a.translate(0,.825,0),o(s.enamelCabinet,a);for(let r=0;r<=6;r++){const l=-1.14+r*.38,c=new Pt(.024,1.54,.08);c.translate(l,.825,.2),o(s.whitePlastic,c)}for(let r=0;r<=5;r++){const l=.08+r*.3,c=new Pt(2.32,.024,.08);c.translate(0,l,.2),o(s.whitePlastic,c)}Ve(s,t,e,n,2.6,.72,i)}function La(s,t,e,n,i,o){const a=new Pt(3.8,1.32,.06);t(s.chalkboard,a,e,n,i,o);const r=Y(3.75,.05,.14,.008);r.translate(0,-.68,.07),t(s.wood,r,e,n,i,o);const l=Y(.14,.055,.06,.005);l.translate(.75,-.63,.08),t(s.fireRed,l,e,n,i,o)}function bl(s,t,e,n,i){const o=(u,f)=>{t(u,f,e,0,n,i)},a=new dt(.08,.1,3.6,10);a.translate(0,1.8,-.95),o(s.darkMetal,a);const r=Y(.14,.14,1,.012);r.translate(0,3.45,-.48),o(s.darkMetal,r);const l=Y(1.85,1.12,.06,.01);l.translate(0,3.52,0),o(s.whitePlastic,l);const c=new sn(.24,.018,8,20);c.rotateX(Math.PI*.5),c.translate(0,3.06,.34),o(s.fireRed,c);const h=new dt(.23,.14,.42,12,1,!0);h.translate(0,2.84,.34),o(s.paper,h)}function Ia(s,t,e,n,i,o){const a=(h,u)=>{t(h,u,e,0,n,o)},r=Y(1.38,.18,i+.12,.012);r.translate(0,.09,0),a(s.darkMetal,r);const l=Y(1.34,.1,i+.08,.01);l.translate(0,2.38,0),a(s.whitePlastic,l);const c=new Pt(1.26,2.18,i-.12);c.translate(0,1.25,0),a(s.supermarketShelf,c);for(const h of[-i*.5,i*.5]){const u=Y(1.36,2.32,.14,.012);u.translate(0,1.22,h),a(s.whitePlastic,u)}Ve(s,t,e,n,1.68,i+.35,o)}function jn(s,t,e,n,i){const o=(c,h)=>{t(c,h,e,0,n,i)},a=Te([[-.26,.14,-.44],[-.26,.14,.44],[-.26,.94,.44],[.26,.94,.44],[.26,.14,.44],[.26,.14,-.44]],.014,20,8);o(s.chrome,a);for(const c of[-.26,.26])for(const h of[-.4,.4]){const u=new dt(.055,.055,.028,10);u.rotateZ(Math.PI*.5),u.translate(c,.055,h),o(s.rubber,u)}const r=new dt(.022,.022,.56,10);r.rotateZ(Math.PI*.5),r.translate(0,.95,.45),o(s.fireRed,r);for(const[c,h,u,f]of[[.48,.25,-.38,.36],[.68,.28,-.43,.38],[.88,.3,-.48,.4]]){const d=Te([[-h,c,u],[h,c,u],[h,c,f],[-h,c,f],[-h,c,u]],.009,16,6);o(s.chrome,d)}const l=Y(.5,.02,.74,.005);l.translate(0,.47,-.02),o(s.chrome,l),Ve(s,t,e,n,.76,1.05,i)}function Ps(s,t,e,n,i){const o=(f,d)=>{t(f,d,e,0,n,i)},a=Y(1.15,.88,3.6,.018);a.translate(0,.44,0),o(s.enamelCabinet,a);const r=Y(.62,.04,2.2,.006);r.translate(-.18,.89,.45),o(s.rubber,r);const l=Y(.95,.04,1.15,.008);l.translate(0,.89,-1.15),o(s.chrome,l);const c=Y(.42,.28,.38,.014);c.translate(.28,1.04,-.25),o(s.beigePlastic,c);const h=new dt(.022,.022,1.85,8);h.translate(.38,1.8,-.55),o(s.chrome,h);const u=Y(.28,.28,.28,.02);u.translate(.38,2.75,-.55),o(s.fixture,u),Ve(s,t,e,n,1.45,3.85,i)}function Kn(s,t,e,n,i,o=4.6){const a=(u,f)=>{t(u,f,e,0,n,i)},l=Y(.84,.22,o+.16,.018);l.translate(0,.11,0),a(s.door,l);const c=Y(.92,.22,o+.22,.02);c.translate(0,3.85-.11,0),a(s.door,c);const h=new Pt(.7,3.85-.42,o-.14);h.translate(0,3.85*.5,0),a(s.bookshelf,h);for(const u of[-o*.5,0,o*.5]){const f=Y(.82,3.5700000000000003,.12,.012);f.translate(0,3.85*.5,u),a(s.door,f)}Ve(s,t,e,n,1.15,o+.3,i)}function Ri(s,t,e,n,i){const o=(l,c)=>{t(l,c,e,0,n,i)},a=Y(1.45,.075,3.2,.015);a.translate(0,.78,0),o(s.wood,a);for(const l of[-.58,.58])for(const c of[-1.4,1.4]){const h=Y(.09,.75,.09,.01);h.translate(l,.375,c),o(s.door,h)}for(const l of[-.78,.78]){const c=new dt(.085,.11,.035,12);c.translate(0,.835,l),o(s.brass,c);const h=Te([[0,.85,l],[0,1.06,l-.03],[0,1.16,l+.03]],.011,10,6);o(s.brass,h);const u=Y(.24,.095,.14,.025);u.translate(0,1.18,l+.04),o(s.bankerLamp,u)}const r=Y(.36,.035,.26,.006);r.rotateY(.18),r.translate(.34,.835,.12),o(s.paper,r),Ve(s,t,e,n,1.78,3.55,i)}function fa(s,t,e,n,i,o=!1){const a=(c,h)=>{t(c,h,e,0,n,i)},r=o?s.playTubeYellow:s.playTubeBlue;for(const c of[-4.3,4.3]){for(const u of[-.72,.72])for(const f of[-.72,.72]){const d=new dt(.075,.075,3.8,10);d.translate(c+u,1.9,f),a(o?s.playTubeBlue:s.playTubeYellow,d)}const h=Y(1.72,.22,1.72,.04);h.translate(c,2.35,0),a(s.fireRed,h)}const l=Te([[-3.7,2.95,0],[-1.8,3.45,.45],[0,3.65,0],[1.8,3.45,-.45],[3.7,2.95,0]],.58,24,14);a(r,l);for(const c of[-2.4,0,2.4]){const h=new sn(.62,.045,8,18);h.rotateY(Math.PI*.5),h.translate(c,c===0?3.65:3.35,0),a(s.whitePlastic,h)}}function bo(s,t,e,n,i){const o=(r,l)=>{t(r,l,e,0,n,i)},a=Te([[0,2.35,-1.65],[0,1.85,-.55],[0,.85,.75],[0,.34,1.75]],.42,18,12);o(s.fireRed,a);for(const r of[-.52,.52]){const l=new dt(.055,.055,2.75,8);l.translate(r,1.375,-1.85),o(s.playTubeYellow,l)}for(let r=.42;r<=2.15;r+=.36){const l=new dt(.024,.024,1.04,8);l.rotateZ(Math.PI*.5),l.translate(0,r,-1.85),o(s.chrome,l)}Ve(s,t,e,n,1.35,3.85,i)}function Po(s,t,e,n,i){const o=(f,d)=>{t(f,d,e,0,n,i)},a=Y(.76,1.82,.78,.02);a.translate(0,.91,0),o(s.darkMetal,a);const r=Y(.76,.14,.32,.015);r.translate(0,.96,.42),o(s.playTubeBlue,r);const l=new dt(.012,.012,.09,6);l.translate(-.18,1.07,.46),o(s.chrome,l);const c=new nn(.024,8,8);c.translate(-.18,1.12,.46),o(s.fireRed,c);const h=new Pt(.58,.48,.04);h.rotateX(-.22),h.translate(0,1.34,.36),o(s.arcadeScreen,h);const u=new Pt(.68,.18,.04);u.translate(0,1.72,.4),o(s.arcadeScreen,u),Ve(s,t,e,n,.98,1.08,i)}function Da(s,t,e,n,i=1,o=0){const a=o+4*i,r=Math.sin(e*3.1+n*1.9)*.36*i,l=Te([[0,o-.08,0],[r*.35,o+(a-o)*.35,-r*.25],[r*.78,o+(a-o)*.72,-r*.45],[r,a,-r*.55]],.13*i,12,8);t(s.wood,l,e,0,n);for(let c=0;c<12;c++){const h=c/12*Math.PI*2+c%2*.18+e*.3,u=c%2===0,f=(u?.95:1.05)*i,d=(u?1.05:1.15)*i,v=u?-.22:.1,x=u?.42:.68,g=new Bn(.24*i,f,4);g.scale(1,1,.14),g.rotateX(Math.PI*.5+v),g.translate(0,Math.sin(-v)*f*.45,Math.cos(v)*f*.48),g.rotateY(h),g.translate(r,a+(u?.14:-.02)*i,-r*.55),t(s.foliage,g,e,0,n);const p=new Bn(.22*i,d,4);p.scale(1,1,.12),p.rotateX(Math.PI*.5+x);const S=Math.sin(-v)*f*.92,_=Math.cos(v)*f*.92;p.translate(0,S-Math.sin(x)*d*.45,_+Math.cos(x)*d*.48),p.rotateY(h),p.translate(r,a+(u?.14:-.02)*i,-r*.55),t(s.foliage,p,e,0,n)}for(let c=0;c<4;c++){const h=c/4*Math.PI*2+n*.7,u=(.58+c%2*.24)*i,f=e+Math.cos(h)*u,d=n+Math.sin(h)*u;for(let v=0;v<7;v++){const x=v/7*Math.PI*2+c*.6,g=(.72+v%3*.16)*i,p=new Bn(.17*i,g,4);p.scale(1,1,.12),p.rotateX(.78+v%2*.32),p.translate(0,g*.24,g*.36),p.rotateY(x),t(s.foliage,p,f,o-.03,d)}}}function _h(s,t,e,n,i){const o=(l,c)=>{t(l,c,e,0,n,i)},a=Y(1.32,.08,3.4,.012);a.translate(0,.86,0),o(s.enamelCabinet,a);for(const l of[-.56,.56])for(const c of[-1.52,1.52]){const h=new dt(.028,.028,.84,8);h.translate(l,.42,c),o(s.darkMetal,h)}const r=[new Z(.075,0),new Z(.115,.18),new Z(.128,.21),new Z(.112,.21),new Z(.095,.16)];for(const l of[-1.15,-.42,.35,1.08])for(const c of[-.3,.3]){const h=new Ni(r,12);h.translate(c,.9,l),o(s.terracotta,h);const u=new Bn(.16,.28,7);u.translate(c,1.18,l),o(s.foliage,u)}Ve(s,t,e,n,1.62,3.65,i)}function Wg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bTrim:l,props:c,pushGeo:h,addBox:u,addCollider:f,addCeilingTroffer:d,addColumn:v}=s;if(t===0&&e===0)return!1;const x=o();if(x<.36){u(a,0,-.25,0,i,.5,i);for(const p of[-13.5,0,13.5])for(const S of[-13.5,13.5])v(p,S,.52,0);const g=[[-10.5,-8.5,0],[-5.2,-8.5,0],[5.2,-8.5,0],[10.5,-8.5,0],[-10.5,8.5,Math.PI],[-5.2,8.5,Math.PI],[5.2,8.5,Math.PI],[10.5,8.5,Math.PI]];for(const[p,S,_]of g)Vg(c,h,p,S,_),f(p,.72,S-(_===0?.34:-.34),1.88,1.44,1.45);for(const p of[-10.5,10.5]){const S=Y(.58,.22,i-.8,.01);h(c.enamelCabinet,S,p,n-.14,0)}for(const p of[-14.4,-7.2,0,7.2,14.4])for(const S of[-14.4,-7.2,0,7.2,14.4])d(p,S,2.3,.62,p===0&&S===0,o()<.16&&!(p===0&&S===0));return!0}if(x<.64){u(a,0,-.25,0,i,.5,i),_l(c,h,-5.6,0,.14,11.4,n),f(-5.6,n*.5,0,.18,n,11.4),_l(c,h,5.6,0,.14,11.4,n),f(5.6,n*.5,0,.18,n,11.4);for(const p of[-5.7,5.7])for(const S of[-3.8,3.8])u(r,S,n*.5,p,3.6,n,.46),u(l,S,.06,p,3.64,.12,.5,{solid:!1,worldUv:!1});const g=Y(1.85,.06,6.8,.015);h(c.wood,g,0,.75,0);for(const p of[-2.4,0,2.4]){const S=new dt(.15,.24,.72,12);h(c.darkMetal,S,0,.36,p)}f(0,.4,0,1.9,.8,6.86);for(const p of[-2.4,-1.2,0,1.2,2.4])qs(c,h,-1.42,p,Math.PI*.5+(o()-.5)*.35),f(-1.42,.44,p,.56,.88,.56,!1),qs(c,h,1.42,p,-Math.PI*.5+(o()-.5)*.35),f(1.42,.44,p,.56,.88,.56,!1);for(const p of[-14,14])for(const S of[-14,14])v(p,S,.54,0);for(const p of[-14.4,-7.2,0,7.2,14.4])for(const S of[-14.4,-7.2,0,7.2,14.4])d(p,S,2.3,.62,p===0&&S===0,o()<.15&&!(p===0&&S===0));return!0}if(x<.84){u(a,0,-.25,0,i,.5,i);const g=13.4,p=13.8;for(const S of[-1,1])for(const _ of[-1,1]){u(r,S*p,n*.5,_*p,g,n,g),u(l,S*p,.06,_*p,g+.04,.12,g+.04,{solid:!1,worldUv:!1});const m=S*(p-g*.5-.03),y=S>0?-Math.PI*.5:Math.PI*.5;vi(c,h,m,_*10.5,y),vi(c,h,m,_*16.5,y)}Ui(c,h,0,-14,n,0),Ui(c,h,0,14,n,0);for(const S of[-14.4,-7.2,0,7.2,14.4])d(0,S,2.2,.58,S===0),S!==0&&d(S,0,2.2,.58,!1);return!0}return!1}function Xg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,half:o,rand:a,bFloor:r,bWall:l,bCeilingShadow:c,bPillar:h,bAccent:u,props:f,pushGeo:d,addBox:v,addColumn:x,addSkylightWell:g,addWaterPlane:p}=s;if(t===0&&e===0)return!1;const S=a();if(S<.44){v(r,0,-.82,0,i,.5,i),v(r,0,-.25,0,4.6,.5,i,{mantleable:!0});const m=(i-4.6)*.5;v(r,-(2.3+m*.5),-.25,0,m,.5,4.6,{mantleable:!0}),v(r,2.3+m*.5,-.25,0,m,.5,4.6,{mantleable:!0}),v(r,-2.75,-.34,-8.5,1,.34,4.2,{mantleable:!0}),v(r,2.75,-.34,8.5,1,.34,4.2,{mantleable:!0});for(const y of[-2.22,2.22])for(const M of[-12,12]){const b=Te([[y,0,M-4.2],[y,.96,M-4.2],[y,.96,M+4.2],[y,0,M+4.2]],.025,16,8);d(f.chrome,b,0,0,0)}for(const y of[-9.5,9.5]){const M=new sn(6.8,.38,10,28,Math.PI);d(h,M,0,1.4,y);for(const b of[-6.8,6.8])x(b,y,.52,-.57)}Jn(f,d,-2.32,0,9.2,-Math.PI*.5),Jn(f,d,2.32,0,-9.2,Math.PI*.5);for(const y of[-1,1])for(const M of[-1,1]){const b=M*(2.32+(m-.04)*.5);v(u,y*2.32,-.07,b,.05,.16,m-.04,{solid:!1,worldUv:!1}),v(u,b,-.07,y*2.32,m-.04,.16,.05,{solid:!1,worldUv:!1})}p(0,-.1,0,i-.1,i-.1);for(const y of[-11.5,11.5])for(const M of[-11.5,11.5])x(y,M,.72,-.57);return g(0,0,.12),!0}if(S<.78){v(r,0,-.72,0,i,.5,i),v(r,0,-.25,-o+5.2,i,.5,10.4,{mantleable:!0}),v(r,0,-.25,o-5.2,i,.5,10.4,{mantleable:!0}),v(r,-o+5.2,-.25,0,10.4,.5,i-20.8,{mantleable:!0}),v(r,o-5.2,-.25,0,10.4,.5,i-20.8,{mantleable:!0});const m=9.8;for(let b=0;b<12;b++){const A=b/12*Math.PI*2+Math.PI/12;x(Math.cos(A)*m,Math.sin(A)*m,.54,-.47)}const y=new sn(m,.52,8,32);y.rotateX(Math.PI*.5),d(c,y,0,n-.52,0);const M=new dt(2.8,3,.52,24);d(h,M,0,-.24,0);for(const b of[-1,1])v(u,0,-.07,b*(o-10.41),21.2,.16,.06,{solid:!1,worldUv:!1}),v(u,b*(o-10.41),-.07,0,.06,.16,21.06,{solid:!1,worldUv:!1});return p(0,-.1,0,21.25,21.25),g(0,0,.13),!0}v(r,0,-.64,0,i,.5,i),v(r,0,-.25,0,5.8,.5,i,{mantleable:!0});const _=(i-5.8)*.5;v(r,-(2.9+_*.5),-.25,0,_,.5,5.8,{mantleable:!0}),v(r,2.9+_*.5,-.25,0,_,.5,5.8,{mantleable:!0});for(const m of[-1,1])for(const y of[-1,1]){const M=y*(2.92+(_-.04)*.5);v(u,m*2.92,-.07,M,.05,.16,_-.04,{solid:!1,worldUv:!1}),v(u,M,-.07,m*2.92,_-.04,.16,.05,{solid:!1,worldUv:!1})}return v(l,-10.5,n*.42,-10.5,7.6,n*.84,.85),v(l,10.5,n*.42,10.5,.85,n*.84,7.6),v(l,10.5,n*.42,-10.5,.85,n*.84,6.8),v(l,-10.5,n*.42,10.5,6.8,n*.84,.85),p(0,-.1,0,i-.1,i-.1),g(0,0,.12),!0}function qg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,half:o,rand:a,bFloor:r,bWall:l,bCeilingShadow:c,bTactile:h,props:u,pushGeo:f,addBox:d,addCollider:v,addColumn:x,addCeilingTroffer:g,addCeilingLeakSet:p,addSolitaryBench:S,addSubwaySign:_}=s,m=t===0&&e===0?0:Math.floor(a()*3);if(m===0){d(r,5.2,-.25,0,31.6,.5,i,{mantleable:!0});const y=new Pt(10.4,.4,i);f(u.ballast,y,-15.8,-1.38,0),v(-15.8,-1.38,0,10.4,.4,i),d(r,-15.8,-.25,0,10.4,.5,5.2,{mantleable:!0});for(let A=0;A<4;A++){const T=1.18*((4-A)/4);d(r,-11.1-A*.48,-1.18+T*.5,4.2,.48,T,2.2,{mantleable:!0})}const M=-15.2;for(let A=-19.5;A<=19.6;A+=1.5){if(Math.abs(A)<2.8)continue;const T=Y(2.65,.14,.24,.015);f(u.wood,T,M,-1.11,A)}for(const A of[M-.72,M+.72]){const T=new Pt(.08,.14,i);f(u.chrome,T,A,-.97,0)}const b=new Pt(.18,.22,i);if(f(u.darkMetal,b,M-1.65,-.88,0),t===0&&e===0||a()<.65){f(u.darkMetal,Y(2.4,.58,15-.6,.02),M,-.62,-11.4),f(u.chrome,Y(2.86,3.25,15,.08),M,1.25,-11.4),f(u.enamelCabinet,Y(2.1,.34,3.6,.04),M,3.04,-11.4-3.6),f(u.enamelCabinet,Y(2.1,.34,3.6,.04),M,3.04,-11.4+3.6),f(u.caution,new Pt(.05,.16,15-.1),M+2.86*.5+.01,.72,-11.4);for(const D of[-5.2,-2.6,0,2.6,5.2])f(u.warmWindow,new Pt(.06,.96,1.45),M+2.86*.5+.015,1.82,-11.4+D);for(const D of[-3.9,1.3,3.9])f(u.darkMetal,new Pt(.05,1.98,.08),M+2.86*.5+.02,1.18,-11.4+D);f(u.crtGlass,new Pt(2.2,1.05,.08),M,1.82,-11.4+15*.5+.01);for(const D of[-.78,.78])f(u.fixture,new dt(.14,.14,.08,10).rotateX(Math.PI*.5),M+D,.52,-11.4+15*.5+.03);v(M,1.25,-11.4,2.86+.1,3.25+.5,15+.1,!1)}d(h,-10.1,.014,0,.45,.02,i-.2,{solid:!1,worldUv:!1}),d(l,-10.62,-.62,0,.28,1.16,i,{solid:!1});for(const A of[-o+.6,o-.6])d(l,-15.8,n-.75,A,10.4,1.5,1.1,{solid:!0});for(const A of[-14,-4.6,4.6,14])for(const T of[-3.2,6.4])x(T,A,.5,0),d(h,T,1.35,A,1.02,.18,1.02,{solid:!1,worldUv:!1});for(const A of[-6.8,1.8,11.2]){const T=new dt(.09,.09,i,8);T.rotateX(Math.PI*.5),f(u.darkMetal,T,A,n-.24,0)}qn(u,f,5.2,-5.8,-.35),v(5.2,.92,-5.8,1.18,1.84,.92),qn(u,f,14.2,-12.5,-.5),v(14.2,.92,-12.5,1.18,1.84,.92),S(-3.2,-9.2,Math.PI*.5,!0),S(-3.2,0,Math.PI*.5,!0),S(6.4,-9.2,-Math.PI*.5,!0),S(6.4,9.2,-Math.PI*.5,!0),_(-1.6,n-.88,-6.5,0),_(-1.6,n-.88,9.5,0),p(-.8,-2.6,!0);for(const A of[-14.4,-7.2,0,7.2,14.4])g(-6.2,A,2.4,.48,!1,a()<.16),g(1.6,A,2.4,.48,A===0,a()<.14&&A!==0),g(11.4,A,2.4,.48,!1,a()<.2);return}if(m===1){d(r,0,-.25,0,i,.5,i);for(let y=-4;y<=4;y++){const M=y*1.48;Ml(u,f,M,-2,0),v(M,.48,-2,.34,.96,1.52)}d(l,-13.2,n*.5,-2,9.6,n,3.4),qn(u,f,11.4,-4.2,-.45),v(11.4,.92,-4.2,1.18,1.84,.92),d(h,.74,.012,0,.38,.016,i-.4,{solid:!1,worldUv:!1}),d(h,-10.12,.012,6.2,21.34,.016,.38,{solid:!1,worldUv:!1}),d(h,10.86,.012,6.2,19.86,.016,.38,{solid:!1,worldUv:!1});for(const y of[-11.5,0,11.5])for(const M of[-12.5,12.5])x(y,M,.52,0);_(0,n-.88,-2,0);for(const y of[-12,-4,4,12])for(const M of[-12,0,12])g(y,M,2.6,.5,y===4&&M===0);return}d(r,0,-.25,0,i,.5,i);for(const y of[-1,1]){for(const T of[-1,1])d(l,y*14.2,n*.5,T*14.2,13,n,13);const M=new dt(.025,.025,12.6,8);M.rotateX(Math.PI*.5),f(u.chrome,M,y*7.55,.96,-14.2);const b=new dt(.025,.025,12.6,8);b.rotateX(Math.PI*.5),f(u.chrome,b,y*7.55,.96,14.2);const A=new dt(.08,.08,i,8);A.rotateX(Math.PI*.5),f(u.darkMetal,A,y*5.2,n-.25,0)}d(h,0,.012,0,.36,.016,i-.4,{solid:!1,worldUv:!1}),d(c,0,n-.3,-7.7,15.4,.58,.65,{solid:!0}),d(c,0,n-.3,7.7,15.4,.58,.65,{solid:!0}),_(0,n-.88,-7.7,0),p(1.4,-1.2,!0);for(const y of[-14.4,-7.2,0,7.2,14.4])g(0,y,2.4,.45,y===0)}function Yg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bTrim:l,bPillar:c,props:h,pushGeo:u,addBox:f,addCollider:d,addColumn:v,addCeilingTroffer:x}=s,g=t===0&&e===0?0:Math.floor(o()*3),p=(m,y,M)=>{const b=Y(.09,.24,.05,.006);b.translate(0,2.02,.03),u(h.brass,b,m,0,y,M);const A=new dt(.068,.048,.22,10);A.translate(0,2.18,.12),u(h.fixture,A,m,0,y,M)};if(g===0){f(a,0,-.25,0,i,.5,i);for(const m of[-1,1])for(const y of[-1,1]){f(r,m*14.4,n*.5,y*11.4,11.2,n,10.6);const M=m*8.78,b=m>0?-Math.PI*.5:Math.PI*.5;y<0?(Ca(h,u,M,-8.8,b),Ca(h,u,M,-14,b),p(M,-11.4,b)):(Ji(h,u,M,8.8,b),Ji(h,u,M,14,b),p(M,11.4,b))}Ra(h,u,-7.8,0,Math.PI*.5),d(-7.8,.5,0,.55,1,1.25),Ra(h,u,7.8,0,-Math.PI*.5),d(7.8,.5,0,.55,1,1.25),qs(h,u,6.2,-4.2,-.8),d(6.2,.44,-4.2,.56,.88,.56,!1),u(h.wood,Y(5.2,1.12,1.18,.02),0,.56,-15.4),u(h.brass,Y(5.32,.08,1.3,.012),0,1.15,-15.4),u(h.wood,Y(4.8,2.45,.24,.015),0,1.35,-17.2),u(h.brass,Y(4.5,.08,.28,.01),0,2.58,-17.2),d(0,.6,-15.4,5.3,1.2,1.3,!1),d(0,1.35,-17.2,4.9,2.7,.35,!1);for(const m of[-5.8,5.8]){for(const y of[-12.2,-9.2,-6.2])u(h.brass,new dt(.032,.032,.92,8),m,.46,y),u(h.brass,new dt(.16,.18,.05,10),m,.025,y),u(h.brass,new nn(.055,8,8),m,.94,y),d(m,.48,y,.36,.96,.36,!1);for(const y of[-10.7,-7.7]){const M=Te([[m,.86,y-1.45],[m,.68,y],[m,.86,y+1.45]],.024,10,6);u(h.fireRed,M,0,0,0)}}for(const m of[-11,-2.5,8.5])es(h,u,0,m,n),x(0,m,.6,.6,m===-2.5);return}if(g===1){f(a,0,-.25,0,i,.5,i);for(const m of[-1,1])for(const y of[-1,1]){f(r,m*13.4,n*.5,y*13.4,15.2,n,15.2),f(l,m*13.4,.12,y*13.4,15.28,.24,15.28,{solid:!1,worldUv:!1}),f(l,m*13.4,1.05,y*13.4,15.28,.08,15.28,{solid:!1,worldUv:!1});const M=m>0?-Math.PI*.5:Math.PI*.5;for(const A of[8.2,13.4,18.4])Ji(h,u,m*5.78,y*A,M);p(m*5.76,y*10.8,M),p(m*5.76,y*15.9,M);const b=y>0?Math.PI:0;Ji(h,u,m*9.8,y*5.78,b),Ji(h,u,m*16,y*5.78,b),p(m*12.9,y*5.76,b)}for(const m of[-14,0,14])es(h,u,0,m,n),x(0,m,.8,.8,m===0);return}f(a,0,-.25,0,i,.5,i);const S=1.62;f(a,10.5,S-.18,0,10.8,.36,22,{mantleable:!0});for(const m of[5.8,15.2])for(const y of[-10,0,10])f(c,m,(S-.36)*.5,y,.65,S-.36,.65);for(let m=0;m<7;m++){const y=(m+1)/7*S;f(c,10.5,y*.5,-11-(7-m)*.62,5.2,y,.66,{mantleable:!0}),f(c,10.5,y*.5,11+(7-m)*.62,5.2,y,.66,{mantleable:!0})}for(let m=-10.5;m<=10.51;m+=1.75){const y=new dt(.045,.055,.96,8);u(h.trim,y,5.2,S+.48,m)}const _=Y(.11,.075,21.8,.012);u(h.brass,_,5.2,S+.98,0),d(5.2,S+.54,0,.16,1.08,21.8,!1);for(const m of[-10.5,10.5])for(const y of[-11.5,11.5])v(m,y,.56,0);for(const m of[-9,0,9])es(h,u,-2.5,m,n);x(-2.5,0,1.2,1.2,!0)}function Zg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,props:l,pushGeo:c,addBox:h,addCollider:u,addColumn:f,addSkylightWell:d,addWaterPlane:v,addSolitaryBench:x}=s,g=t===0&&e===0?0:Math.floor(o()*3),p=3.65;for(const _ of[-14,-7,0,7,14])h(l.whitePlastic,0,n-.24,_,i,.14,.16,{solid:!1,worldUv:!1}),h(l.whitePlastic,_,n-.26,0,.16,.14,i,{solid:!1,worldUv:!1});const S=(_=!1)=>{for(const m of[-1,1]){if(h(a,m*14.8,p-.18,0,12.4,.36,i,{mantleable:!0}),!_)h(l.glass,m*8.66,p+.52,0,.08,1.04,i-.4,{solid:!0,worldUv:!1});else{const y=m>0?-9.5:4.9,M=m>0?-4.9:9.5,b=y- -20.8;b>.2&&h(l.glass,m*8.66,p+.52,-20.8+b*.5,.08,1.04,b,{solid:!0,worldUv:!1});const A=20.8-M;A>.2&&h(l.glass,m*8.66,p+.52,M+A*.5,.08,1.04,A,{solid:!0,worldUv:!1})}h(l.brass,m*8.66,p+1.04,0,.1,.06,i,{solid:!1,worldUv:!1});for(const y of[-13,0,13])On(l,c,m*20.2,p,y,9.6,m>0?-Math.PI*.5:Math.PI*.5),u(m*20.2,p+1.8,y,.55,3.6,9.6,!1)}};if(g===0){h(a,0,-.25,0,i,.5,i),S();const _=Y(6.8,.54,6.8,.03);c(l.whitePlastic,_,0,.27,-3.5);const m=Y(7,.08,7,.015);c(l.brass,m,0,.56,-3.5),u(0,.3,-3.5,6.9,.6,6.9,!0);const y=new dt(1.35,.92,.85,18);c(l.whitePlastic,y,0,.78,-3.5);const M=new dt(.75,.45,.64,16);c(l.whitePlastic,M,0,1.48,-3.5),v(0,.45,-3.5,6.2,6.2),h(a,0,p-.18,-13.2,17.08,.36,4.2,{mantleable:!0});for(const b of[-15.22,-11.18])h(l.glass,0,p+.52,b,17,1.04,.08,{solid:!0,worldUv:!1}),h(l.brass,0,p+1.04,b,17.08,.06,.1,{solid:!1,worldUv:!1});for(const b of[-13.2,5.2]){const A=new sn(8.66,.1,8,28,Math.PI);A.scale(1,.45,1),c(l.mallNeon,A,0,p+1.04,b)}for(const[b,A]of[[-6.5,-11.5],[6.5,-11.5],[-6.5,7.5],[6.5,7.5]])Bs(l,c,b,A,b*.2),u(b,.4,A,1.55,.8,1.55,!0),u(b,1.9,A,.44,3.6,.44,!1);x(-5.4,-3.5,Math.PI*.5,!1),x(5.4,-3.5,-Math.PI*.5,!1);for(const b of[-1,1]){for(const A of[-13,13])On(l,c,b*20.2,0,A,9.6,b>0?-Math.PI*.5:Math.PI*.5),u(b*20.2,1.8,A,.55,3.6,9.6,!1);for(const A of[-12,0,12])f(b*9,A,.52,0)}d(0,-3.5,.14);return}if(g===1){h(a,0,-.25,0,i,.5,i),S(!0);const _=6.6,m=_/16;yl(l,c,5.2,-2,0,p,_);for(let y=0;y<16;y++){const M=(y+1)/16*p,b=-2+_*.5-(y+.5)*m;u(5.2,M*.5,b,1.18,M,m+.08,!0);for(const A of[-.7,.7])u(5.2+A,(M+1.08)*.5,b,.14,M+1.08,m+.12,!1)}h(a,6.8,p-.18,-7.2,4.8,.36,4.4,{mantleable:!0}),yl(l,c,-5.2,2,Math.PI,p,_);for(let y=0;y<16;y++){const M=(y+1)/16*p,b=2-_*.5+(y+.5)*m;u(-5.2,M*.5,b,1.18,M,m+.08,!0);for(const A of[-.7,.7])u(-5.2+A,(M+1.08)*.5,b,.14,M+1.08,m+.12,!1)}h(a,-6.8,p-.18,7.2,4.8,.36,4.4,{mantleable:!0});for(const y of[-1,1])for(const M of[-15.5,0,15.5])f(y*9.2,M,.5,0);Bs(l,c,0,-11.5,.2),u(0,.4,-11.5,1.55,.8,1.55,!0),u(0,1.9,-11.5,.44,3.6,.44,!1),x(0,10.2,0,!1),d(0,0,.14);return}h(a,0,-.25,0,i,.5,i),S();for(const _ of[-1,1])for(const m of[-4.6,4.6])f(_*10.6,m,.46,0);for(const _ of[-1,1])h(r,_*15.8,1.82,-12.2,10.4,3.65,14.4),h(r,_*15.8,1.82,12.2,10.4,3.65,14.4),On(l,c,_*10.58,0,-12.2,11.4,_>0?-Math.PI*.5:Math.PI*.5),On(l,c,_*10.58,0,12.2,11.4,_>0?-Math.PI*.5:Math.PI*.5);for(const _ of[-10,0,10])Bs(l,c,0,_,_*.15),u(0,.4,_,1.55,.8,1.55,!0),u(0,1.9,_,.44,3.6,.44,!1);x(-3.4,-10,Math.PI*.5,!1),x(3.4,10,-Math.PI*.5,!1),d(0,0,.13)}function $g(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bCeilingShadow:l,bPillar:c,props:h,pushGeo:u,addBox:f,addCollider:d,addSkylightWell:v,addWaterPlane:x,addAviationBeacon:g}=s,p=t===0&&e===0?0:Math.floor(o()*3);if(p===0){f(a,0,-3.85,0,i,.5,i),x(0,-3.2,0,i-.1,i-.1),f(a,0,-.35,0,11.6,.7,11.6,{mantleable:!0});const _=(i-11.6)*.5,m=5.8+_*.5;f(a,0,-.35,-m,6.4,.7,_,{mantleable:!0}),f(a,0,-.35,m,6.4,.7,_,{mantleable:!0}),f(a,-m,-.35,0,_,.7,6.4,{mantleable:!0}),f(a,m,-.35,0,_,.7,6.4,{mantleable:!0});const y=13.2*Math.SQRT2,M=new sn(y,.82,8,32,Math.PI);M.scale(1,.52,1),u(c,M,0,5.6,0,Math.PI*.25);const b=new sn(y,.82,8,32,Math.PI);b.scale(1,.52,1),u(c,b,0,5.52,0,-Math.PI*.25);for(const A of[-1,1])for(const T of[-13.4,13.4])f(h.darkMetal,A*3.14,.52,T,.08,1.04,15,{solid:!0,worldUv:!1}),f(h.darkMetal,T,.52,A*3.14,15,1.04,.08,{solid:!0,worldUv:!1});for(const A of[-13.2,13.2])for(const T of[-13.2,13.2]){f(c,A,n*.5-1.8,T,3.4,n+3.6,3.4);const w=new Pt(1.15,7.6,1.15);w.rotateZ(A>0?.52:-.52),u(c,w,A*.74,6.2,T)}f(l,0,n-.75,-13.2,i,1.5,1.4,{solid:!0}),f(l,0,n-.75,13.2,i,1.5,1.4,{solid:!0}),g(11.4,n-1.6,-11.4),g(-11.4,n-1.6,-11.4),v(0,0,.14);return}if(p===1){f(a,0,-.25,0,i,.5,i);for(const _ of[-11.5,11.5])for(const m of[-10.5,10.5])f(c,_,n*.5,m,3.2,n,4.8),f(c,_,.55,m,3.8,1.1,5.4,{solid:!0});for(const _ of[-4.6,4.6]){const m=new dt(.75,.75,i,14);m.rotateX(Math.PI*.5),u(h.enamelCabinet,m,_,n-2.6,0);for(const y of[-12,0,12]){const M=new dt(.06,.06,2.6,6);u(h.darkMetal,M,_,n-1.3,y)}}g(9.8,n-1.6,-8.2),v(0,0,.15);return}f(a,0,-.25,0,i,.5,i);const S=3.4;f(a,-10.5,S-.35,0,11.4,.7,20,{mantleable:!0});for(const _ of[-15.2,-5.8])for(const m of[-8.8,0,8.8])f(c,_,(S-.7)*.5,m,1.1,S-.7,1.1);for(let _=0;_<10;_++){const m=(_+1)/10*S;f(c,-10.5,m*.5,-10-(10-_)*.65,5.8,m,.68,{mantleable:!0}),f(c,-10.5,m*.5,10+(10-_)*.65,5.8,m,.68,{mantleable:!0})}f(r,13.5,n*.5,-11,1.8,n,13),f(r,13.5,n*.5,11,1.8,n,13),d(-4.85,S+.5,0,.14,1,19.8),f(h.darkMetal,-4.85,S+.5,0,.12,1,19.8,{solid:!1,worldUv:!1}),g(12.2,n-1.5,-10.5),v(0,0,.15)}function Jg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bCeilingShadow:l,bPillar:c,props:h,pushGeo:u,addBox:f,addCollider:d,addCeilingTroffer:v,addCeilingLeakSet:x}=s,g=t===0&&e===0?0:Math.floor(o()*3);for(const S of[-9.5,9.5]){const _=new dt(.065,.065,i,8);_.rotateX(Math.PI*.5),u(h.fireRed,_,S,n-.18,0)}for(const S of[-14,0,14])f(l,0,n-.24,S,i,.48,.52,{solid:!0});const p=(S,_)=>{f(c,S,n*.5,_,.96,n,.96);const m=new Pt(1,1.15,1);u(h.hazardStripe,m,S,.72,_)};if(g===0){f(a,0,-.25,0,i,.5,i);for(const m of[-.14,.14])f(h.caution,m,.01,0,.1,.012,i-.4,{solid:!1,worldUv:!1});for(const m of[-1,1]){const y=m*12.6;for(let M=-16.5;M<=16.6;M+=3.3)if(f(h.whitePlastic,m*9.8,.01,M,5.8,.01,.12,{solid:!1,worldUv:!1}),Math.abs(M)>3.6){const b=Y(.24,.16,2,.025);u(h.enamelCabinet,b,y,.08,M+1.65),d(y,.08,M+1.65,.26,.16,2,!0)}for(const M of[-13.2,-3.3,3.3,13.2])p(m*6.8,M)}const S=(m,y,M,b)=>{const A=(W,V,H,F,U,z=0)=>u(W,V,m+H,F,y+U,z),T=Y(4.35,.64,1.78,.06);T.rotateY(M),A(b,T,0,.56,0);const w=Y(2.25,.56,1.56,.08);w.rotateY(M),A(h.crtGlass,w,-Math.cos(M)*.15,1.12,Math.sin(M)*.15);const L=Y(2.05,.08,1.5,.03);L.rotateY(M),A(b,L,-Math.cos(M)*.15,1.42,Math.sin(M)*.15);const D=Math.cos(M),B=Math.sin(M);for(const W of[-1.32,1.32])for(const V of[-.88,.88]){const H=W*D+V*B,F=-W*B+V*D,U=new dt(.32,.32,.22,12);U.rotateX(Math.PI*.5),U.rotateY(M),A(h.rubber,U,H,.32,F)}for(const W of[-.64,.64]){const V=-2.18*D+W*B,H=2.18*B+W*D,F=new Pt(.06,.14,.3);F.rotateY(M),A(h.redExitBox,F,V,.68,H)}d(m,.72,y,Math.abs(D)>.5?4.45:1.9,1.45,Math.abs(D)>.5?1.9:4.45,!1)};S(-9.6,-11.55,0,h.darkMetal),S(9.6,-8.25,Math.PI,h.enamelCabinet),S(-9.6,8.25,.06,h.beigePlastic),u(h.caution,Y(.55,1.15,.55,.02),-4.5,.58,-11.2);const _=Y(3.6,.09,.06,.01);_.translate(1.8,0,0),_.rotateZ(.42),u(h.hazardStripe,_,-4.3,1.02,-11.2),d(-4.5,.6,-11.2,.65,1.2,.65,!1),pi(h,u,-4.6,-4.8),d(-4.6,.35,-4.8,.45,.7,.45,!1),pi(h,u,-3.4,-5.6),d(-3.4,.35,-5.6,.45,.7,.45,!1),pi(h,u,5.2,-9.2),d(5.2,.35,-9.2,.45,.7,.45,!1),Ui(h,u,0,-14.2,n,0),x(2.2,-3.2,!0);for(const m of[-11.5,0,11.5])for(const y of[-14,-7,0,7,14])v(m,y,2.8,.36,m===0&&y===0,o()<.18&&!(m===0&&y===0));return}if(g===1){f(a,0,-.25,0,i,.5,i);const S=1.65;f(a,10.5,S-.18,0,14.5,.36,18,{mantleable:!0});for(const _ of[4.2,10.5,16.8])for(const m of[-8,0,8])f(c,_,(S-.36)*.5,m,.78,S-.36,.78);for(let _=0;_<12;_++){const m=(_+1)/12*S;f(c,10.5,m*.5,-9-(12-_)*.72,6.8,m,.76,{mantleable:!0}),f(c,10.5,m*.5,9+(12-_)*.72,6.8,m,.76,{mantleable:!0})}f(r,3.4,S+.48,0,.32,.96,18);for(const _ of[-12,0,12])p(-6.8,_);pi(h,u,3.8,-11.2),d(3.8,.35,-11.2,.45,.7,.45,!1),pi(h,u,13.8,-11.2),d(13.8,.35,-11.2,.45,.7,.45,!1);for(const _ of[-10.5,0,10.5])for(const m of[-12,0,12])v(_,m,2.8,.36,_===0&&m===0);return}f(a,0,-.25,0,i,.5,i),f(r,-8.5,n*.5,-8.5,9.6,n,9.6),vi(h,u,-3.66,-8.5,Math.PI*.5),vh(h,u,-3.66,1.18,-6.4,Math.PI*.5),Ui(h,u,-2.6,-8.5,n,Math.PI*.5);for(const S of[-12,6.5,14.5])for(const _ of[-12,6.5,14.5])S<0&&_<0||p(S,_);pi(h,u,2.4,-3.8),d(2.4,.35,-3.8,.45,.7,.45,!1);for(const S of[-12,0,12])for(const _ of[-12,0,12])v(S,_,2.8,.36,S===0&&_===0)}function jg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bAccent:l,props:c,pushGeo:h,addBox:u,addCollider:f,addColumn:d,addCeilingTroffer:v}=s,x=t===0&&e===0?0:Math.floor(o()*3),g=(p,S,_,m)=>{const y=Y(1.18,.76,.08,.008);h(c.chrome,y,p,S,_,m);const M=new Pt(1.1,.68,.02);M.translate(0,0,.042),h(c.xrayViewer,M,p,S,_,m)};if(x===0){u(a,0,-.25,0,i,.5,i);for(const M of[-1,1])for(const b of[-1,1]){u(r,M*13.2,n*.5,b*13.2,15.2,n,15.2),u(l,M*13.2,.94,b*13.2,15.32,.16,15.32,{solid:!1,worldUv:!1});const A=M*5.58,T=M>0?-Math.PI*.5:Math.PI*.5;vi(c,h,A,b*12.2,T)}const p=Y(4.4,1.08,1.25,.018);h(c.whitePlastic,p,-1.8,.54,-4.8);const S=Y(4.52,.06,1.38,.01);h(c.enamelCabinet,S,-1.8,1.09,-4.8),f(-1.8,.56,-4.8,4.5,1.12,1.38),g(-5.54,1.62,-7.8,Math.PI*.5),g(5.54,1.62,-7.8,-Math.PI*.5),Li(c,h,4.2,-3.2,.06),f(4.2,.45,-3.2,1.05,.9,2.15),Qi(c,h,3.25,-4.2),f(3.25,.9,-4.2,.46,1.8,.46,!1),Li(c,h,-4.3,-10.4,-.08),f(-4.3,.45,-10.4,1.05,.9,2.15),Qi(c,h,-3.3,-11.2),f(-3.3,.9,-11.2,.46,1.8,.46,!1);const _=-4.3,m=-10.4;h(c.chrome,new dt(.05,.05,Math.max(.4,n-2.42),8),_,2.42+(n-2.42)*.5,m),h(c.enamelCabinet,new dt(.56,.64,.14,16),_,2.38,m),h(c.fixture,new dt(.44,.44,.05,16),_,2.3,m);const y=new sn(1.72,.018,6,20,Math.PI);y.rotateX(Math.PI*.5),h(c.chrome,y,4.2,2.45,-3.2),u(c.glass,2.48,1.48,-3.2,.04,1.92,2.3,{solid:!1,worldUv:!1}),Ui(c,h,0,-14.8,n,0);for(const M of[-12,-4,4,12])for(const b of[-14,-7,0,7,14])v(M,b,2.2,.55,M===4&&b===0,o()<.16&&!(M===4&&b===0));return}if(x===1){u(a,0,-.25,0,i,.5,i);for(const p of[-1,1]){for(const S of[-15,-7.5,7.5,15])u(r,p*11.5,n*.5,S,11,n,.42),u(l,p*11.5,.94,S,11.08,.16,.48,{solid:!1,worldUv:!1});for(const S of[-11.2,11.2])Li(c,h,p*9.8,S,p>0?-Math.PI*.5:Math.PI*.5),f(p*9.8,.45,S,2.15,.9,1.05),Qi(c,h,p*8.2,S-1.1),f(p*8.2,.9,S-1.1,.46,1.8,.46,!1),u(c.glass,p*6.4,1.65,S,.04,1.95,3.2,{solid:!1,worldUv:!1}),u(c.chrome,p*6.4,2.64,S,.06,.04,3.4,{solid:!1,worldUv:!1})}for(const p of[-14,-7,0,7,14])v(0,p,2.2,.55,p===0),v(-11,p,2,.5,!1),v(11,p,2,.5,!1);return}u(a,0,-.25,0,i,.5,i);for(const p of[-11.5,11.5])for(const S of[-11.5,11.5])d(p,S,.5,0);for(const p of[-8.2,-3.8,6.2])xi(c,h,-6.2,p,0),f(-6.2,.45,p,2.55,.9,.72),xi(c,h,6.2,p,0),f(6.2,.45,p,2.55,.9,.72);qn(c,h,14.2,-8.5,-Math.PI*.5),f(14.2,.92,-8.5,.85,1.84,1.18);for(const p of[-12,0,12])for(const S of[-12,0,12])v(p,S,2.4,.55,p===0&&S===0)}function Kg(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,props:l,pushGeo:c,addBox:h,addCollider:u,addColumn:f,addSkylightWell:d,addAviationBeacon:v}=s,x=t===0&&e===0?0:Math.floor(o()*3);for(const y of[-15,-5,5,15]){const M=new sn(19,.28,8,28,Math.PI);M.scale(1,.22,1),c(l.whitePlastic,M,0,n-4.35,y);const b=n-4.2;for(const A of[-19,19]){const T=new dt(.24,.28,b,10);c(l.whitePlastic,T,A,b*.5,y),u(A,b*.5,y,.6,b,.6,!1)}}const g=(y,M,b,A)=>{const T=Y(3.4,1.75,.16,.016);c(l.darkMetal,T,y,M,b,A);const w=new Pt(3.22,1.58,.04);w.translate(0,0,.082),c(l.fidsBoard,w,y,M,b,A);const L=new dt(.06,.06,M,8);c(l.chrome,L,y,M*.5,b,A),u(y,M*.5,b,.26,M,.26,!1)};if(x===0){h(a,0,-.25,0,i,.5,i);for(const M of[-12.5,12.5])h(l.glass,-13.6,n*.46,M,.16,n*.92,14.5,{solid:!0,worldUv:!1}),h(l.darkMetal,-13.6,1.2,M,.24,.14,14.6,{solid:!1,worldUv:!1}),h(l.darkMetal,-13.6,4.4,M,.24,.14,14.6,{solid:!1,worldUv:!1}),v(-15.2,1.6,M);if(t===0&&e===0||o()<.65){const A=new dt(1.75,1.65,13.8,16);A.rotateX(Math.PI*.5),c(l.whitePlastic,A,-18.2,3.4,-11.2);const T=new nn(1.72,14,12);T.scale(1,.92,1.75),c(l.whitePlastic,T,-18.2,3.3,-11.2+6.8),c(l.crtGlass,new Pt(2,.48,1.2),-18.2,3.95,-11.2+7.6);for(let B=-4.6;B<=4.6;B+=1.3)c(l.warmWindow,new Pt(.08,.36,.3),-18.2+1.74,3.72,-11.2+B);const w=Y(4.2,.3,3.2,.04);w.rotateY(.28),c(l.enamelCabinet,w,-18.2+2.2,2.75,-11.2-.6);const L=new dt(.74,.68,2.4,14);L.rotateX(Math.PI*.5),c(l.chrome,L,-18.2+2.5,1.95,-11.2+.8);const D=Y(.32,5.2,3.4,.04);D.rotateX(-.26),c(l.fidsBoard,D,-18.2,6.2,-11.2-5.8),v(-18.2,8.9,-11.2-6.3);for(const[B,W]of[[-18.2,-11.2+5.8],[-18.2-1.15,-11.2-1.2],[-18.2+1.15,-11.2-1.2]])c(l.chrome,new dt(.11,.11,2.2,8),B,1.35,W),c(l.rubber,new dt(.42,.42,.36,12).rotateZ(Math.PI*.5),B,.42,W);c(l.enamelCabinet,Y(3.4,2.55,2.2,.04),-15.4,3.25,-11.2+3.4),c(l.glass,new Pt(2.9,1.25,2.26),-15.4,3.5,-11.2+3.4),c(l.darkMetal,new dt(.22,.26,1.95,10),-15.6,.98,-11.2+3.4)}for(const M of[-12,-7.2,-2.4,7.2,12])xi(l,c,-6.2,M,0),u(-6.2,.45,M,2.55,.9,.72),xi(l,c,-10.4,M,0),u(-10.4,.45,M,2.55,.9,.72);g(0,2.75,-8.5,0);const y=Y(2.4,1.12,.95,.018);c(l.enamelCabinet,y,7.8,.56,-5.8),u(7.8,.56,-5.8,2.45,1.12,1),On(l,c,19.6,0,-11.5,11.2,-Math.PI*.5),u(19.6,1.8,-11.5,.55,3.6,11.2,!1),On(l,c,19.6,0,11.5,11.2,-Math.PI*.5),u(19.6,1.8,11.5,.55,3.6,11.2,!1);for(const M of[-16,14])for(const b of[-15,0,15])f(M,b,.52,0);d(0,-2,.12);return}if(x===1){h(a,0,-.25,0,i,.5,i);for(const y of[-2.6,2.6]){xh(l,c,y,0,26),u(y,.03,0,1.32,.06,26,!0);for(const M of[-.766,.766])u(y+M,.58,0,.2,1.16,26.6,!1)}g(0,3.2,-15.5,0);for(const y of[-1,1]){On(l,c,y*19.2,0,-11.5,11,y>0?-Math.PI*.5:Math.PI*.5),u(y*19.2,1.8,-11.5,.55,3.6,11,!1),On(l,c,y*19.2,0,11.5,11,y>0?-Math.PI*.5:Math.PI*.5),u(y*19.2,1.8,11.5,.55,3.6,11,!1);for(const M of[-14,0,14])f(y*12.5,M,.54,0)}d(0,0,.12);return}h(a,0,-.25,0,i,.5,i);const p=Y(4.8,.52,14.4,.18);c(l.chrome,p,0,.26,-2.5);const S=Y(4.4,.08,13.8,.12);c(l.rubber,S,0,.54,-2.5);const _=Y(2.2,1.15,10.6,.12);c(l.enamelCabinet,_,0,.88,-2.5),u(0,.55,-2.5,4.9,1.1,14.5,!0);const m=Y(.68,.44,.28,.03);m.rotateY(.32),c(l.fireRed,m,1.65,.78,-.4),g(0,2.9,-2.5,0);for(const y of[-10.5,10.5]){xi(l,c,y,-4,y>0?-Math.PI*.5:Math.PI*.5),u(y,.45,-4,.78,.9,2.58,!1),xi(l,c,y,4,y>0?-Math.PI*.5:Math.PI*.5),u(y,.45,4,.78,.9,2.58,!1);for(const M of[-14,14])f(y*1.25,M,.54,0)}h(r,0,0,0,.001,.001,.001,{solid:!1,worldUv:!1}),d(0,-2.5,.11)}function Qg(s){const{cx:t,cz:e,CHUNK_SIZE:n,rand:i,bFloor:o,bWall:a,props:r,pushGeo:l,addBox:c,addCollider:h,addCeilingTroffer:u,addSolitaryBench:f}=s,d=t===0&&e===0?0:Math.floor(i()*3);c(o,0,-.25,0,n,.5,n);for(let g=-18;g<=18.1;g+=4.5)Math.abs(g)>4.2&&(c(r.whitePlastic,0,.01,g,.16,.01,2.2,{solid:!1,worldUv:!1}),c(r.whitePlastic,g,.01,0,2.2,.01,.16,{solid:!1,worldUv:!1}));const v=(g,p)=>{const S=g*12.6,_=p*12.6,m=16.4,y=Y(m,.16,m,.02);l(r.enamelCabinet,y,S,.07,_),h(S,.07,_,m,.15,m,!0);const M=new Pt(m-2.6,.04,m-2.6);l(r.suburbGrass,M,S+g*1.2,.16,_+p*1.2)};if(d===0||d===2){for(const p of[-1,1])for(const S of[-1,1]){v(p,S);const _=p*13.8,m=S*12.2,y=p>0?-Math.PI*.5:Math.PI*.5;Sh(r,l,_,m,y,a),h(_,2.8,m,7.4,5.6,8.6,!1),h(_-p*4.65,.2,m,2.25,.4,5.25,!0);for(const T of[-2.35,-.85,.85,2.35])h(_-p*5.58,1.56,m+T,.26,2.4,.26,!1);const M=Y(.12,1.15,7.2,.01);l(r.whitePlastic,M,p*18.8,.72,S*12.2),h(p*18.8,.72,S*12.2,.26,1.3,7.28,!1);const b=p*5.25,A=S*10.4;l(r.wood,new dt(.045,.05,1.05,8),b,.65,A),l(r.darkMetal,Y(.42,.24,.22,.02),b,1.24,A),l(r.fireRed,new Pt(.03,.14,.06),b+p*.04,1.32,A+.12),h(b,.7,A,.45,1.4,.45,!1),l(r.fixture,new Pt(.16,.26,.16),_-p*3.85,2.45,m+1.05)}for(const p of[-1,1])for(const S of[-9.5,9.5]){const _=p*6.05;l(r.wood,new dt(.13,.17,7.6,10),_,3.8,S),l(r.wood,Y(.14,.14,2.1,.01),_,6.85,S),l(r.enamelCabinet,new dt(.24,.24,.82,12),_+p*.32,5.95,S),h(_,2,S,.42,4,.42,!1)}const g=[[-4.8,-6.5,Math.PI*.5],[4.8,-14.5,-Math.PI*.5],[-4.8,12.5,Math.PI*.5],[4.8,5.5,-Math.PI*.5]];for(const[p,S,_]of g)ns(r,l,p,S,_),h(p,1.6,S,.4,3.2,.4,!1);for(const p of[-9.5,9.5]){const S=Te([[-6.05,6.85,p],[-3,6.32,p],[0,6.12,p],[3,6.32,p],[6.05,6.85,p]],.018,16,5);l(r.rubber,S,0,0,0)}if(d===2)for(let p=-3.4;p<=3.41;p+=.85)c(r.whitePlastic,p,.012,-5.2,.42,.01,2.4,{solid:!1,worldUv:!1}),c(r.whitePlastic,p,.012,5.2,.42,.01,2.4,{solid:!1,worldUv:!1});u(-2.2,-6.5,.01,.01,!0),u(2.2,-14.5,.01,.01,!0),u(2.2,5.5,.01,.01,!0);return}for(const g of[-1,1])for(const p of[-1,1])v(g,p),Bs(r,l,g*12.2,p*12.2,g*p),h(g*12.2,.4,p*12.2,1.55,.8,1.55,!0),h(g*12.2,1.9,p*12.2,.44,3.6,.44,!1);for(const g of[-12.5,-9.5]){const p=Te([[g,.16,-9.8],[g,2.85,-8.5],[g,.16,-7.2]],.042,10,8);l(r.chrome,p,0,0,0),h(g,1.4,-9.5,.24,2.6,.45,!1),h(g,1.4,-7.5,.24,2.6,.45,!1)}const x=new dt(.045,.045,3.3,8);x.rotateZ(Math.PI*.5),l(r.chrome,x,-11,2.85,-8.5);for(const g of[-11.7,-10.3]){for(const S of[-.22,.22]){const _=new dt(.008,.008,2.15,5);l(r.darkMetal,_,g+S,1.78,-8.5)}const p=Y(.52,.036,.22,.006);l(r.rubber,p,g,.72,-8.5)}f(7.2,-7.2,-.6,!1),f(-7.2,7.2,2.4,!1),ns(r,l,-4.8,-6.5,Math.PI*.5),h(-4.8,1.6,-6.5,.4,3.2,.4,!1),ns(r,l,4.8,6.5,-Math.PI*.5),h(4.8,1.6,6.5,.4,3.2,.4,!1),qn(r,l,6.4,-12.2,-.3),h(6.4,.92,-12.2,1.18,1.84,.92),u(-2.2,-6.5,.01,.01,!0)}function t2(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bAccent:l,bTrim:c,props:h,pushGeo:u,addBox:f,addCollider:d,addCeilingTroffer:v}=s,x=t===0&&e===0?0:Math.floor(o()*3);if(f(a,0,-.25,0,i,.5,i),x===0){for(const g of[-12.5,0,12.5]){f(r,-4.6,.55,g,.36,1.1,10.6),f(l,-4.4,.55,g,.04,1.05,10.62,{solid:!1,worldUv:!1}),f(r,-4.6,n-.35,g,.36,.7,10.6),f(h.glass,-4.6,2.1,g,.08,2.05,10.2,{solid:!0,worldUv:!1});for(let p=-4;p<=4.01;p+=2)f(c,-4.6,2.1,g+p,.14,2.08,.09,{solid:!1,worldUv:!1})}for(const g of[-14,-3.5,7.5,16.5])f(r,4.4,n*.5,g,.32,n,4.4),f(l,4.22,.55,g,.04,1.1,4.42,{solid:!1,worldUv:!1});f(r,12.6,n*.5,-1,16.2,n,.34),La(h,u,12.6,1.72,-1.2,Math.PI),La(h,u,12.6,1.72,-.8,0);for(const[g,p]of[[-2.55,Math.PI],[.55,0]])u(h.wood,Y(.76,1.08,.52,.014),11.4,.54,g,p),u(h.wood,Y(.84,.06,.62,.01),11.4,1.1,g,p),d(11.4,.56,g,.86,1.12,.66,!1);u(h.wood,Y(.56,2.15,2.65,.015),3.92,1.08,7.5),u(h.glass,new Pt(.06,1.35,2.42),3.63,1.32,7.5);for(const g of[6.75,7.5,8.25])u(h.brass,new dt(.11,.06,.3,10),3.85,1.25,g);d(3.92,1.08,7.5,.62,2.16,2.7,!1);for(const g of[-11.5,-8.5,-5.5,4.5,7.5,10.5])for(const p of[8.2,11.2,14.2])ks(h,u,p,g,g<0?Math.PI:0),d(p,.42,g,.72,.84,1.05);Pa(h,u,3.85,-3.5,-Math.PI*.5),d(3.85,.82,-3.5,.48,1.65,2.45),Ui(h,u,0,-16.5,n,0),gh(h,u,4.2,1.75,-14,-Math.PI*.5);for(const g of[-14,-7,0,7,14])v(0,g,2.1,.46,g===-7||g===7),v(11.5,g,2.1,.46,g===0);return}if(x===1){for(const p of[-13.5,13.5])f(h.whitePlastic,p,.01,0,.14,.01,28.14,{solid:!1,worldUv:!1});for(const p of[-14,0,14])f(h.whitePlastic,0,.01,p,26.84,.01,.14,{solid:!1,worldUv:!1});const g=new sn(3.2,.06,6,36);g.rotateX(Math.PI*.5),u(h.whitePlastic,g,0,.012,0),bl(h,u,0,-13.2,0),bl(h,u,0,13.2,Math.PI),d(0,1.8,-14.1,.6,3.6,.6),d(0,1.8,14.1,.6,3.6,.6);for(const p of[-18.5,18.5])f(r,p,1.35,-10.5,.38,2.7,9),f(r,p,1.35,10.5,.38,2.7,9),f(h.glass,p,n-.9,-10.5,.12,1.4,8.6,{solid:!1,worldUv:!1}),f(h.glass,p,n-.9,10.5,.12,1.4,8.6,{solid:!1,worldUv:!1}),f(r,p,n-.12,-10.5,.38,.24,9,{solid:!1}),f(r,p,n-.12,10.5,.38,.24,9,{solid:!1});for(const p of[-8,0,8])for(const S of[-10,0,10])v(p,S,2.2,.55,p===0&&S===0);return}for(const g of[-9.5,-4.5,4.5,9.5])for(const p of[-9.5,9.5])Pa(h,u,g,p,g>0?-Math.PI*.5:Math.PI*.5),d(g,.82,p,.48,1.65,2.45);for(const g of[-10,0,10])for(const p of[-10,0,10])v(g,p,2.2,.5,g===0&&p===0)}function e2(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bAccent:l,bTrim:c,props:h,pushGeo:u,addBox:f,addCollider:d,addColumn:v,addCeilingTroffer:x}=s,g=t===0&&e===0?0:Math.floor(o()*3);f(a,0,-.25,0,i,.5,i);const p=(S,_,m=0)=>{const y=new Pt(2.6,.66,.08);u(h.aisleSign,y,S,3.65,_,m);for(const M of[-1,1]){const b=new dt(.028,.028,Math.max(.2,n-3.98),8);b.translate(M,0,0),u(h.chrome,b,S,3.98+(n-3.98)*.5,_,m)}};if(g===0){for(const S of[-13.5,-5.2,5.2,13.5])Ia(h,u,S,-9.2,12.8,0),d(S,1.2,-9.2,1.45,2.4,12.9),Ia(h,u,S,9.2,12.8,0),d(S,1.2,9.2,1.45,2.4,12.9);p(0,-10.5,0),p(-9.35,-10.5,0),p(9.35,-10.5,0);for(const S of[-5.2,5.2])u(h.cardboard,Y(1.55,.72,.92,.012),S,.36,-2.15),u(h.fireRed,Y(1.2,.56,.74,.012),S,1,-2.15),u(h.caution,Y(.76,.42,.52,.012),S,1.49,-2.15),d(S,.85,-2.15,1.62,1.7,.98,!1);for(const S of[-1.2,-.35,.5])jn(h,u,-9.35,S,0);d(-9.35,.52,-.35,1.15,1.04,2.75,!1),jn(h,u,-1.65,-3.4,.42),d(-1.65,.5,-3.4,.65,1,1),jn(h,u,9.4,-12,-.25),d(9.4,.5,-12,.65,1,1);for(const S of[-17.5,17.5])for(const _ of[-15,0,15])v(S,_,.42,0);for(const S of[-12,0,12])for(const _ of[-14,-4.5,4.5,14])x(S,_,3.2,.44,S===0&&_===-4.5);return}if(g===1){for(const S of[-12,-6,0,6,12])Ps(h,u,S,-3.5,0),d(S,.5,-3.5,1.22,1,3.65);jn(h,u,-3,4.5,.15),d(-3,.5,4.5,.65,1,1),jn(h,u,3.2,-9.8,2.9),d(3.2,.5,-9.8,.65,1,1),f(l,0,n-.65,-3.5,34,.42,.25,{solid:!1,worldUv:!1}),f(c,0,n-1.08,-3.5,34,.28,.25,{solid:!1,worldUv:!1});for(let S=-15;S<=15.01;S+=5)u(h.chrome,new dt(.036,.036,1.15,8),S,n-.58,-3.5);for(const S of[-12,0,12])for(const _ of[-12,0,12])x(S,_,3.2,.44,S===0&&_===0);return}for(const S of[-1,1])for(const _ of[-9.5,9.5]){f(r,S*7.2,1.35,_,1.35,2.7,13),f(h.glass,S*6.48,1.45,_,.08,2.1,12.4,{solid:!1,worldUv:!1});for(let m=-5.6;m<=5.61;m+=1.4)f(h.chrome,S*6.42,1.45,_+m,.06,2.12,.06,{solid:!1,worldUv:!1});f(c,S*7.12,2.81,_,1.48,.22,13.1,{solid:!1,worldUv:!1})}p(0,-10.5,0),jn(h,u,1.8,-4.8,-.32),d(1.8,.5,-4.8,.65,1,1);for(const S of[-14,-5,5,14])x(0,S,3.4,.45,S===-5)}function n2(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bAccent:l,bTrim:c,props:h,pushGeo:u,addBox:f,addCollider:d,addColumn:v,addCeilingTroffer:x}=s,g=t===0&&e===0?0:Math.floor(o()*3);if(f(a,0,-.25,0,i,.5,i),g===0){for(const S of[-10.2,-3.6,9.6])Ri(h,u,-4.2,S,0),d(-4.2,.45,S,1.5,.9,3.25),Ri(h,u,4.2,S,0),d(4.2,.45,S,1.5,.9,3.25);for(const S of[-11.8,11.8]){for(const _ of[-12.5,-5.8,5.8,12.5])Kn(h,u,S,_,0,5.4),d(S,1.92,_,.92,3.85,5.5);for(const _ of[-11.8,6.2]){const m=S>0?-.19:.19,y=S-S/11.8*.92;for(const M of[-.24,.24]){const b=new Pt(.05,3.85,.07);b.rotateZ(m),u(h.wood,b,y,1.88,_+M)}for(let M=0;M<10;M++){const b=.34+M*.34,A=y-Math.sin(m)*(b-1.88);u(h.brass,new dt(.018,.018,.5,6).rotateX(Math.PI*.5),A,b,_)}d(y,1.5,_,.72,3,.62,!1)}f(c,S*1.48,4.15,0,4.8,.28,i-.2,{solid:!1}),f(l,S*1.28,4.85,0,.08,.08,i-.2,{solid:!1,worldUv:!1});for(let _=-19;_<=19.01;_+=3.8)f(l,S*1.28,4.5,_,.06,.68,.06,{solid:!1,worldUv:!1});for(const _ of[-15,-5,5,15])f(c,S*1.32,2.02,_,.46,4.04,.46)}const p=-15.5;u(h.wood,new dt(1.15,1.32,.92,12),0,.46,p),u(h.brass,new dt(.09,.14,1.45,10),0,1.62,p),u(h.wood,new nn(.54,16,12),0,2.38,p);for(const[S,_,m]of[[.35,0,0],[0,.65,1.15],[1.1,.35,.4]]){const y=new sn(1.06,.045,8,28);y.rotateX(S),y.rotateY(_),y.rotateZ(m),u(h.brass,y,0,2.38,p)}d(0,1.4,p,2.65,2.8,2.65,!1);for(const S of[-10.2,10.2])for(const _ of[-15,0,15])v(S,_,.46,0);es(h,u,0,-6.5,n),es(h,u,0,6.5,n),x(0,-6.5,.01,.01,!0),x(0,6.5,.01,.01,!0);return}if(g===1){for(const p of[-14.2,-9.4,-4.6,4.6,9.4,14.2])for(const S of[-10,10])Kn(h,u,p,S,0,11.6),d(p,1.92,S,.92,3.85,11.7);for(const p of[-7,0,7])for(const S of[-12,0,12])x(p,S,1.2,.45,p===0&&S===0);return}for(const p of[-8.5,8.5])for(const S of[-8.5,8.5])Kn(h,u,p,S,Math.PI*.5,6.2),d(p,1.92,S,6.3,3.85,.92);Ri(h,u,0,-4.5,Math.PI*.5),d(0,.45,-4.5,3.25,.9,1.5),f(r,0,0,0,.001,.001,.001,{solid:!1,worldUv:!1}),es(h,u,0,0,n),x(0,0,.01,.01,!0)}function i2(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bAccent:l,bTrim:c,props:h,pushGeo:u,addBox:f,addCollider:d,addColumn:v,addCeilingTroffer:x}=s,g=t===0&&e===0?0:Math.floor(o()*3);if(f(a,0,-.25,0,i,.5,i),g===0){fa(h,u,0,-6.8,0,!1),fa(h,u,0,7.8,0,!0);for(const m of[-4.3,4.3])d(m,1.4,-6.8,1.75,2.8,1.75),d(m,1.4,7.8,1.75,2.8,1.75);bo(h,u,-9.5,-2.5,.55),d(-9.5,1.2,-2.5,1.3,2.4,3.5),bo(h,u,9.5,-2.5,-.55),d(9.5,1.2,-2.5,1.3,2.4,3.5);const p=12.2,S=-11.5;for(const[m,y,M,b]of[[0,-2.8,5.96,.36],[0,2.8,5.96,.36],[-2.8,0,.36,5.24],[2.8,0,.36,5.24]])f(c,p+m,.34,S+y,M,.68,b,{mantleable:!0,worldUv:!1});const _=[h.fireRed,h.playTubeBlue,h.playTubeYellow,h.ledGreen];for(let m=0;m<42;m++){const y=m%7-3,M=Math.floor(m/7)-2.5,b=new nn(.24,8,8);u(_[m%_.length],b,p+y*.72,.28+m*7%3*.08,S+M*.78)}for(const[m,y,M]of[[-12.5,-12.5,h.fireRed],[-12.5,12.5,h.playTubeBlue]])u(h.playTubeYellow,new dt(1.85,1.95,4.6,16),m,2.3,y),u(M,new Bn(2.35,2.4,16),m,5.8,y),u(h.whitePlastic,new dt(.55,.55,1.65,10),m+1.65,.85,y),d(m,2.4,y,4,4.8,4,!1);for(const[m,y]of[[-5.6,-12.5],[5.6,-12.5],[-5.6,12.5],[5.6,12.5]])u(h.playTubeBlue,new dt(.16,.22,.35,10),m,.175,y),u(h.chrome,new dt(.055,.065,2.55,8),m,1.48,y),u(h.whitePlastic,new nn(.46,10,8),m,2.85,y),u(h.whitePlastic,new nn(.34,10,8),m-.36,2.78,y),u(h.whitePlastic,new nn(.34,10,8),m+.36,2.78,y),u(h.caution,new zl(.28,0),m,3.45,y),d(m,1.5,y,.52,3,.52,!1);for(const m of[-18.5,18.5])f(r,m,n*.5,-12,.45,n,12),f(r,m,n*.5,12,.45,n,12);for(const m of[-14.2,-12.6,-11])Po(h,u,-17.6,m,Math.PI*.5),d(-17.6,.9,m,.9,1.8,.85);for(const m of[-10,0,10])for(const y of[-12,0,12])x(m,y,2.2,.6,m===0&&y===0);return}if(g===1){for(const p of[-11.5,11.5])for(const S of[-12,-9.8,-7.6,7.6,9.8,12])Po(h,u,p,S,p>0?-Math.PI*.5:Math.PI*.5),d(p,.9,S,.9,1.8,.85);for(const p of[-4.5,4.5])for(const S of[-7.5,7.5]){const _=new dt(1.05,1.05,.08,16);u(h.whitePlastic,_,p,.74,S);const m=new dt(.12,.34,.72,12);u(h.chrome,m,p,.36,S),d(p,.4,S,2.1,.8,2.1);for(let y=0;y<4;y++){const M=y/4*Math.PI*2+.4,b=p+Math.cos(M)*1.32,A=S+Math.sin(M)*1.32,T=new dt(.22,.22,.44,10);u(y%2===0?h.fireRed:h.playTubeBlue,T,b,.22,A),d(b,.22,A,.46,.44,.46,!0)}}for(const p of[-10,0,10])for(const S of[-10,0,10])x(p,S,2,.55,p===0&&S===0);return}fa(h,u,-6.5,0,Math.PI*.5,!1),fa(h,u,6.5,0,Math.PI*.5,!0);for(const p of[-4.3,4.3])d(-6.5,1.4,p,1.75,2.8,1.75,!1),d(6.5,1.4,p,1.75,2.8,1.75,!1);bo(h,u,0,-9.5,0),d(0,1.2,-9.5,1.3,2.4,3.5);for(const p of[-14,14])for(const S of[-14,14])v(p,S,.55,0);f(l,0,0,0,.001,.001,.001,{solid:!1,worldUv:!1});for(const p of[-10,0,10])for(const S of[-10,0,10])x(p,S,2.2,.55,p===0&&S===0)}function s2(s){const{cx:t,cz:e,H:n,CHUNK_SIZE:i,rand:o,bFloor:a,bWall:r,bTrim:l,props:c,pushGeo:h,addBox:u,addCollider:f,addWaterPlane:d,addSolitaryBench:v,addCeilingTroffer:x}=s,g=t===0&&e===0?0:Math.floor(o()*3),p=n-6.6;for(const M of[-15,-5,5,15]){const b=new sn(19.2,.22,8,28,Math.PI);b.scale(1,.34,1),h(c.darkMetal,b,0,p,M);for(const A of[-19.2,19.2]){const T=new dt(.22,.28,p+.25,10);h(c.darkMetal,T,A,(p+.25)*.5-.1,M),f(A,p*.5,M,.56,p,.56)}}const S=(M,b,A,T)=>{Da(c,h,M,b,A,T);const w=Math.sin(M*3.1+b*1.9)*.36*A,L=Math.max(.36,.42*A);f(M+w*.24,T+1.8,b-w*.16,L,3.6,L,!1)},_=(M,b,A)=>{u(r,M,.56*.5,b,2.75,.56,2.75,{mantleable:!0});const w=new Pt(2.45,.06,2.45);h(c.suburbGrass,w,M,.56-.01,b),S(M,b,A,.56)},m=M=>p+.34*Math.sqrt(Math.max(0,19.2*19.2-M*M));for(const M of[-11.5,0,11.5])u(l,M,m(M)-.08,0,.18,.18,i,{solid:!1,worldUv:!1});u(c.glass,0,n-.12,0,i,.08,i,{solid:!1,worldUv:!1});const y=(M,b,A)=>{const T=Math.min(6.4,n-4.15),w=m(M)-.08,L=Math.max(1,w-T),D=new dt(.036,.036,L,8);h(c.darkMetal,D,M,T+L*.5,b);const B=new Bn(.38,.26,12,1,!0);h(c.darkMetal,B,M,T,b);const W=new nn(.15,10,10);h(c.fixture,W,M,T-.1,b),A&&x(M,b,.01,.01,!0)};if(g===0){u(a,0,-.25,0,i,.5,i);for(const w of[-1,1])for(const L of[-1,1]){const D=w*10.6,B=L*10.6;u(r,D,.36,B,11.6,.72,11.6,{mantleable:!0});const W=new Pt(10.8,.08,10.8);h(c.suburbGrass,W,D,.72,B),S(D-2.2,B-2,1.05,.72),S(D+2.4,B+1.8,.88,.72),S(D-1.6,B+2.8,.76,.72),S(D+2.2,B-2.6,.94,.72)}v(-4.2,-7.2,Math.PI*.5,!1),v(4.2,-7.2,-Math.PI*.5,!1),v(-4.2,7.2,Math.PI*.5,!1);const M=-14.2,b=3.2,A=3.65;for(let w=0;w<8;w++){const L=w/8*Math.PI*2+Math.PI/8,D=Math.cos(L)*b,B=M+Math.sin(L)*b;h(c.darkMetal,new dt(.065,.085,A,8),D,A*.5,B),f(D,A*.5,B,.24,A,.24,!1);const W=Te([[D,A,B],[Math.cos(L)*b*.58,A+1.45,M+Math.sin(L)*b*.58],[0,A+2.15,M]],.045,10,6);h(c.darkMetal,W,0,0,0)}const T=new sn(b,.065,8,24);T.rotateX(Math.PI*.5),h(c.darkMetal,T,0,A,M),h(c.darkMetal,new Bn(.24,.85,8),0,A+2.55,M),h(c.darkMetal,new dt(.032,.032,1.55,8),0,A+1.42,M),h(c.fixture,new nn(.18,10,10),0,A+.65,M);for(const[w,L]of[[-4.1,-4.4],[4.1,-4.4],[-4.1,4.4],[4.1,4.4]])h(c.terracotta,new dt(.34,.24,.52,10),w,.26,L),h(c.foliage,new Bn(.42,.72,8),w,.84,L),f(w,.55,L,.72,1.1,.72,!1);y(0,-5,!0),y(0,5,!0),y(-11.5,0,!1),y(11.5,0,!1);return}if(g===1){u(a,0,-1.15,0,i,.5,i),u(a,0,-.25,-16.8,i,.5,8.4,{mantleable:!0}),u(a,0,-.25,16.8,i,.5,8.4,{mantleable:!0}),u(a,-16.8,-.25,0,8.4,.5,25.2,{mantleable:!0}),u(a,16.8,-.25,0,8.4,.5,25.2,{mantleable:!0}),u(a,0,-.2,0,5.4,.5,26,{mantleable:!0}),u(a,-7.85,-.2,0,10.3,.5,5.4,{mantleable:!0}),u(a,7.85,-.2,0,10.3,.5,5.4,{mantleable:!0});for(const M of[-2.55,2.55]){u(l,M,.96,-8.8,.08,.08,8.2,{solid:!1,worldUv:!1}),u(l,M,.96,8.8,.08,.08,8.2,{solid:!1,worldUv:!1}),f(M,.54,-8.8,.16,1.08,8.2,!1),f(M,.54,8.8,.16,1.08,8.2,!1);for(const b of[-12.6,-10.7,-8.8,-6.9,-5,5,6.9,8.8,10.7,12.6])u(l,M,.5,b,.06,.92,.06,{solid:!1,worldUv:!1})}d(0,-.55,0,25.4,25.4);for(const M of[-15.5,15.5])for(const b of[-15.5,15.5])_(M,b,1);y(0,0,!0);return}u(a,0,-.25,0,i,.5,i);for(const M of[-11.5,-5.8,5.8,11.5])for(const b of[-10,-3.5,6.5,13])_h(c,h,M,b,0),f(M,.45,b,1.38,.92,3.45);for(const M of[-16.6,16.6])_(M,-12,.95),_(M,12,.95);y(0,-6.5,!0),y(0,6.5,!1)}function o2(s,t){const n={yellow_office:["LABYRINTH_BAFFLE_GALLERY","COMPRESSION_NARROW_HALL","STAGGERED_ARCH_CLONES","SPLIT_TERRACE_HALL"],poolrooms:["SUNKEN_COURTYARD","CIRCULAR_ROTUNDA_WELL","STEPPED_AMPHITHEATER","STAGGERED_ARCH_CLONES","ROTATED_DIAGONAL_ATRIUM"],sub_transit:["COMPRESSION_NARROW_HALL","STAGGERED_ARCH_CLONES","SPLIT_TERRACE_HALL","SUNKEN_COURTYARD"],grand_hotel:["COMPRESSION_NARROW_HALL","CIRCULAR_ROTUNDA_WELL","STAGGERED_ARCH_CLONES","LABYRINTH_BAFFLE_GALLERY"],dead_mall:["CIRCULAR_ROTUNDA_WELL","STEPPED_AMPHITHEATER","SPLIT_TERRACE_HALL","ROTATED_DIAGONAL_ATRIUM"],megablock:["SPLIT_TERRACE_HALL","STAGGERED_ARCH_CLONES","ROTATED_DIAGONAL_ATRIUM","SUNKEN_COURTYARD","STEPPED_AMPHITHEATER"],parking_garage:["ROTATED_DIAGONAL_ATRIUM","COMPRESSION_NARROW_HALL","LABYRINTH_BAFFLE_GALLERY","STAGGERED_ARCH_CLONES"],empty_hospital:["COMPRESSION_NARROW_HALL","LABYRINTH_BAFFLE_GALLERY","STAGGERED_ARCH_CLONES","CIRCULAR_ROTUNDA_WELL"],empty_airport:["STAGGERED_ARCH_CLONES","ROTATED_DIAGONAL_ATRIUM","SPLIT_TERRACE_HALL","CIRCULAR_ROTUNDA_WELL"],liminal_suburb:["CIRCULAR_ROTUNDA_WELL","STEPPED_AMPHITHEATER","ROTATED_DIAGONAL_ATRIUM"],empty_school:["STEPPED_AMPHITHEATER","COMPRESSION_NARROW_HALL","SPLIT_TERRACE_HALL","LABYRINTH_BAFFLE_GALLERY"],empty_supermarket:["LABYRINTH_BAFFLE_GALLERY","ROTATED_DIAGONAL_ATRIUM","STAGGERED_ARCH_CLONES","COMPRESSION_NARROW_HALL"],infinite_library:["CIRCULAR_ROTUNDA_WELL","STEPPED_AMPHITHEATER","SPLIT_TERRACE_HALL","STAGGERED_ARCH_CLONES"],indoor_playplace:["CIRCULAR_ROTUNDA_WELL","STEPPED_AMPHITHEATER","ROTATED_DIAGONAL_ATRIUM","SPLIT_TERRACE_HALL"],mist_greenhouse:["CIRCULAR_ROTUNDA_WELL","SUNKEN_COURTYARD","STEPPED_AMPHITHEATER","ROTATED_DIAGONAL_ATRIUM"]}[s];return n[Math.floor(t()*n.length)]}function En(s,t,e,n,i){const o=(i%4+4)%4;return o===0?{x:s,z:t,w:e,d:n,yaw:0}:o===1?{x:t,z:-s,w:n,d:e,yaw:Math.PI*.5}:o===2?{x:-s,z:-t,w:e,d:n,yaw:Math.PI}:{x:-t,z:s,w:n,d:e,yaw:-Math.PI*.5}}function An(s,t,e,n,i=0){const{biomeId:o,props:a,pushGeo:r,addCollider:l,addSolitaryBench:c}=s,h=i===0?r:(u,f,d,v,x,g=0)=>r(u,f,d,v+i,x,g);o==="yellow_office"?(Os(a,h,t,e,n),l(t,i+.55,e,1.4,1.1,1.1)):o==="poolrooms"?(s.addBox(s.bPillar,t,i+.72,e,1.35,1.44,1.35,{mantleable:!0}),Jn(a,h,t,.52,e+.7,0)):o==="sub_transit"?(qn(a,h,t,e,n),l(t,i+.92,e,1.1,1.84,.9)):o==="grand_hotel"?(Ra(a,h,t,e,n),l(t,i+.65,e,.85,1.3,.85)):o==="dead_mall"?(Bs(a,h,t,e,n),l(t,i+.95,e,1.75,1.9,1.75)):o==="parking_garage"?(pi(a,h,t,e),l(t,i+.35,e,.45,.7,.45)):o==="empty_hospital"?(Li(a,h,t,e,n),l(t,i+.55,e,1.65,1.1,1.65)):o==="empty_airport"?(xi(a,h,t,e,n),l(t,i+.46,e,1.85,.92,1.85)):o==="liminal_suburb"?(ns(a,h,t,e,n),l(t,i+1.8,e,.42,3.6,.42)):o==="empty_school"?(ks(a,h,t,e,n),l(t,i+.45,e,.9,.9,.9)):o==="empty_supermarket"?(jn(a,h,t,e,n),l(t,i+.5,e,.95,1,.95)):o==="infinite_library"?(Ri(a,h,t,e,n),l(t,i+.45,e,2.2,.9,1.6)):o==="indoor_playplace"?(Po(a,h,t,e,n),l(t,i+.9,e,.95,1.8,.95)):o==="mist_greenhouse"?(Da(a,r,t,e,.92,i),l(t,i+1.8,e,.46,3.6,.46)):c(t,e,n,!0)}function a2(s,t,e){const{H:n,CHUNK_SIZE:i,half:o,rand:a,biomeId:r,bFloor:l,bWall:c,bCeilingShadow:h,bPillar:u,bTrim:f,bAccent:d,props:v,pushGeo:x,addBox:g,addCollider:p,addColumn:S,addCeilingTroffer:_,addSkylightWell:m,addWaterPlane:y}=s,M=r==="liminal_suburb"||r==="mist_greenhouse",b=r==="poolrooms",A=!M&&(n>=6.4||r==="poolrooms"||r==="dead_mall"||r==="megablock"||r==="empty_airport"),T=(F,U,z,Q,nt,rt=!1)=>{M?nt&&_(F,U,.01,.01,!0):_(F,U,z,Q,nt,rt)},w=()=>{if(M)if(r==="liminal_suburb"){for(const[F,U,z]of[[-14.5,-14.5,Math.PI*.25],[14.5,14.5,-Math.PI*.75]])ns(v,x,F,U,z),p(F,1.8,U,.42,3.6,.42,!1);_(0,0,.01,.01,!0)}else{const F=n-6.6,U=z=>F+.34*Math.sqrt(Math.max(0,19.2*19.2-z*z));for(const z of[-15,-5,5,15]){const Q=new sn(19.2,.22,8,28,Math.PI);Q.scale(1,.34,1),x(v.darkMetal,Q,0,F,z);for(const nt of[-19.2,19.2]){const rt=new dt(.22,.28,F+.25,10);x(v.darkMetal,rt,nt,(F+.25)*.5-.1,z),p(nt,F*.5,z,.56,F,.56)}}for(const z of[-11.5,0,11.5])g(f,z,U(z)-.08,0,.18,.18,i,{solid:!1,worldUv:!1});g(v.glass,0,n-.12,0,i,.08,i,{solid:!1,worldUv:!1});for(const z of[-6.5,6.5]){const Q=Math.min(6.4,n-4.15),nt=U(0)-.08,rt=Math.max(1,nt-Q);x(v.darkMetal,new dt(.036,.036,rt,8),0,Q+rt*.5,z),x(v.darkMetal,new Bn(.38,.26,12,1,!0),0,Q,z),x(v.fixture,new nn(.15,10,10),0,Q-.1,z)}_(0,0,.01,.01,!0)}},L=(F,U,z,Q=0)=>{if(!M){S(F,U,z,Q);return}const nt=r==="liminal_suburb"?3.8:4.6,rt=Math.max(1.8,nt-Q);g(u,F,Q+rt*.5,U,z*1.6,rt,z*1.6),g(f,F,nt+.09,U,z*1.95,.18,z*1.95,{solid:!1,worldUv:!1})},D=(F,U,z,Q,nt,rt,mt,tt)=>{const ut=En(U,Q,nt,mt,e);g(F,ut.x,z,ut.z,ut.w,rt,ut.d,tt)},B=(F,U,z,Q=0)=>{const nt=En(F,U,1,1,e);S(nt.x,nt.z,z,Q)};if(t==="SUNKEN_COURTYARD"){const F=b?.96:1.56,U=11.2,z=o-U;g(l,0,-F-.25,0,i,.5,i),g(l,0,-.25,-(U+z*.5),i,.5,z,{mantleable:!0}),g(l,0,-.25,U+z*.5,i,.5,z,{mantleable:!0}),g(l,-(U+z*.5),-.25,0,z,.5,U*2,{mantleable:!0}),g(l,U+z*.5,-.25,0,z,.5,U*2,{mantleable:!0}),g(c,0,-F*.5,-U-.12,U*2,F,.24,{solid:!1}),g(c,0,-F*.5,U+.12,U*2,F,.24,{solid:!1}),g(c,-U-.12,-F*.5,0,.24,F,U*2,{solid:!1}),g(c,U+.12,-F*.5,0,.24,F,U*2,{solid:!1});for(const mt of[-1,1])for(const tt of[-7.4,7.4])g(d,tt,.04,mt*(U+.16),6.8,.1,.34,{solid:!1,worldUv:!1}),g(d,mt*(U+.16),.04,tt,.34,.1,6.8,{solid:!1,worldUv:!1});const Q=6,nt=6.6,rt=.56;for(let mt=0;mt<Q;mt++){const tt=-((mt+1)/Q)*F,ut=F+tt;if(ut<=.04)continue;const bt=U-(mt+.5)*rt;g(u,0,-F+ut*.5,-bt,nt,ut,rt+.04,{mantleable:!0}),g(u,0,-F+ut*.5,bt,nt,ut,rt+.04,{mantleable:!0}),g(u,-bt,-F+ut*.5,0,rt+.04,ut,nt,{mantleable:!0}),g(u,bt,-F+ut*.5,0,rt+.04,ut,nt,{mantleable:!0})}b?(g(l,0,-.3,0,6.2,.68,6.2,{mantleable:!0}),y(0,-.42,0,U*2-.1,U*2-.1)):(g(u,0,-F+.22,0,5.4,.44,5.4,{mantleable:!0}),g(f,0,-F+.46,0,5.5,.05,5.5,{solid:!1,worldUv:!1}),An(s,0,0,e*Math.PI*.5,-F+.485));for(const mt of[-10.2,10.2])for(const tt of[-10.2,10.2])L(mt,tt,.62,-F);for(const mt of[-1,1])L(mt*16.4,0,.52,0),L(0,mt*16.4,.52,0);if(!M)for(const mt of[-1,1])g(h,0,n-.36,mt*10.2,i,.72,.64,{solid:!1}),g(h,mt*10.2,n-.38,0,.64,.72,i,{solid:!1});if(A)m(0,0,.12);else if(M)w();else for(const mt of[-11.5,0,11.5])for(const tt of[-11.5,0,11.5])T(mt,tt,2.2,.58,mt===0&&tt===0,a()<.16&&!(mt===0&&tt===0));return}if(t==="ROTATED_DIAGONAL_ATRIUM"){if(b){g(l,0,-.52,0,i,.5,i),g(l,0,-.25,0,6.4,.5,i,{mantleable:!0});const mt=(i-6.4)*.5;g(l,-(3.2+mt*.5),-.25,0,mt,.5,6.4,{mantleable:!0}),g(l,3.2+mt*.5,-.25,0,mt,.5,6.4,{mantleable:!0}),y(0,-.1,0,i-.1,i-.1)}else g(l,0,-.25,0,i,.5,i);const F=b?-.27:0,U=9.2,z=16.4,Q=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75],nt=M?3.4:n*.88;for(const mt of Q){L(Math.cos(mt)*U,Math.sin(mt)*U,.64,F),L(Math.cos(mt)*z,Math.sin(mt)*z,.58,F);const tt=Math.cos(mt)*12.8,ut=Math.sin(mt)*12.8,bt=Y(6.8,nt,.62,.02);x(c,bt,tt,nt*.5,ut,mt+Math.PI*.5),p(tt,nt*.5,ut,3.6,nt,3.6,!1),b||An(s,Math.cos(mt)*6,Math.sin(mt)*6,mt+Math.PI,0)}const rt=Y(5.6,.3,5.6,.02);if(x(u,rt,0,.15,0,Math.PI*.25),!M){const mt=new Pt(24,.55,.55);x(h,mt,0,n-.28,0,Math.PI*.25);const tt=new Pt(24,.55,.55);x(h,tt,0,n-.31,0,-Math.PI*.25)}if(A)m(0,0,.12);else if(M)w();else for(const mt of[-10,0,10])T(mt,mt,2.2,.55,mt===0),mt!==0&&T(mt,-mt,2.2,.55,!1);return}if(t==="SPLIT_TERRACE_HALL"){g(l,0,-.25,0,i,.5,i);const F=Math.max(1.25,Math.min(2.35,n-2.25)),U=8;D(l,-13.2,F-.2,0,11.2,.4,28,{mantleable:!0});for(const rt of[-12,0,12])B(-8.2,rt,.52,0),B(-17.8,rt,.52,0);D(l,14.4,F-.2,0,8.4,.4,16,{mantleable:!0});for(const rt of[-7,7])B(10.8,rt,.48,0),B(17.8,rt,.48,0);D(l,1.3,F-.18,-4.5,17.8,.36,4.4,{mantleable:!0});for(const rt of[-6.55,-2.45]){D(v.chrome,1.3,F+.96,rt,17.6,.06,.08,{solid:!1,worldUv:!1});const mt=En(1.3,rt,17.6,.14,e);p(mt.x,F+.54,mt.z,mt.w,1.08,mt.d,!1);for(let tt=-7;tt<=9.6;tt+=2.4)D(v.darkMetal,tt,F+.48,rt,.06,.96,.06,{solid:!1,worldUv:!1})}const z=En(-13.2,-7.5,1,1,e),Q=En(-13.2,7.5,1,1,e),nt=En(14.4,0,1,1,e);An(s,z.x,z.z,z.yaw,F),An(s,Q.x,Q.z,Q.yaw+Math.PI,F),An(s,nt.x,nt.z,nt.yaw-Math.PI*.5,F);for(let rt=0;rt<U;rt++){const mt=(rt+1)/U*F,tt=14+(U-rt)*.58;D(u,-12.8,mt*.5,-tt,4.8,mt,.62,{mantleable:!0}),D(u,-12.8,mt*.5,tt,4.8,mt,.62,{mantleable:!0})}for(let rt=0;rt<U;rt++){const mt=(rt+1)/U*F,tt=8+(U-rt)*.58;D(u,14.2,mt*.5,tt,4.4,mt,.62,{mantleable:!0})}if(A)m(2,4,.12);else if(M)w();else for(const rt of[-12,0,12])for(const mt of[-12,0,12])T(rt,mt,2.2,.55,rt===0&&mt===0);return}if(t==="CIRCULAR_ROTUNDA_WELL"){g(l,0,-.25,0,i,.5,i);const F=13.4;for(let U=0;U<12;U++){const z=U/12*Math.PI*2;L(Math.cos(z)*F,Math.sin(z)*F,.58,0)}if(!M){const U=new sn(F,.42,8,28);U.rotateX(Math.PI*.5),x(h,U,0,n-.45,0)}if(b||r==="mist_greenhouse")g(d,0,.09,-5.78,11.84,.18,.28,{solid:!1,worldUv:!1}),g(d,0,.09,5.78,11.84,.18,.28,{solid:!1,worldUv:!1}),g(d,-5.78,.09,0,.28,.18,11.28,{solid:!1,worldUv:!1}),g(d,5.78,.09,0,.28,.18,11.28,{solid:!1,worldUv:!1}),y(0,.04,0,11.28,11.28);else{const U=new dt(7.2,7.5,.22,24);x(u,U,0,.11,0),p(0,.11,0,10.6,.22,10.6,!0);const z=new dt(4.8,5,.42,24);x(u,z,0,.21,0),p(0,.21,0,6.8,.42,6.8,!0),An(s,0,0,e*Math.PI*.5,.42)}for(let U=0;U<6;U++){const z=U/6*Math.PI*2+Math.PI/6;An(s,Math.cos(z)*9.8,Math.sin(z)*9.8,-z-Math.PI*.5,0)}if(A)m(0,0,.14);else if(M)w();else{T(0,0,3,3,!0);for(const U of[0,Math.PI*.5,Math.PI,Math.PI*1.5])T(Math.cos(U)*10,Math.sin(U)*10,2,.55,!1)}return}if(t==="COMPRESSION_NARROW_HALL"){g(l,0,-.25,0,i,.5,i);for(const Q of[-1,1]){D(c,Q*7.6,n*.5,0,9.8,n,22),D(f,Q*2.68,.08,0,.08,.16,22,{solid:!1,worldUv:!1});for(const nt of[-8.8,-4.4,0,4.4,8.8])D(u,Q*2.55,n*.5,nt,.42,n,.48)}const F=Math.max(2.65,Math.min(n-.4,3.4));for(const Q of[-8.8,-4.4,0,4.4,8.8])D(h,0,F+(n-F)*.5,Q,5.4,Math.max(.32,n-F),.54,{solid:!0});const U=En(-4.6,-15.5,1,1,e),z=En(4.6,15.5,1,1,e);if(An(s,U.x,U.z,U.yaw,0),An(s,z.x,z.z,z.yaw+Math.PI,0),M)w();else for(const Q of[-14,-6.5,0,6.5,14]){const nt=En(0,Q,1,1,e);T(nt.x,nt.z,1.8,.46,Q===0||Math.abs(Q)===14,Q===6.5)}return}if(t==="STEPPED_AMPHITHEATER"){g(l,0,-1.02-.25,0,i,.5,i);for(const Q of[-1,1])g(l,0,-.25,Q*16.5,i,.5,9,{mantleable:!0}),g(l,Q*16.5,-.25,0,9,.5,24,{mantleable:!0});const z=[{halfSpan:12,band:2.2,topY:-.34},{halfSpan:9.8,band:2.2,topY:-.34*2}];for(const Q of z){const nt=Q.topY+1.02,rt=-1.02+nt*.5;for(const mt of[-1,1])g(u,0,rt,mt*(Q.halfSpan-Q.band*.5),Q.halfSpan*2,nt,Q.band,{mantleable:!0}),g(u,mt*(Q.halfSpan-Q.band*.5),rt,0,Q.band,nt,(Q.halfSpan-Q.band)*2,{mantleable:!0})}b?y(0,-1.02+.14,0,15,15):(g(d,0,-1.02+.12,0,4.4,.24,4.4,{mantleable:!0}),An(s,0,0,e*Math.PI*.5,-1.02+.24));for(const Q of[-13.5,13.5])for(const nt of[-13.5,13.5])L(Q,nt,.62,0);if(A)m(0,0,.15);else if(M)w();else for(const Q of[-11,0,11])for(const nt of[-11,0,11])T(Q,nt,2.2,.55,Q===0&&nt===0);return}if(t==="STAGGERED_ARCH_CLONES"){g(l,0,-.25,0,i,.5,i);const F=[{z:-13,shiftX:-2.6,openW:8.6},{z:-6.5,shiftX:-1.1,openW:7.4},{z:0,shiftX:.4,openW:6.4},{z:6.5,shiftX:1.8,openW:7.4},{z:13,shiftX:3,openW:8.6}],U=Math.max(2.75,Math.min(n-.5,4.6));for(const nt of F){const rt=nt.shiftX-nt.openW*.5,mt=nt.shiftX+nt.openW*.5,tt=Math.max(1.2,rt+16.5),ut=Math.max(1.2,16.5-mt);D(c,-16.5+tt*.5,n*.5,nt.z,tt,n,.66),D(c,16.5-ut*.5,n*.5,nt.z,ut,n,.66),n-U>.25&&D(c,nt.shiftX,U+(n-U)*.5,nt.z,nt.openW+.16,n-U,.66),D(d,nt.shiftX,U-.05,nt.z,nt.openW+.1,.1,.72,{solid:!1,worldUv:!1})}const z=En(-7.2,-3.2,1,1,e),Q=En(7.2,3.2,1,1,e);if(An(s,z.x,z.z,z.yaw,0),An(s,Q.x,Q.z,Q.yaw+Math.PI,0),M)w();else for(const nt of[-9.75,-3.25,3.25,9.75]){const rt=En(0,nt,1,1,e);T(rt.x,rt.z,2.2,.55,Math.abs(nt)===3.25)}return}g(l,0,-.25,0,i,.5,i);const W=[[-11.5,-8.5,11.4,.68],[10.2,-11,.68,12.6],[-6.2,6.8,.68,13.8],[8.8,9.5,13.2,.68],[1.8,-1.6,8.6,.68],[-15.2,12.8,7.2,.68]];for(const[F,U,z,Q]of W)D(c,F,n*.5,U,z,n,Q),D(f,F,.08,U,z+.06,.16,Q+.06,{solid:!1,worldUv:!1});B(-12,.5,.54,0),B(13.5,.5,.54,0);const V=En(1.8,-.4,1,1,e);An(s,V.x,V.z,V.yaw,0);const H=En(-9.5,-5.2,1,1,e);if(An(s,H.x,H.z,H.yaw+Math.PI*.5,0),M)w();else for(const F of[-12,0,12])for(const U of[-12,0,12])T(F,U,2.2,.55,F===0&&U===0,a()<.22&&!(F===0&&U===0))}function r2(s,t){return s==="mist_greenhouse"?t===1?4.6:t===2?3.2:2.5:s==="empty_hospital"?t===0?4:2.5:s==="empty_supermarket"?t===0?3.7:t===1?3.2:3:s==="liminal_suburb"?t===1?4.2:3:s==="dead_mall"?t===0?3.6:3.2:s==="grand_hotel"?t===0?3.2:t===1?3.3:2.3:s==="yellow_office"?t===1?3.1:t===2?3.8:2:s==="empty_school"?t===0||t===2?3.4:2.4:s==="empty_airport"?t===1?3.6:3.2:s==="infinite_library"?t===0?2.8:2.6:s==="indoor_playplace"?t===0?3.1:3.4:s==="megablock"?t===1?3.6:3.2:s==="parking_garage"?t===0?3.8:2.4:s==="sub_transit"?t===1?2.6:2.2:2.6}function l2(s,t,e,n,i,o){const{H:a,biomeId:r,bFloor:l,bWall:c,bPillar:h,bAccent:u,props:f,pushGeo:d,addBox:v,addCollider:x,addWaterPlane:g,addSolitaryBench:p}=s,S=o!==void 0?o:Math.floor(n()*3),_=(m,y=0)=>(M,b,A,T,w,L=0)=>{y!==0?(L!==0&&b.rotateY(L),b.rotateZ(y),d(M,b,A,T+m,w,0)):d(M,b,A,T+m,w,L)};if(r==="yellow_office"){if(S===0)Os(f,d,t,e,0),Os(f,_(.76),t,e,.04),Os(f,_(1.52),t,e,-.04),x(t,1.35,e,1.55,2.7,1.15);else if(S===1){s.addColumn(t,e,.38,0);for(let m=0;m<7;m++){const y=m/7*Math.PI*2,M=t+Math.cos(y)*2.35,b=e+Math.sin(y)*2.35;qs(f,d,M,b,-y-Math.PI*.5),x(M,.45,b,.72,.9,.72)}}else{v(c,t,Math.min(a,2.9)*.5,e-.7,5.4,Math.min(a,2.9),.36);for(let m=-2;m<=2;m++)ph(f,d,t+m*.92,e-.12,Math.PI);x(t,.65,e-.12,4.6,1.3,.75),Sl(f,d,t+3.1,e,.05,3),Sl(f,_(1.325),t+3.1,e,-.04,1),x(t+3.1,1.3,e,.85,2.6,.85)}return}if(r==="poolrooms"){if(S===0){const m=Math.min(a-.8,5.2);v(h,t,m*.5,e,1.65,m,1.65),Jn(f,d,t,.52,e+.85,0),Jn(f,_(2.2),t,.52,e+.85,0),Jn(f,d,t,.52,e-.85,Math.PI),Jn(f,d,t+.85,.52,e,Math.PI*.5),Jn(f,d,t-.85,.52,e,-Math.PI*.5)}else if(S===1){v(c,t,1.65,e-.25,4.8,3.3,.44),v(u,t,.16,e-.25,4.84,.14,.48,{solid:!1,worldUv:!1});for(let m=0;m<4;m++)Jn(f,d,t+(m-1.5)*1.12,.52,e+.02,0)}else{for(let m=0;m<8;m++){const y=(m+1)*.28;v(l,t,y*.5,e+(m-3.5)*.46,2,y,.48,{mantleable:!0})}v(h,t-1.55,2.2,e+2.2,.7,4.4,.72),v(h,t+1.55,2.2,e+2.2,.7,4.4,.72),v(c,t,4.4,e+2.2,3.8,.72,.72,{solid:!1}),v(u,t,4.02,e+2.2,3.84,.08,.76,{solid:!1,worldUv:!1})}return}if(r==="sub_transit"){if(S===0)qn(f,d,t,e-1.05,0),qn(f,d,t,e+1.05,Math.PI),qn(f,d,t-1.05,e,Math.PI*.5),qn(f,d,t+1.05,e,-Math.PI*.5),x(t,.95,e,2.8,1.9,2.8);else if(S===1){for(let m=-1;m<=1;m++)Ml(f,d,t+m*1.18,e-1.15,0),Ml(f,d,t+m*1.18,e+1.15,Math.PI);x(t,.52,e-1.15,3.6,1.05,.72),x(t,.52,e+1.15,3.6,1.05,.72)}else{p(t,e,0,!0);const m=Y(1.92,.08,.52,.01);d(f.chrome,m,t,.98,e,0);const y=Y(1.92,.08,.52,.01);d(f.chrome,y,t,1.54,e,0),d(f.darkMetal,Y(.1,1.54,.44,.008),t-.76,.77,e),d(f.darkMetal,Y(.1,1.54,.44,.008),t+.76,.77,e),x(t,.9,e,2,1.8,.65)}return}if(r==="grand_hotel"){if(S===0){const m=Math.min(a-.1,4.7);v(c,t,m*.5,e,5.4,m,.46);for(const y of[-1.6,0,1.6])Ji(f,d,t+y,e+.26,0),m>=4.4&&Ji(f,_(2.26),t+y,e+.26,0)}else if(S===1){if(es(f,d,t,e,2.35),a>2.38){const m=a-2.3;d(f.brass,new dt(.032,.032,m,10),t,2.3+m*.5,e),d(f.brass,new dt(.24,.16,.1,12),t,a-.05,e)}x(t,1.2,e,1.3,2.4,1.3);for(let m=0;m<6;m++){const y=m/6*Math.PI*2,M=t+Math.cos(y)*2.35,b=e+Math.sin(y)*2.35;Ra(f,d,M,b,-y-Math.PI*.5),x(M,.6,b,.78,1.2,.78)}}else v(c,t,Math.min(a,3.6)*.5,e,3.2,Math.min(a,3.6),1.35),Ca(f,d,t,e+.72,0),Ca(f,d,t,e-.72,Math.PI);return}if(r==="dead_mall"){if(S===0){const m=Math.min(3.4,a-2.4),y=5.4;yl(f,d,t,e,0,m,y),x(t,m*.5,e,1.85,m,y),v(c,t,Math.min(a,m+2.2)*.5,e-y*.5-.36,3.6,Math.min(a,m+2.2),.55)}else if(S===1)for(let m=0;m<6;m++){const y=m/6*Math.PI*2,M=t+Math.cos(y)*1.95,b=e+Math.sin(y)*1.95;Bs(f,d,M,b,y),x(M,1.2,b,1.45,2.4,1.45)}else v(c,t,2,e,3.6,4,3.6),On(f,d,t,0,e+1.85,3.4,0),On(f,d,t,0,e-1.85,3.4,Math.PI),On(f,d,t+1.85,0,e,3.4,Math.PI*.5),On(f,d,t-1.85,0,e,3.4,-Math.PI*.5);return}if(r==="megablock"){if(S===0){const m=Y(3,2.4,3,.03);d(c,m,t,1.2,e,.18);const y=Y(2.2,2,2.2,.03);d(h,y,t,3.4,e,-.45);const M=Y(1.5,1.4,1.5,.03);d(c,M,t,5.1,e,.62),x(t,2.8,e,3.1,5.6,3.1,!1)}else if(S===1)for(let m=0;m<12;m++){const y=(m+1)*.32;v(h,t,y*.5,e+(m-5.5)*.44,1.9,y,.46,{mantleable:y<=2.8});const M=y+.02;v(c,t+(m-5.5)*.44,M*.5,e,.46,M,1.9,{mantleable:M<=2.8})}else{const m=Y(2.4,8.8,.95,.03);m.rotateZ(.28),m.rotateY(n()*Math.PI),d(c,m,t,4.1,e),x(t,1.8,e,2.6,3.6,2.6)}return}if(r==="parking_garage"){if(S===0){for(let m=0;m<14;m++){const y=m*.68,M=.55+m*.22;pi(f,d,t+Math.cos(y)*M,e+Math.sin(y)*M)}x(t,.38,e,1.3,.76,1.3)}else if(S===1){for(const[y,M]of[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]])pi(f,d,t+y,e+M);x(t,.35,e,1.5,.7,1.5);const m=new Pt(.86,a+.5,.86);m.rotateZ(-.24),d(f.hazardStripe,m,t+1.85,a*.5,e),x(t+1.85,1.4,e,1.15,2.8,1.15)}else{v(h,t,a*.5,e,.85,a,.85);for(let m=0;m<7;m++){const y=Y(1.85,.16,.22,.015);d(f.hazardStripe,y,t,.36+m*.46,e+.52)}}return}if(r==="empty_hospital"){if(S===0){Qi(f,d,t,e),x(t,.9,e,.55,1.8,.55);for(let m=0;m<6;m++){const y=m/6*Math.PI*2,M=t+Math.cos(y)*2.55,b=e+Math.sin(y)*2.55;Li(f,d,M,b,-y),x(M,.55,b,1.65,1.1,1.65)}}else if(S===1)Li(f,d,t,e,0),Li(f,_(.75),t,e,.03),x(t,.9,e,2.15,1.8,1.15),Qi(f,d,t+1.45,e+.45),x(t+1.45,.9,e+.45,.48,1.8,.48),Qi(f,d,t-1.45,e-.45),x(t-1.45,.9,e-.45,.48,1.8,.48);else{for(let m=-1;m<=1;m++)for(let y=-1;y<=1;y++)Qi(f,d,t+m*1.15,e+y*1.15);x(t,.9,e,2.8,1.8,2.8)}return}if(r==="empty_airport"){if(S===0){v(c,t,2.2,e-2.6,5.2,4.4,.48);for(let m=0;m<4;m++)xi(f,d,t,e-1.55+m*1.15,Math.PI);x(t,.46,e+.2,3.2,.92,4.2)}else if(S===1)xh(f,d,t,e,5.6),x(t,.55,e,2.25,1.1,5.8),s.addColumn(t,e-3.25,.72,0);else{d(f.enamelCabinet,Y(1.4,1.12,1.4,.02),t,.56,e),x(t,.56,e,1.45,1.12,1.45);for(let m=0;m<4;m++){const y=m/4*Math.PI*2,M=t+Math.cos(y)*1.95,b=e+Math.sin(y)*1.95;xi(f,d,M,b,-y+Math.PI*.5)}x(t,.46,e,4.6,.92,4.6)}return}if(r==="liminal_suburb"){if(S===0)for(let m=0;m<7;m++){const y=m/7*Math.PI*2,M=m===0?0:1.35+m%2*.45,b=t+Math.cos(y)*M,A=e+Math.sin(y)*M;ns(f,d,b,A,y),x(b,1.8,A,.42,3.6,.42)}else if(S===1)Sh(f,_(-2.65),t,e,n()*Math.PI*2,c),x(t,1.6,e,6.6,3.2,6.2);else{v(l,t,.34,e,4.6,.68,4.6,{mantleable:!0});const m=(y,M,b,A,T,w=0)=>d(y,M,b,A+.68,T,w);for(const y of[-.17,0,.17]){const M=Y(1.85,.045,.14,.008);M.translate(0,.44,y),m(f.wood,M,t,0,e,0)}for(const y of[-.72,.72]){const M=Y(.08,.43,.48,.008);M.translate(y,.215,0),m(f.darkMetal,M,t,0,e,0)}ns(f,m,t+1.45,e-1.45,0);for(const y of[-1,1])v(f.whitePlastic,t,1.15,e+y*2.25,4.6,.95,.12,{solid:!0,worldUv:!1}),v(f.whitePlastic,t+y*2.25,1.15,e,.12,.95,4.36,{solid:!0,worldUv:!1})}return}if(r==="empty_school"){if(S===0){v(c,t,1.38,e-2.8,4.4,2.76,.3),La(f,d,t,1.55,e-2.62,0);for(let m=0;m<3;m++)for(let y=-1;y<=1;y++){const M=t+y*1.18,b=e-1.2+m*1.15;ks(f,d,M,b,0)}x(t,.46,e-.05,3.4,.92,3.3)}else if(S===1){ks(f,d,t,e,0),x(t,.45,e,.9,.9,.9);for(let m=0;m<6;m++){const y=m/6*Math.PI*2,M=t+Math.cos(y)*2.15,b=e+Math.sin(y)*2.15;ks(f,d,M,b,-y-Math.PI*.5),x(M,.45,b,.9,.9,.9)}}else Pa(f,d,t,e-.35,0),Pa(f,d,t,e+.35,Math.PI),x(t,.95,e,2.6,1.9,1.1),v(c,t+2.8,1.6,e,.35,3.2,2.4),bl(f,d,t+2.1,e,-Math.PI*.5),x(t+2.1,1.6,e,1,3.2,1.2);return}if(r==="empty_supermarket"){if(S===0){Ps(f,d,t,e,0),x(t,.52,e,1.4,1.04,2.6);for(let m=0;m<8;m++){const y=m/8*Math.PI*2,M=t+Math.cos(y)*2.65,b=e+Math.sin(y)*2.65;jn(f,d,M,b,-y),x(M,.5,b,.85,1,.85)}}else if(S===1)Ps(f,d,t,e-1.8,0),Ps(f,d,t,e+1.8,Math.PI),Ps(f,d,t-1.8,e,Math.PI*.5),Ps(f,d,t+1.8,e,-Math.PI*.5),x(t,.52,e,4.6,1.04,4.6);else{Ia(f,d,t,e-1.2,4.6,0),Ia(f,_(2.42),t,e-1.2,4.6,0),x(t,2.4,e-1.2,1.5,4.8,4.8);for(let m=-2;m<=2;m++)jn(f,d,t+1.95,e-1.2+m*.92,-Math.PI*.5);x(t+1.95,.5,e-1.2,1.15,1,4.6)}return}if(r==="infinite_library"){S===0?(Kn(f,d,t,e-1.75,0,3.6),Kn(f,d,t,e+1.75,Math.PI,3.6),Kn(f,d,t-1.75,e,Math.PI*.5,3.6),Kn(f,d,t+1.75,e,-Math.PI*.5,3.6),x(t,1.8,e,4,3.6,4)):S===1?(Kn(f,d,t-.42,e,0,4.2),Kn(f,d,t+.42,e,Math.PI,4.2),v(f.wood,t,3.85,e,1.66,.08,4.24,{solid:!1,worldUv:!1}),Ri(f,_(3.89),t,e,0),x(t,1.96,e,1.72,3.92,4.3)):(Ri(f,d,t,e,0),Ri(f,_(.815),t,e,.04),Ri(f,_(1.63),t,e,-.04),x(t,1.25,e,1.6,2.5,3.3));return}if(r==="indoor_playplace"){if(S===0)for(let m=0;m<6;m++){const y=m/6*Math.PI*2,M=t+Math.cos(y)*2.15,b=e+Math.sin(y)*2.15;Po(f,d,M,b,-y-Math.PI*.5),x(M,.9,b,.95,1.8,.95)}else if(S===1)for(let m=0;m<4;m++){const y=t+(m-1.5)*1.65,M=e+(m%2===0?-.55:.55),b=new dt(.68,.68,4.6+m%2*1.4,16,1,!0);d(m%2===0?f.playTubeBlue:f.playTubeYellow,b,y,2.3+m%2*.7,M),x(y,2.3,M,1.38,4.6,1.38)}else v(c,t,1.8,e+2.1,4.4,3.6,.45),bo(f,d,t-1,e,0),bo(f,d,t+1,e,0),x(t,1.2,e,3.4,2.4,3.6);return}if(S===0){v(c,t,.22,e,4.6,.44,4.6,{mantleable:!0}),v(c,t,.64,e,3.2,.4,3.2,{mantleable:!0}),v(c,t,1.04,e,1.9,.4,1.9,{mantleable:!0}),d(f.suburbGrass,new Pt(1.6,.06,1.6),t,1.26,e),Da(f,d,t,e,1.05,1.28),x(t,2.4,e,.48,3.8,.48,!1);for(const[m,y]of[[-1.85,-1.85],[1.85,-1.85],[-1.85,1.85],[1.85,1.85]])d(f.terracotta,new dt(.28,.18,.42,10),t+m,.65,e+y),d(f.foliage,new Bn(.32,.58,8),t+m,1.08,e+y)}else if(S===1){v(u,t,.04,e-1.9,3.94,.08,.14,{solid:!1,worldUv:!1}),v(u,t,.04,e+1.9,3.94,.08,.14,{solid:!1,worldUv:!1}),v(u,t-1.9,.04,e,.14,.08,3.66,{solid:!1,worldUv:!1}),v(u,t+1.9,.04,e,.14,.08,3.66,{solid:!1,worldUv:!1}),g(t,.03,e,3.66,3.66);for(let m=0;m<6;m++){const y=m/6*Math.PI*2,M=t+Math.cos(y)*3.55,b=e+Math.sin(y)*3.55;_h(f,d,M,b,-y),x(M,.46,b,1.75,.92,1.75)}}else{v(c,t,.34,e,5.6,.68,5.6,{mantleable:!0});const m=new Pt(5.1,.06,5.1);d(f.suburbGrass,m,t,.7,e);const y=(M,b,A,T,w,L=0)=>d(M,b,A,T+.72,w,L);for(const M of[-.17,0,.17]){const b=Y(1.75,.045,.14,.008);b.translate(0,.44,M),y(f.wood,b,t,0,e,.35)}for(const M of[-.68,.68]){const b=Y(.08,.43,.48,.008);b.translate(M,.215,0),y(f.darkMetal,b,t,0,e,.35)}for(let M=0;M<7;M++){const b=M/7*Math.PI*2,A=t+Math.cos(b)*1.65,T=e+Math.sin(b)*1.65;Da(f,d,A,T,.84+M%3*.1,.72),x(A,2.4,T,.46,3.6,.46)}}}function c2(s,t,e,n=!1){if(t<1)return;const{ox:i,oz:o,H:a,biomeId:r,bFloor:l,bWall:c,bPillar:h,bTrim:u,bAccent:f,props:d,pushGeo:v,addBox:x,addCollider:g,addWaterPlane:p,addSolitaryBench:S,colliders:_,waterZones:m}=s,y=Math.max(0,Math.min(1,(t-1)/6.5)),M=.62+y*.34;if(e()>M)return;const b=r==="liminal_suburb"||r==="mist_greenhouse",A=t>=5&&e()<.55?3:t>=2.6&&e()<.72?2:1,T=[[-9.5,-9.5],[9.5,-9.5],[-9.5,9.5],[9.5,9.5],[-14.6,-14.6],[14.6,-14.6],[-14.6,14.6],[14.6,14.6],[-13.8,-5.5],[13.8,-5.5],[-13.8,5.5],[13.8,5.5],[-5.5,-13.8],[5.5,-13.8],[-5.5,13.8],[5.5,13.8],[0,-13.2],[0,13.2],[-13.2,0],[13.2,0],[0,-7.2],[0,7.2],[-7.2,0],[7.2,0],[0,0],[-15.2,0],[15.2,0],[0,-15.2],[0,15.2]];for(let B=T.length-1;B>0;B--){const W=Math.floor(e()*(B+1)),V=T[B];T[B]=T[W],T[W]=V}const w=[],L=(B,W,V,H=!1)=>{if(Math.abs(B)+V>18.4||Math.abs(W)+V>18.4||V>=3.2&&Math.abs(B)<1.2&&Math.abs(W)>14.2||V>=3.2&&Math.abs(W)<1.2&&Math.abs(B)>14.2)return!1;const F=i+B-V,U=i+B+V,z=o+W-V,Q=o+W+V;for(let nt=0;nt<_.length;nt++){const rt=_[nt];if(!(rt.maxY<=.08||rt.minY>=4.2)&&U>rt.minX&&F<rt.maxX&&Q>rt.minZ&&z<rt.maxZ)return!1}if(!H)for(let nt=0;nt<m.length;nt++){const rt=m[nt];if(U>rt.minX-.35&&F<rt.maxX+.35&&Q>rt.minZ-.35&&z<rt.maxZ+.35)return!1}if(n&&Math.abs(B)<12.2+V&&Math.abs(W)<12.2+V)return!1;for(let nt=0;nt<w.length;nt++){const rt=w[nt];if(Math.abs(B-rt.x)<V+rt.r+.75&&Math.abs(W-rt.z)<V+rt.r+.75)return!1}return!0},D=(B,W=!1)=>{for(let V=0;V<T.length;V++){const[H,F]=T[V];if(L(H,F,B,W))return w.push({x:H,z:F,r:B}),[H,F]}return null};for(let B=0;B<A;B++){if(B===0?e()<.7:e()<.52){const V=Math.floor(e()*3);let H=!1;for(let F=0;F<3;F++){const U=(V+F)%3,z=r2(r,U),nt=D(z,!1);if(nt){l2(s,nt[0],nt[1],e,y,U),H=!0;break}}if(H)continue}const W=e();if(W<.12){const V=D(3.4);if(!V)continue;const[H,F]=V,U=Math.floor(e()*4)*(Math.PI*.5),z=Math.round(Math.cos(U)),Q=Math.round(Math.sin(U)),nt=b?4.4:Math.min(a+.15,6.2),rt=Math.max(8,Math.min(18,Math.round(nt/.3)));for(let vt=0;vt<rt;vt++){const Nt=(vt+1)/rt*nt,ie=(vt-rt*.5)*.42,Gt=H-Q*ie,me=F+z*ie,wt=Math.abs(z)===1?2.1:.44,Mt=Math.abs(z)===1?.44:2.1;x(h,Gt,Nt*.5,me,wt,Nt,Mt,{mantleable:Nt<=3.2})}const mt=H+z*1.12,tt=F+Q*1.12,ut=Math.abs(z)===1?.14:rt*.42,bt=Math.abs(z)===1?rt*.42:.14;x(c,mt,nt*.45,tt,ut,nt*.9,bt,{solid:!1})}else if(W<.24){const V=D(1.45);if(!V)continue;const[H,F]=V,U=(e()<.5?-1:1)*(.16+y*.1),z=b?5.6:a+.8,Q=new dt(.46,.48,z,16);Q.rotateZ(U),Q.rotateY(e()*Math.PI),v(h,Q,H,z*.5-.15,F),g(H,1.4,F,1.05,2.8,1.05)}else if(W<.36){const V=D(3.1);if(!V)continue;const[H,F]=V,U=e()<.5,z=Math.min(a,4.8);x(c,H,z*.5,F,3,z,.46),vi(d,(nt,rt,mt,tt,ut,bt=0)=>{v(nt,rt,mt,tt+(U?-.92:Math.min(2.05,z-2.35)),ut,bt)},H,F+.26,0),U||yo(d,v,H,F+.92,0)}else if(W<.48){const V=D(1.75);if(!V)continue;const[H,F]=V;x(u,H-.68,1.15,F,.14,2.3,.36),x(u,H+.68,1.15,F,.14,2.3,.36),x(u,H,2.37,F,1.5,.14,.36),vi(d,v,H,F+.04,0),yo(d,v,H,F+.72,0),yo(d,v,H,F-.72,Math.PI),g(H,1.15,F,1.48,2.3,.38)}else if(W<.6){const V=D(3.3);if(!V)continue;const[H,F]=V;for(let U=0;U<4;U++)for(let z=0;z<4;z++){if((U+z)%2!==0)continue;const Q=.2+(U*3+z)%3*.09,nt=H+(U-1.5)*1.48,rt=F+(z-1.5)*1.48;x(l,nt,Q*.5,rt,1.4,Q,1.4,{mantleable:!0}),x(u,nt,Q-.045,rt,1.43,.04,1.43,{solid:!1,worldUv:!1})}}else if(W<.72)if(e()<.55){const V=D(3.8);if(!V)continue;const[H,F]=V;x(c,H,Math.min(a,3.2)*.5,F,6.8,Math.min(a,3.2),.42);for(let z=-2;z<=2;z++)vi(d,v,H+z*1.24,F+.24,0)}else{const V=D(2.35);if(!V)continue;const[H,F]=V;for(let U=0;U<6;U++){const z=U/6*Math.PI*2;mh(d,v,H+Math.cos(z)*1.65,F+Math.sin(z)*1.65,-z)}x(h,H,.9,F,.72,1.8,.72)}else if(W<.84){const V=3.8+e()*2.4,H=3.8+e()*2.4,F=.28+e()*.14,U=D(Math.max(V,H)*.5+.85);if(!U)continue;const[z,Q]=U;x(l,z,F*.5,Q,V,F,H,{mantleable:!0}),x(u,z,F-.045,Q,V+.04,.04,H+.04,{solid:!1,worldUv:!1});const nt=F*.52,rt=Y(V*.54,nt,H*.54,.01);v(l,rt,z+.22,F+nt*.5+.004,Q-.18,.22)}else if(t>=3){const V=e();if(V<.18&&r!=="sub_transit"){const H=D(1.5);if(!H)continue;qn(d,v,H[0],H[1],e()*Math.PI*2),g(H[0],.92,H[1],1.1,1.84,.9)}else if(V<.34&&r!=="indoor_playplace"){const H=D(1.4);if(!H)continue;Po(d,v,H[0],H[1],e()*Math.PI*2),g(H[0],.9,H[1],.9,1.8,.9)}else if(V<.5&&r!=="empty_school"){const H=D(2.6);if(!H)continue;const[F,U]=H;ks(d,v,F,U,0),x(c,F,1.35,U-1.45,4.1,2.7,.26),La(d,v,F,1.55,U-1.28,0),g(F,.45,U,.9,.9,1)}else if(V<.65&&r!=="empty_hospital"){const H=D(1.8);if(!H)continue;Li(d,v,H[0],H[1],e()*Math.PI*2),g(H[0],.55,H[1],2.1,1.1,1.1)}else if(V<.78&&r!=="infinite_library"){const H=D(2.4);if(!H)continue;Kn(d,v,H[0],H[1],e()*Math.PI*2),g(H[0],1.8,H[1],2.6,3.6,.9)}else if(V<.9&&r!=="empty_supermarket"){const H=D(1.35);if(!H)continue;jn(d,v,H[0],H[1],e()*Math.PI*2),g(H[0],.5,H[1],.95,1,.95)}else if(r!=="poolrooms"){const H=D(3.2);if(!H)continue;const[F,U]=H;x(f,F,.04,U-2.75,5.64,.09,.14,{solid:!1,worldUv:!1}),x(f,F,.04,U+2.75,5.64,.09,.14,{solid:!1,worldUv:!1}),x(f,F-2.75,.04,U,.14,.09,5.36,{solid:!1,worldUv:!1}),x(f,F+2.75,.04,U,.14,.09,5.36,{solid:!1,worldUv:!1}),p(F,.035,U,5.36,5.36)}else{const H=D(1.6);if(!H)continue;S(H[0],H[1],e()*Math.PI*2,!1)}}else{const V=D(1.6);if(!V)continue;const[H,F]=V;x(u,H-.68,1.15,F,.14,2.3,.36),x(u,H+.68,1.15,F,.14,2.3,.36),x(u,H,2.37,F,1.5,.14,.36),vi(d,v,H,F+.04,0),g(H,1.15,F,1.48,2.3,.38)}}}const ne=42;function Ls(s,t){return`${s},${t}`}function Rs(s,t,e){let n=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177)|0,()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)%1e5/1e5)}function h2(){const s=document.createElement("canvas");s.width=256,s.height=104;const t=s.getContext("2d");t.fillStyle="#aeb3ae",t.fillRect(0,0,256,104);const e=t.createRadialGradient(128,52,12,128,52,130);e.addColorStop(0,"#1f8a52"),e.addColorStop(.75,"#136b3e"),e.addColorStop(1,"#0b4a2a"),t.fillStyle=e,t.fillRect(8,8,240,88),t.fillStyle="#e8f7ee",t.fillRect(30,18,58,68),t.fillStyle="#146e40",t.beginPath(),t.arc(63,31,6.5,0,Math.PI*2),t.fill(),t.lineWidth=6.5,t.strokeStyle="#146e40",t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(58,42),t.lineTo(52,62),t.lineTo(39,77),t.moveTo(54,58),t.lineTo(68,65),t.lineTo(75,79),t.moveTo(42,48),t.lineTo(57,42),t.lineTo(73,47),t.stroke(),t.fillStyle="#e8f7ee",t.font='700 28px "Noto Sans JP", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("非常口",166,44),t.font='700 16px "IBM Plex Mono", sans-serif',t.fillText("EXIT",166,73);const n=new Re(s);return n.colorSpace=xe,n.needsUpdate=!0,n}function u2(){const s=document.createElement("canvas");s.width=512,s.height=112;const t=s.getContext("2d");t.fillStyle="#11161f",t.fillRect(0,0,512,112),t.fillStyle="#f59e0b",t.fillRect(0,0,512,12),t.fillStyle="#f8fafc",t.font='700 30px "Noto Sans JP", sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("↑  連絡通路  B3F  出口 0",28,64);const e=new Re(s);return e.colorSpace=xe,e.needsUpdate=!0,e}function f2(){const s=document.createElement("canvas");s.width=160,s.height=160;const t=s.getContext("2d");t.fillStyle="#bab5a0",t.beginPath(),t.arc(80,80,74,0,Math.PI*2),t.fill();const e=t.createRadialGradient(80,72,12,80,80,74);e.addColorStop(0,"rgba(255,255,255,0.08)"),e.addColorStop(1,"rgba(25,22,14,0.28)"),t.fillStyle=e,t.fill(),t.strokeStyle="#1d2024",t.lineWidth=8,t.stroke();for(let i=0;i<12;i++){const o=i/12*Math.PI*2;t.strokeStyle="#1f2429",t.lineWidth=i%3===0?4:2,t.beginPath(),t.moveTo(80+Math.cos(o)*56,80+Math.sin(o)*56),t.lineTo(80+Math.cos(o)*66,80+Math.sin(o)*66),t.stroke()}t.strokeStyle="#14171a",t.lineWidth=5,t.beginPath(),t.moveTo(80,80),t.lineTo(80+Math.cos(.12)*38,80+Math.sin(.12)*38),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(80,80),t.lineTo(80+Math.cos(-.1)*54,80+Math.sin(-.1)*54),t.stroke(),t.fillStyle="#991b1b",t.beginPath(),t.arc(80,80,4,0,Math.PI*2),t.fill();const n=new Re(s);return n.colorSpace=xe,n.needsUpdate=!0,n}function d2(s,t=!1){const e=De[s],n=String(yn.indexOf(s)).padStart(2,"0"),i=document.createElement("canvas");i.width=256,i.height=128;const o=i.getContext("2d"),a=o.createLinearGradient(0,0,256,128);t?(a.addColorStop(0,"#d6d1c2"),a.addColorStop(.5,"#c2bcab"),a.addColorStop(1,"#aca594")):(a.addColorStop(0,"#c6c9c4"),a.addColorStop(.5,"#b2b6b0"),a.addColorStop(1,"#9ea29c")),o.fillStyle=a,o.fillRect(0,0,256,128);for(let l=0;l<128;l+=2)o.fillStyle=l%4===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",o.fillRect(0,l,256,1);o.strokeStyle=t?"#6b614b":"#525654",o.lineWidth=4,o.strokeRect(2,2,252,124),o.fillStyle="#474a48";for(const[l,c]of[[14,14],[242,14],[14,114],[242,114]])o.beginPath(),o.arc(l,c,3.5,0,Math.PI*2),o.fill();o.fillStyle=t?"#2c261c":"#242726",o.fillRect(22,46,212,2),o.font='700 18px "IBM Plex Mono", "Noto Sans JP", sans-serif',o.textAlign="left",o.textBaseline="middle",o.fillText(t?"地上連絡階段  1F":`連絡階段  B${n}`,24,30),o.font='700 21px "IBM Plex Mono", sans-serif',o.fillText(t?"EXIT // SURFACE":e.levelCode,24,78,208),o.fillStyle=t?"#594e3a":"#484d4a",o.font='600 11px "IBM Plex Mono", sans-serif',o.fillText(t?"FINAL THRESHOLD / DAYLIGHT":"STAIRWELL / AUTHORIZED ACCESS",24,105);const r=new Re(i);return r.colorSpace=xe,r.needsUpdate=!0,r}function da(s,t,e,n){const i=new Pt(s,t,e),o=i.attributes.uv,a=[[e/n,t/n],[e/n,t/n],[s/n,e/n],[s/n,e/n],[s/n,t/n],[s/n,t/n]];for(let r=0;r<6;r++){const[l,c]=a[r];for(let h=0;h<4;h++){const u=r*4+h;o.setXY(u,o.getX(u)*l,o.getY(u)*c)}}return o.needsUpdate=!0,i}function p2(s,t,e,n,i){const o=t*.5,a=s*.5,r=a,l=Math.max(1.2,Math.min(e-r-.85,2.2)),c=new as;c.moveTo(-o,0),c.lineTo(-o,e),c.lineTo(o,e),c.lineTo(o,0),c.lineTo(a,0),c.lineTo(a,l),c.absarc(0,l,r,0,Math.PI,!1),c.lineTo(-a,0),c.closePath();const h=new Di(c,{depth:n,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:18});h.translate(0,0,-n*.5);const u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,u.getX(f)/i,u.getY(f)/i);return u.needsUpdate=!0,h}function m2(s){if(s.length===0)return null;const t=[];for(const n of s){let i;n.index?(i=n.toNonIndexed(),n.dispose()):i=n;for(const o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&i.deleteAttribute(o);if(i.attributes.normal||i.computeVertexNormals(),!i.attributes.uv){const o=i.attributes.position.count;i.setAttribute("uv",new Rn(new Float32Array(o*2),2))}i.clearGroups(),t.push(i)}const e=Ug(t,!1);for(const n of t)n.dispose();return e}class g2{constructor(t){this.lib=t,this.exitTex=h2(),this.exitSignFaceMat=new et({map:this.exitTex,emissiveMap:this.exitTex,emissive:new Dt("#7ee8a8"),emissiveIntensity:.92,roughness:.28});const e=u2();this.subwaySignMat=new et({map:e,emissiveMap:e,emissive:new Dt("#fffbeb"),emissiveIntensity:.85,roughness:.25});const n=f2();this.clockFaceMat=new et({map:n,roughness:.78,metalness:.02})}exitTex;exitSignFaceMat;subwaySignMat;clockFaceMat;dripGeo=new nn(.018,6,6);dripMat=new Vn({color:"#e2f4f7",transparent:!0,opacity:.72});lifeRingGeo=new sn(.36,.11,10,22);clockGeo=new dt(.2,.2,.045,20);beaconGeo=new nn(.09,8,8);shaftGeo=new dt(1.75,4.1,6.4,16,1,!0);fluoHazeGeo=new dt(1.15,2.5,2.8,14,1,!0);unitBox=new Pt(1,1,1);buildChunk(t,e,n){const i=De[n],o=this.lib.biomes[n],a=t*ne,r=e*ne,l=ne*.5,c=i.ceilingHeight,h=n==="poolrooms"||n==="yellow_office"?2.4:3,u=Rs(t,e,yn.indexOf(n)*37+19),f=new go,d=[],v=[],x=[],g=[],p=[],S=[],_=[],m=[],y=[],M=[],b=[],A=[],T=[],w=[],L=[],D=[],B=[],W=[],V=[],H=[],F=[],U=[],z=[],Q=[],nt=[],rt=[],mt=[],tt=[],ut=[],bt=[],vt=[],Nt=[],ie=[],Gt=[],me=[],wt=[],Mt=[],O=[],Jt=[],Et=[],$t=[],Lt=[],re=[],zt=[],N=[],R=[],ot=[],ft=[],St=[],pt=[],te=[],Bt=[],Wt=[],de=[],At=[],Qt=[],le=[],ce=[],jt=[],_e=[],ue=[],Ee=[],$=[],kt=[],ht=[],_t=[],qt=[],Yt=[],pe=[],He=[],Qe=[],Ce=[],fe={darkMetal:F,chrome:U,brass:z,wood:nt,door:rt,trim:B,cardboard:mt,caution:tt,whitePlastic:ut,enamelCabinet:bt,beigePlastic:vt,waterJug:Nt,crtGlass:ie,fireRed:Gt,paper:me,manila:wt,fluoTubeOff:Mt,blindSlat:O,ceilGrid:Jt,rubber:Et,bulletinBoard:$t,breakerPanel:Lt,ribbedMat:re,redExitBox:zt,smokedDome:N,ledGreen:R,brassFloorBox:ot,vending:ft,shutter:St,elevatorBrass:pt,mallNeon:te,foliage:Bt,ballast:Wt,hotelDoor:de,hazardStripe:At,xrayViewer:Qt,fidsBoard:le,suburbGrass:ce,warmWindow:jt,roofShingle:_e,chalkboard:ue,supermarketShelf:Ee,aisleSign:$,bookshelf:kt,bankerLamp:ht,playTubeBlue:_t,playTubeYellow:qt,arcadeScreen:Yt,terracotta:pe,fixture:H,glass:V,contactShadow:Ce},Ht=(j,K,gt,It,Vt,Ut=0)=>{Ut!==0&&K.rotateY(Ut),K.translate(a+gt,It,r+Vt),j.push(K)},Ye=(j,K,gt,It,Vt,Ut,oe=!1)=>{d.push({minX:a+j-It*.5,maxX:a+j+It*.5,minY:K-Vt*.5,maxY:K+Vt*.5,minZ:r+gt-Ut*.5,maxZ:r+gt+Ut*.5,mantleable:oe})},Ct=(j,K,gt,It,Vt,Ut,oe,Se)=>{const Pe=Se?.tm??(n==="yellow_office"&&(j===A||j===D)?c:h),Ie=Se?.worldUv!==!1?da(Vt,Ut,oe,Pe):new Pt(Vt,Ut,oe);Ht(j,Ie,K,gt,It),Se?.solid!==!1&&Ye(K,gt,It,Vt,Ut,oe,Se?.mantleable??!1)},rn=(j,K,gt,It=0)=>{const Vt=c-It;if(n==="poolrooms"||n==="dead_mall"){const Ut=new dt(gt,gt,Vt,16,1),oe=Ut.attributes.uv,Se=2*Math.PI*gt;for(let Ie=0;Ie<oe.count;Ie++)oe.setXY(Ie,oe.getX(Ie)*(Se/h),oe.getY(Ie)*(Vt/h));oe.needsUpdate=!0,Ht(D,Ut,j,It+Vt*.5,K);const Pe=gt*2.34;Ct(D,j,It+.14,K,Pe,.28,Pe,{solid:!1}),Ct(D,j,c-.16,K,Pe,.32,Pe,{solid:!1}),Ye(j,It+Vt*.5,K,gt*1.92,Vt,gt*1.92)}else{const Ut=gt*1.95;if(Ct(D,j,It+Vt*.5,K,Ut,Vt,Ut),n==="yellow_office"){const oe=Y(Ut+.036,.125,Ut+.036,.01);Ht(B,oe,j,It+.062,K);const Se=Y(Ut+.032,.055,Ut+.032,.008);Ht(B,Se,j,c-.028,K);for(const Pe of[-1,1])for(const Ie of[-1,1]){const We=new Pt(.022,Vt-.16,.022);Ht(O,We,j+Pe*(Ut*.5),It+Vt*.5,K+Ie*(Ut*.5))}if(u()<.65||t===0&&e===0){const Pe=Y(.09,.135,.014,.003);Ht(U,Pe,j,It+.34,K+Ut*.5+.008),Ct(Et,j,It+.368,K+Ut*.5+.015,.042,.024,.008,{solid:!1,worldUv:!1}),Ct(Et,j,It+.312,K+Ut*.5+.015,.042,.024,.008,{solid:!1,worldUv:!1})}}else Ct(B,j,It+.11,K,Ut+.06,.22,Ut+.06,{solid:!1,worldUv:!1}),Ct(B,j,c-.1,K,Ut+.1,.2,Ut+.1,{solid:!1,worldUv:!1})}},_i=(j,K,gt,It)=>{Jn(fe,Ht,j,K,gt,It)},si=Math.hypot(t,e),hs=Math.max(0,Math.min(1,(si-2.2)/7.2)),je=(j,K,gt,It,Vt,Ut=!1)=>{if(gt>=.1&&(n==="yellow_office"||n==="empty_hospital"?Og(fe,Ht,j,K,c,gt,It,Ut):(Ct(F,j,c-.02,K,gt+.14,.06,It+.14,{solid:!1,worldUv:!1}),Ut||(Ct(H,j,c-.055,K,gt,.025,It,{solid:!1,worldUv:!1}),gt>=1.8&&Ct(F,j,c-.07,K,gt,.015,.035,{solid:!1,worldUv:!1})))),!Ut&&Vt){const oe=n==="liminal_suburb"?6.2:c-.55;g.push({lightPos:new G(a+j,oe,r+K),lightColor:i.fixtureColor,lightDist:n==="liminal_suburb"?38:34,baseIntensity:i.fixtureIntensity,seed:u()*100,flickerChance:Math.min(.72,(n==="yellow_office"||n==="empty_hospital"?.28:n==="sub_transit"||n==="parking_garage"?.22:.04)+hs*.24)})}},oi=(j,K,gt=.17)=>{Ct(A,j-6.8*.5,c-.65*.5,K,.42,.65,6.8+.42,{solid:!1}),Ct(A,j+6.8*.5,c-.65*.5,K,.42,.65,6.8+.42,{solid:!1}),Ct(A,j,c-.65*.5,K-6.8*.5,6.8,.65,.42,{solid:!1}),Ct(A,j,c-.65*.5,K+6.8*.5,6.8,.65,.42,{solid:!1}),Ct(F,j,c-.16,K,6.8-.24,.08,.1,{solid:!1,worldUv:!1}),Ct(F,j,c-.16,K,.1,.08,6.8-.24,{solid:!1,worldUv:!1}),Ct(H,j,c-.04,K,6.8-.2,.06,6.8-.2,{solid:!1,worldUv:!1});const Ut=this.lib.createLightShaftMat(i.fixtureColor,gt);y.push(Ut);const oe=new ze(this.shaftGeo,Ut),Se=Math.max(5.4,c);oe.scale.set(1.55,Se/6.4,1.55),oe.position.set(a+j+.35,Se*.5,r+K-.2),oe.rotation.z=-.09,oe.userData.noAo=!0,f.add(oe),g.push({lightPos:new G(a+j,c-.8,r+K),lightColor:i.fixtureColor,lightDist:30,baseIntensity:i.fixtureIntensity,seed:u()*100,flickerChance:.02})},ai=(j,K=6.2)=>{const gt=(ne-K)*.5,It=j==="north",Vt=It?0:-l,Ut=It?-l:0,oe=It?0:Math.PI*.5,Se=n==="yellow_office"?Math.min(c-.42,2.42):Math.min(c-.75,4.9);if(It?(Ye(-K*.5-gt*.5,c*.5,Ut,gt,c,.84),Ye(K*.5+gt*.5,c*.5,Ut,gt,c,.84)):(Ye(Vt,c*.5,-K*.5-gt*.5,.84,c,gt),Ye(Vt,c*.5,K*.5+gt*.5,.84,c,gt)),n==="yellow_office"){const Pe=da(gt,c,.72,c);Pe.translate(-K*.5-gt*.5,c*.5,0),Ht(A,Pe,Vt,0,Ut,oe);const Ie=da(gt,c,.72,c);Ie.translate(K*.5+gt*.5,c*.5,0),Ht(A,Ie,Vt,0,Ut,oe);const We=Math.max(.45,c-Se),mn=da(K+.1,We,.72,c);mn.translate(0,Se+We*.5,0),Ht(A,mn,Vt,0,Ut,oe),It?Ye(0,Se+We*.5,Ut,K+.2,We,.84):Ye(Vt,Se+We*.5,0,.84,We,K+.2);for(const gn of[-1,1]){const Pn=new Pt(gt,.12,.745);Pn.translate(gn*(K*.5+gt*.5),.06,0),Ht(B,Pn,Vt,0,Ut,oe)}}else{const Pe=p2(K,ne,c,.82,h);Ht(A,Pe,Vt,0,Ut,oe);const Ie=K*.5,We=Math.max(1.2,Math.min(c-Ie-.85,2.2)),mn=n==="grand_hotel"||n==="dead_mall"?z:B;for(const gn of[-.42,.42]){const Pn=new sn(Ie+.035,.045,6,22,Math.PI);Pn.translate(0,We,gn),Ht(mn,Pn,Vt,0,Ut,oe)}}},ri=(j,K,gt,It,Vt)=>{const Ut=new fn(It,Vt,20,20);Ut.rotateX(-Math.PI*.5),m.push(Ut);const oe=new ze(Ut,this.lib.poolWater);oe.position.set(a+j,K,r+gt),oe.userData.noAo=!0,f.add(oe),v.push({minX:a+j-It*.5,maxX:a+j+It*.5,minZ:r+gt-Vt*.5,maxZ:r+gt+Vt*.5,surfaceY:K})},us=Math.abs(t)+Math.abs(e),Fi=Math.max(0,yn.indexOf(n)),Oi=Math.floor(t/8),fs=Math.floor(e/8),ds=Rs(Oi,fs,4409+Fi*131),js=Oi*8+1+Math.floor(ds()*6),Ks=fs*8+1+Math.floor(ds()*6),I=us>=9&&t*t+e*e>=64&&t===js&&e===Ks;let X;if(t===0&&e===0)X=n==="poolrooms"?"SUNKEN_POOL":"OPEN_ATRIUM";else if(I)X="THRESHOLD_SANCTUARY";else{const j=u();n==="yellow_office"?j<.34?X="BACKROOMS_MAZE":j<.58?X="OPEN_ATRIUM":j<.78?X="HYPOSTYLE_PILLARS":j<.9?X="ARCHED_CLOISTER":X="STEPPED_GALLERY":n==="poolrooms"?j<.38?X="SUNKEN_POOL":j<.58?X="ARCHED_CLOISTER":j<.76?X="HYPOSTYLE_PILLARS":j<.9?X="STEPPED_GALLERY":X="BACKROOMS_MAZE":j<.28?X="OPEN_ATRIUM":j<.52?X="BACKROOMS_MAZE":j<.72?X="HYPOSTYLE_PILLARS":j<.88?X="ARCHED_CLOISTER":X="STEPPED_GALLERY"}n!=="liminal_suburb"&&n!=="mist_greenhouse"&&Ct(w,0,c+.32,0,ne+.04,.64,ne+.04,{solid:!1});const at=(j,K,gt,It,Vt=0)=>{const Ut=new fn(gt,It);Ut.rotateX(-Math.PI*.5),Ht(Ce,Ut,j,.004,K,Vt)},lt=(j,K,gt=!0)=>{const It=1.9+u()*.9,Vt=u()*Math.PI*2,Ut=new fn(It,It);Ut.rotateX(-Math.PI*.5),Ht(He,Ut,j,.005,K,Vt);const oe=new fn(It*.86,It*.86);oe.rotateX(Math.PI*.5),Ht(Qe,oe,j,c-.006,K,Vt+1.1);const Se=new ze(this.dripGeo,this.dripMat);if(Se.position.set(a+j,c-.1,r+K),Se.userData.noAo=!0,f.add(Se),p.push({mesh:Se,x:a+j,z:r+K,yTop:c-.08,yBottom:.02,phase:u()*4.5,speed:.34+u()*.22}),gt){const Pe=j+.96,Ie=K+.34,We=u()*.85-.42;mh(fe,Ht,Pe,Ie,We)}},it=(j,K,gt,It)=>{const Vt=It?U:nt;for(const Ut of[-.17,0,.17]){const oe=Y(1.92,.045,.14,.008);oe.translate(0,.44,Ut),Ht(Vt,oe,j,0,K,gt)}for(const Ut of[-.76,.76]){const oe=Y(.08,.43,.48,.008);oe.translate(Ut,.215,0),Ht(F,oe,j,0,K,gt)}at(j,K,2.25,.85,gt),Ye(j,.25,K,1.92,.5,.56,!0)},Rt=(j,K,gt,It=0)=>{const Vt=new ze(this.unitBox,this.subwaySignMat);Vt.position.set(a+j,K,r+gt),Vt.rotation.y=It,Vt.scale.set(3.2,.68,.12),f.add(Vt);const Ut=Math.max(.2,c-(K+.34));for(const oe of[-1.15,1.15]){const Se=new dt(.015,.015,Ut,6);Se.translate(oe,0,0),Ht(F,Se,j,K+.34+Ut*.5,gt,It)}},Xt=(j,K,gt)=>{const It=new ze(this.beaconGeo,this.lib.redBeaconMat);if(It.position.set(a+j,K,r+gt),It.userData.noAo=!0,f.add(It),_.push({mesh:It,phase:u()*Math.PI*2}),K<=2.4){const Vt=Math.max(.2,K),Ut=new dt(.045,.06,Vt,8);Ht(F,Ut,j,Vt*.5,gt)}else if(n!=="liminal_suburb"&&n!=="mist_greenhouse"&&c-K<=3.2){const Vt=Math.max(.25,c-K),Ut=new dt(.045,.045,Vt,8);Ht(F,Ut,j,K+Vt*.5,gt)}else{const Vt=new dt(.04,.055,1.4,8);Ht(F,Vt,j,K-.7,gt)}},Kt=n==="yellow_office"||n==="poolrooms",se=Rs(t,e,701)(),yt=Rs(t,e,919)(),P=Kt&&(X==="ARCHED_CLOISTER"||X==="THRESHOLD_SANCTUARY"||n==="poolrooms"&&se<.28||n==="yellow_office"&&se<.24),C=Kt&&(X==="ARCHED_CLOISTER"||X==="THRESHOLD_SANCTUARY"||n==="poolrooms"&&yt<.28||n==="yellow_office"&&yt<.24);if(P&&ai("north",n==="yellow_office"?11.8:11.4),C&&ai("west",n==="yellow_office"?11.8:11.4),Kt){const j=n==="yellow_office"?.2:.56;P||Ct(L,0,c-j*.5,-l,ne,j,.62,{solid:!0}),C||Ct(L,-l,c-j*.5,0,.62,j,ne,{solid:!0})}const E={cx:t,cz:e,ox:a,oz:r,H:c,CHUNK_SIZE:ne,half:l,tileM:h,rand:u,biomeId:n,bFloor:b,bWall:A,bCeilingShadow:L,bPillar:D,bTrim:B,bAccent:W,bTactile:Q,props:fe,pushGeo:Ht,addBox:Ct,addCollider:Ye,addColumn:rn,addCeilingTroffer:je,addSkylightWell:oi,addWaterPlane:ri,addCeilingLeakSet:lt,addSolitaryBench:it,addSubwaySign:Rt,addAviationBeacon:Xt,colliders:d,waterZones:v};let k=!1,J=!1;const q=t===0&&e===0,ct=Rs(t,e,8821+Fi*59),st=n==="liminal_suburb"?.22:.34;if(!q&&X!=="THRESHOLD_SANCTUARY"&&ct()<st){const j=o2(n,ct),K=Math.floor(ct()*4);a2(E,j,K),k=!0,J=j==="SUNKEN_COURTYARD"||j==="STEPPED_AMPHITHEATER"||j==="CIRCULAR_ROTUNDA_WELL"&&(n==="poolrooms"||n==="mist_greenhouse")||j==="ROTATED_DIAGONAL_ATRIUM"&&n==="poolrooms"}else X!=="THRESHOLD_SANCTUARY"&&(n==="sub_transit"?(qg(E),k=!0):n==="grand_hotel"?(Yg(E),k=!0):n==="dead_mall"?(Zg(E),k=!0):n==="megablock"?($g(E),k=!0):n==="parking_garage"?(Jg(E),k=!0):n==="empty_hospital"?(jg(E),k=!0):n==="empty_airport"?(Kg(E),k=!0):n==="liminal_suburb"?(Qg(E),k=!0):n==="empty_school"?(t2(E),k=!0):n==="empty_supermarket"?(e2(E),k=!0):n==="infinite_library"?(n2(E),k=!0):n==="indoor_playplace"?(i2(E),k=!0):n==="mist_greenhouse"?(s2(E),k=!0):n==="poolrooms"?(k=Xg(E),J=!0):n==="yellow_office"&&(k=Wg(E)));if(!k)if(X==="SUNKEN_POOL"&&n==="poolrooms"){Ct(b,0,-.7,0,ne,.5,ne),Ct(b,0,-.25,-l+1.8,ne,.5,3.6,{mantleable:!0}),Ct(b,0,-.25,l-1.8,ne,.5,3.6,{mantleable:!0}),Ct(b,-l+1.8,-.25,0,3.6,.5,ne-7.2,{mantleable:!0}),Ct(b,l-1.8,-.25,0,3.6,.5,ne-7.2,{mantleable:!0}),Ct(b,0,-.34,-l+3.95,7.6,.28,.7,{mantleable:!0}),Ct(b,0,-.34,l-3.95,7.6,.28,.7,{mantleable:!0});for(const j of[-1,1])Ct(U,j*(l-3.25),.008,0,.14,.016,ne-7.4,{solid:!1,worldUv:!1}),Ct(U,0,.008,j*(l-3.25),ne-7.68,.016,.14,{solid:!1,worldUv:!1}),Ct(W,j*(l-3.61),-.07,0,.06,.16,ne-7.2,{solid:!1,worldUv:!1}),Ct(W,0,-.07,j*(l-3.61),ne-7.34,.16,.06,{solid:!1,worldUv:!1});_i(-l+3.58,0,-5.5,Math.PI*.5),_i(l-3.58,0,5.5,-Math.PI*.5),Ct(b,0,-.23,0,6.4,.62,6.4,{mantleable:!0});for(const j of[-1,1])Ct(W,j*3.22,-.06,0,.05,.16,6.44,{solid:!1,worldUv:!1}),Ct(W,0,-.06,j*3.22,6.32,.16,.05,{solid:!1,worldUv:!1});ri(0,-.1,0,ne-7.22,ne-7.22);for(const j of[-7.8,7.8])for(const K of[-7.8,7.8])rn(j,K,.62,-.45);for(const j of[-15.2,15.2])for(const K of[-15.2,15.2])rn(j,K,.62,-.45);Ct(L,0,c-.34,-7.8,ne,.68,.66,{solid:!1}),Ct(L,0,c-.34,7.8,ne,.68,.66,{solid:!1}),oi(0,0,.12)}else if(X==="BACKROOMS_MAZE"){Ct(b,0,-.25,0,ne,.5,ne);const K=Math.floor(u()*4)*(Math.PI*.5),gt=(It,Vt,Ut,oe,Se=!1)=>{const Pe=Math.round(Math.cos(K)),Ie=Math.round(Math.sin(K)),We=It*Pe-Vt*Ie,mn=It*Ie+Vt*Pe,gn=Math.abs(Pe)===1?Ut:oe,Pn=Math.abs(Pe)===1?oe:Ut;if(Se)_l(fe,Ht,We,mn,gn,Pn,c),Ye(We,c*.5,mn,gn,c,Pn);else{Ct(A,We,c*.5,mn,gn,c,Pn);const Qs=n==="yellow_office"?.12:.2,to=n==="yellow_office"?.025:.06;Ct(B,We,Qs*.5,mn,gn+to,Qs,Pn+to,{solid:!1,worldUv:!1})}};gt(-5.6,-4.4,7.6,.55),gt(-9.1,.4,.55,9.2),gt(5.6,4.6,7.8,.55),gt(5.4,-5.8,.55,6.4),gt(.2,7.2,6.2,.55),u()<.6&&gt(-1.2,-5.6,4.2,.14,!0);for(const It of[-7.2,0,7.2])for(const Vt of[-7.2,0,7.2]){const Ut=u()<.14&&!(It===0&&Vt===0);je(It,Vt,2.2,.58,It===0&&Vt===0,Ut)}}else if(X==="HYPOSTYLE_PILLARS"){if(n==="poolrooms"){Ct(b,0,-.52,0,ne,.5,ne),Ct(b,0,-.25,-l+1.8,ne,.5,3.6,{mantleable:!0}),Ct(b,0,-.25,l-1.8,ne,.5,3.6,{mantleable:!0}),Ct(b,-l+1.8,-.25,0,3.6,.5,ne-7.2,{mantleable:!0}),Ct(b,l-1.8,-.25,0,3.6,.5,ne-7.2,{mantleable:!0});for(const It of[-1,1])Ct(W,It*(l-3.61),-.07,0,.06,.16,ne-7.2,{solid:!1,worldUv:!1}),Ct(W,0,-.07,It*(l-3.61),ne-7.34,.16,.06,{solid:!1,worldUv:!1});ri(0,-.1,0,ne-7.22,ne-7.22)}else Ct(b,0,-.25,0,ne,.5,ne);const j=[-7.2,0,7.2],K=n==="poolrooms"?-.27:0;for(const It of j)for(const Vt of j)rn(It,Vt,n==="megablock"?.82:.54,K);const gt=n==="yellow_office"?.2:.56;for(const It of j)Ct(L,It,c-gt*.5,0,.52,gt,ne,{solid:!0}),Ct(L,0,c-gt*.5-.02,It,ne,gt,.52,{solid:!0});je(-3.6,-3.6,2.2,.52,!1),je(3.6,3.6,2.2,.52,!0),je(-3.6,3.6,2.2,.52,!1,u()<.25),je(3.6,-3.6,2.2,.52,!1,u()<.25)}else if(X==="STEPPED_GALLERY"){Ct(b,0,-.25,0,ne,.5,ne);const j=u()<.5?-1:1,K=j*5.6,gt=Math.min(2.3,c-2.2);if(gt>=1.35){Ct(b,K,gt-.18,0,7.4,.36,11.4,{mantleable:!0});for(const Ut of[K-3.1,K+3.1])for(const oe of[-4.8,4.8])Ct(D,Ut,(gt-.36)*.5,oe,.54,gt-.36,.54);const It=K-j*3.6;Ct(V,It,gt+.54,0,.1,1.08,11.2,{solid:!0,worldUv:!1}),Ct(n==="dead_mall"||n==="grand_hotel"?z:U,It,gt+1.08,0,.12,.06,11.4,{solid:!1,worldUv:!1});const Vt=8;for(let Ut=0;Ut<Vt;Ut++){const oe=(Ut+1)/Vt*gt;Ct(D,K,oe*.5,-5.7-(Vt-Ut)*.62,3.6,oe,.66,{mantleable:!0}),Ct(D,K,oe*.5,5.7+(Vt-Ut)*.62,3.6,oe,.66,{mantleable:!0})}}rn(-j*5.6,-5.2,.56,0),rn(-j*5.6,5.2,.56,0),c>=5.5?oi(0,0,.16):(je(-4.5,0,2.4,.55,!1),je(4.5,0,2.4,.55,!0))}else if(X==="THRESHOLD_SANCTUARY"){Ct(b,0,-.25,0,ne,.5,ne);const j=yn.indexOf(n),K=j===yn.length-1,gt=(j+1)%yn.length,It=yn[gt],Vt=De[It],Ut=5.4,oe=4.6,Se=Math.min(c,3.6),Pe=1.26,Ie=2.22,We=oe*.5;Ct(A,-Ut*.5+.18,Se*.5,0,.36,Se,oe),Ct(A,Ut*.5-.18,Se*.5,0,.36,Se,oe);const mn=(Ut-Pe)*.5;for(const en of[-1,1]){const on=en*We;Ct(A,-1.665,Se*.5,on,mn,Se,.36),Ct(A,Pe*.5+mn*.5,Se*.5,on,mn,Se,.36),Ct(A,0,Ie+(Se-Ie)*.5,on,Pe+.08,Se-Ie,.36,{solid:!0}),Ct(B,-1.665,.06,on+en*.19,mn,.12,.04,{solid:!1,worldUv:!1}),Ct(B,Pe*.5+mn*.5,.06,on+en*.19,mn,.12,.04,{solid:!1,worldUv:!1}),Ct(F,-Pe*.5+.03,Ie*.5,on,.07,Ie,.42,{solid:!1,worldUv:!1}),Ct(F,Pe*.5-.03,Ie*.5,on,.07,Ie,.42,{solid:!1,worldUv:!1}),Ct(F,0,Ie-.03,on,Pe+.06,.07,.42,{solid:!1,worldUv:!1})}(c>Se+.15||n==="liminal_suburb"||n==="mist_greenhouse")&&Ct(L,0,Se+.16,0,Ut+.18,.32,oe+.18,{solid:!0}),Ct(B,-Ut*.5-.02,.06,0,.04,.12,oe+.08,{solid:!1,worldUv:!1}),Ct(B,Ut*.5+.02,.06,0,.04,.12,oe+.08,{solid:!1,worldUv:!1});const gn=Pe-.1,Pn=d2(It,K);M.push(Pn);const Qs=new et({map:Pn,roughness:.44,metalness:.62});y.push(Qs);const to=Math.min(Se-.22,Ie+.26);for(const en of[-1,1]){const on=en*We,Bi=en>0?.86:-.86,eo=-Pe*.5+.06,no=on-en*.06,$l=Y(gn,Ie-.06,.056,.008);$l.translate(gn*.5,(Ie-.06)*.5,0),Ht(rt,$l,eo,.02,no,Bi);const Jl=new Pt(gn-.08,.24,.062);Jl.translate(gn*.5,.15,0),Ht(U,Jl,eo,.02,no,Bi);const jl=Y(gn*.72,.055,.09,.008);jl.translate(gn*.5,1.02,en*.05),Ht(U,jl,eo,.02,no,Bi);const Kl=new Pt(.16,.62,.064);Kl.translate(gn*.76,1.56,0),Ht(V,Kl,eo,.02,no,Bi);const Ch=new Pt(.11,.045,.055);Ht(Et,Ch,eo+Math.cos(Bi)*.72,.022,no-Math.sin(Bi)*.72,Bi),yo(fe,Ht,0,on+en*.68,0);const Rh=Y(.54,.23,.08,.008);Ht(bt,Rh,0,to,on+en*.2);const Uo=new ze(this.unitBox,this.exitSignFaceMat);Uo.position.set(a,to,r+on+en*.245),Uo.rotation.y=en>0?0:Math.PI,Uo.scale.set(.48,.19,.02),f.add(Uo);const No=new ze(this.unitBox,Qs);No.position.set(a+en*(Pe*.5+.44),1.56,r+on+en*.2),No.rotation.y=en>0?0:Math.PI,No.scale.set(.42,.21,.014),f.add(No)}Ct(D,0,.015,0,Ut-.76,.03,oe-.4,{solid:!1,worldUv:!1});const Ah=new Pt(1.1,.04,.34);Ht(H,Ah,0,Se-.06,0),g.push({lightPos:new G(a,Math.min(Se-.4,2.55),r),lightColor:K?"#fff3cf":Vt.fixtureColor,lightDist:K?20:16,baseIntensity:K?3.6:2.8,seed:u()*100,flickerChance:K?0:.08}),x.push({minX:a-1.15,maxX:a+1.15,minZ:r-1.15,maxZ:r+1.15,targetBiome:It,isEnding:K});for(const en of[-10.5,10.5])for(const on of[-10.5,10.5])rn(en,on,.52,0);if(n==="liminal_suburb"||n==="mist_greenhouse"){for(const[en,on]of[[-2.4,We+3.2],[2.4,We+3.2],[-2.4,-5.5],[2.4,-5.5]])Ht(F,new dt(.08,.11,2.8,8),en,1.4,on),Ht(H,new nn(.16,10,10),en,2.88,on),Ye(en,1.4,on,.28,2.8,.28,!1);je(0,We+4.8,.01,.01,!0)}else je(0,We+4.8,2.2,.55,!0),je(0,-7.1,2.2,.55,!1),je(-10.5,0,2.2,.55,!1),je(10.5,0,2.2,.55,!1)}else{if(n==="poolrooms"){Ct(b,0,-.52,0,ne,.5,ne),Ct(b,0,-.25,-l+1.8,ne,.5,3.6,{mantleable:!0}),Ct(b,0,-.25,l-1.8,ne,.5,3.6,{mantleable:!0}),Ct(b,-l+1.8,-.25,0,3.6,.5,ne-7.2,{mantleable:!0}),Ct(b,l-1.8,-.25,0,3.6,.5,ne-7.2,{mantleable:!0});for(const K of[-1,1])Ct(W,K*(l-3.61),-.07,0,.06,.16,ne-7.2,{solid:!1,worldUv:!1}),Ct(W,0,-.07,K*(l-3.61),ne-7.34,.16,.06,{solid:!1,worldUv:!1});ri(0,-.1,0,ne-7.22,ne-7.22)}else Ct(b,0,-.25,0,ne,.5,ne);const j=n==="poolrooms"?-.27:0;for(const K of[-5.8,5.8])for(const gt of[-5.8,5.8])rn(K,gt,.55,j);for(const K of[-14.2,14.2])for(const gt of[-14.2,14.2])rn(K,gt,.55,j);if(n==="yellow_office"&&!(t===0&&e===0)){const K=u()<.5?-1:1;Ct(A,K*5.8,c*.5,0,.55,c,12.6),Ct(B,K*5.8,.06,0,.58,.12,12.64,{solid:!1,worldUv:!1}),Ct(A,-K*14.2,c*.5,-6.5,.55,c,10.2),Ct(B,-K*14.2,.06,-6.5,.58,.12,10.24,{solid:!1,worldUv:!1})}else n==="yellow_office"&&t===0&&e===0&&(Ct(A,-5.8,c*.5,-5.8,.55,c,6.8),Ct(B,-5.8,.06,-5.8,.58,.12,6.84,{solid:!1,worldUv:!1}),Ct(A,5.8,c*.5,-8.2,6.4,c,.55),Ct(B,5.8,.06,-8.2,6.44,.12,.58,{solid:!1,worldUv:!1}),Ct(A,-14.2,c*.5,-8.5,.55,c,11.4),Ct(B,-14.2,.06,-8.5,.58,.12,11.44,{solid:!1,worldUv:!1}),Ct(A,14.2,c*.5,5.5,.55,c,10.8),Ct(B,14.2,.06,5.5,.58,.12,10.84,{solid:!1,worldUv:!1}));if(n==="poolrooms"||n==="dead_mall"||n==="megablock")oi(0,0,n==="poolrooms"?.17:.13);else for(const K of[-14.4,-7.2,0,7.2,14.4])for(const gt of[-14.4,-7.2,0,7.2,14.4]){const It=u()<.12&&!(K===0&&gt===0);je(K,gt,2.3,.62,K===0&&gt===0,It)}}const Tt=(j,K,gt)=>{qs(fe,Ht,j,K,gt),Ye(j,.44,K,.52,.88,.52)},ee=(j,K,gt)=>{Fg(fe,Ht,j,K,c,gt)},he=(j,K,gt)=>{Ng(fe,Ht,j,K,gt),Ye(j,.34,K,.58,.68,.48)},Me=(j,K,gt)=>{vi(fe,Ht,j,K,gt)},Ue=(j,K,gt,It=2)=>{Sl(fe,Ht,j,K,gt,It),Ye(j,.66,K,.56,1.32,.72)},ve=(j,K,gt)=>{ph(fe,Ht,j,K,gt),Ye(j,.74,K,.42,1.48,.42)},Ge=(j,K,gt)=>{Os(fe,Ht,j,K,gt),Ye(j,.45,K,1.42,.9,.82)};if(n==="yellow_office"){for(let j=-19.2;j<=19.21;j+=2.4){const K=new Pt(ne,.016,.03);Ht(Jt,K,0,c-.009,j);const gt=new Pt(.03,.016,ne);Ht(Jt,gt,j,c-.009,0)}for(const[j,K]of[[-3.6,-3.6],[3.6,3.6]]){const gt=Y(.6,.032,.6,.005);Ht(Jt,gt,j,c-.018,K),Ct(Jt,j,c-.034,K,.48,.018,.48,{solid:!1,worldUv:!1});const It=Y(.38,.02,.38,.004);Ht(Jt,It,j,c-.042,K);const Vt=Y(.2,.02,.2,.004);Ht(Jt,Vt,j,c-.05,K)}for(const[j,K]of[[-3.6,3.6],[3.6,-3.6]]){const gt=new dt(.032,.036,.014,10);Ht(U,gt,j,c-.008,K);const It=new dt(.012,.024,.055,8);Ht(z,It,j,c-.035,K)}if(X==="OPEN_ATRIUM"){const j=this.lib.createLightShaftMat("#fff5c4",.042);y.push(j);const K=new ze(this.fluoHazeGeo,j);K.position.set(a,c*.5,r),K.userData.noAo=!0,f.add(K)}if(t===0&&e===0){Tt(-2.35,-1.95,.62),lt(1.75,-3.75,!0),ee(-4.2,-9.8,.14),a0(fe,Ht,-2.1,-6.9,c,.08);for(const[K,gt,It]of[[-2.05,-6.82,.045],[-2.22,-6.98,.032],[-1.94,-6.92,.028]]){const Vt=new Pt(It,.008,It*1.3);Vt.rotateY(K*5),Ht(Jt,Vt,K,.005,gt)}Ui(fe,Ht,0,-19.8,c,0),r0(fe,Ht,4.72,-4.85,c),l0(fe,Ht,-.78,-.45,.03),zg(fe,Ht,[[5.8,.31,-5.24],[5.72,.14,-5.32],[5.48,.014,-5.58],[5.12,.012,-6.32],[4.62,.012,-7.08],[4.26,.04,-7.42]]),c0(fe,Ht,5.4,-7.82,5.4,c,0),c0(fe,Ht,-5.42,-5.6,5.8,c,Math.PI*.5),Me(-5.48,-4.6,Math.PI*.5),yo(fe,Ht,-4.92,-4.6,Math.PI*.5),kg(fe,Ht,-5.5,1.24,-3.68,Math.PI*.5),Bg(fe,Ht,-5.5,.42,-7.25,Math.PI*.5),Ue(3.35,-7.52,-.14,2),ve(4.22,-7.48,-.28),o0(fe,Ht,4.7,-7.35,.35),he(2.42,-7.42,.18),gh(fe,Ht,3.65,1.82,-7.91,0),vh(fe,Ht,2.74,1.18,-7.91,0),Gg(fe,Ht,8.2,1.48,-7.91,c,0),Hg(fe,Ht,5.24,1.32,-5.8,-Math.PI*.5),Ge(-4.15,-9.55,.36);const j=new ze(this.clockGeo,[this.lib.darkMetal,this.clockFaceMat,this.lib.darkMetal]);j.rotation.x=Math.PI*.5,j.position.set(a+5.8,2.02,r-5.8+.56),f.add(j)}else u()<.34&&Tt((u()-.5)*6,(u()-.5)*6,u()*Math.PI*2),u()<.28&&lt((u()-.5)*8,(u()-.5)*8,u()<.6),u()<.34&&ee((u()-.5)*10,(u()-.5)*10,u()*Math.PI),u()<.3&&a0(fe,Ht,(u()-.5)*8,(u()-.5)*8,c,u()*3),u()<.28&&he((u()-.5)*8.5,(u()-.5)*8.5,u()*3),u()<.24&&Ue((u()-.5)*8,(u()-.5)*8,u()*Math.PI*2,Math.floor(u()*4)),u()<.18&&ve((u()-.5)*7.5,(u()-.5)*7.5,u()*Math.PI*2),u()<.22&&o0(fe,Ht,(u()-.5)*8,(u()-.5)*8,u()*3),u()<.2&&Ge((u()-.5)*7,(u()-.5)*7,Math.floor(u()*4)*Math.PI*.5),u()<.38&&Ui(fe,Ht,0,-11.2,c,0),u()<.28&&r0(fe,Ht,(u()<.5?-1:1)*4.8,-4.8,c),u()<.4&&l0(fe,Ht,(u()-.5)*6,(u()-.5)*6,u()*.2)}else if(n==="poolrooms"&&(X==="SUNKEN_POOL"||k)&&(t===0&&e===0||u()<.35)){const j=new ze(this.lifeRingGeo,this.lib.lifeRingMat);j.rotation.x=Math.PI*.5;const K=t===0&&e===0?-5.2:(u()-.5)*6,gt=t===0&&e===0?-4.4:(u()-.5)*6;j.position.set(a+K,-.09,r+gt),j.userData.noAo=!0,f.add(j),S.push({mesh:j,baseY:-.09,phase:u()*Math.PI*2})}if(!q&&X!=="THRESHOLD_SANCTUARY"&&si>=1){const j=Rs(t,e,99133+Fi*211);c2(E,si,j,J||n==="poolrooms"||n==="megablock"||n==="sub_transit"||n==="mist_greenhouse")}const Ft=(j,K,gt,It,Vt=!1)=>{const Ut=m2(j);if(!Ut)return;m.push(Ut);const oe=new ze(Ut,K);oe.castShadow=gt,oe.receiveShadow=It,Vt&&(oe.userData.noAo=!0),f.add(oe)};Ft(b,o.floor,!1,!0),Ft(A,o.wall,!0,!0),Ft(T,o.wall,!1,!0),Ft(w,o.ceiling,!1,!0),Ft(L,o.ceiling,!0,!0),Ft(D,o.pillar,!0,!0),Ft(B,o.trim,!1,!0),Ft(W,o.accent,!1,!0),Ft(V,o.glass,!1,!1,!0),Ft(H,o.fixtureEmissive,!1,!1,!0),Ft(F,this.lib.darkMetal,!0,!0),Ft(U,this.lib.chromeMetal,!1,!0),Ft(z,this.lib.brassMetal,!1,!0),Ft(Q,this.lib.tactileYellowMat,!1,!0),Ft(nt,this.lib.woodPropMat,!0,!0),Ft(rt,this.lib.doorMat,!1,!0),Ft(mt,this.lib.cardboardMat,!0,!0),Ft(tt,this.lib.cautionYellowMat,!0,!0),Ft(ut,this.lib.whitePlasticMat,!0,!0),Ft(bt,this.lib.enamelCabinetMat,!0,!0),Ft(vt,this.lib.beigePlasticMat,!0,!0),Ft(Nt,this.lib.waterJugMat,!1,!0,!0),Ft(ie,this.lib.crtGlassMat,!1,!0),Ft(Gt,this.lib.fireRedMat,!0,!0),Ft(me,this.lib.paperMat,!1,!0),Ft(wt,this.lib.manilaMat,!0,!0),Ft(Mt,this.lib.fluoTubeOffMat,!0,!0),Ft(O,this.lib.blindSlatMat,!0,!0),Ft(Jt,this.lib.blindSlatMat,!1,!0),Ft(Et,this.lib.rubberMat,!0,!0),Ft($t,this.lib.bulletinBoardMat,!1,!0),Ft(Lt,this.lib.breakerPanelMat,!0,!0),Ft(re,this.lib.ribbedMatFloorMat,!1,!0),Ft(zt,this.lib.redExitBoxMat,!1,!1,!0),Ft(N,this.lib.smokedDomeMat,!1,!0),Ft(R,this.lib.ledGreenMat,!1,!1,!0),Ft(ot,this.lib.brassFloorBoxMat,!1,!0),Ft(ft,this.lib.vendingMat,!0,!0,!0),Ft(St,this.lib.shutterMat,!0,!0),Ft(pt,this.lib.elevatorBrassMat,!1,!0),Ft(te,this.lib.mallNeonMat,!1,!1,!0),Ft(Bt,this.lib.foliageMat,!0,!0),Ft(Wt,this.lib.ballastMat,!1,!0),Ft(de,this.lib.hotelDoorMat,!1,!0),Ft(At,this.lib.hazardStripeMat,!1,!0),Ft(Qt,this.lib.xrayViewerMat,!1,!1,!0),Ft(le,this.lib.fidsBoardMat,!1,!1,!0),Ft(ce,this.lib.suburbGrassMat,!1,!0),Ft(jt,this.lib.warmWindowMat,!1,!1,!0),Ft(_e,this.lib.roofShingleMat,!0,!0),Ft(ue,this.lib.chalkboardMat,!1,!0),Ft(Ee,this.lib.supermarketShelfMat,!0,!0),Ft($,this.lib.aisleSignMat,!1,!1,!0),Ft(kt,this.lib.bookshelfMat,!0,!0),Ft(ht,this.lib.bankerLampMat,!1,!1,!0),Ft(_t,this.lib.playTubeBlueMat,!0,!0),Ft(qt,this.lib.playTubeYellowMat,!0,!0),Ft(Yt,this.lib.arcadeScreenMat,!1,!1,!0),Ft(pe,this.lib.terracottaMat,!0,!0),Ft(He,this.lib.wetPuddleMat,!1,!0,!0),Ft(Qe,this.lib.ceilingStainMat,!1,!0,!0),Ft(Ce,this.lib.contactShadowMat,!1,!1,!0);const Ne=[],tn=[];for(const j of f.children)j.userData?.noAo&&tn.push(j),j.isMesh&&j.castShadow&&Ne.push(j);return{key:Ls(t,e),cx:t,cz:e,biomeId:n,group:f,colliders:d,waterZones:v,thresholds:x,fixtures:g,waterDrips:p,floaters:S,beacons:_,shadowCasters:Ne,noAoObjects:tn,disposableGeos:m,disposableMats:y,disposableTexs:M}}disposeChunk(t){for(const e of t.disposableGeos)e.dispose();for(const e of t.disposableMats)e.dispose();for(const e of t.disposableTexs)e.dispose()}warmBiomeMaterials(t){this.lib.biomes[t]}}const v2={uniforms:{tDiffuse:{value:null},uTime:{value:0},uBodycam:{value:1},uChroma:{value:.0014},uGlitch:{value:0},uFlash:{value:0},uVignette:{value:.3},uShadowTint:{value:new G(.955,.985,.995)},uMidTint:{value:new G(1.015,1.005,.985)},uSaturation:{value:.92},uContrast:{value:.42},uHalation:{value:.14}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uBodycam;
    uniform float uChroma;
    uniform float uGlitch;
    uniform float uFlash;
    uniform float uVignette;
    uniform vec3 uShadowTint;
    uniform vec3 uMidTint;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uHalation;
    varying vec2 vUv;

    float rand2(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    vec3 rgb2yiq(vec3 c) {
      return vec3(
        dot(c, vec3(0.299, 0.587, 0.114)),
        dot(c, vec3(0.595716, -0.274453, -0.321263)),
        dot(c, vec3(0.211456, -0.522591, 0.311135))
      );
    }

    vec3 yiq2rgb(vec3 y) {
      return vec3(
        dot(y, vec3(1.0, 0.9563, 0.6210)),
        dot(y, vec3(1.0, -0.2721, -0.6474)),
        dot(y, vec3(1.0, -1.1070, 1.7046))
      );
    }

    void main() {
      vec2 uv = vUv;

      // Authentic 1998 Wide-Angle Camcorder Glass Barrel Distortion (breaks up CG ruler-straight vertical edges!)
      if (uBodycam > 0.5) {
        vec2 cc = uv - 0.5;
        float r2 = dot(cc, cc);
        uv = 0.5 + cc * (0.952 + r2 * 0.084);
      }

      // Subtle tape tracking shimmer only during quiet level-threshold transitions
      if (uGlitch > 0.01) {
        float band = floor(uv.y * 42.0);
        float n = rand2(vec2(band, floor(uTime * 18.0)));
        if (n > 1.0 - uGlitch * 0.28) {
          uv.x += (n - 0.5) * 0.036 * uGlitch;
        }
      }

      uv = clamp(uv, 0.002, 0.998);

      // Physical radial lens chromatic aberration (delicate real-glass corner dispersion)
      vec2 dir = uv - 0.5;
      float r2 = dot(dir, dir);
      float ca = (uChroma * (0.40 + r2 * 3.1)) + uGlitch * 0.007;
      float r = texture2D(tDiffuse, clamp(uv + dir * ca, 0.001, 0.999)).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, clamp(uv - dir * ca, 0.001, 0.999)).b;
      vec3 col = vec3(r, g, b);

      // AUTHENTIC 1998 MINIDV / HI8 CAMCORDER SIGNAL PIPELINE (Unrecord / Kane Pixels live-footage signature!)
      // Combines slight optical glass softness + analog horizontal luminance edge-ringing + 4:2:0 horizontal chroma smear!
      if (uBodycam > 0.5) {
        float pxX = 0.0011 + r2 * 0.0022;
        float cSpan = 0.0034;
        vec3 cL1 = texture2D(tDiffuse, clamp(uv - vec2(pxX, 0.0), 0.001, 0.999)).rgb;
        vec3 cR1 = texture2D(tDiffuse, clamp(uv + vec2(pxX, 0.0), 0.001, 0.999)).rgb;
        vec3 cU1 = texture2D(tDiffuse, clamp(uv + vec2(0.0, 0.0014), 0.001, 0.999)).rgb;
        vec3 cD1 = texture2D(tDiffuse, clamp(uv - vec2(0.0, 0.0014), 0.001, 0.999)).rgb;
        vec3 cLC = texture2D(tDiffuse, clamp(uv - vec2(cSpan, 0.0), 0.001, 0.999)).rgb;
        vec3 cRC = texture2D(tDiffuse, clamp(uv + vec2(cSpan, 0.0), 0.001, 0.999)).rgb;

        vec3 yC = rgb2yiq(col);
        vec3 yL1 = rgb2yiq(cL1);
        vec3 yR1 = rgb2yiq(cR1);
        vec3 yU1 = rgb2yiq(cU1);
        vec3 yD1 = rgb2yiq(cD1);
        vec3 yLC = rgb2yiq(cLC);
        vec3 yRC = rgb2yiq(cRC);

        // Slight vertical/peripheral optical lens softness
        float softY = yC.x * 0.56 + (yL1.x + yR1.x + yU1.x + yD1.x) * 0.11;
        // Authentic camcorder horizontal DSP luminance edge-ringing (breaks up synthetic anti-aliased CG edges!)
        float avgHoriz = (yLC.x + yRC.x) * 0.5;
        float sharpRing = clamp((yC.x - avgHoriz) * 0.42, -0.075, 0.075);
        float Y = clamp(mix(yC.x, softY, smoothstep(0.04, 0.38, r2)) + sharpRing, 0.0, 1.0);

        // True analog 4:2:0 horizontal chroma subsampling bleed (color trails softly past luma edges!)
        vec2 IQ = yC.yz * 0.34 + (yL1.yz + yR1.yz) * 0.18 + (yLC.yz + yRC.yz) * 0.15;
        col = clamp(yiq2rgb(vec3(Y, IQ)), 0.0, 1.0);
      }

      // Warm optical lens halation + optical glass veiling glare strictly off true high-intensity light sources!
      vec3 hTap = (
        texture2D(tDiffuse, clamp(uv + vec2(0.006, 0.004), 0.001, 0.999)).rgb +
        texture2D(tDiffuse, clamp(uv - vec2(0.006, 0.004), 0.001, 0.999)).rgb +
        texture2D(tDiffuse, clamp(uv + vec2(-0.006, 0.004), 0.001, 0.999)).rgb +
        texture2D(tDiffuse, clamp(uv + vec2(0.006, -0.004), 0.001, 0.999)).rgb
      ) * 0.25;
      float hLum = dot(hTap, vec3(0.299, 0.587, 0.114));
      col += hTap * smoothstep(0.82, 1.0, hLum) * uHalation;

      // Wide delicate real-glass veiling-glare mist strictly off blown-out bulbs & skylights (NEVER washes out bright floors!)
      vec3 veil = (
        texture2D(tDiffuse, clamp(uv + vec2(0.024, 0.018), 0.001, 0.999)).rgb +
        texture2D(tDiffuse, clamp(uv - vec2(0.024, 0.018), 0.001, 0.999)).rgb +
        texture2D(tDiffuse, clamp(uv + vec2(-0.024, 0.018), 0.001, 0.999)).rgb +
        texture2D(tDiffuse, clamp(uv + vec2(0.024, -0.018), 0.001, 0.999)).rgb
      ) * 0.25;
      float vGlareLum = dot(veil, vec3(0.299, 0.587, 0.114));
      col += veil * smoothstep(0.88, 1.0, vGlareLum) * 0.07;

      if (uBodycam > 0.5) {
        // Subtle 1998 CCD vertical highlight smear + delicate horizontal dusty-glass lens streak off blown-out bulbs!
        vec3 vSmear = (
          texture2D(tDiffuse, clamp(uv + vec2(0.0, 0.028), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv - vec2(0.0, 0.028), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(0.0, 0.065), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv - vec2(0.0, 0.065), 0.001, 0.999)).rgb
        ) * 0.25;
        float vLum = dot(vSmear, vec3(0.299, 0.587, 0.114));
        col += vec3(1.0, 0.98, 0.92) * smoothstep(0.88, 1.0, vLum) * 0.055;

        vec3 hStreak = (
          texture2D(tDiffuse, clamp(uv + vec2(0.022, 0.0), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv - vec2(0.022, 0.0), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(0.052, 0.0), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv - vec2(0.052, 0.0), 0.001, 0.999)).rgb
        ) * 0.25;
        float hStrLum = dot(hStreak, vec3(0.299, 0.587, 0.114));
        col += hStreak * smoothstep(0.90, 1.0, hStrLum) * 0.065;
      }

      // Photographic Filmic S-Curve Contrast Toe & Per-Level Distinct Documentary Film Stock Grading!
      vec3 c0 = clamp(col, 0.0, 1.0);
      vec3 curved = c0 * c0 * (3.0 - 2.0 * c0);
      col = mix(c0, curved, uContrast);
      // Deep photographic shadow toe (crushes synthetic washed-out mid-black CG shadows into authentic optical depth!)
      col = max(vec3(0.0), col - vec3(0.010)) * 1.015;
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      // Per-level saturation & highlight rolloff (stark brutalist desaturation vs vivid dreamcore / blazing sunset!)
      float highlightDesat = smoothstep(0.80, 1.0, lum) * 0.22;
      col = mix(vec3(lum), col, max(0.35, uSaturation * (1.0 - highlightDesat)));
      // Per-level photographic split-tone (subtle in 35mm mode, rich authentic film-stock mood in 1998 mode!)
      float tintMix = uBodycam > 0.5 ? 1.0 : 0.65;
      vec3 splitTint = mix(uShadowTint, uMidTint, smoothstep(0.06, 0.68, lum));
      col *= mix(vec3(1.0), splitTint, tintMix);

      // Realistic Dynamic Per-Frame High-ISO CCD Sensor Noise (luminance + subtle shadow chroma grain!)
      float tSeed = fract(uTime * 23.976);
      float gL = rand2(uv * vec2(720.0, 405.0) + tSeed) - 0.5;
      float gC = rand2(uv * vec2(320.0, 180.0) + tSeed * 1.73) - 0.5;
      float isoMask = mix(1.85, 0.22, smoothstep(0.03, 0.72, lum));
      vec3 noiseVec = vec3(gL + gC * 0.22, gL - gC * 0.10, gL - gC * 0.26);
      col += noiseVec * (uBodycam > 0.5 ? 0.032 : 0.010) * isoMask + vec3(gL) * uGlitch * 0.11;

      // High-voltage Xenon camera strobe exposure wash
      col += vec3(0.95, 0.98, 1.0) * uFlash * 0.62;

      // Real camcorder glass-hood corner vignette (strictly lo < hi!)
      float dist = length(dir * vec2(1.16, 1.0));
      float vig = 1.0 - smoothstep(0.22, 0.94, dist);
      col *= mix(1.0 - (uBodycam > 0.5 ? uVignette + 0.08 : uVignette) - uGlitch * 0.14, 1.0, vig);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},Sn=.36,uo=1.66,h0=1.02,pa=1.82,u0=1.18,x2=20.5,Ai=3,S2=["N","NE","E","SE","S","SW","W","NW"];class _2{constructor(t,e,n){this.canvas=t,this.sound=e,this.callbacks=n,this.renderer=new fg({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.toneMapping=Cl,this.renderer.toneMappingExposure=.94,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_0,this.scene=new yc,this.scene.background=this.curFogColor.clone(),this.scene.fog=new Ol(this.curFogColor.getHex(),this.curFogDensity);const i=new vl(this.renderer),o=i.fromScene(this.buildLiminalReflectionStudio(),.03).texture;this.scene.environment=o,this.scene.environmentIntensity=.46,i.dispose(),this.camera=new Cn(72,window.innerWidth/Math.max(1,window.innerHeight),.1,280),this.scene.add(this.camera),this.hemiLight=new Mf(De.yellow_office.ambientSky,De.yellow_office.ambientGround,De.yellow_office.ambientIntensity),this.scene.add(this.hemiLight),this.sunLight=new Af("#fffaf0",1.35),this.sunLight.position.set(11,25,9),this.sunLight.castShadow=!0,this.sunLight.shadow.autoUpdate=!1,this.sunLight.shadow.needsUpdate=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=76,this.sunLight.shadow.camera.left=-34,this.sunLight.shadow.camera.right=34,this.sunLight.shadow.camera.top=34,this.sunLight.shadow.camera.bottom=-34,this.sunLight.shadow.bias=-35e-5,this.sunLight.shadow.normalBias=.025,this.sunLight.shadow.radius=3.2,this.scene.add(this.sunTarget),this.sunLight.target=this.sunTarget,this.scene.add(this.sunLight);for(let r=0;r<8;r++){const l=new Tf("#fff5cc",0,32,1.45);l.position.set(0,3.2,0),this.scene.add(l),this.pooledLights.push(l)}this.flashlight=new bf("#ffecd1",2.4,30,Math.PI*.29,.74,1.45),this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(1024,1024),this.flashlight.shadow.camera.near=.35,this.flashlight.shadow.camera.far=28,this.flashlight.shadow.bias=-45e-5,this.flashlight.shadow.normalBias=.022,this.flashlight.shadow.radius=2.8,this.flashlightTarget=new Ke,this.flashlightTarget.position.set(0,-.05,-12),this.camera.add(this.flashlight),this.camera.add(this.flashlightTarget),this.flashlight.position.set(.18,-.05,-.04),this.flashlight.target=this.flashlightTarget,this.lib=Dg(this.renderer.capabilities.getMaxAnisotropy()),this.builder=new g2(this.lib),this.buildAtmosphericDustMotes(),this.composer=new vg(this.renderer),this.composer.addPass(new xg(this.scene,this.camera)),this.gtaoPass=new zn(this.scene,this.camera,window.innerWidth,window.innerHeight),this.gtaoPass.output=zn.OUTPUT.Default,this.gtaoPass.blendIntensity=1,this.gtaoPass.updateGtaoMaterial({radius:.86,distanceExponent:1.5,thickness:1.25,scale:1.24,samples:12,distanceFallOff:1}),this.gtaoPass.updatePdMaterial({lumaPhi:8,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:8});const a=this.gtaoPass.setSize.bind(this.gtaoPass);this.gtaoPass.setSize=(r,l)=>{a(Math.max(1,Math.floor(r*.65)),Math.max(1,Math.floor(l*.65)))},this.gtaoPass.overrideVisibility=()=>{this.dustPoints&&(this.dustPoints.visible=!1);for(let r=0;r<this.cachedNoAoObjects.length;r++)this.cachedNoAoObjects[r].visible=!1},this.gtaoPass.restoreVisibility=()=>{this.dustPoints&&(this.dustPoints.visible=!0);for(let r=0;r<this.cachedNoAoObjects.length;r++)this.cachedNoAoObjects[r].visible=!0},this.composer.addPass(this.gtaoPass),this.bloomPass=new Xs(new Z(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.32,.68,1.08),this.composer.addPass(this.bloomPass),this.composer.addPass(new Tg),this.gradePass=new fh(v2),this.composer.addPass(this.gradePass),this.composer.setSize(window.innerWidth,window.innerHeight)}renderer;scene;camera;composer;gtaoPass;bloomPass;gradePass;lib;builder;hemiLight;sunLight;sunTarget=new Ke;flashlight;flashlightTarget;pooledLights=[];autoExposure=.94;dustPoints;dustMat;phase="TITLE";save=Ih();startBiome="yellow_office";cameraFilter="bodycam";minimalHud=!1;isLoading=!1;loadToken=0;hasActiveRun=!1;autoSaveAccum=0;savedAreasBaseline=0;lastEndingFrame=null;endingElapsedSec=0;chunks=new Map;pendingChunks=[];cachedNoAoObjects=[];lastSunSnapX=NaN;lastSunSnapZ=NaN;lastSunBiome=null;sunShadowDirty=!0;_fwd=new G;_right=new G;_wish=new G;_nearbyColliders=[];_lightCands=[];pos=new G(0,.06,2.2);vel=new G(0,0,0);yaw=0;pitch=-.02;eyeH=uo;grounded=!0;coyoteTimer=0;jumpBufferTimer=0;wading=!1;crouching=!1;headRoll=0;mantle={active:!1,t:0,dur:.18,start:new G,end:new G};flashlightOn=!0;curBiomeId="yellow_office";curChunkX=0;curChunkZ=0;walkedDistM=0;visitedChunks=new Set(["0,0"]);biomesVisited=new Set(["yellow_office"]);elapsedRunSec=0;elapsedTotal=0;footstepAccum=0;bobPhase=0;transitionGlitch=0;thresholdCooldown=0;bannerTitle="";bannerSub="";bannerTimer=0;hintText="";hintTimer=0;curFogColor=new Dt(De.yellow_office.fogColor);curSkyColor=new Dt(De.yellow_office.ambientSky);curGroundColor=new Dt(De.yellow_office.ambientGround);targetFogColor=new Dt(De.yellow_office.fogColor);targetSkyColor=new Dt(De.yellow_office.ambientSky);targetGroundColor=new Dt(De.yellow_office.ambientGround);curFogDensity=De.yellow_office.fogDensity;keys=new Set;pointerLocked=!1;pointerLockFailed=!1;hudEmitAccum=0;postFxFailed=!1;buildLiminalReflectionStudio(){const t=new yc;t.background=new Dt("#13161b");const e=new ze(new Pt(24,12,24),new Vn({color:"#1b1e24",side:bn}));t.add(e);const n=new ze(new fn(24,24),new Vn({color:"#1e2022"}));n.rotation.x=-Math.PI*.5,n.position.y=-5.8,t.add(n);const i=new ze(new fn(6.5,6.5),new Vn({color:new Dt(2.4,2.38,2.32)}));i.rotation.x=Math.PI*.5,i.position.set(0,5.8,0),t.add(i);const o=new Vn({color:new Dt(2.05,2.08,2.02)});for(const l of[-6.8,6.8]){const c=new ze(new fn(1.1,18),o);c.rotation.x=Math.PI*.5,c.position.set(l,5.6,0),t.add(c)}const a=new Vn({color:new Dt(.82,.78,.72)});for(const l of[-11.5,11.5]){const c=new ze(new fn(14,3.2),a);c.position.set(0,1.4,l),l>0&&(c.rotation.y=Math.PI),t.add(c)}const r=new Vn({color:new Dt(.68,.74,.8)});for(const l of[-11.5,11.5]){const c=new ze(new fn(14,3),r);c.position.set(l,1.6,0),c.rotation.y=l>0?-Math.PI*.5:Math.PI*.5,t.add(c)}return t}syncBiomeLightingRig(t,e,n){const i=Math.round(e/2)*2,o=Math.round(n/2)*2;if(!(i!==this.lastSunSnapX||o!==this.lastSunSnapZ||t!==this.lastSunBiome||this.sunShadowDirty))return;this.lastSunSnapX=i,this.lastSunSnapZ=o,this.lastSunBiome=t,this.sunShadowDirty=!1,this.sunTarget.position.set(i,0,o);const r=t==="poolrooms"||t==="empty_hospital"||t==="empty_airport"||t==="dead_mall"||t==="empty_school"||t==="empty_supermarket"||t==="mist_greenhouse";this.scene.environmentIntensity=t==="poolrooms"?.34:t==="dead_mall"||t==="empty_supermarket"?.42:r?.54:t==="liminal_suburb"?.48:.34,t==="empty_school"?(this.sunLight.color.set("#ff8840"),this.sunLight.intensity=2.05,this.sunLight.position.set(i-28,9.5,o+9)):t==="poolrooms"?(this.sunLight.color.set("#eefcfd"),this.sunLight.intensity=.92,this.sunLight.position.set(i+16,22,o+12)):t==="mist_greenhouse"?(this.sunLight.color.set("#7ee0d2"),this.sunLight.intensity=.96,this.sunLight.position.set(i+16,21,o-15)):t==="liminal_suburb"?(this.sunLight.color.set("#8f7ee0"),this.sunLight.intensity=.72,this.sunLight.position.set(i+18,17,o+14)):t==="grand_hotel"?(this.sunLight.color.set("#ffbe78"),this.sunLight.intensity=.84,this.sunLight.position.set(i-7,20,o+5)):t==="infinite_library"?(this.sunLight.color.set("#ffce7c"),this.sunLight.intensity=.78,this.sunLight.position.set(i+6,22,o-6)):t==="sub_transit"?(this.sunLight.color.set("#7ca6de"),this.sunLight.intensity=.82,this.sunLight.position.set(i-11,20,o-9)):t==="parking_garage"?(this.sunLight.color.set("#c4ffd4"),this.sunLight.intensity=.86,this.sunLight.position.set(i+8,18,o-7)):t==="empty_hospital"?(this.sunLight.color.set("#ccfefa"),this.sunLight.intensity=.96,this.sunLight.position.set(i+4,24,o+5)):t==="empty_supermarket"?(this.sunLight.color.set("#ffffff"),this.sunLight.intensity=1.18,this.sunLight.position.set(i+3,26,o+3)):t==="dead_mall"?(this.sunLight.color.set("#f4e2ff"),this.sunLight.intensity=1.08,this.sunLight.position.set(i+14,24,o+10)):t==="megablock"?(this.sunLight.color.set("#d2dde8"),this.sunLight.intensity=1.44,this.sunLight.position.set(i+15,26,o-12)):t==="empty_airport"?(this.sunLight.color.set("#9ec6ff"),this.sunLight.intensity=1.16,this.sunLight.position.set(i-16,22,o+12)):t==="indoor_playplace"?(this.sunLight.color.set("#ffe4ff"),this.sunLight.intensity=1.16,this.sunLight.position.set(i+9,23,o+8)):(this.sunLight.color.set("#ffefb0"),this.sunLight.intensity=.74,this.sunLight.position.set(i+4.5,20,o+3.5)),this.sunTarget.updateMatrixWorld();for(const l of this.chunks.values()){const c=Math.abs(l.cx*ne-i)<=58&&Math.abs(l.cz*ne-o)<=58;for(let h=0;h<l.shadowCasters.length;h++)l.shadowCasters[h].castShadow=c}this.sunLight.shadow.needsUpdate=!0}buildAtmosphericDustMotes(){const e=new Float32Array(720),n=new Float32Array(240);for(let o=0;o<240;o++)e[o*3]=(Math.random()-.5)*34,e[o*3+1]=.25+Math.random()*5.4,e[o*3+2]=(Math.random()-.5)*34,n[o]=Math.random()*100;const i=new dn;i.setAttribute("position",new Rn(e,3)),i.setAttribute("aSeed",new Rn(n,1)),this.dustMat=new Ze({transparent:!0,depthWrite:!1,blending:wo,uniforms:{uTime:{value:0},uAnchorX:{value:0},uAnchorZ:{value:0},uColor:{value:new Dt("#fff5cc")},uOpacity:{value:.22},uSize:{value:1},uDriftY:{value:.05}},vertexShader:`
        attribute float aSeed;
        uniform float uTime;
        uniform float uAnchorX;
        uniform float uAnchorZ;
        uniform float uSize;
        uniform float uDriftY;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.34 + aSeed) * 0.48;
          // Distinct vertical drift per level (rising warm pool/greenhouse steam, falling cold ash/mist, or suspended dust!)
          p.y = 0.22 + mod(p.y + uTime * uDriftY + sin(uTime * 0.26 + aSeed * 1.7) * 0.24, 5.6);
          // Infinite seamless 2D wrap-around in BOTH X and Z!
          float relX = mod(p.x - uAnchorX + 17.0, 34.0) - 17.0;
          float relZ = mod(p.z - uAnchorZ + 17.0, 34.0) - 17.0;
          p.x = uAnchorX + relX;
          p.z = uAnchorZ + relZ;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float dist = max(1.0, -mv.z);
          gl_PointSize = clamp((22.0 * uSize) / dist, 1.2, 9.5);
          float edgeFade = (1.0 - smoothstep(4.0, 17.0, max(abs(relX), abs(relZ))));
          vAlpha = edgeFade * (0.45 + 0.55 * sin(uTime * 0.8 + aSeed * 2.3));
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 2.0);
          gl_FragColor = vec4(uColor, soft * vAlpha * uOpacity);
        }
      `}),this.dustPoints=new ku(i,this.dustMat),this.dustPoints.frustumCulled=!1,this.scene.add(this.dustPoints)}rebuildNoAoCache(){this.cachedNoAoObjects.length=0;for(const t of this.chunks.values())for(let e=0;e<t.noAoObjects.length;e++)this.cachedNoAoObjects.push(t.noAoObjects[e])}clearAllChunks(){for(const t of this.chunks.values())this.scene.remove(t.group),this.builder.disposeChunk(t);this.chunks.clear(),this.pendingChunks.length=0,this.cachedNoAoObjects.length=0,this.sunShadowDirty=!0}isInStreamHorizon(t,e){const n=Math.abs(t),i=Math.abs(e);return n<=2&&i<=2||n===3&&i===0||n===0&&i===3}ensureChunksAround(t,e,n,i=!0){const o=new Set,a=[];for(let l=-Ai;l<=Ai;l++)for(let c=-Ai;c<=Ai;c++){if(!this.isInStreamHorizon(c,l))continue;const h=t+c,u=e+l,f=Ls(h,u);o.add(f),this.chunks.has(f)||a.push({cx:h,cz:u,distSq:c*c+l*l})}let r=!1;for(const[l,c]of this.chunks.entries())(!o.has(l)||c.biomeId!==n)&&(this.scene.remove(c.group),this.builder.disposeChunk(c),this.chunks.delete(l),r=!0);a.sort((l,c)=>l.distSq-c.distSq),this.pendingChunks.length=0;for(const l of a)if(i&&l.distSq<=2){const c=this.builder.buildChunk(l.cx,l.cz,n);this.scene.add(c.group),this.chunks.set(c.key,c),r=!0}else this.pendingChunks.push({cx:l.cx,cz:l.cz,biomeId:n});r&&(this.rebuildNoAoCache(),this.sunShadowDirty=!0)}pumpPendingChunk(){for(;this.pendingChunks.length>0;){const t=this.pendingChunks.shift();if(t.biomeId!==this.curBiomeId)continue;const e=Ls(t.cx,t.cz);if(this.chunks.has(e))continue;const n=this.builder.buildChunk(t.cx,t.cz,t.biomeId),i=Math.abs(n.cx*ne-this.lastSunSnapX)<=58&&Math.abs(n.cz*ne-this.lastSunSnapZ)<=58;for(let o=0;o<n.shadowCasters.length;o++)n.shadowCasters[o].castShadow=i;this.scene.add(n.group),this.chunks.set(e,n),this.rebuildNoAoCache(),i&&(this.sunShadowDirty=!0);return}}waitFrame(){return new Promise(t=>requestAnimationFrame(()=>t()))}async waitForPaint(){await this.waitFrame(),await this.waitFrame()}sleepMs(t){return new Promise(e=>window.setTimeout(e,t))}emitLoading(t,e,n,i,o){const a=De[n];this.callbacks.onLoadingChange?.({visible:t,mode:e,levelCode:a.levelCode,nameEn:a.nameEn,nameJp:a.nameJp,accentColor:a.accentColor,statusText:i,progress:Math.max(0,Math.min(100,Math.round(o)))})}hasLoadedCoreAt(t,e,n){if(this.curBiomeId!==t)return!1;for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++){const a=this.chunks.get(Ls(e+o,n+i));if(!a||a.biomeId!==t)return!1}return!0}async loadWorldAsync(t,e,n,i,o,a=340){const r=++this.loadToken,l=performance.now();this.isLoading=!0,this.keys.clear();const c=i==="continue"?"前回の記録地点を頭出し中...":i==="shift"?"階層間テープを同期中...":"境界空間を読み込み中...";if(this.emitLoading(!0,i,t,c,6),await this.waitForPaint(),r!==this.loadToken||(this.emitLoading(!0,i,t,"空間マテリアルを構築中...",18),await this.waitFrame(),r!==this.loadToken))return!1;this.builder.warmBiomeMaterials(t),this.clearAllChunks(),this.curBiomeId=t,this.curChunkX=e,this.curChunkZ=n,this.applyBiomeAtmosphereImmediate(t);const h=[],u=[];for(let d=-Ai;d<=Ai;d++)for(let v=-Ai;v<=Ai;v++){if(!this.isInStreamHorizon(v,d))continue;const x={cx:e+v,cz:n+d,distSq:v*v+d*d};x.distSq<=2?h.push(x):u.push(x)}h.sort((d,v)=>d.distSq-v.distSq),u.sort((d,v)=>d.distSq-v.distSq);for(let d=0;d<h.length;d++){if(r!==this.loadToken)return!1;const v=24+(d+1)/h.length*58;if(this.emitLoading(!0,i,t,`区画を生成中 (${d+1} / ${h.length})`,v),await this.waitFrame(),r!==this.loadToken)return!1;const x=h[d],g=this.builder.buildChunk(x.cx,x.cz,t);this.scene.add(g.group),this.chunks.set(g.key,g)}this.pendingChunks.length=0;for(const d of u)this.pendingChunks.push({cx:d.cx,cz:d.cz,biomeId:t});if(this.rebuildNoAoCache(),this.sunShadowDirty=!0,this.emitLoading(!0,i,t,"映像・照明を同期中...",91),await this.waitFrame(),r!==this.loadToken)return!1;o(),this.syncBiomeLightingRig(t,this.camera.position.x,this.camera.position.z),this.syncTitlePooledLights(),this.syncBiomeDustUniforms(t),this.renderFrame(),this.emitLoading(!0,i,t,"同期完了",100);const f=performance.now()-l;return f<a?await this.sleepMs(a-f):await this.waitFrame(),r!==this.loadToken?!1:(this.isLoading=!1,this.emitLoading(!1,i,t,"",100),!0)}hasSavedSession(){return this.save.lastSession!==null}saveSessionProgress(){if(!this.hasActiveRun||this.isLoading)return;const t=Math.round(this.walkedDistM),e=Math.max(this.visitedChunks.size,this.savedAreasBaseline);t>this.save.bestWalkedM&&(this.save.bestWalkedM=t),e>this.save.bestAreas&&(this.save.bestAreas=e);const n=Array.from(this.visitedChunks);this.save.lastSession={biomeId:this.curBiomeId,posX:Number(this.pos.x.toFixed(3)),posY:Number(this.pos.y.toFixed(3)),posZ:Number(this.pos.z.toFixed(3)),yaw:Number(this.yaw.toFixed(4)),pitch:Number(this.pitch.toFixed(4)),walkedM:t,areasVisited:e,visitedChunks:n.length>500?n.slice(-500):n,biomesVisited:Array.from(this.biomesVisited),elapsedRunSec:Math.round(this.elapsedRunSec),flashlightOn:this.flashlightOn,crouching:this.crouching,savedAt:Date.now()},za(this.save)}positionTitleCameraForBiome(t){const e=this.elapsedTotal,i=(t==="poolrooms"?9.5:6)-e*1.1%16,o=Math.sin(e*.36)*2.2;this.camera.position.set(o,1.72+Math.sin(e*.8)*.06,i),this.camera.rotation.order="YXZ",this.camera.rotation.set(-.05+Math.sin(e*.3)*.03,Math.sin(e*.22)*.28,0),this.flashlight.intensity=t==="poolrooms"||t==="dead_mall"||t==="empty_supermarket"?.2:.8,this.flashlight.castShadow=!1,this.renderer.toneMappingExposure=io[t].exposure}async initTitleDemo(t){this.hasActiveRun&&(this.phase==="PLAYING"||this.phase==="PAUSED")&&this.saveSessionProgress(),this.hasActiveRun=!1,this.lastEndingFrame=null,this.endingElapsedSec=0,t&&(this.startBiome=t);const e=this.startBiome;if(this.phase="TITLE",this.pointerLocked=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.keys.clear(),this.hasLoadedCoreAt(e,0,0)){this.curChunkX=0,this.curChunkZ=0,this.applyBiomeAtmosphereImmediate(e),this.positionTitleCameraForBiome(e),this.sound.onBiomeChanged(e),this.callbacks.onPhaseChange("TITLE"),this.emitHud();return}this.callbacks.onPhaseChange("TITLE"),await this.loadWorldAsync(e,0,0,"preview",()=>{this.positionTitleCameraForBiome(e)},240)&&(this.sound.onBiomeChanged(e),this.callbacks.onPhaseChange("TITLE"),this.emitHud())}async startRun(t){if(this.isLoading)return;t&&(this.startBiome=t);const e=this.startBiome;this.sound.unlock(),this.requestPointerLock();const n=()=>{const o=e==="poolrooms"?18.2:4.2;this.pos.set(0,.06,o),this.vel.set(0,0,0),this.yaw=0,this.pitch=-.02,this.eyeH=uo,this.grounded=!0,this.crouching=!1,this.headRoll=0,this.mantle.active=!1,this.flashlightOn=!0,this.walkedDistM=0,this.visitedChunks=new Set([`${e}:0,0`]),this.savedAreasBaseline=1,this.biomesVisited=new Set([e]),this.elapsedRunSec=0,this.autoSaveAccum=0,this.transitionGlitch=0,this.thresholdCooldown=2,this.keys.clear(),this.hasActiveRun=!0,this.lastEndingFrame=null,this.endingElapsedSec=0;const a=De[e].ceilingHeight-.24;this.camera.position.set(this.pos.x,Math.min(this.pos.y+this.eyeH,a),this.pos.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch,this.yaw,0),this.camera.fov=72,this.camera.updateProjectionMatrix()};if(this.hasLoadedCoreAt(e,0,0))this.curChunkX=0,this.curChunkZ=0,this.applyBiomeAtmosphereImmediate(e),n();else if(!await this.loadWorldAsync(e,0,0,"enter",n,320))return;this.sound.onBiomeChanged(e),this.registerBiomeDiscovered(e);const i=De[e];this.showBanner(i.levelCode,"",2.6),this.showHint("",0),this.phase="PLAYING",this.saveSessionProgress(),this.callbacks.onPhaseChange("PLAYING"),this.emitHud()}async continueRun(){if(this.isLoading)return;const t=this.save.lastSession;if(!t){await this.startRun(this.startBiome);return}this.sound.unlock(),this.requestPointerLock();const e=t.biomeId,n=Math.round(t.posX/ne),i=Math.round(t.posZ/ne);this.startBiome=e;const o=()=>{const l=De[e],c=t.crouching?u0:pa,h=l.ceilingHeight-c-.14,u=Math.max(.06,Math.min(t.posY,h));this.pos.set(t.posX,u,t.posZ),this.vel.set(0,0,0),this.yaw=t.yaw,this.pitch=Math.max(-1.42,Math.min(1.42,t.pitch)),this.crouching=t.crouching,this.eyeH=t.crouching?h0:uo,this.grounded=!0,this.headRoll=0,this.mantle.active=!1,this.flashlightOn=t.flashlightOn,this.walkedDistM=t.walkedM,this.visitedChunks=new Set(t.visitedChunks.length>0?t.visitedChunks:[`${e}:${n},${i}`]),this.savedAreasBaseline=Math.max(t.areasVisited,this.visitedChunks.size),this.biomesVisited=new Set(t.biomesVisited.length>0?t.biomesVisited:[e]),this.elapsedRunSec=t.elapsedRunSec,this.autoSaveAccum=0,this.transitionGlitch=.25,this.thresholdCooldown=3.5,this.keys.clear(),this.hasActiveRun=!0,this.lastEndingFrame=null,this.endingElapsedSec=0;const f=l.ceilingHeight-.24;this.camera.position.set(this.pos.x,Math.min(this.pos.y+this.eyeH,f),this.pos.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch,this.yaw,0),this.camera.fov=72,this.camera.updateProjectionMatrix()};if(!await this.loadWorldAsync(e,n,i,"continue",o,360))return;this.sound.onBiomeChanged(e),this.sound.playRelaySync(),this.registerBiomeDiscovered(e);const r=De[e];this.showBanner(`${r.levelCode} // RESUMED`,`歩行 ${Math.round(t.walkedM)}m より再開`,2.8),this.showHint("",0),this.phase="PLAYING",this.saveSessionProgress(),this.callbacks.onPhaseChange("PLAYING"),this.emitHud()}async shiftToBiome(t){if(this.isLoading)return;this.startBiome=t;const e=()=>{const o=t==="poolrooms"?18.2:4.2;this.pos.set(0,.08,o),this.vel.set(0,0,0),this.yaw=0,this.pitch=-.02,this.crouching=!1,this.eyeH=uo,this.mantle.active=!1,this.biomesVisited.add(t),this.visitedChunks.add(`${t}:0,0`),this.thresholdCooldown=3.5,this.transitionGlitch=.45,this.hasActiveRun=!0;const a=De[t].ceilingHeight-.24;this.camera.position.set(this.pos.x,Math.min(this.pos.y+this.eyeH,a),this.pos.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch,this.yaw,0)};if(!await this.loadWorldAsync(t,0,0,"shift",e,380))return;this.registerBiomeDiscovered(t),this.sound.onBiomeChanged(t);const i=De[t];this.sound.playRelaySync(),this.showBanner(i.levelCode,"",2.8),this.phase="PLAYING",this.saveSessionProgress(),this.callbacks.onPhaseChange("PLAYING"),this.emitHud()}triggerEnding(){if(this.phase==="ENDING"||this.isLoading)return;this.lastEndingFrame=this.captureLiveSnapshot(),this.hasActiveRun=!1,this.endingElapsedSec=0,this.phase="ENDING",this.keys.clear(),this.vel.set(0,0,0),this.pointerLocked=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock?.();const t=Math.round(this.walkedDistM),e=Math.max(this.visitedChunks.size,this.savedAreasBaseline);t>this.save.bestWalkedM&&(this.save.bestWalkedM=t),e>this.save.bestAreas&&(this.save.bestAreas=e),this.save.clearCount=(this.save.clearCount||0)+1;const n=Math.max(1,Math.round(this.elapsedRunSec));(this.save.bestClearSec===null||n<this.save.bestClearSec)&&(this.save.bestClearSec=n),this.save.lastSession=null,za(this.save),this.sound.playEndingChord(),this.callbacks.onPhaseChange("ENDING"),this.emitHud()}setPaused(t){this.isLoading||this.phase!=="PLAYING"&&this.phase!=="PAUSED"||(t?(this.saveSessionProgress(),this.phase="PAUSED",this.keys.clear(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.callbacks.onPhaseChange("PAUSED"),this.emitHud()):(this.phase="PLAYING",this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud()))}toggleCameraFilter(){this.cameraFilter=this.cameraFilter==="bodycam"?"clean":"bodycam",this.emitHud()}toggleMinimalHud(){this.minimalHud=!this.minimalHud,this.emitHud()}requestPointerLock(){try{const t=this.canvas.requestPointerLock?.();t&&typeof t.catch=="function"&&t.catch(()=>{this.pointerLockFailed=!0})}catch{this.pointerLockFailed=!0}}onPointerLockChange(){this.pointerLocked=document.pointerLockElement===this.canvas,this.pointerLocked&&(this.pointerLockFailed=!1),this.emitHud()}onMouseMove(t,e){if(this.isLoading||this.phase!=="PLAYING"||!this.pointerLocked)return;const n=.002;this.yaw-=t*n,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-e*n))}onMouseDown(t){this.isLoading||this.phase!=="PLAYING"||(this.sound.unlock(),!this.pointerLocked&&!this.pointerLockFailed&&this.requestPointerLock())}onKeyDown(t,e){this.isLoading||this.phase!=="PLAYING"||(this.keys.add(t),!e&&(t==="Space"?this.jumpBufferTimer=.14:t==="KeyC"||t==="ControlLeft"?(this.crouching=!this.crouching,this.sound.playCrouchRustle(),this.emitHud()):t==="KeyF"?(this.flashlightOn=!this.flashlightOn,this.sound.playFlashlightClick(),this.emitHud()):t==="KeyH"&&this.toggleMinimalHud()))}onKeyUp(t){this.keys.delete(t)}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloomPass.setSize(Math.max(1,Math.floor(t*.5)),Math.max(1,Math.floor(e*.5)))}applyBiomeAtmosphereImmediate(t){const e=De[t];this.curFogColor.set(e.fogColor),this.targetFogColor.set(e.fogColor),this.curSkyColor.set(e.ambientSky),this.targetSkyColor.set(e.ambientSky),this.curGroundColor.set(e.ambientGround),this.targetGroundColor.set(e.ambientGround),this.curFogDensity=e.fogDensity,this.scene.background=this.curFogColor.clone(),this.scene.fog.color.copy(this.curFogColor),this.scene.fog.density=this.curFogDensity,this.hemiLight.color.copy(this.curSkyColor),this.hemiLight.groundColor.copy(this.curGroundColor),this.hemiLight.intensity=e.ambientIntensity}registerBiomeDiscovered(t){this.save.discoveredBiomes.includes(t)||(this.save.discoveredBiomes.push(t),za(this.save))}showBanner(t,e,n=3){this.bannerTitle=t,this.bannerSub=e,this.bannerTimer=n}showHint(t,e=3.5){this.hintText=t,this.hintTimer=e}collectNearbyColliders(){const t=this._nearbyColliders;t.length=0;const e=Math.round(this.pos.x/ne),n=Math.round(this.pos.z/ne);for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++){const a=this.chunks.get(Ls(e+o,n+i));if(!a)continue;const r=a.colliders;for(let l=0;l<r.length;l++)t.push(r[l])}return t}canStandUp(t){const e=this.pos.y+pa+.08;if(e>De[this.curBiomeId].ceilingHeight-.06)return!1;const n=this.pos.y+.4;for(const i of t)if(this.pos.x+Sn>i.minX&&this.pos.x-Sn<i.maxX&&this.pos.z+Sn>i.minZ&&this.pos.z-Sn<i.maxZ&&e>i.minY&&n<i.maxY)return!1;return!0}stepPlayerPhysics(t){const e=this.collectNearbyColliders();if(this.mantle.active){this.mantle.t+=t/this.mantle.dur;const w=Math.min(1,this.mantle.t),L=1-Math.pow(1-w,3);this.pos.lerpVectors(this.mantle.start,this.mantle.end,L),w>=1&&(this.mantle.active=!1,this.grounded=!0,this.vel.y=0);return}const n=this._fwd.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),i=this._right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o=this._wish.set(0,0,0);(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&o.add(n),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&o.sub(n),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&o.add(i),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&o.sub(i),o.lengthSq()>0&&o.normalize();const a=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&o.lengthSq()>0&&!this.crouching;(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&this.crouching&&this.canStandUp(e)&&(this.crouching=!1),this.wading=!1;for(const w of this.chunks.values()){for(const L of w.waterZones)if(this.pos.x>=L.minX&&this.pos.x<=L.maxX&&this.pos.z>=L.minZ&&this.pos.z<=L.maxZ&&this.pos.y<=L.surfaceY+.03&&this.pos.y>=L.surfaceY-1.2){this.wading=!0;break}if(this.wading)break}const r=this.wading?.84:1,c=(this.crouching?2.6:a?10.4:5.3)*r,h=this.grounded?12:4.8;this.vel.x+=(o.x*c-this.vel.x)*Math.min(1,h*t),this.vel.z+=(o.z*c-this.vel.z)*Math.min(1,h*t),this.vel.y-=x2*t,this.grounded?this.coyoteTimer=.14:this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t)),this.jumpBufferTimer>0&&this.coyoteTimer>0&&(this.jumpBufferTimer=0,this.coyoteTimer=0,this.grounded=!1,this.canStandUp(e)&&(this.crouching=!1),this.vel.y=5.4,this.sound.playJump(this.wading));const u=this.crouching?u0:pa,f=De[this.curBiomeId].ceilingHeight,d=.12,v=f-u-d,x=.48,g=this.pos.x,p=this.pos.z,S=(w,L)=>{if(!(Math.abs(L)<1e-6)){this.pos[w]+=L;for(const D of e){const B=this.pos.x+Sn>D.minX&&this.pos.x-Sn<D.maxX,W=this.pos.z+Sn>D.minZ&&this.pos.z-Sn<D.maxZ,V=this.pos.y+u+.08>D.minY+.02&&this.pos.y<D.maxY-.02;if(B&&W&&V){const H=D.maxY-this.pos.y,F=D.maxY+u+d<=f;if(H>0&&H<=x&&this.vel.y>=-4&&F){this.pos.y=D.maxY+.005,this.vel.y=Math.max(0,this.vel.y),this.grounded=!0;continue}if(D.mantleable&&H>x&&H<=1.45&&D.maxY+pa+d<=f&&(!this.grounded||this.keys.has("Space")||a)){this.mantle.active=!0,this.mantle.t=0,this.mantle.start.copy(this.pos),this.mantle.end.set(w==="x"?this.pos.x+Math.sign(L)*.52:this.pos.x,D.maxY+.02,w==="z"?this.pos.z+Math.sign(L)*.52:this.pos.z),this.crouching=!1,this.sound.playMantle();return}w==="x"?(this.pos.x=L>0?D.minX-Sn-.001:D.maxX+Sn+.001,this.vel.x=0):(this.pos.z=L>0?D.minZ-Sn-.001:D.maxZ+Sn+.001,this.vel.z=0)}}}};S("x",this.vel.x*t),S("z",this.vel.z*t),this.walkedDistM+=Math.hypot(this.pos.x-g,this.pos.z-p);const _=this.grounded,m=this.vel.y,y=this.pos.y,M=this.vel.y*t;this.pos.y+=M,this.grounded=!1;for(const w of e){const L=this.pos.x+Sn>w.minX&&this.pos.x-Sn<w.maxX,D=this.pos.z+Sn>w.minZ&&this.pos.z-Sn<w.maxZ;!L||!D||(M<=0&&this.pos.y<=w.maxY&&y>=w.maxY-.25?(this.pos.y=w.maxY,this.vel.y=0,this.grounded=!0):M>0&&this.pos.y+u+.08>=w.minY&&y+u<=w.minY+.14&&(this.pos.y=w.minY-u-.082,this.vel.y=0))}if(!_&&this.grounded&&m<-2.4){const w=this.wading?"water":De[this.curBiomeId].surface;this.sound.playLand(w,Math.abs(m))}this.pos.y>v&&(this.pos.y=v,this.vel.y>0&&(this.vel.y=0)),this.pos.y<-4.5&&(this.pos.y=.25,this.vel.y=0);const b=this.crouching?h0:uo;this.eyeH+=(b-this.eyeH)*Math.min(1,t*11);const A=this.keys.has("KeyA")?.016:this.keys.has("KeyD")?-.016:0;this.headRoll+=(A-this.headRoll)*Math.min(1,t*8);const T=Math.hypot(this.vel.x,this.vel.z);if(this.grounded&&T>.65){this.bobPhase+=t*(a?10.2:this.crouching?5.6:7),this.footstepAccum+=T*t;const w=a?2.25:this.crouching?1.55:1.85;if(this.footstepAccum>=w){this.footstepAccum=0;const L=this.wading?"water":De[this.curBiomeId].surface;this.sound.playFootstep(L,a,this.crouching)}}}updateInfiniteWorld(t){const e=Math.round(this.pos.x/ne),n=Math.round(this.pos.z/ne);if(e!==this.curChunkX||n!==this.curChunkZ){this.curChunkX=e,this.curChunkZ=n,this.ensureChunksAround(e,n,this.curBiomeId,!1);const u=`${this.curBiomeId}:${e},${n}`;this.visitedChunks.has(u)||this.visitedChunks.add(u),this.saveSessionProgress()}if(this.pumpPendingChunk(),this.thresholdCooldown>0)this.thresholdCooldown=Math.max(0,this.thresholdCooldown-t);else if(!this.isLoading){const u=this.chunks.get(Ls(this.curChunkX,this.curChunkZ));if(u){for(const f of u.thresholds)if(this.pos.x>=f.minX&&this.pos.x<=f.maxX&&this.pos.z>=f.minZ&&this.pos.z<=f.maxZ){f.isEnding?this.triggerEnding():this.shiftToBiome(f.targetBiome);return}}}const i=De[this.curBiomeId],o=Math.min(1,t*1.45);this.curFogColor.lerp(this.targetFogColor,o),this.curSkyColor.lerp(this.targetSkyColor,o),this.curGroundColor.lerp(this.targetGroundColor,o),this.curFogDensity+=(i.fogDensity-this.curFogDensity)*o,this.scene.background=this.curFogColor,this.scene.fog.color.copy(this.curFogColor),this.scene.fog.density=this.curFogDensity,this.hemiLight.color.copy(this.curSkyColor),this.hemiLight.groundColor.copy(this.curGroundColor),this.hemiLight.intensity=i.ambientIntensity,this.syncBiomeLightingRig(this.curBiomeId,this.camera.position.x,this.camera.position.z);const a=this.elapsedTotal,r=Math.max(0,a-t),l=Math.cos(this.yaw),c=-Math.sin(this.yaw);for(const u of this.chunks.values()){for(const f of u.waterDrips){const d=(r*f.speed+f.phase)%1,v=(a*f.speed+f.phase)%1;if(d>v){const x=f.mesh.position.x-this.camera.position.x,g=f.mesh.position.z-this.camera.position.z,p=Math.hypot(x,g);if(p<16){const S=p>.2?(x*l+g*c)/p:0;this.sound.playSpatialWaterDrip(S,p)}}if(v<.72)f.mesh.position.y=f.yTop-v/.72*.04,f.mesh.scale.setScalar(.55+v/.72*.55);else{const x=(v-.72)/.28;f.mesh.position.y=f.yTop-x*x*(f.yTop-f.yBottom),f.mesh.scale.set(.75,1.65,.75)}}for(const f of u.floaters)f.mesh.position.y=f.baseY+Math.sin(a*1.45+f.phase)*.014,f.mesh.rotation.z=Math.sin(a*.9+f.phase)*.05;for(const f of u.beacons){const d=Math.sin(a*2.2+f.phase)>.65;f.mesh.visible=d}}const h=this._lightCands;h.length=0;for(const u of this.chunks.values())for(let f=0;f<u.fixtures.length;f++){const d=u.fixtures[f];if(!d.lightPos)continue;const x=Math.sin(a*43+d.seed)*Math.sin(a*13+d.seed*2.1)>1-d.flickerChance*.22?.22:1;h.push({distSq:d.lightPos.distanceToSquared(this.camera.position),pos:d.lightPos,color:d.lightColor,dist:d.lightDist,intensity:d.baseIntensity*x})}h.sort((u,f)=>u.distSq-f.distSq);for(let u=0;u<this.pooledLights.length;u++){const f=this.pooledLights[u],d=h[u];d?(f.position.copy(d.pos),f.color.set(d.color),f.distance=d.dist,f.intensity=d.intensity):f.intensity=0}}update(t){if(this.isLoading)return;const e=Math.min(.05,Math.max(1e-4,t));if(this.elapsedTotal+=e,this.lib.updateShaders(this.elapsedTotal),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-e)),this.hintTimer>0&&(this.hintTimer=Math.max(0,this.hintTimer-e)),this.transitionGlitch>0&&(this.transitionGlitch=Math.max(0,this.transitionGlitch-e*1.6)),this.phase==="TITLE"){const n=this.elapsedTotal,o=(this.startBiome==="poolrooms"?9.5:6)-n*1.1%16,a=Math.sin(n*.36)*2.2;this.camera.position.set(a,1.72+Math.sin(n*.8)*.06,o),this.camera.rotation.order="YXZ",this.camera.rotation.set(-.05+Math.sin(n*.3)*.03,Math.sin(n*.22)*.28,0),this.pumpPendingChunk(),this.syncBiomeLightingRig(this.startBiome,this.camera.position.x,this.camera.position.z),this.flashlight.castShadow=!1,this.renderer.toneMappingExposure=io[this.startBiome].exposure,this.syncTitlePooledLights();for(const r of this.chunks.values()){for(const l of r.waterDrips){const c=(n*l.speed+l.phase)%1;if(c<.72)l.mesh.position.y=l.yTop-c/.72*.04,l.mesh.scale.setScalar(.55+c/.72*.55);else{const h=(c-.72)/.28;l.mesh.position.y=l.yTop-h*h*(l.yTop-l.yBottom),l.mesh.scale.set(.75,1.65,.75)}}for(const l of r.floaters)l.mesh.position.y=l.baseY+Math.sin(n*1.45+l.phase)*.014}this.syncBiomeDustUniforms(this.startBiome),this.sound.tickAmbience(e,this.startBiome,0,!1,{wading:!1,speedNorm:.15,crouching:!1,bodycam:this.cameraFilter==="bodycam",nearestLightDist:5.5,nearestLightPan:Math.sin(n*.4)*.35}),this.renderFrame();return}if(this.phase==="PLAYING"){if(this.elapsedRunSec+=e,this.save.totalPlaySec+=e,this.stepPlayerPhysics(e),this.updateInfiniteWorld(e),this.phase!=="PLAYING"||this.isLoading){this.renderFrame();return}const n=this.elapsedTotal,i=Math.hypot(this.vel.x,this.vel.z),o=this.grounded&&i>.65?Math.sin(this.bobPhase)*.042+Math.sin(this.bobPhase*2)*.011:Math.sin(n*1.2)*.008,a=this.grounded&&i>.65?Math.cos(this.bobPhase*.5)*.022:Math.cos(n*.8)*.005,r=Math.sin(n*1.1)*.0042+Math.sin(n*2.9)*.0014,l=Math.cos(n*.72)*.0032+Math.cos(n*2.3)*.0011,c=Math.sin(n*.9)*.0045+(this.grounded&&i>.65?Math.cos(this.bobPhase*.5)*.0085:0),h=De[this.curBiomeId].ceilingHeight-.24,u=Math.min(this.pos.y+this.eyeH+o,h);this.camera.position.set(this.pos.x+a,u,this.pos.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch+r,this.yaw+l,this.headRoll+c);const f=i>6.8?76:72;this.camera.fov+=(f-this.camera.fov)*Math.min(1,e*8),this.camera.updateProjectionMatrix();const d=this.curBiomeId==="sub_transit"||this.curBiomeId==="grand_hotel"||this.curBiomeId==="megablock"||this.curBiomeId==="parking_garage"||this.curBiomeId==="liminal_suburb"||this.curBiomeId==="infinite_library"||this.curBiomeId==="mist_greenhouse";let v=14,x=0;const g=Math.cos(this.yaw),p=-Math.sin(this.yaw);for(const b of this.pooledLights)if(b.intensity>.2){const A=b.position.distanceTo(this.camera.position);if(A<v){v=A;const T=b.position.x-this.camera.position.x,w=b.position.z-this.camera.position.z,L=Math.hypot(T,w);x=L>.35?(T*g+w*p)/L:0}}this.sound.tickAmbience(e,this.curBiomeId,0,!1,{wading:this.wading,speedNorm:Math.min(1,i/8.8),crouching:this.crouching,bodycam:this.cameraFilter==="bodycam",nearestLightDist:v,nearestLightPan:x});const S=this.curBiomeId==="poolrooms"||this.curBiomeId==="dead_mall"||this.curBiomeId==="empty_supermarket",_=d||this.curBiomeId==="yellow_office"?Math.max(0,Math.min(.24,(v-5.5)*.032)):0,m=Math.max(0,this.pitch)*.16,M=io[this.curBiomeId].exposure+_-m;this.autoExposure+=(M-this.autoExposure)*Math.min(1,e*1.85),this.renderer.toneMappingExposure=this.autoExposure,this.flashlight.intensity=this.flashlightOn?d?4.8:this.curBiomeId==="yellow_office"?3.2:S?.32:.95:0,this.flashlight.castShadow=this.flashlightOn&&(d||this.curBiomeId==="yellow_office"||this.curBiomeId==="empty_hospital"),this.syncBiomeDustUniforms(this.curBiomeId),this.autoSaveAccum+=e,this.autoSaveAccum>=4&&(this.autoSaveAccum=0,this.saveSessionProgress()),this.hudEmitAccum+=e,this.hudEmitAccum>=.08&&(this.hudEmitAccum=0,this.emitHud())}else if(this.phase==="ENDING"){this.endingElapsedSec+=e,this.flashlight.intensity=Math.max(0,this.flashlight.intensity-e*2.4),this.flashlight.castShadow=!1;const n=1.18;this.autoExposure+=(n-this.autoExposure)*Math.min(1,e*.65),this.renderer.toneMappingExposure=this.autoExposure,this.dustMat.uniforms.uTime.value=this.elapsedTotal,this.dustMat.uniforms.uAnchorX.value=this.camera.position.x,this.dustMat.uniforms.uAnchorZ.value=this.camera.position.z,this.dustMat.uniforms.uColor.value.set("#fff3cf"),this.dustMat.uniforms.uOpacity.value=.28,this.dustMat.uniforms.uSize.value=1.4,this.dustMat.uniforms.uDriftY.value=.18}this.renderFrame()}syncBiomeDustUniforms(t){const e=io[t];this.dustMat.uniforms.uTime.value=this.elapsedTotal,this.dustMat.uniforms.uAnchorX.value=this.camera.position.x,this.dustMat.uniforms.uAnchorZ.value=this.camera.position.z,this.dustMat.uniforms.uColor.value.set(e.dustColor),this.dustMat.uniforms.uOpacity.value=e.dustOpacity,this.dustMat.uniforms.uSize.value=e.dustSize,this.dustMat.uniforms.uDriftY.value=e.dustDriftY}syncTitlePooledLights(){const t=[];for(const e of this.chunks.values())for(const n of e.fixtures)n.lightPos&&t.push({distSq:n.lightPos.distanceToSquared(this.camera.position),pos:n.lightPos,color:n.lightColor,dist:n.lightDist,intensity:n.baseIntensity});t.sort((e,n)=>e.distSq-n.distSq);for(let e=0;e<this.pooledLights.length;e++){const n=this.pooledLights[e],i=t[e];i?(n.position.copy(i.pos),n.color.set(i.color),n.distance=i.dist,n.intensity=i.intensity):n.intensity=0}}renderFrame(){const t=this.phase==="TITLE"?this.startBiome:this.curBiomeId,e=io[t];if(this.bloomPass.strength=e.bloomStrength,this.gradePass.uniforms.uTime.value=this.elapsedTotal,this.gradePass.uniforms.uBodycam.value=this.cameraFilter==="bodycam"?1:0,this.gradePass.uniforms.uChroma.value=this.cameraFilter==="bodycam"?.0016:5e-4,this.gradePass.uniforms.uGlitch.value=this.transitionGlitch,this.gradePass.uniforms.uFlash.value=0,this.gradePass.uniforms.uVignette.value=this.cameraFilter==="bodycam"?e.vignette:e.vignette*.52,this.gradePass.uniforms.uShadowTint.value.set(e.shadowTint[0],e.shadowTint[1],e.shadowTint[2]),this.gradePass.uniforms.uMidTint.value.set(e.midTint[0],e.midTint[1],e.midTint[2]),this.gradePass.uniforms.uSaturation.value=e.saturation,this.gradePass.uniforms.uContrast.value=e.contrast,this.gradePass.uniforms.uHalation.value=e.halation,this.postFxFailed)this.renderer.render(this.scene,this.camera);else try{this.composer.render()}catch{this.postFxFailed=!0,this.renderer.render(this.scene,this.camera)}}captureLiveSnapshot(){if(this.phase==="ENDING"&&this.lastEndingFrame)return this.lastEndingFrame;try{this.renderFrame();const t=this.renderer.domElement;if(!t.width||!t.height)return null;const e=document.createElement("canvas");e.width=960,e.height=540;const n=e.getContext("2d");return n?(n.drawImage(t,0,0,e.width,e.height),e):null}catch{return null}}computeCompassHeading(){const t=(-this.yaw*180/Math.PI%360+360)%360;return S2[Math.round(t/45)%8]}getHudSnapshot(){const t=De[this.curBiomeId],e=Math.round(this.walkedDistM),n=Math.max(this.visitedChunks.size,this.savedAreasBaseline);return{phase:this.phase,biomeId:this.curBiomeId,biomeCode:t.levelCode,biomeNameEn:t.nameEn,biomeNameJp:t.nameJp,biomeAccent:t.accentColor,chunkX:this.curChunkX,chunkZ:this.curChunkZ,posX:Math.round(this.pos.x),posZ:Math.round(this.pos.z),heading:this.computeCompassHeading(),walkedM:e,bestWalkedM:Math.max(e,this.save.bestWalkedM),areasVisited:n,bestAreas:Math.max(n,this.save.bestAreas),speedKmh:Math.round(Math.hypot(this.vel.x,this.vel.z)*3.6),flashPct:100,flashlightOn:this.flashlightOn,crouching:this.crouching,wading:this.wading,biomesVisited:Array.from(this.biomesVisited),elapsedSec:this.elapsedRunSec,pointerLocked:this.pointerLocked,cameraFilter:this.cameraFilter,minimalHud:this.minimalHud,bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,bannerTimer:this.bannerTimer,hintText:this.hintTimer>0?this.hintText:""}}emitHud(){this.callbacks.onHudSync(this.getHudSnapshot())}}function ts(s){const t=Math.max(0,Math.floor(s)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60,o=a=>String(a).padStart(2,"0");return`${o(e)}:${o(n)}:${o(i)}`}function M2(){try{const s=window.location.protocol,t=window.location.hostname;return!/^https?:$/i.test(s)||/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(t)?null:`${window.location.origin}${window.location.pathname}`}catch{return null}}function Mh(s){return`https://x.com/intent/tweet?text=${encodeURIComponent(s)}`}function y2(s,t){const e=new Set([...s.discoveredBiomes,...t]);return`🚪 ${yn.map(i=>e.has(i)?De[i].emoji:"⬜").join("")} (${e.size}/${yn.length} 階層踏破)`}function b2(s){return s.phase==="ENDING"?{code:"TAPE END // SURFACE",titleJp:"最終階層踏破・地上帰還者",accent:"#f5e6b8"}:Math.max(s.walkedM,s.bestWalkedM)>=1e3?{code:"DRIFT // ∞",titleJp:"無終境界の永遠漂流者",accent:"#c084fc"}:s.areasVisited>=12?{code:"MAP // VOID",titleJp:"出口なき空間の踏破者",accent:"#5eead4"}:{code:`TAPE // L${String(Math.max(0,yn.indexOf(s.biomeId))).padStart(2,"0")}`,titleJp:"境界空間の静寂徘徊者",accent:s.biomeAccent}}function w2(s){const{snap:t,save:e,liveFrame:n,spoilerSafe:i=!1}=s,o=1200,a=630,r=document.createElement("canvas");r.width=o,r.height=a;const l=r.getContext("2d"),c=t.phase==="ENDING",h=b2(t),u=h.accent,d=i&&(t.biomeId==="dead_mall"||t.biomeId==="megablock"||t.biomeId==="empty_airport"||t.biomeId==="liminal_suburb"||t.biomeId==="empty_school"||t.biomeId==="empty_supermarket"||t.biomeId==="infinite_library"||t.biomeId==="indoor_playplace"||t.biomeId==="mist_greenhouse")?"LEVEL ??":t.biomeCode,v=l.createLinearGradient(0,0,o,a);v.addColorStop(0,"#07090d"),v.addColorStop(1,"#030508"),l.fillStyle=v,l.fillRect(0,0,o,a),l.fillStyle="rgba(255, 255, 255, 0.02)";for(let tt=0;tt<a;tt+=4)l.fillRect(0,tt,o,1);l.strokeStyle="rgba(148, 163, 184, 0.25)",l.lineWidth=2,l.strokeRect(12,12,o-24,a-24),l.fillStyle=u,l.fillRect(12,12,o-24,3),l.fillStyle="rgba(5, 7, 11, 0.94)",l.fillRect(14,15,o-28,42),l.fillStyle=c?"#f5e6b8":"#dc2626",l.beginPath(),l.arc(34,36,5,0,Math.PI*2),l.fill(),l.fillStyle="#e2e8f0",l.font='700 13px "IBM Plex Mono", "Noto Sans JP", monospace',l.textAlign="left",l.textBaseline="middle",l.fillText(c?`STOP ■  CAM-01 // 1998-11-04 // ${ts(t.elapsedSec)} // TAPE END`:`REC  CAM-01 // 1998-11-04 // ${ts(t.elapsedSec)} // LIMINAL DRIFT`,48,36),l.fillStyle=u,l.textAlign="right",l.fillText(c?`RETURNED TO SURFACE // ${d} CLEARED`:`AREA (${t.chunkX}, ${t.chunkZ}) // ${d}`,o-28,36);const x=28,g=74,p=724,S=440;l.fillStyle="#04060a",l.fillRect(x,g,p,S),n&&l.drawImage(n,x,g,p,S);const _=16,m=20;l.strokeStyle="rgba(241, 245, 249, 0.68)",l.lineWidth=2,l.beginPath(),l.moveTo(x+_,g+_+m),l.lineTo(x+_,g+_),l.lineTo(x+_+m,g+_),l.moveTo(x+p-_-m,g+_),l.lineTo(x+p-_,g+_),l.lineTo(x+p-_,g+_+m),l.moveTo(x+_,g+S-_-m),l.lineTo(x+_,g+S-_),l.lineTo(x+_+m,g+S-_),l.moveTo(x+p-_-m,g+S-_),l.lineTo(x+p-_,g+S-_),l.lineTo(x+p-_,g+S-_-m),l.stroke();const y=l.createLinearGradient(x,g+S-86,x,g+S);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(4,6,10,0.84)"),l.fillStyle=y,l.fillRect(x,g+S-86,p,86),l.fillStyle="#f8fafc",l.font='700 22px "IBM Plex Mono", monospace',l.textAlign="left",l.fillText(d,x+20,g+S-44,p-140);const M=t.posX>=0?`+${t.posX}`:`${t.posX}`,b=t.posZ>=0?`+${t.posZ}`:`${t.posZ}`;l.fillStyle="#cbd5e1",l.font='600 12.5px "IBM Plex Mono", monospace',l.fillText(`POS (${M}m, ${b}m) ${t.heading}  //  WALKED ${t.walkedM}M  //  ${t.cameraFilter==="bodycam"?"HI8 BODYCAM":"RAW 35MM"}`,x+20,g+S-18),l.strokeStyle="rgba(148, 163, 184, 0.36)",l.lineWidth=1.6,l.strokeRect(x,g,p,S);const A=772,T=o-A-28,w=74;l.fillStyle="rgba(11, 15, 22, 0.94)",l.strokeStyle=u,l.lineWidth=1.6,l.fillRect(A,w,T,108),l.strokeRect(A,w,T,108),l.fillStyle=u,l.font='700 11.5px "IBM Plex Mono", monospace',l.textAlign="left",l.fillText(`FOUND FOOTAGE // ${h.code}`,A+16,w+24),l.fillStyle="#f8fafc",l.font='800 23px "Shippori Mincho", "Noto Sans JP", serif',l.fillText(h.titleJp,A+16,w+58,T-32),l.fillStyle="#94a3b8",l.font='600 12px "Noto Sans JP", sans-serif',l.fillText(c?`最終記録 — ${d} 出口踏破（通算 ${Math.max(1,e.clearCount)} 回目）`:`無終徘徊ログ — ${d} 収録フレーム`,A+16,w+88,T-32);const L=new Set([...e.discoveredBiomes,...t.biomesVisited]),D=w+120;l.fillStyle="rgba(10, 14, 21, 0.9)",l.strokeStyle="rgba(148, 163, 184, 0.22)",l.lineWidth=1.2,l.fillRect(A,D,T,102),l.strokeRect(A,D,T,102),l.fillStyle="#94a3b8",l.font='700 10.5px "IBM Plex Mono", "Noto Sans JP", monospace',l.fillText(`DISCOVERED LEVELS (${L.size} / ${yn.length})`,A+12,D+15);const B=5,W=(T-24-(B-1)*5)/B,V=20;yn.forEach((tt,ut)=>{const bt=De[tt],vt=L.has(tt),Nt=ut%B,ie=Math.floor(ut/B),Gt=A+12+Nt*(W+5),me=D+26+ie*(V+5);l.fillStyle=vt?"rgba(24, 34, 48, 0.95)":"rgba(8, 11, 16, 0.7)",l.strokeStyle=vt?bt.accentColor:"rgba(71, 85, 105, 0.35)",l.lineWidth=1.2,l.fillRect(Gt,me,W,V),l.strokeRect(Gt,me,W,V),l.fillStyle=vt?bt.accentColor:"#475569",l.font='700 9.5px "IBM Plex Mono", monospace',l.textAlign="center",l.fillText(`L${String(ut).padStart(2,"0")}`,Gt+W*.5,me+V*.5+1)});const H=[{lbl:"歩行距離 / 最長",val:`${t.walkedM}m / ${Math.max(t.bestWalkedM,e.bestWalkedM)}m`,col:"#5eead4"},{lbl:"踏破区画数",val:`${t.areasVisited} AREAS`,col:"#e2e8f0"},{lbl:"現在座標",val:`(${M}, ${b}) ${t.heading}`,col:"#fde047"},{lbl:"収録時間",val:ts(t.elapsedSec),col:"#93c5fd"}],F=10,U=(T-F)/2,z=94;H.forEach((tt,ut)=>{const bt=ut%2,vt=Math.floor(ut/2),Nt=A+bt*(U+F),ie=D+112+vt*(z+F);l.fillStyle="rgba(11, 15, 22, 0.92)",l.strokeStyle="rgba(148, 163, 184, 0.22)",l.lineWidth=1.3,l.fillRect(Nt,ie,U,z),l.strokeRect(Nt,ie,U,z),l.fillStyle=tt.col,l.fillRect(Nt,ie,3,z),l.textAlign="left",l.fillStyle="#94a3b8",l.font='700 11px "Noto Sans JP", sans-serif',l.fillText(tt.lbl,Nt+12,ie+28,U-18),l.fillStyle=tt.col,l.font='700 20px "IBM Plex Mono", "Noto Sans JP", monospace',l.fillText(tt.val,Nt+12,ie+68,U-18)}),l.fillStyle="rgba(4, 6, 10, 0.96)",l.fillRect(14,a-56,o-28,42),l.strokeStyle="rgba(148, 163, 184, 0.16)",l.beginPath(),l.moveTo(14,a-56),l.lineTo(o-14,a-56),l.stroke(),l.fillStyle="#e2e8f0",l.font='700 14px "Shippori Mincho", "Noto Sans JP", serif',l.textAlign="left",l.fillText("LIMINAL DRIFT ― 第零階層・無終徘徊 ―",28,a-35),l.fillStyle=u,l.font='700 14px "IBM Plex Mono", "Noto Sans JP", monospace',l.textAlign="right",l.fillText("#LIMINALDRIFT  #バックルーム  #リミナルスペース",o-28,a-35);const Q=y2(e,t.biomesVisited),nt=M2(),rt=nt?`
${nt}`:"",mt=c?["【TAPE END // 地上帰還】『LIMINAL DRIFT』",`最終階層 ${d} の連絡階段を抜け、境界空間から帰還した。`,`踏破時間 ${ts(t.elapsedSec)} / 歩行 ${t.walkedM}m（${t.areasVisited}区画）`,Q,`#LIMINALDRIFT #リミナルスペース #バックルーム${rt}`].join(`
`):[`【第零階層 発見映像 // ${d}】『LIMINAL DRIFT』`,`歩行距離 ${t.walkedM}m（踏破 ${t.areasVisited}区画 / 座標 ${M}m, ${b}m）`,`記録：${h.titleJp}`,Q,`#LIMINALDRIFT #リミナルスペース #バックルーム${rt}`].join(`
`);return{canvas:r,dataUrl:r.toDataURL("image/png"),filename:c?`liminal-drift-ending-${t.walkedM}m.png`:`liminal-drift-${t.biomeId}-${t.walkedM}m.png`,tweetText:mt,intentUrl:Mh(mt)}}function f0(s,t){const e=document.createElement("a");e.href=s,e.download=t,document.body.appendChild(e),e.click(),document.body.removeChild(e)}async function d0(s){if(typeof navigator>"u"||!navigator.clipboard||typeof ClipboardItem>"u")return"unsupported";const t=await new Promise(e=>s.toBlob(e,"image/png"));if(!t)return"unsupported";try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{return"unsupported"}}function yh(){try{if(typeof navigator>"u"||typeof navigator.share!="function"||typeof navigator.canShare!="function")return!1;const s=new File([new Uint8Array(1)],"test.png",{type:"image/png"});return navigator.canShare({files:[s]})}catch{return!1}}async function T2(s,t,e){if(!yh())return!1;const n=await new Promise(o=>s.toBlob(o,"image/png"));if(!n)return!1;const i=new File([n],t,{type:"image/png"});try{return await navigator.share({title:"LIMINAL DRIFT ― 第零階層・無終徘徊 ―",text:e,files:[i]}),!0}catch{return!1}}const Yl=document.getElementById("webgl-canvas"),E2=document.getElementById("cam-frame"),bh=document.getElementById("lock-prompt"),wl=document.getElementById("level-banner"),A2=document.getElementById("lb-title"),C2=document.getElementById("lb-sub"),Ma=document.getElementById("action-hint"),R2=document.getElementById("hud-top"),P2=document.getElementById("hud-bottom"),L2=document.getElementById("hud-clock"),I2=document.getElementById("hud-tape-clock"),D2=document.getElementById("title-overlay"),wh=document.getElementById("btn-title-filter"),Th=document.getElementById("btn-title-mute"),U2=document.getElementById("title-record-line"),Tl=document.getElementById("btn-continue"),N2=document.getElementById("btn-continue-meta"),El=document.getElementById("btn-start"),p0=document.getElementById("btn-start-label"),m0=document.getElementById("btn-start-sub"),F2=document.getElementById("btn-title-share"),qe=document.getElementById("modal-backdrop"),O2=document.querySelector(".viewport-root"),fo=document.getElementById("loading-overlay"),B2=document.getElementById("ld-mode-tag"),k2=document.getElementById("ld-code"),H2=document.getElementById("ld-title"),G2=document.getElementById("ld-bar-fill"),z2=document.getElementById("ld-status"),V2=document.getElementById("ld-pct"),g0=document.getElementById("ending-overlay"),W2=document.getElementById("end-clear-tag"),X2=document.getElementById("end-stat-time"),q2=document.getElementById("end-stat-dist"),Y2=document.getElementById("end-stat-areas"),Z2=document.getElementById("end-stat-levels"),$2=document.getElementById("btn-end-share"),J2=document.getElementById("btn-end-title"),j2=document.getElementById("btn-end-restart"),Je=new Lh;let Lo=!1,po=!1;const ge=new _2(Yl,Je,{onPhaseChange:s=>tv(s),onHudSync:s=>nv(s),onLoadingChange:s=>K2(s)});function K2(s){if(fo.style.setProperty("--ld-acc",s.accentColor),s.visible){const t={enter:"TAPE LOAD // CH-01",shift:"TAPE SEEK // LEVEL SHIFT",continue:"TAPE RESUME // SAVED LOG",preview:"SIGNAL SYNC // ARCHIVE"};B2.textContent=t[s.mode],k2.textContent="ARCHIVE // LIMINAL SPACE",H2.textContent=s.levelCode,z2.textContent=s.statusText,V2.textContent=`${s.progress}%`,G2.style.width=`${s.progress}%`,fo.classList.add("visible"),fo.setAttribute("aria-hidden","false")}else fo.classList.remove("visible"),fo.setAttribute("aria-hidden","true")}function Js(){const s=ge.save,t=s.clearCount>0?` · 地上帰還 ${s.clearCount}回`:"";U2.textContent=`最長歩行 ${s.bestWalkedM}m · 踏破区画 ${s.bestAreas} · 発見階層 ${s.discoveredBiomes.length} / ${yn.length}${t}`;const e=ge.cameraFilter==="bodycam"?"1998 BODYCAM":"RAW 35MM";if(wh.textContent=`映像：${e}`,Th.textContent=Je.muted?"音：OFF":"音：ON",s.lastSession){const n=De[s.lastSession.biomeId];Tl.style.display="flex",N2.textContent=`${n.levelCode} · ${s.lastSession.walkedM}m · ${ts(s.lastSession.elapsedRunSec)}`,El.className="cta-secondary",p0.textContent="最初から徘徊する",m0.textContent="LEVEL 00 · NEW WALK"}else Tl.style.display="none",El.className="cta-primary",p0.textContent="徘徊を始める",m0.textContent="LEVEL 00 · ENTER LIMINAL SPACE"}function Zl(){Lo=!1,qe.classList.remove("open")}function Q2(){const s=ge.getHudSnapshot(),t=new Set([...ge.save.discoveredBiomes,...s.biomesVisited]);W2.textContent=`ARCHIVE COMPLETE // CLEAR #${Math.max(1,ge.save.clearCount)}`,X2.textContent=ts(s.elapsedSec),q2.textContent=`${s.walkedM.toLocaleString()}m`,Y2.textContent=`${s.areasVisited} 区画`,Z2.textContent=`${t.size} / ${yn.length}`}function tv(s){const t=s==="TITLE",e=s==="PLAYING",n=s==="ENDING",i=e||s==="PAUSED";D2.classList.toggle("hidden",!t),g0.classList.toggle("visible",n),g0.setAttribute("aria-hidden",n?"false":"true"),R2.style.display=i?"flex":"none",P2.style.display=i?"flex":"none",E2.style.display=i?"block":"none",e||(bh.style.display="none"),(t||n)&&(wl.classList.remove("show"),Ma.classList.remove("show")),n&&Q2(),Js(),t||e||n?Zl():s==="PAUSED"&&(Lo||ya())}function ev(s){const t=11640+Math.floor(s),e=String(Math.floor(t/3600)%12||12).padStart(2,"0"),n=String(Math.floor(t%3600/60)).padStart(2,"0"),i=String(t%60).padStart(2,"0");return`${e}:${n}:${i} AM`}function nv(s){O2.classList.toggle("minimal-hud",s.minimalHud),!(s.phase==="TITLE"||s.phase==="ENDING")&&(L2.textContent=ts(s.elapsedSec),I2.textContent=ev(s.elapsedSec),bh.style.display=s.phase==="PLAYING"&&!s.pointerLocked?"block":"none",s.bannerTimer>0&&s.bannerTitle?(A2.textContent=s.bannerTitle,C2.textContent=s.bannerSub,wl.classList.add("show")):wl.classList.remove("show"),s.hintText?(Ma.textContent=s.hintText,Ma.classList.add("show")):Ma.classList.remove("show"),Js())}function Er(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ga(s,t){const e=ge.captureLiveSnapshot(),n=ge.getHudSnapshot();Lo=!0,s&&ge.phase==="PLAYING"&&ge.setPaused(!0),Je.playFlashlightClick();const i=p=>w2({snap:n,save:ge.save,liveFrame:e,spoilerSafe:p});let o=i(po);const a=yh();qe.innerHTML=`
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <div class="modal-kicker">FOUND FOOTAGE ARCHIVE // 1200×630 PNG</div>
          <div class="modal-title">探索記録 ＆ 𝕏 投稿</div>
        </div>
        <button type="button" class="m-btn" id="btn-share-close">${t?"戻る":"閉じる [ESC]"}</button>
      </div>

      <div class="x-share-layout">
        <div class="x-img-frame">
          <img id="x-share-preview-img" src="${o.dataUrl}" alt="LIMINAL DRIFT 記録カード" />
        </div>
        <div class="x-share-panel">
          <div class="x-share-head">
            <span class="x-share-badge">𝕏 POST STUDIO // CAM-01</span>
            <label class="x-spoiler-toggle">
              <input type="checkbox" id="chk-x-spoiler" ${po?"checked":""} />
              <span>ネタバレ配慮</span>
            </label>
          </div>
          <textarea id="x-tweet-textarea" class="x-tweet-preview" rows="4" spellcheck="false" aria-label="X投稿文プレビュー">${Er(o.tweetText)}</textarea>
          <div class="x-share-actions">
            <a
              id="btn-x-post"
              class="m-btn x-post-btn"
              href="${Er(o.intentUrl)}"
              data-x-intent-url="${Er(o.intentUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >𝕏 でポストする</a>
            <button type="button" class="m-btn x-sub-btn" id="btn-x-copy-img">画像をコピー</button>
            <button type="button" class="m-btn x-sub-btn" id="btn-x-save-img">画像を保存 (.png)</button>
            <button type="button" class="m-btn x-sub-btn" id="btn-x-copy-text">文章コピー</button>
            ${a?'<button type="button" class="m-btn x-sub-btn" id="btn-x-native">端末から共有</button>':""}
          </div>
          <div class="x-share-status" id="x-share-status">
            「画像をコピー」後、開いたX投稿欄で Ctrl+V 貼付すると1200×630の記録カード付きで投稿できます。
          </div>
        </div>
      </div>
    </div>
  `;const r=qe.querySelector("#x-share-preview-img"),l=qe.querySelector("#x-tweet-textarea"),c=qe.querySelector("#btn-x-post"),h=qe.querySelector("#chk-x-spoiler"),u=qe.querySelector("#x-share-status"),f=qe.querySelector("#btn-x-copy-img"),d=qe.querySelector("#btn-x-save-img"),v=qe.querySelector("#btn-x-copy-text"),x=qe.querySelector("#btn-x-native"),g=()=>{if(!l||!c)return;const p=Mh(l.value);c.href=p,c.dataset.xIntentUrl=p};l?.addEventListener("input",g),h?.addEventListener("change",()=>{po=!!h.checked,o=i(po),r&&(r.src=o.dataUrl),l&&(l.value=o.tweetText),g(),u&&(u.textContent=po?"ネタバレ配慮ON：深層階層名を伏せた記録カードに更新しました。":"通常表示に戻しました。")}),c?.addEventListener("click",()=>{g(),d0(o.canvas).then(p=>{u&&(u.textContent=p==="copied"?"X投稿画面を開きました。記録カードPNGをコピー済みなので Ctrl+V で貼付できます！":"X投稿画面を開きました。「画像を保存 (.png)」から添付して投稿できます。")})}),f?.addEventListener("click",async()=>{await d0(o.canvas)==="copied"?(f.textContent="画像コピー済！",u&&(u.textContent="1200×630 PNGをコピーしました。X投稿欄で Ctrl+V 貼付できます。")):(f0(o.dataUrl,o.filename),f.textContent="PNG保存済"),window.setTimeout(()=>{f.isConnected&&(f.textContent="画像をコピー")},2e3)}),d?.addEventListener("click",()=>{f0(o.dataUrl,o.filename),d.textContent="保存完了！",u&&(u.textContent=`${o.filename} を保存しました。`),window.setTimeout(()=>{d.isConnected&&(d.textContent="画像を保存 (.png)")},2e3)}),v?.addEventListener("click",()=>{const p=l?l.value:o.tweetText;navigator.clipboard?.writeText(p).catch(()=>{}),v.textContent="文章コピー済！",u&&(u.textContent="X投稿テキストをクリップボードにコピーしました。"),window.setTimeout(()=>{v.isConnected&&(v.textContent="文章コピー")},2e3)}),x?.addEventListener("click",async()=>{const p=l?l.value:o.tweetText;await T2(o.canvas,o.filename,p)}),qe.querySelector("#btn-share-close")?.addEventListener("click",()=>{t?(Lo=!1,t()):(Zl(),ge.phase==="PAUSED"&&ge.setPaused(!1))}),qe.classList.add("open")}function ya(){const s=ge.getHudSnapshot();qe.innerHTML=`
    <div class="modal-card compact">
      <div class="modal-head">
        <div>
          <div class="modal-kicker">${s.biomeCode} // AREA (${s.chunkX}, ${s.chunkZ}) · WALKED ${s.walkedM}m · 踏破 ${s.areasVisited}区画 · 自動記録済</div>
          <div class="modal-title">PAUSED — ${s.biomeCode}</div>
        </div>
      </div>
      <div class="pause-controls-hint">
        WASD 移動 / SHIFT 早歩き / SPACE 跳躍 / C しゃがみ / F カメラライト (${s.flashlightOn?"ON":"OFF"}) / V 𝕏投稿 / H OSD非表示
      </div>
      <div class="modal-footer">
        <button type="button" class="m-btn" id="btn-p-title">タイトルへ</button>
        <button type="button" class="m-btn" id="btn-p-filter">映像 (${ge.cameraFilter==="bodycam"?"1998 CAM":"35MM"})</button>
        <button type="button" class="m-btn" id="btn-p-mute">音 (${Je.muted?"OFF":"ON"})</button>
        <button type="button" class="m-btn" id="btn-p-share">𝕏 投稿 [V]</button>
        <button type="button" class="m-btn primary" id="btn-p-resume">徘徊を再開</button>
      </div>
    </div>
  `,qe.querySelector("#btn-p-resume")?.addEventListener("click",()=>ge.setPaused(!1)),qe.querySelector("#btn-p-filter")?.addEventListener("click",()=>{ge.toggleCameraFilter(),ya()}),qe.querySelector("#btn-p-mute")?.addEventListener("click",()=>{Je.unlock(),Je.setMuted(!Je.muted),Js(),ya()}),qe.querySelector("#btn-p-share")?.addEventListener("click",()=>{Ga(!1,()=>ya())}),qe.querySelector("#btn-p-title")?.addEventListener("click",()=>{if(ge.isLoading)return;Zl();const t=ge.save.lastSession?.biomeId??"yellow_office";ge.initTitleDemo(t)}),qe.classList.add("open")}Tl.addEventListener("click",()=>{ge.isLoading||(Je.unlock(),Je.playFlashlightClick(),ge.continueRun())});El.addEventListener("click",()=>{ge.isLoading||(Je.unlock(),Je.playFlashlightClick(),ge.startRun("yellow_office"))});F2.addEventListener("click",()=>{Je.unlock(),Ga(!1)});$2.addEventListener("click",()=>{Je.unlock(),Ga(!1)});J2.addEventListener("click",()=>{ge.isLoading||(Je.unlock(),Je.playFlashlightClick(),ge.initTitleDemo("yellow_office"))});j2.addEventListener("click",()=>{ge.isLoading||(Je.unlock(),Je.playFlashlightClick(),ge.startRun("yellow_office"))});const iv=()=>{Je.unlock(),Je.setMuted(!Je.muted),Js()};Th.addEventListener("click",iv);const sv=()=>{Je.unlock(),Je.playFlashlightClick(),ge.toggleCameraFilter(),Js()};wh.addEventListener("click",sv);Yl.addEventListener("contextmenu",s=>s.preventDefault());Yl.addEventListener("mousedown",s=>{qe.classList.contains("open")||ge.onMouseDown(s.button)});window.addEventListener("mousemove",s=>ge.onMouseMove(s.movementX,s.movementY));document.addEventListener("pointerlockchange",()=>ge.onPointerLockChange());document.addEventListener("visibilitychange",()=>{document.hidden&&ge.saveSessionProgress(),Je.setBackgroundPaused(document.hidden)});window.addEventListener("beforeunload",()=>ge.saveSessionProgress());window.addEventListener("resize",()=>ge.resize());window.addEventListener("keydown",s=>{if(ge.isLoading)return;const t=document.activeElement?.tagName;if(!((t==="TEXTAREA"||t==="INPUT")&&s.code!=="Escape")){if(s.code==="Escape"&&!s.repeat){if(Lo){const e=qe.querySelector("#btn-share-close");if(e){e.click();return}}if(ge.phase==="PLAYING"){ge.setPaused(!0);return}if(ge.phase==="PAUSED"){ge.setPaused(!1);return}}if(s.code==="KeyV"&&!s.repeat&&ge.phase==="PLAYING"&&!qe.classList.contains("open")){s.preventDefault(),Ga(!0);return}qe.classList.contains("open")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),ge.onKeyDown(s.code,s.repeat))}});window.addEventListener("keyup",s=>ge.onKeyUp(s.code));const ov=ge.save.lastSession?.biomeId??"yellow_office";ge.initTitleDemo(ov);Js();let v0=performance.now();function Eh(s){requestAnimationFrame(Eh);const t=Math.min(.05,Math.max(1e-4,(s-v0)/1e3));v0=s,document.hidden||ge.update(t)}requestAnimationFrame(Eh);
