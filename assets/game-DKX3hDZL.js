const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./map-BhsZdY8t.js","./alignment-BcgM1CeN.js"])))=>i.map(i=>d[i]);
import{a as c,i as R,n as ve,o as B,r as i,t as a}from"./alignment-BcgM1CeN.js";import{t as o}from"./index-BGTMjNZq.js";var s=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)s(n,r,{get:e[r],enumerable:!0});return t&1||s(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},l=`audio/drive-f9191f1c1260.bin`,u={start:528e3,release:96e3,low:321600,high:334080,birds:576e3,ride:84e4},d=Object.keys(u),f=Object.values(u).reduce((e,t)=>e+t,0)*4;function p(e){if(e.byteLength!==f)throw Error(`Incomplete driving sounds`);let t={},n=0;for(let r of d)t[r]=new Float32Array(e,n,u[r]),n+=t[r].byteLength;return t}async function m(){let e=new AbortController,t=setTimeout(()=>e.abort(),6e4);try{let t=await fetch(`./`+l,{signal:e.signal});if(!t.ok)return;let n=await t.arrayBuffer();if(n.byteLength!==f)return;let r=await crypto.subtle.digest(`SHA-256`,n);if(Array.from(new Uint8Array(r),e=>e.toString(16).padStart(2,`0`)).join(``)===`f9191f1c1260677f288dda0f1de14faf72933e1aa9e681485430e298c70a5cf8`)return p(n)}catch{}finally{clearTimeout(t)}}var h=1008,g=756,_=Math.PI/g,v=20;function y(e,t=40090){let n=Math.imul(e^t,73244475);return(((n=Math.imul(n^n>>>16,73244475))^n>>>16)>>>0)/4294967296}function b(e){let t=_*e,n=80*_*Math.sin(t)**3*Math.cos(t);return Math.sqrt(1-n*n)}var x=new Float64Array(757);for(let e=0;e<g;e++)x[e+1]=x[e]+(b(e)+4*b(e+.5)+b(e+1))/6;function S(e){return a?B(e):.48*Math.sin(e/173)+.12*Math.sin(e/68)}function C(e){return S(e)+.0017*Math.sin(e*.79)+83e-5*Math.sin(e*1.61)}function w(e,t=40090){if(a)return i(e,C(e));let n=Math.floor(e/h),r=e-n*h,o=n===-1?168:15+220*y(2*n,t),s=Math.max(0,Math.min(g,r-o)),c=Math.min(755,Math.floor(s)),l=x[c]+(x[c+1]-x[c])*(s-c),u=n*(252+x[g])+r-s+l,d=s===g?0:Math.sin(s*_),f=Math.cos(s*_),p=(n===-1||y(2*n+1,t)>.5?1:-1)*v,m=4*p*_*d**3*f,b=Math.sqrt(1-m*m),S=4*p*_**2*d*d*(3*f*f-d*d)/b;return{x:u,y:C(e),z:p*d**4,dx:b,dz:m,heading:Math.asin(m),curvature:S,bank:38*S}}function T(e,t){let n=w(e-t),r=w(e+t),i=Math.atan2(r.z-n.z,r.x-n.x);return{x:(n.x+r.x)/2,y:S(e),z:(n.z+r.z)/2,heading:i,grade:(S(e+t)-S(e-t))/(2*t),pivots:[n,r]}}function E(e){return e===0?-11:e*48+Math.floor(y(e,347)*21)-10}function D(e){if(c)return ve(e);let t=Math.floor((e+24)/48),n=E(t),r=e-n,i=Math.max(0,Math.abs(r)-1),a=e===n+(t===0?3:3+Math.floor(y(t,809)*7)),o=i<=2||!a&&y(Math.floor(e/3),987)>.88,s=!o&&!a&&y(Math.floor(e/4),433)>.53,l=s&&(e===-5||e!==-1&&y(e,448)<.3);return{halt:n,delta:r,platform:!r,boarding:!i,approach:i,village:o,wooded:s,crossing:a,cutting:l}}var O=[[`শালবন`,`शालबन`,`SHALBAN`],[`বকুলপুর`,`बकुलपुर`,`BAKULPUR`],[`কদমতলা`,`कदमतला`,`KADAMTALA`],[`নবগ্রাম`,`नवग्राम`,`NABAGRAM`],[`শিমুলডাঙা`,`शिमुलडांगा`,`SHIMULDANGA`],[`সোনাঝুরি`,`सोनाझुरी`,`SONAJHURI`],[`তালবন`,`तालबन`,`TALBAN`],[`বেলতলা`,`बेलतला`,`BELTALA`],[`চন্দ্রপুর`,`चन्द्रपुर`,`CHANDRAPUR`],[`ଲିଙ୍ଗରାଜ ମନ୍ଦିର ରୋଡ୍`,`लिंगराज मंदिर रोड`,`LINGARAJ TEMPLE ROAD`],[`ଭୁବନେଶ୍ୱର`,`भुवनेश्वर`,`BHUBANESWAR`]];function k(e){return c?e===1?10:9:e===-11?0:1+(Math.round(e/48)%4+4)%4+(y(e,913)<.5?0:4)}var A={overBuffers:23.002,width:3.2,height:4.2116,cabLengths:[2.377,2.232],gauge:1.676,wheelDiameter:1.092,estimated:{bogieCenters:[-7.05,7.05],axleSpacing:1.86,deckEnd:10.84,cabFace:10.719}},j=1/120,M=9.80665,N=123e3,P=6,F=N/P,I=A.wheelDiameter/2,L=77/17,ee=40775*M,te=.07*F,ne=5.1,re=.25,t=A.estimated.bogieCenters,ie=(t[1]-t[0])/2;function ae(e){let t=3.6*Math.abs(e),n=F/1e3,r=1.2894390243902438+.00933*t+.057*t*t/(n*P);return(r+(6-r)*Math.exp(-t/.52))*M*N/1e3}function oe(e,t){return 143e3*(Math.max(0,e-re)/4.85)/(1+.024*Math.abs(t))}var se=class{rimSpeed=0;angle=0;slip=0;grip=0;contact=0;applied=0;cutback=0;sliding=!1;get rpm(){return this.rimSpeed*30/(I*Math.PI)}get motorRPM(){return this.rpm*L}},ce=class{axles=Array.from({length:P},()=>new se);reducedGrip=!1;acceleration=0;effort=0;brake=0;demand=0;cut(){this.demand=this.effort=0}get adhesion(){return this.reducedGrip?.082:.35}stoppingDistance(e){let t=.83*Math.min(oe(ne,e),this.adhesion*N*M)/131610;return .45+1.5*e+e*e/(2*t)}advance(e,t,n,r,i,a=0,o=0,s=0){let c=Math.abs(e);n||this.cut();let l=ee*n*r;this.demand+=Math.max(-35e4*j,Math.min(53e3*j,l-this.demand));let u=ae(c)+t*N*M*a+s,d=oe(i,c);this.effort=0,this.brake=0;for(let e=0;e<P;e++){let t=this.axles[e];t.grip=F*(M-(e<3?-1:1)*this.acceleration*1.8/ie)*this.adhesion;let i=n*r*4500*745.7*.8/P,a=Math.min(this.demand/P,i/Math.max(.1,t.rimSpeed)),o=d/P;if(Math.abs(t.slip)>.12?(t.sliding=t.slip<0,t.cutback=.35):t.cutback=Math.max(0,t.cutback-j),t.cutback>0){let e=t.grip*(1.02-.28*t.cutback/.35);a=Math.min(a,e),o=Math.min(o,e)}this.effort+=a,this.brake+=o,t.applied=a-o}let f=c;for(let e=0;e<8;e++){let e=-u;for(let t of this.axles){let n=t.applied+te*(t.rimSpeed-f)/j;t.contact=Math.max(-t.grip,Math.min(t.grip,n)),e+=t.contact}let t=Math.max(0,c+j*e/(N+o));if(Math.abs(t-f)<1e-12){f=t;break}f=t}for(let e of this.axles){let n=e.rimSpeed;e.rimSpeed=Math.abs(e.contact)<e.grip?f:Math.max(0,n+j*(e.applied-e.contact)/te),e.angle-=t*(n+e.rimSpeed)*.5*j/I,e.slip=e.rimSpeed-f}return this.acceleration=t*(f-c)/j,t*f}},z={variant:`LWACCN EOG AC three-tier`,revision:2,layout:`LE 90009`,reference:`docs/PASSENGER-RUN.md#3-build-one-lhb-coach-to-scale`,confidence:`Published nominal dimensions in metres and tare in kg. Provisional openings, equipment, interior and livery.`,body:23.54,overCouplers:24,width:3.24,height:4.039,floor:1.303,pivotSpacing:14.9,wheelbase:2.56,wheelDiameter:.915,tare:45600,generator:{variant:`LWLRRM`,tare:53e3,sets:2,kVA:500},berths:72,estimated:{doorCenter:10.45,bayPitch:1.84,kgPerPassenger:78}},le=94.5,ue=le+13,de=A.overBuffers/2,fe=z.estimated.doorCenter+.46,pe=e=>(e+.5)*63;function me(e,t){let n=e.cars.length-1,r=e.cars[+!!e.coach?.powerCar],i=e.cars[e.coach?.powerCar?n-1:n],a=(r?.station??e.position)-fe,o=(i?.station??e.position)+fe,s=n>=0?e.cars[n].station+z.overCouplers/2:e.position+de,c=pe(t),l=Math.min(le-1+a-c,ue+e.position-de-c),u=Math.min(le-1+c-o,ue+c-s);return{index:t,center:c,error:(u-l)/2,margin:Math.min(l,u),name:O[k(t)][2]}}function he(e){let t=e.cars.length,n=123e3+e.trailingMass,r=131610+e.cars.reduce((e,t)=>e+t.inertia,0),i=Math.sign(e.speed),a=Math.max(7.05,t*12),o=Math.abs(e.speed),s=0;for(let c=0;o>0&&c<1800;c++){let l=(c+.5)*.1,u=e.position+s*i+t*12,d=(S(u+a)-S(u-a))/(2*a),f=oe(1.8*Math.min(1,l*.63/1.7),o)+ae(o);f+=(n-123e3)*(.014+.035*Math.exp(-o*5))+t*.85*o*o;for(let e=1;e<=t;e++)f+=44e3*Math.min(1,Math.max(0,(l-.15*e-.11)*1.05/3.8));let p=Math.max(0,o-.1*(f+i*n*9.80665*d)/r);s+=.05*(o+p),o=p}return s}var ge=class{direction=-1;call;braking=!1;dwell=0;boarded;estimate=0;counter=0;exchange=0;initial=0;departure;next(e){if(this.call!==void 0)return me(e,this.call);if(c)return me(e,(e.direction||(this.aligned(e)?.index===-70?1:this.direction))<0?-70:1);let t=e.position+12*e.cars.length,n=Math.round(t/3024),r=e.direction||this.direction;for(let t=-1;t<=2;t++){let i=E(n+t*r),a=me(e,i);if((this.departure!==i||e.entries.open)&&a.error*r>=-105)return a}return me(e,E(n+3*r))}aligned(e){let t=Math.round((e.position+12*e.cars.length)/3024),n=me(e,c?R(e.position):E(t));return n.margin>=0?n:void 0}request(e){if(!e.coach||this.braking||this.dwell||e.entries.open||e.emergency)return;if(this.call!==void 0){this.call=void 0;return}let t=this.next(e);t.error*(e.direction||this.direction)>he(e)+2&&(this.direction=e.direction||this.direction,this.call=t.index)}open(e){let t=this.aligned(e);if(!t||!e.coach||!e.parked||e.emergency||(e.entries.target=!0,this.call=t.index,this.departure=void 0,this.boarded===t.index))return;this.initial=e.passengers;let n=e.sleepers.length*z.berths,r=Math.max(3,Math.round(n*(.045+.055*y(t.index,792))));this.exchange=this.initial>.73*n?-r:r,this.dwell=12}close(e){!e.entries.target||this.dwell>0||(e.entries.target=!1,this.departure=this.call)}reset(){this.call=this.departure=this.boarded=void 0,this.dwell=this.estimate=0,this.braking=!1}tick(e){if(!e.entries.open&&this.departure===this.call&&(this.call=void 0),e.direction&&e.direction!==this.direction&&(this.direction=e.direction,this.braking||(this.call=void 0)),c&&e.direction&&!e.entries.open&&!this.braking&&(this.call=e.direction<0?-70:1),this.dwell>0&&e.entries.fraction===1){this.dwell=Math.max(0,this.dwell-j);let t=this.initial+Math.round(this.exchange*(1-this.dwell/12));e.passengers!==t&&e.board(t),this.dwell||(this.boarded=this.call)}if(++this.counter>=12&&(this.counter=0,this.estimate=he(e),this.departure!==void 0&&Math.abs(me(e,this.departure).error)>125&&(this.departure=void 0),this.boarded!==void 0&&Math.abs(me(e,this.boarded).error)>125&&(this.boarded=void 0)),this.call===void 0||e.emergency||!e.ready||e.entries.open)return;let t=me(e,this.call).error*this.direction;!this.braking&&e.speed&&t<=this.estimate+.15&&(this.braking=!0,e.setAutomatic(100)),this.braking&&(e.speed||(e.setBrake(100),e.setAutomatic(0),e.secured&&(this.braking=!1,e.select(0),this.aligned(e)||(this.call=void 0))))}},_e=[269,270,354,486,572,675,764,863,954],n=(e,t,n,r,i)=>({id:`attempt`+e,name:`Attempt `+e,source:`20006`,offset:t,duration:n,description:r,start:i}),r=[{id:`hubli`,name:`Hubli startup`,source:`Hubli`,offset:25.78,duration:22,description:`A long rising whine, a deep catch and a brief air discharge before low idle.`,start:{sweep:4,release:5.05,catchAt:5.25,air:7.1,end:14}},n(1,17.02,13,`Slow crank, faint irregular pulses and a long coast to silence.`,{sweep:3.8,release:5.8,catchAt:6.3,die:8.3,end:12}),n(2,41.31,12,`A similar slow sweep with a short, stronger catch that dies away.`,{sweep:3.9,release:5.25,catchAt:5.2,die:6.9,end:10.8}),n(3,81.41,25,`Quick rise, a hesitation, then an uneven surge and rundown.`,{sweep:1.6,release:2.3,catchAt:2.5,die:16.5,end:23.5}),n(4,130.66,22,`The surge begins sooner and fades back to a stop.`,{sweep:1.7,release:2.55,catchAt:2.9,die:12,end:20}),n(5,171.03,44,`The engine sounds steady for several seconds before fading out.`,{sweep:1.5,release:2.25,catchAt:2.45,die:39,end:43}),n(6,225.99,81,`A brief hesitation, sustained running and a further rise at 62 seconds.`,{sweep:1.8,release:3,catchAt:4.85,end:19}),{id:`prime`,name:`Prime & start`,duration:32,description:`Twelve seconds of fuel pump sound before a simulated warm start.`,start:{sweep:4,release:5.05,catchAt:5.25,air:7.1,end:14}},{id:`live`,name:`Live engine`,duration:0,description:`Change RPM, load or notch while running. The turbo follows with a short delay.`},{id:`idle`,name:`Low idle`,duration:10,source:`Hubli`,offset:87,description:`A steady low-speed hum with individual exhaust pulses.`},{id:`rise`,name:`Speed rise`,duration:16,source:`Hubli`,offset:106.5,description:`A higher whine builds above a nearly steady auxiliary tone.`},{id:`power`,name:`All eight notches`,duration:44,description:`Step from idle through all eight notches, unload and coast back to idle.`},{id:`stop`,name:`Shutdown`,duration:10,description:`Fuel cuts out, followed by the last uneven revolutions and fan coast.`},{id:`vent`,name:`Air discharge`,duration:2.1,source:`Hubli`,offset:97.5,description:`A short valve release over the low engine hum.`},{id:`air`,name:`Compressor & brakes`,duration:16,description:`Compressor loads, brake applies at 6 seconds, releases at 10 and unloads at 13.`},{id:`cool`,name:`Cooling fans`,duration:19,description:`Two fan motors run up in stages, hold and spin down independently.`},{id:`roll`,name:`Coast & brake`,duration:18,description:`Wheel and rail noise, intermittent joints and brake squeal down to a stop.`},{id:`slip`,name:`Wheel slip`,duration:10,description:`Two bursts of rising motor whine and wheel squeal with torque cutback.`},{id:`pass`,name:`Trackside pass`,duration:14,description:`A stationary listener hears the approach, pass and departure. Exterior only.`},{id:`horn`,name:`Horn`,duration:7,description:`A short blast and a longer two-tone call over idle.`},{id:`switch`,name:`Cab switches`,duration:5,description:`A switch throw, relay closure and controller detents in a quiet cab.`}],ye=Object.fromEntries(r.map(e=>[e.id,e])),be=e=>Math.min(1,Math.max(0,e)),xe=5.3,V=(A.gauge+.07)/2;function Se(e,t){if(c)return xe;let n=D(e);if(n.boarding)return xe;if(n.approach!==1)return 0;let r=D(e-1).boarding?63-t:t,i=Math.max(0,Math.min(1,(r-2)/45));return xe*i*i*(3-2*i)}function H(e,t,n=0){let r=e.heading+Math.atan2(n,1-e.curvature*t);return{...e,x:e.x-e.dz*t,z:e.z+e.dx*t,heading:r,dx:Math.cos(r),dz:Math.sin(r)}}function U(e){return e-xe*w(e).heading}function Ce(e,t){let n=e+10-t;return n<0?2:n<348.35?0:n<523.35?1:2}var we=13.95,Te=A.estimated.axleSpacing;A.estimated.bogieCenters.flatMap(e=>[e-Te,e,e+Te]);var Ee=2*Math.PI,et=A.estimated.axleSpacing,tt=[-et,0,et],nt=[-et/2,et/2];function rt(e){let t=e<0?(e+3.24)/.54:(e-9.76)/.61;return Math.abs(t)>=1?0:-(e<0?.0032:.0024)*(.5+.5*Math.cos(Math.PI*t))}var it=class{height=0;pitch=0;velocity=0;pitchRate=0;at(e){return this.height+this.pitch*e}rate(e){return this.velocity+this.pitchRate*e}integrate(e,t,n,r){this.velocity+=j*e/n,this.pitchRate+=j*t/r,this.height+=j*this.velocity,this.pitch+=j*this.pitchRate}},at=class{value=0;rate=0;follow(e,t,n=.8){let r=Ee*t;this.rate+=j*(r*r*(e-this.value)-2*n*r*this.rate),this.value+=j*this.rate}},ot=class extends it{bank=0;yaw=0;center;rail=[0,0,0];trace=new Float32Array(180);constructor(e){super(),this.center=e}},st=class{body=new it;trucks=A.estimated.bogieCenters.map(e=>new ot(e));frame;sway=new at;lean=new at;head={side:new at,lift:new at,pitch:new at};chase=new at;roll=0;vibration=0;shaft=0;ticks=0;samples=0;advance(e,t,n,r,i){let a=this.frame=i===void 0?void 0:T(e,this.trucks[1].center);if(a){let[n,r]=a.pivots,o=(n.bank+r.bank)/2,s=(n.curvature+r.curvature)/2,c=9.81*Math.sin(o)-i*i*s,l=Math.min(1,Math.abs(i)/18)*(Math.sin(e*.33)+.43*Math.sin(e*.67));this.sway.follow(.016*c+.004*l,1.12,.58),this.lean.follow(o+.021*c+.002*l,1.25,.66),this.head.side.follow(this.sway.value*1.4+.008*l,1.47,.62),this.head.lift.follow(.005*l+this.body.height*2,1.82),this.head.pitch.follow(t*.004+l*.0017,1.32),this.chase.follow(s*i*.46,.65)}let o=0,s=83300*t;for(let n of this.trucks){let r=a?.pivots[n.center<0?0:1];n.bank=r?.bank??0,n.yaw=a&&r?a.heading-r.heading:0;let i=0,c=5800*t;for(let e of nt){let t=n.center+e,r=n.at(e)-this.body.at(t),a=n.rate(e)-this.body.rate(t),l=16e5*r+85e3*a;o+=l,s+=t*l,i-=l,c-=e*l}for(let t=0;t<3;t++){let r=tt[t],o=n.center+r,s=a?C(e+o)-a.y-a.grade*o:rt(e+n.center+r),l=(s-n.rail[t])/j;n.rail[t]=s;let u=36e5*(s-n.at(r))+74e3*(l-n.rate(r));i+=u,c+=r*u}n.integrate(i,c,1e4,18e3)}if(this.body.integrate(o,s,85e3,32e5),++this.ticks%4==0){for(let e of this.trucks)e.trace[this.samples%e.trace.length]=e.height;this.samples++}this.shaft=(this.shaft+Ee*n*j/60)%Ee;let c=Math.min(1,n/160)*(46e-5+32e-5*r)/(1+(n/610)**2);this.vibration=c*(Math.sin(this.shaft)+.32*Math.sin(2*this.shaft+.6)),this.roll=this.lean.value+c*.48*Math.cos(this.shaft)}},ct=z.pivotSpacing/2,lt=z.overCouplers/2,ut=11.4955;[-ct,ct].flatMap(e=>[e-z.wheelbase/2,e+z.wheelbase/2]);function dt(e,t,n,r=ut){let i=e+r+lt+n;for(let e=0;e<2;e++){let e=T(i,ct),a=(t.heading+e.heading)/2,o=(e.x-t.x)*Math.cos(a)+(e.z-t.z)*Math.sin(a);i+=(r+lt)*Math.cos(a-t.heading)+n-o}return i}var ft=class{id;powerCar;leadingFace;passengers=0;get tare(){return this.powerCar?z.generator.tare:z.tare}get mass(){return this.tare+z.estimated.kgPerPassenger*this.passengers}get inertia(){return this.mass+.04*this.tare}pipe=5;cylinder=0;history=new Float64Array(Math.round(.15/j)).fill(5);cursor=0;resistance=0;draft=new at;bounce=new at;lean=new at;pitch=new at;station=0;angle=0;frame;load=0;engaged=0;impacts=0;constructor(e,t,n=`B1`,r=!0){this.id=n,this.powerCar=n.startsWith(`G`),this.leadingFace=r?ut:lt,this.locate(e,t),this.lean.value=this.bank,this.pitch.value=this.frame.grade}get bank(){return(this.frame.pivots[0].bank+this.frame.pivots[1].bank)/2}locate(e,t){this.station=dt(e,t,this.draft.value,this.leadingFace),this.frame=T(this.station,ct)}retard(e,t,n){let r=this.history[this.cursor];this.history[this.cursor]=e,this.cursor=(this.cursor+1)%this.history.length,this.pipe+=Math.max(-2.8*j,Math.min(.43*j,r-this.pipe));let i=3.8*Math.min(1,Math.max(0,(4.93-this.pipe)/1.43));this.cylinder+=Math.max(-.39*j,Math.min(1.05*j,i-this.cylinder));let a=Math.abs(t),o=this.mass*(.014+.035*Math.exp(-a*5))+.85*a*a,s=44e3*this.cylinder/3.8;return this.resistance=o+s+n*this.mass*9.80665*this.frame.grade,this.resistance}tension(e,t,n){let r=Math.sign(e);this.load=r?n-(this.inertia*t+r*this.resistance):0;let i=Math.sign(this.load);Math.abs(this.load)>4e3&&i!==this.engaged&&(this.impacts++,this.engaged=i),r||(this.engaged=0);let a=Math.max(-.024,Math.min(.024,this.load/42e5));return this.draft.follow(a,3.6,.77),this.load}advance(e,t,n,r){let i=this.station;this.locate(e,t),this.angle-=(this.station-i)*2/z.wheelDiameter;let[a,o]=this.frame.pivots,s=this.bank*9.81-n**2*(a.curvature+o.curvature)/2;this.lean.follow(this.bank+.025*s,1.05,.6);let c=C(this.station-ct),l=C(this.station+ct);this.bounce.follow((c+l)/2-this.frame.y,1.24,.5),this.pitch.follow((l-c)/z.pivotSpacing+.001*r,1.36)}};function pt(e,t,n){let r=e.phase===`Running`;return{cars:e.cars.map((n,r)=>{let i=t.positions?.[r],a=i?.distance??Math.abs(n.station-e.position-(t.listenerOffset??0));if(!(a>46))return{id:n.id,station:n.station,pressure:n.cylinder,takeup:n.impacts,entry:!n.powerCar&&e.entries.target,vent:!n.powerCar&&e.powered,generator:n.id===(e.supply===`front`?`G1`:`G2`)&&e.powered,distance:a,pan:i?.pan??0}}),freight:e.endless?e.freight:0,endless:e.endless,position:e.position,opening:t.cab?e.cabs[t.end??1].opening:0,phase:e.phase,seconds:e.seconds,primingDuration:e.primingDuration,rpm:e.engineRPM,speed:Math.abs(e.speed),load:be(e.effort/4e5),brake:be(e.cylinder/5.1)*be(Math.abs(e.speed)/1.2),slip:Math.max(...e.traction.axles.map(e=>be(Math.abs(e.slip)/.55))),fan:be((e.fanRPM[0]+e.fanRPM[1])/1150),compressor:+e.compressor,service:e.automatic,independent:e.brake,emergency:e.emergency,switches:[e.direction,e.notch,e.headlights,e.circuits.fuel,e.circuits.run,e.circuits.field,e.cabs[1].light,e.cabs[2].light,e.cabs[1].wipe,e.cabs[2].wipe,e.cabs[1].door.target,e.cabs[2].door.target,e.cabs[1].window.target,e.cabs[2].window.target,e.serviceDoors.target].join(`/`),horn:n&&r&&e.reservoir>=7.5,...t}}var mt=[`Hubli`,`20006`],ht=48e3,gt={Hubli:122.5,20006:307},_t=class{tracks=new Map;async decode(e,t){let n=await new OfflineAudioContext(1,1,ht).decodeAudioData(t);if(n.duration<gt[e]-.01)throw Error(`Recording too short for `+e+` cues`);let r=new Float32Array(gt[e]*ht);for(let e=0;e<n.numberOfChannels;e++){let t=n.getChannelData(e);for(let e=0;e<Math.min(t.length,r.length);e++)r[e]+=t[e]/n.numberOfChannels}this.tracks.set(e,r)}async local(e){}has(e){return!!e.source&&this.tracks.has(e.source)}extract(e,t,n,r){let i=this.tracks.get(e),a=Math.round(t*ht),o=i.slice(a,a+Math.round(n*ht)),s=0,c=0;for(let e=0;e<o.length;e++)s+=o[e]**2,c+=o[e];c/=o.length;let l=Math.min(12,r/Math.max(1e-4,Math.sqrt(s/o.length)));for(let e=0;e<o.length;e++)o[e]=(o[e]-c)*l;return o}reference(e){if(this.has(e))return this.extract(e.source,e.offset,e.duration,.19)}designClip(e){if(e.id!==`prime`)return this.reference(e);if(this.tracks.has(`Hubli`)){let t=new Float32Array(e.duration*ht);return t.set(this.extract(`Hubli`,ye.hubli.offset,e.duration-12,.19),12*ht),t}}birds(){let e=this.extract(`20006`,0,12,.12);for(let t=0;t<2;t++){let t=0;for(let n=0;n<e.length;n++)t+=.14*(e[n]-t),e[n]-=t}let t=.001;for(let n of e)t=Math.max(t,Math.abs(n));for(let n=0;n<e.length;n++)e[n]*=.49/t;return e}beds(){if(this.tracks.has(`Hubli`))return{low:this.extract(`Hubli`,89,6.7,.165),high:this.extract(`Hubli`,115,6.96,.165)}}},vt=new URL(`driveProcessor-DrBUBUhZ.js`,import.meta.url).href,yt={sound:`M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14`,mute:`M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6`,full:`M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6`,play:`M5 3.5v17L20 12z`,pause:`M6 5h3v14H6zM15 5h3v14h-3z`,sliders:`M3 6h4m4 0h10M3 12h11m4 0h3M3 18h6m4 0h8M7 4v4h4V4zM14 10v4h4v-4zM9 16v4h4v-4z`,book:`M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14`,gear:`m9 3 1-1h4l1 3 2 1 3-.4 2 3.8-2 2v1.2l2 2-2 3.8-3-.4-2 1-1 3h-4l-1-3-2-1-3 .4-2-3.8 2-2v-1.2l-2-2L4 5.6 7 6l2-1z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0`,sun:`M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2`,train:`M6 18q-2 0-2-3V6q0-4 8-4t8 4v9q0 3-2 3zM4 11h16M5 6h14M12 6v5M8 15h.2m7.8 0h.2M5 22l4-4m6 0 4 4M7 21h10`,assist:`M12 2 3 6v5q1 7 9 11 8-4 9-11V6zM8.5 12l2.3 2.4 4.9-5.2`,horn:`M1 10h4l12-5v14L5 14H1z M6 14l2 6h3l-2-4M20 8q4 4 0 8`,light:`M12 5q10 0 10 7t-10 7q-4-7 0-14M7 7 2 9m5 3-5 2m5 3-5 2`,camera:`M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0`,film:`M2 5h20v14H2zM2 9h20M2 15h20M7 5v4m5-4v4m5-4v4M7 15v4m5-4v4m5-4v4`,route:`M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0`,close:`M5 5l14 14M5 19 19 5`};function bt(e){return`<svg aria-hidden="true" viewBox="0 0 24 24"><path `+([`play`,`pause`].includes(e)?`fill="currentColor" `:``)+`d="`+yt[e]+`"/></svg>`}function xt(e=document){e.querySelectorAll(`[data-icon]`).forEach(e=>e.insertAdjacentHTML(`afterbegin`,bt(e.dataset.icon)))}var St={time:[`Dynamic`,`Morning`,`Evening`,`Night`],weather:[`Dynamic`,`Clear`,`Rain`],coaches:[`5 coaches`,`3 coaches`,`1 coach`,`Light engine`],start:[`Cold start`,`Running`],control:[`Assisted`,`Manual`],tutorial:[`On`,`Off`],graphics:[`Auto`,`Performance`,`Balanced`,`Quality`],motion:[`Normal`,`Reduced`]},Ct=()=>c?`wdp4d.odisha.v1`:`wdp4d.journey.v1`;function wt(e){try{localStorage.setItem(Ct(),JSON.stringify(e))}catch{}}var Tt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Et={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},en=`attached`,tn=1e3,nn=1001,rn=1002,an=1003,on=1004,sn=1005,cn=1006,ln=1007,un=1008,dn=1009,fn=1010,pn=1011,mn=1012,hn=1013,gn=1014,_n=1015,vn=1016,yn=1017,bn=1018,xn=1020,Sn=35902,Cn=35899,wn=1021,Tn=1022,En=1023,er=1026,tr=1027,nr=1028,rr=1029,ir=1030,ar=1031,or=1033,sr=33776,cr=33777,lr=33778,ur=33779,dr=35840,fr=35841,pr=35842,mr=35843,hr=36196,gr=37492,_r=37496,vr=37488,yr=37489,br=37490,xr=37491,Sr=37808,Cr=37809,wr=37810,Tr=37811,Er=37812,ei=37813,ti=37814,ni=37815,ri=37816,ii=37817,ai=37818,oi=37819,si=37820,ci=37821,li=36492,ui=36494,di=36495,fi=36283,pi=36284,mi=36285,hi=36286,gi=2300,_i=2301,vi=2302,yi=2303,bi=2400,xi=2401,Si=2402,Ci=2500,wi=3200,Ti=`srgb`,Ei=`srgb-linear`,ea=`linear`,ta=`srgb`,na=7680,ra=35044,ia=35048,aa=2e3;function oa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sa={};function ca(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function la(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=la(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=la(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ua(...e){let t=e.join(` `);t in sa||(sa[t]=!0,W(...e))}var da={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ma=1234567,ha=Math.PI/180,ga=180/Math.PI;function _a(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pa[e&255]+pa[e>>8&255]+pa[e>>16&255]+pa[e>>24&255]+`-`+pa[t&255]+pa[t>>8&255]+`-`+pa[t>>16&15|64]+pa[t>>24&255]+`-`+pa[n&63|128]+pa[n>>8&255]+`-`+pa[n>>16&255]+pa[n>>24&255]+pa[r&255]+pa[r>>8&255]+pa[r>>16&255]+pa[r>>24&255]).toLowerCase()}function va(e,t,n){return Math.max(t,Math.min(n,e))}function ya(e,t){return(e%t+t)%t}function ba(e,t,n){return(1-n)*e+n*t}function xa(e){return 2**Math.floor(Math.log2(e))}function Sa(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Ca(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sa(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sa(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ta={DEG2RAD:ha,RAD2DEG:ga,generateUUID:_a,clamp:va,euclideanModulo:ya,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ba,damp:function(e,t,n,r){return ba(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ya(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ma=e);let t=ma+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ha},radToDeg:function(e){return e*ga},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:xa,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:wa,denormalize:Ca},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=va(this.x,e.x,t.x),this.y=va(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=va(this.x,e,t),this.y=va(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(va(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(va(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ea=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(va(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(to.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(to.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=va(this.x,e.x,t.x),this.y=va(this.y,e.y,t.y),this.z=va(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=va(this.x,e,t),this.y=va(this.y,e,t),this.z=va(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(va(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(va(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eo=new q,to=new Ea,no=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ua(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ro.makeScale(e,t)),this}rotate(e){return ua(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return ua(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ro=new no,io=new no().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ao=new no().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),oo=function(){let e={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=so(e.r),e.g=so(e.g),e.b=so(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=co(e.r),e.g=co(e.g),e.b=co(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ea:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ei]:{primaries:t,whitePoint:r,transfer:ea,toXYZ:io,fromXYZ:ao,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:t,whitePoint:r,transfer:ta,toXYZ:io,fromXYZ:ao,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),e}();function so(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function co(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lo,uo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lo===void 0&&(lo=oa(`canvas`)),lo.width=e.width,lo.height=e.height;let t=lo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=so(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(so(t[e]/255)*255):t[e]=so(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fo=0,po=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=_a(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mo(r[t].image)):e.push(mo(r[t]))}else e=mo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?uo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var ho=0,go=new q,_o=class e extends fa{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=nn,i=nn,a=cn,o=un,s=En,c=dn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=_a(),this.name=``,this.source=new po(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new no,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x-=Math.floor(e.x);break;case nn:e.x=e.x<0?0:1;break;case rn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y-=Math.floor(e.y);break;case nn:e.y=e.y<0?0:1;break;case rn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_o.DEFAULT_IMAGE=null,_o.DEFAULT_MAPPING=300,_o.DEFAULT_ANISOTROPY=1;var vo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=va(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=va(this.x,e.x,t.x),this.y=va(this.y,e.y,t.y),this.z=va(this.z,e.z,t.z),this.w=va(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=va(this.x,e,t),this.y=va(this.y,e,t),this.z=va(this.z,e,t),this.w=va(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(va(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends fa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vo(0,0,e,t),this.scissorTest=!1,this.viewport=new vo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _o({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new po(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends _o{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},So=class extends _o{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Co.setFromMatrixColumn(e,0).length(),i=1/Co.setFromMatrixColumn(e,1).length(),a=1/Co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(To,e,Eo)}lookAt(e,t,n){let r=this.elements;return ns.subVectors(e,t),ns.lengthSq()===0&&(ns.z=1),ns.normalize(),es.crossVectors(n,ns),es.lengthSq()===0&&(Math.abs(n.z)===1?ns.x+=1e-4:ns.z+=1e-4,ns.normalize(),es.crossVectors(n,ns)),es.normalize(),ts.crossVectors(ns,es),r[0]=es.x,r[4]=ts.x,r[8]=ns.x,r[1]=es.y,r[5]=ts.y,r[9]=ns.y,r[2]=es.z,r[6]=ts.z,r[10]=ns.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Co.set(r[0],r[1],r[2]).length(),o=Co.set(r[4],r[5],r[6]).length(),s=Co.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wo.copy(this);let c=1/a,l=1/o,u=1/s;return wo.elements[0]*=c,wo.elements[1]*=c,wo.elements[2]*=c,wo.elements[4]*=l,wo.elements[5]*=l,wo.elements[6]*=l,wo.elements[8]*=u,wo.elements[9]*=u,wo.elements[10]*=u,t.setFromRotationMatrix(wo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=aa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=aa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Co=new q,wo=new J,To=new q(0,0,0),Eo=new q(1,1,1),es=new q,ts=new q,ns=new q,rs=new J,is=new Ea,as=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(va(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-va(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(va(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-va(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(va(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-va(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return is.setFromEuler(this),this.setFromQuaternion(is,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER=`XYZ`;var os=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ss=0,cs=new q,ls=new Ea,us=new J,ds=new q,fs=new q,ps=new q,ms=new Ea,hs=new q(1,0,0),gs=new q(0,1,0),_s=new q(0,0,1),vs={type:`added`},ys={type:`removed`},bs={type:`childadded`,child:null},xs={type:`childremoved`,child:null},Ss=!0,Cs=!0,ws=class e extends fa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=_a(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new as,r=new Ea,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new no}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=Ss,this.matrixWorldAutoUpdate=Cs,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(hs,e)}rotateY(e){return this.rotateOnAxis(gs,e)}rotateZ(e){return this.rotateOnAxis(_s,e)}translateOnAxis(e,t){return cs.copy(e).applyQuaternion(this.quaternion),this.position.add(cs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hs,e)}translateY(e){return this.translateOnAxis(gs,e)}translateZ(e){return this.translateOnAxis(_s,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ds.copy(e):ds.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(fs,ds,this.up):us.lookAt(ds,fs,this.up),this.quaternion.setFromRotationMatrix(us),r&&(us.extractRotation(r.matrixWorld),ls.setFromRotationMatrix(us),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vs),bs.child=e,this.dispatchEvent(bs),bs.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ys),xs.child=e,this.dispatchEvent(xs),xs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vs),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,ps),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,ms,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ua(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ss}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ua(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ss=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ua(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Cs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ua(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Cs=e}};ws.DEFAULT_UP=new q(0,1,0);var Ts=class extends ws{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Es={type:`move`},ec=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Es)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ts;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},nc={h:0,s:0,l:0},rc={h:0,s:0,l:0};function ic(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=oo.workingColorSpace){return this.r=e,this.g=t,this.b=n,oo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=oo.workingColorSpace){if(e=ya(e,1),t=va(t,0,1),n=va(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ic(i,r,e+1/3),this.g=ic(i,r,e),this.b=ic(i,r,e-1/3)}return oo.colorSpaceToWorking(this,r),this}setStyle(e,t=Ti){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ti){let n=tc[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return oo.workingToColorSpace(ac.copy(this),e),Math.round(va(ac.r*255,0,255))*65536+Math.round(va(ac.g*255,0,255))*256+Math.round(va(ac.b*255,0,255))}getHexString(e=Ti){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oo.workingColorSpace){oo.workingToColorSpace(ac.copy(this),t);let n=ac.r,r=ac.g,i=ac.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=oo.workingColorSpace){return oo.workingToColorSpace(ac.copy(this),t),e.r=ac.r,e.g=ac.g,e.b=ac.b,e}getStyle(e=Ti){oo.workingToColorSpace(ac.copy(this),e);let t=ac.r,n=ac.g,r=ac.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(nc),this.setHSL(nc.h+e,nc.s+t,nc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nc),e.getHSL(rc),nc.s===0&&(nc.h=rc.h),rc.s===0&&(rc.h=nc.h);let n=ba(nc.h,rc.h,t),r=ba(nc.s,rc.s,t),i=ba(nc.l,rc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ac=new Y;Y.NAMES=tc;var oc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sc=class extends ws{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cc=new q,lc=new q,uc=new q,dc=new q,fc=new q,pc=new q,mc=new q,hc=new q,gc=new q,_c=new q,vc=new vo,yc=new vo,bc=new vo,xc=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cc.subVectors(e,t),r.cross(cc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){cc.subVectors(r,t),lc.subVectors(n,t),uc.subVectors(e,t);let a=cc.dot(cc),o=cc.dot(lc),s=cc.dot(uc),c=lc.dot(lc),l=lc.dot(uc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,dc)!==null&&dc.x>=0&&dc.y>=0&&dc.x+dc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,dc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,dc.x),s.addScaledVector(a,dc.y),s.addScaledVector(o,dc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return vc.setScalar(0),yc.setScalar(0),bc.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vc,i.x),a.addScaledVector(yc,i.y),a.addScaledVector(bc,i.z),a}static isFrontFacing(e,t,n,r){return cc.subVectors(n,t),lc.subVectors(e,t),cc.cross(lc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cc.subVectors(this.c,this.b),lc.subVectors(this.a,this.b),cc.cross(lc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fc.subVectors(r,n),pc.subVectors(i,n),hc.subVectors(e,n);let s=fc.dot(hc),c=pc.dot(hc);if(s<=0&&c<=0)return t.copy(n);gc.subVectors(e,r);let l=fc.dot(gc),u=pc.dot(gc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fc,a);_c.subVectors(e,i);let f=fc.dot(_c),p=pc.dot(_c);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return mc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(mc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fc,a).addScaledVector(pc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sc=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wc):wc.fromBufferAttribute(r,t),wc.applyMatrix4(e.matrixWorld),this.expandByPoint(wc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Tc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,wc),wc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(al),ol.subVectors(this.max,al),Ec.subVectors(e.a,al),el.subVectors(e.b,al),tl.subVectors(e.c,al),!ul(ll,Ec,el,tl,ol)))return!1;nl.subVectors(el,Ec),rl.subVectors(tl,el),il.subVectors(Ec,tl);let t=[0,-nl.z,nl.y,0,-rl.z,rl.y,0,-il.z,il.y,nl.z,0,-nl.x,rl.z,0,-rl.x,il.z,0,-il.x,-nl.y,nl.x,0,-rl.y,rl.x,0,-il.y,il.x,0];return ul(t,Ec,el,tl,ol)?(sl.crossVectors(nl,rl),t=[sl.x,sl.y,sl.z],ul(t,Ec,el,tl,ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Cc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cc=[new q,new q,new q,new q,new q,new q,new q,new q],wc=new q,Tc=new Sc,Ec=new q,el=new q,tl=new q,nl=new q,rl=new q,il=new q,al=new q,ol=new q,sl=new q,cl=new q,ll=[1,0,0,0,1,0,0,0,1];function ul(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cl.fromArray(e,a);let o=i.x*Math.abs(cl.x)+i.y*Math.abs(cl.y)+i.z*Math.abs(cl.z),s=t.dot(cl),c=n.dot(cl),l=r.dot(cl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dl=new q,fl=new K,pl=0,ml=class extends fa{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e===void 0?void 0:Sa(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXYZ(t,dl.x,dl.y,dl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix4(e),this.setXYZ(t,dl.x,dl.y,dl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dl.fromBufferAttribute(this,t),dl.applyNormalMatrix(e),this.setXYZ(t,dl.x,dl.y,dl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dl.fromBufferAttribute(this,t),dl.transformDirection(e),this.setXYZ(t,dl.x,dl.y,dl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ca(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wa(e,this.array):Math.round(e*t)}},hl=class extends ml{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gl=class extends ml{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends ml{constructor(e,t,n){super(new Float32Array(e),t,n)}},_l=new Sc,vl=new q,yl=new q,bl=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_l.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vl.subVectors(e,this.center);let t=vl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vl.copy(e.center).add(yl)),this.expandByPoint(vl.copy(e.center).sub(yl)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xl=0,Sl=new J,Cl=new ws,wl=new q,Tl=new Sc,El=new Sc,eu=new q,tu=new q,nu=new q,ru=class e extends fa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xl++}),this.uuid=_a(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?gl:hl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new no().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sl.makeRotationFromQuaternion(e),this.applyMatrix4(Sl),this}rotateX(e){return Sl.makeRotationX(e),this.applyMatrix4(Sl),this}rotateY(e){return Sl.makeRotationY(e),this.applyMatrix4(Sl),this}rotateZ(e){return Sl.makeRotationZ(e),this.applyMatrix4(Sl),this}translate(e,t,n){return Sl.makeTranslation(e,t,n),this.applyMatrix4(Sl),this}scale(e,t,n){return Sl.makeScale(e,t,n),this.applyMatrix4(Sl),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wl).negate(),this.translate(wl.x,wl.y,wl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tl.setFromBufferAttribute(n),this.morphTargetsRelative?(tu.addVectors(this.boundingBox.min,Tl.min),nu.addVectors(this.boundingBox.max,Tl.max),this.boundingBox.expandByPoint(tu),this.boundingBox.expandByPoint(nu)):(this.boundingBox.expandByPoint(Tl.min),this.boundingBox.expandByPoint(Tl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(Tl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];El.setFromBufferAttribute(n),this.morphTargetsRelative?(tu.addVectors(Tl.min,El.min),nu.addVectors(Tl.max,El.max),Tl.expandByPoint(tu),Tl.expandByPoint(nu)):(Tl.expandByPoint(El.min),Tl.expandByPoint(El.max))}Tl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)eu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(eu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)eu.fromBufferAttribute(a,t),o&&(wl.fromBufferAttribute(e,t),eu.add(wl)),r=Math.max(r,n.distanceToSquared(eu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ml(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ml(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)eu.fromBufferAttribute(e,t),eu.normalize(),e.setXYZ(t,eu.x,eu.y,eu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ml(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},iu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ra,this.updateRanges=[],this.version=0,this.uuid=_a()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function au(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_a()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ou=new q,su=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Sa(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ou.fromBufferAttribute(this,t),ou.applyMatrix4(e),this.setXYZ(t,ou.x,ou.y,ou.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ou.fromBufferAttribute(this,t),ou.applyNormalMatrix(e),this.setXYZ(t,ou.x,ou.y,ou.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ou.fromBufferAttribute(this,t),ou.transformDirection(e),this.setXYZ(t,ou.x,ou.y,ou.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ca(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ml(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ca(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ca(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wa(e,this.data.array):Math.round(e*t)}},cu=new q,lu=new q,uu=new no,du=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cu.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uu.getNormalMatrix(e),r=this.coplanarPoint(cu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fu=0,pu=class extends fa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=_a(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new du().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mu=class extends pu{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu,gu=new q,_u=new q,vu=new q,yu=new K,bu=new K,xu=new J,Su=new q,Cu=new q,wu=new q,Tu=new K,Eu=new K,ed=new K,td=class extends ws{constructor(e=new mu){if(super(),this.isSprite=!0,this.type=`Sprite`,hu===void 0){hu=new ru;let e=new iu(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);hu.setIndex([0,1,2,0,2,3]),hu.setAttribute(`position`,new su(e,3,0,!1)),hu.setAttribute(`uv`,new su(e,2,3,!1))}this.geometry=hu,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&G(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),_u.setFromMatrixScale(this.matrixWorld),xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_u.multiplyScalar(-vu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;nd(Su.set(-.5,-.5,0),vu,a,_u,r,i),nd(Cu.set(.5,-.5,0),vu,a,_u,r,i),nd(wu.set(.5,.5,0),vu,a,_u,r,i),Tu.set(0,0),Eu.set(1,0),ed.set(1,1);let o=e.ray.intersectTriangle(Su,Cu,wu,!1,gu);if(o===null&&(nd(Cu.set(-.5,.5,0),vu,a,_u,r,i),Eu.set(0,1),(o=e.ray.intersectTriangle(Su,wu,Cu,!1,gu))===null))return;let s=e.ray.origin.distanceTo(gu);s<e.near||s>e.far||t.push({distance:s,point:gu.clone(),uv:xc.getInterpolation(gu,Su,Cu,wu,Tu,Eu,ed,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function nd(e,t,n,r,i,a){yu.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?bu.copy(yu):(bu.x=a*yu.x-i*yu.y,bu.y=i*yu.x+a*yu.y),e.copy(t),e.x+=bu.x,e.y+=bu.y,e.applyMatrix4(xu)}var rd=new q,id=new q,ad=new q,od=new q,sd=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rd.copy(this.origin).addScaledVector(this.direction,t),rd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){id.copy(e).add(t).multiplyScalar(.5),ad.copy(t).sub(e).normalize(),od.copy(this.origin).sub(id);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ad),o=od.dot(this.direction),s=-od.dot(ad),c=od.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(id).addScaledVector(ad,d),f}intersectSphere(e,t){if(e.radius<0)return null;rd.subVectors(e.center,this.origin);let n=rd.dot(this.direction),r=rd.dot(rd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,R=M-F*N,ie=re*ne-R*te,ae=L*R-ee*re,oe=te*ee-ne*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=I*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cd=class extends pu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new J,ud=new sd,dd=new bl,fd=new q,pd=new q,md=new q,hd=new q,gd=new q,_d=new q,vd=new q,yd=new K,bd=new K,xd=new K,Sd=new vo,Cd=new vo,wd=new q,Td=new q,Z=class extends ws{constructor(e=new ru,t=new cd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sd.fromBufferAttribute(a[e],t),o?Cd.addScaledVector(Sd,r):Cd.addScaledVector(Sd.sub(n),r))}n.add(Cd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dd.copy(n.boundingSphere),dd.applyMatrix4(i),ud.copy(e.ray).recast(e.near),dd.containsPoint(ud.origin)===!1&&(ud.intersectSphere(dd,fd)===null||ud.origin.distanceToSquared(fd)>(e.far-e.near)**2)||(ld.copy(i).invert(),ud.copy(e.ray).applyMatrix4(ld),(n.boundingBox===null||ud.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ud)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ed(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ed(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ed(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ed(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ed(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pd),e.getVertexAttribute(`position`,c,md),e.getVertexAttribute(`position`,l,hd);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Td.copy(s),Td.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Td);return c<n.near||c>n.far?null:{distance:c,point:Td.clone(),object:e}}(e,t,n,r,pd,md,hd,wd);if(u){let t=new q;xc.getBarycoord(wd,pd,md,hd,t),i&&(e.getVertexAttribute(`uv`,s,yd),e.getVertexAttribute(`uv`,c,bd),e.getVertexAttribute(`uv`,l,xd),u.uv=new K().addScaledVector(yd,t.x).addScaledVector(bd,t.y).addScaledVector(xd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yd),e.getVertexAttribute(`uv1`,c,bd),e.getVertexAttribute(`uv1`,l,xd),u.uv1=new K().addScaledVector(yd,t.x).addScaledVector(bd,t.y).addScaledVector(xd,t.z)),o&&(e.getVertexAttribute(`normal`,s,gd),e.getVertexAttribute(`normal`,c,_d),e.getVertexAttribute(`normal`,l,vd),u.normal=new q().addScaledVector(gd,t.x).addScaledVector(_d,t.y).addScaledVector(vd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};xc.getNormal(pd,md,hd,n.normal),u.face=n,u.barycoord=t}return u}var ef=new vo,tf=new vo,nf=new vo,rf=new vo,af=new vo,of=new q,sf=new bl,cf=new J,lf=new sd,uf=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=en,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sc),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,of),this.boundingBox.expandByPoint(of)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bl),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,of),this.boundingSphere.expandByPoint(of)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(r),e.ray.intersectsSphere(sf)!==!1&&(cf.copy(r).invert(),lf.copy(e.ray).applyMatrix4(cf),this.boundingBox===null||lf.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,lf))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(af.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,af),n.x=af.x,n.y=af.y,n.z=af.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vo,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tf.fromBufferAttribute(r.attributes.skinIndex,e),nf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ef.copy(t),t.set(0,0,0,0)):(ef.set(t.x,t.y,t.z,1),t.set(0,0,0)),ef.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nf.getComponent(e);if(r!==0){let i=tf.getComponent(e);rf.copy(ef).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rf,r)}}return t.isVector4&&(t.w=ef.w),t.applyMatrix4(this.bindMatrixInverse)}},df=class extends ws{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ff=class extends _o{constructor(e=null,t=1,n=1,r,i,a,o,s,c=an,l=an,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=new J,mf=new J,hf=class e{constructor(e=[],t=[]){this.uuid=_a(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:mf;pf.multiplyMatrices(i,t[r]),pf.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ff(t,e,e,En,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new df),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},gf=class extends ml{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_f=new J,vf=new J,yf=[],bf=new Sc,xf=new J,Sf=new Z,Cf=new bl,wf=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_f),bf.copy(e.boundingBox).applyMatrix4(_f),this.boundingBox.union(bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_f),Cf.copy(e.boundingSphere).applyMatrix4(_f),this.boundingSphere.union(Cf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sf.geometry=this.geometry,Sf.material=this.material,Sf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cf.copy(this.boundingSphere),Cf.applyMatrix4(n),e.ray.intersectsSphere(Cf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_f),vf.multiplyMatrices(n,_f),Sf.matrixWorld=vf,Sf.raycast(e,yf);for(let e=0,n=yf.length;e<n;e++){let n=yf[e];n.instanceId=i,n.object=this,t.push(n)}yf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ff(new Float32Array(r*this.count),r,this.count,nr,_n));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tf=new bl,Ef=new K(.5,.5),ep=new q,tp=class{constructor(e=new du,t=new du,n=new du,r=new du,i=new du,a=new du){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=aa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tf)}intersectsSprite(e){return Tf.center.set(0,0,0),Tf.radius=.7071067811865476+Ef.distanceTo(e.center),Tf.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ep.x=r.normal.x>0?e.max.x:e.min.x,ep.y=r.normal.y>0?e.max.y:e.min.y,ep.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ep)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},np=new J,rp=class e{constructor(){this.coordinateSystem=aa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tp),n[e].setFromProjectionMatrix(np,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ip=class extends pu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ap=new q,op=new q,sp=new J,cp=new sd,lp=new bl,up=new q,dp=new q,fp=class extends ws{constructor(e=new ru,t=new ip){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ap.fromBufferAttribute(t,e-1),op.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ap.distanceTo(op);e.setAttribute(`lineDistance`,new X(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lp.copy(n.boundingSphere),lp.applyMatrix4(r),lp.radius+=i,e.ray.intersectsSphere(lp)===!1)return;sp.copy(r).invert(),cp.copy(e.ray).applyMatrix4(sp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pp(this,e,cp,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pp(this,e,cp,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pp(this,e,cp,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pp(this,e,cp,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pp(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ap.fromBufferAttribute(s,i),op.fromBufferAttribute(s,a),n.distanceSqToSegment(ap,op,up,dp)>r)return;up.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(up);if(!(c<t.near||c>t.far))return{distance:c,point:dp.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var mp=new q,hp=new q,gp=class extends fp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mp.fromBufferAttribute(t,e),hp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mp.distanceTo(hp);e.setAttribute(`lineDistance`,new X(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_p=class extends fp{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},vp=class extends pu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yp=new J,bp=new sd,xp=new bl,Sp=new q,Cp=class extends ws{constructor(e=new ru,t=new vp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xp.copy(n.boundingSphere),xp.applyMatrix4(r),xp.radius+=i,e.ray.intersectsSphere(xp)===!1)return;yp.copy(r).invert(),bp.copy(e.ray).applyMatrix4(yp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sp.fromBufferAttribute(l,n),wp(Sp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sp.fromBufferAttribute(l,a),wp(Sp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wp(e,t,n,r,i,a,o){let s=bp.distanceSqToPoint(e);if(s<n){let n=new q;bp.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tp=class extends _o{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ep=class extends _o{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},em=class extends _o{constructor(e,t,n=gn,r,i,a,o=an,s=an,c,l=er,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tm=class extends em{constructor(e,t=gn,n=301,r,i,a=an,o=an,s,c=er){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nm=class extends _o{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rm=class e extends ru{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},im=class e extends ru{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},am=class e extends ru{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},om=class e extends ru{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sm=class e extends om{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cm=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new K:new q);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(va(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(va(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lm=class extends cm{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},um=class extends lm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function dm(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fm=new q,pm=new q,mm=new dm,hm=new dm,gm=new dm,_m=class extends cm{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pm.subVectors(n[0],n[1]).add(n[0]),s=pm);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(fm.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=fm),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mm.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hm.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gm.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(mm.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hm.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gm.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(mm.calc(o),hm.calc(o),gm.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ym(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var xm=class extends cm{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bm(e,n.x,r.x,i.x,a.x),bm(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sm=class extends cm{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bm(e,n.x,r.x,i.x,a.x),bm(e,n.y,r.y,i.y,a.y),bm(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cm=class extends cm{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wm=class extends cm{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tm=class extends cm{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(ym(e,n.x,r.x,i.x),ym(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Em=class extends cm{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(ym(e,n.x,r.x,i.x),ym(e,n.y,r.y,i.y),ym(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends cm{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vm(a,o.x,s.x,c.x,l.x),vm(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},th=Object.freeze({__proto__:null,ArcCurve:um,CatmullRomCurve3:_m,CubicBezierCurve:xm,CubicBezierCurve3:Sm,EllipseCurve:lm,LineCurve:Cm,LineCurve3:wm,QuadraticBezierCurve:Tm,QuadraticBezierCurve3:Em,SplineCurve:eh}),nh=class extends cm{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new th[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new th[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},rh=class extends nh{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cm(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tm(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xm(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new eh([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new lm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ih=class extends rh{constructor(e){super(e),this.uuid=_a(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new rh().fromJSON(n))}return this}};function ah(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=oh(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=oh(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_h(o))}i.sort(ph);for(let e=0;e<i.length;e++)n=mh(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ch(a,o,n,s,c,l,0),o}function oh(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tg(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tg(i/r|0,e[i],e[i+1],a);return a&&Sh(a,a.next)&&(ng(a),a=a.next),a}function sh(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sh(n,n.next)||xh(n.prev,n,n.next)===0)){if(ng(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ch(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=gh(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?uh(e,r,i,a):lh(e))t.push(c.i,e.i,l.i),ng(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=dh(sh(e),t),ch(e,t,n,r,i,a,2)):o===2&&fh(e,t,n,r,i,a):ch(sh(e),t,n,r,i,a,1);break}}}function lh(e){let t=e.prev,n=e.next;if(xh(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yh(r,o,i,s,a,c,p.x,p.y)&&xh(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function uh(e,t,n,r){let i=e.prev,a=e.next;if(xh(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=gh(f,p,t,n,r),_=gh(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yh(o,l,s,u,c,d,v.x,v.y)&&xh(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yh(o,l,s,u,c,d,y.x,y.y)&&xh(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yh(o,l,s,u,c,d,v.x,v.y)&&xh(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yh(o,l,s,u,c,d,y.x,y.y)&&xh(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dh(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sh(r,i)&&Ch(r,n,n.next,i)&&Eh(r,i)&&Eh(i,r)&&(t.push(r.i,n.i,i.i),ng(n),ng(n.next),n=e=i),n=n.next}while(n!==e);return sh(n)}function fh(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bh(o,e)){let s=eg(o,e);o=sh(o,o.next),s=sh(s,s.next),ch(o,t,n,r,i,a,0),ch(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ph(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function mh(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sh(e,n))return n;do{if(Sh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Eh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hh(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=eg(n,e);return sh(r,r.next),sh(n,n.next)}function hh(e,t){return xh(e.prev,e,t.prev)<0&&xh(t.next,e,e.next)<0}function gh(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _h(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yh(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vh(e,t,n,r,i,a,o,s)}function bh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ch(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Eh(e,t)&&Eh(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xh(e.prev,e,t.prev)||xh(e,t.prev,t))||Sh(e,t)&&xh(e.prev,e,e.next)>0&&xh(t.prev,t,t.next)>0)}function xh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sh(e,t){return e.x===t.x&&e.y===t.y}function Ch(e,t,n,r){let i=Th(xh(e,t,n)),a=Th(xh(e,t,r)),o=Th(xh(n,r,e)),s=Th(xh(n,r,t));return!!(i!==a&&o!==s||i===0&&wh(e,n,t)||a===0&&wh(e,r,t)||o===0&&wh(n,e,r)||s===0&&wh(n,t,r))}function wh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Th(e){return e>0?1:e<0?-1:0}function Eh(e,t){return xh(e.prev,e,e.next)<0?xh(e,t,e.next)>=0&&xh(e,e.prev,t)>=0:xh(e,t,e.prev)<0||xh(e,e.next,t)<0}function eg(e,t){let n=rg(e.i,e.x,e.y),r=rg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tg(e,t,n,r){let i=rg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ng(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rg(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ig=class{static triangulate(e,t,n=2){return ah(e,t,n)}},ag=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];og(e),sg(n,e);let a=e.length;t.forEach(og);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,sg(n,t[e]);let o=ig.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function og(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sg(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cg=class e extends ru{constructor(e=new ih([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?lg:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ag.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ag.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=ag.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=ag.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ne(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ne(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ee(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ee(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ee(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function re(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new th[i.type]().fromJSON(i)),new e(r,t.options)}},lg={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}},ug=class e extends om{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dg=class e extends ru{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fg=class e extends ru{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new K;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new X(s,3)),this.setAttribute(`normal`,new X(c,3)),this.setAttribute(`uv`,new X(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pg=class e extends ru{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mg=class e extends ru{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},hg=class e extends ru{constructor(e=new Em(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new th[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},gg=class extends pu{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new Y(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function _g(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yg(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vg(e){let t={};for(let n=0;n<e.length;n++){let r=_g(e[n]);for(let e in r)t[e]=r[e]}return t}function yg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oo.workingColorSpace}var xg={clone:_g,merge:vg},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wg=class extends pu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_g(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new vo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new no().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tg=class extends wg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Eg=class extends pu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},e_=class extends Eg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return va(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ua(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ua(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},t_=class extends pu{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},n_=class extends pu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},r_=class extends pu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function i_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function a_(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function o_(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function s_(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var c_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},l_=class extends c_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bi,endingEnd:bi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xi:i=e,o=2*t-n;break;case Si:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xi:a=e,s=2*n-t;break;case Si:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},u_=class extends c_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},d_=class extends c_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},f_=class extends c_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=h_(n,t,g,y,r);i[p]=p_(x,o,_,b,m)}return i}};function p_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function m_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function h_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=p_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=m_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var g_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=i_(t,this.TimeBufferType),this.values=i_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:i_(e.times,Array),values:i_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),a_(e.settings)&&(n.settings={inTangents:i_(e.settings.inTangents,Array),outTangents:i_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new d_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new u_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new l_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new f_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gi:t=this.InterpolantFactoryMethodDiscrete;break;case _i:t=this.InterpolantFactoryMethodLinear;break;case vi:t=this.InterpolantFactoryMethodSmooth;break;case yi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gi;case this.InterpolantFactoryMethodLinear:return _i;case this.InterpolantFactoryMethodSmooth:return vi;case this.InterpolantFactoryMethodBezier:return yi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;a_(this.settings)&&(__(this.settings.inTangents,e),__(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;a_(this.settings)&&(v_(this.settings.inTangents,e),v_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,a_(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function __(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function v_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}g_.prototype.ValueTypeName=``,g_.prototype.TimeBufferType=Float32Array,g_.prototype.ValueBufferType=Float32Array,g_.prototype.DefaultInterpolation=_i;var y_=class extends g_{constructor(e,t,n){super(e,t,n)}};y_.prototype.ValueTypeName=`bool`,y_.prototype.ValueBufferType=Array,y_.prototype.DefaultInterpolation=gi,y_.prototype.InterpolantFactoryMethodLinear=void 0,y_.prototype.InterpolantFactoryMethodSmooth=void 0;var b_=class extends g_{constructor(e,t,n,r){super(e,t,n,r)}};b_.prototype.ValueTypeName=`color`;var x_=class extends g_{constructor(e,t,n,r){super(e,t,n,r)}};x_.prototype.ValueTypeName=`number`;var S_=class extends c_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ea.slerpFlat(i,0,a,c-o,a,c,s);return i}},C_=class extends g_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new S_(this.times,this.values,this.getValueSize(),e)}};C_.prototype.ValueTypeName=`quaternion`,C_.prototype.InterpolantFactoryMethodSmooth=void 0;var w_=class extends g_{constructor(e,t,n){super(e,t,n)}};w_.prototype.ValueTypeName=`string`,w_.prototype.ValueBufferType=Array,w_.prototype.DefaultInterpolation=gi,w_.prototype.InterpolantFactoryMethodLinear=void 0,w_.prototype.InterpolantFactoryMethodSmooth=void 0;var T_=class extends g_{constructor(e,t,n,r){super(e,t,n,r)}};T_.prototype.ValueTypeName=`vector`;var E_=class{constructor(e=``,t=-1,n=[],r=Ci){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_a(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(e1(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(g_.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=o_(o);o=s_(o,1,c),s=s_(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new x_(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function e1(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return x_;case`vector`:case`vector2`:case`vector3`:case`vector4`:return T_;case`color`:return b_;case`quaternion`:return C_;case`bool`:case`boolean`:return y_;case`string`:return w_}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),a_(e.settings)&&(n.settings={inTangents:i_(e.settings.inTangents,Float32Array),outTangents:i_(e.settings.outTangents,Float32Array)}),n}var t1={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(n1(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!n1(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function n1(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var r1=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},i1=class{constructor(e){this.manager=e===void 0?r1:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};i1.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var a1={},o1=class extends Error{constructor(e,t){super(e),this.response=t}},s1=class extends i1{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=t1.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(a1[e]!==void 0){a1[e].push({onLoad:t,onProgress:n,onError:r});return}a1[e]=[],a1[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=a1[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new o1(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{t1.add(`file:${e}`,t);let n=a1[e];delete a1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=a1[e];if(n===void 0)throw this.manager.itemError(e),t;delete a1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},c1=new WeakMap,l1=class extends i1{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=t1.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=c1.get(a);e===void 0&&(e=[],c1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=oa(`img`);function s(){l(),t&&t(this);let n=c1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}c1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),t1.remove(`image:${e}`);let n=c1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}c1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),t1.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},u1=class extends i1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new ff,o=new s1(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?G(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new ff;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?nn:t.wrapS,e.wrapT=t.wrapT===void 0?nn:t.wrapT,e.magFilter=t.magFilter===void 0?cn:t.magFilter,e.minFilter=t.minFilter===void 0?cn:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=un),t.mipmapCount===1&&(e.minFilter=cn),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},d1=class extends i1{constructor(e){super(e)}load(e,t,n,r){let i=new _o,a=new l1(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},f1=class extends ws{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},p1=class extends f1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ws.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},m1=new J,h1=new q,g1=new q,_1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tp,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new vo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h1.setFromMatrixPosition(e.matrixWorld),t.position.copy(h1),g1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(g1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){m1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(m1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(m1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},v1=new q,y1=new Ea,b1=new q,x1=class extends ws{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=aa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(v1,y1,b1),b1.x===1&&b1.y===1&&b1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(v1,y1,b1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(v1,y1,b1),b1.x===1&&b1.y===1&&b1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(v1,y1,b1.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},S1=new q,C1=new K,w1=new K,T1=class extends x1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){S1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(S1.x,S1.y).multiplyScalar(-e/S1.z),S1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(S1.x,S1.y).multiplyScalar(-e/S1.z)}getViewSize(e,t){return this.getViewBounds(e,C1,w1),t.subVectors(w1,C1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},E1=class extends _1{constructor(){super(new T1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ga*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},e0=class extends f1{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ws.DEFAULT_UP),this.updateMatrix(),this.target=new ws,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new E1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},t0=class extends _1{constructor(){super(new T1(90,1,.5,500)),this.isPointLightShadow=!0}},n0=class extends f1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new t0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},r0=class extends x1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},i0=class extends _1{constructor(){super(new r0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},a0=class extends f1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ws.DEFAULT_UP),this.updateMatrix(),this.target=new ws,this.shadow=new i0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},o0=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},s0=new WeakMap,c0=class extends i1{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=t1.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{s0.has(a)===!0?(r&&r(s0.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return t1.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),s0.set(s,t),t1.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});t1.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},l0=-90,u0=1,d0=class extends ws{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new T1(l0,u0,e,t);r.layers=this.layers,this.add(r);let i=new T1(l0,u0,e,t);i.layers=this.layers,this.add(i);let a=new T1(l0,u0,e,t);a.layers=this.layers,this.add(a);let o=new T1(l0,u0,e,t);o.layers=this.layers,this.add(o);let s=new T1(l0,u0,e,t);s.layers=this.layers,this.add(s);let c=new T1(l0,u0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},f0=class extends T1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},p0=RegExp(`[\\[\\]\\.:\\/]`,`g`),m0=`[^\\[\\]\\.:\\/]`,h0=`((?:WC+[\\/:])*)`.replace(`WC`,m0),g0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,m0),_0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,m0),v0=RegExp(`^`+h0+`([^\\[\\]:\\/]+)?`+g0+_0+`$`),y0=[`material`,`materials`,`bones`,`map`],b0=[`__proto__`,`constructor`,`prototype`],x0=class{constructor(e,t,n){let r=n||S0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},S0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(p0,``)}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);y0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(b0.includes(r)||b0.includes(n.objectIndex)||b0.includes(i)||b0.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};S0.Composite=x0,S0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},S0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},S0.prototype.GetterByBindingType=[S0.prototype._getValue_direct,S0.prototype._getValue_array,S0.prototype._getValue_arrayElement,S0.prototype._getValue_toArray],S0.prototype.SetterByBindingTypeAndVersioning=[[S0.prototype._setValue_direct,S0.prototype._setValue_direct_setNeedsUpdate,S0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[S0.prototype._setValue_array,S0.prototype._setValue_array_setNeedsUpdate,S0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[S0.prototype._setValue_arrayElement,S0.prototype._setValue_arrayElement_setNeedsUpdate,S0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[S0.prototype._setValue_fromArray,S0.prototype._setValue_fromArray_setNeedsUpdate,S0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C0=new J,w0=class{constructor(e,t,n=0,r=1/0){this.ray=new sd(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return C0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(C0),this}intersectObject(e,t=!0,n=[]){return E0(e,this,n,t),n.sort(T0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)E0(e[r],this,n,t);return n.sort(T0),n}};function T0(e,t){return e.distance-t.distance}function E0(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)E0(r[e],t,n,!0)}}var ev=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=va(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(va(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var tv=class extends fa{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},nv=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),rv=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=va(e,-65504,65504),nv.floatView[0]=e;let t=nv.uint32View[0],n=t>>23&511;return nv.baseTable[n]+((t&8388607)>>nv.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return nv.uint32View[0]=nv.mantissaTable[nv.offsetTable[t]+(e&1023)]+nv.exponentTable[t],nv.floatView[0]}(e)}};function iv(e,t,n,r){let i=function(e){switch(e){case dn:case fn:return{byteLength:1,components:1};case mn:case pn:case vn:return{byteLength:2,components:1};case yn:case bn:return{byteLength:2,components:4};case gn:case hn:case _n:return{byteLength:4,components:1};case Sn:case Cn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case wn:return e*t;case nr:case rr:return e*t/i.components*i.byteLength;case ir:case ar:return e*t*2/i.components*i.byteLength;case Tn:return e*t*3/i.components*i.byteLength;case En:case or:return e*t*4/i.components*i.byteLength;case sr:case cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fr:case mr:return Math.max(e,16)*Math.max(t,8)/4;case dr:case pr:return Math.max(e,8)*Math.max(t,8)/2;case hr:case gr:case vr:case yr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _r:case br:case xr:case Sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Er:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ei:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ti:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ni:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ri:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ii:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ai:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case oi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case si:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ci:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case li:case ui:case di:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fi:case pi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mi:case hi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function av(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ov(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var sv={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},cv=class extends bo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rm(5,5,5),i=new wg({name:`CubemapFromEquirect`,uniforms:_g(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=cn),new d0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lv=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new d0(1,10,null),this._boxMesh=new Z(new rm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uv(e,t,n){return new cv(e,{minFilter:un,generateMipmaps:t,type:vn,colorSpace:Ei,depthBuffer:n})}function dv(e,t,n){return new wg({name:e,uniforms:t,vertexShader:sv.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fv(e){return dv(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pv(e){return dv(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mv=256,hv=256,gv=512,_v=class{constructor(e){this._cubeMapGenerator=new lv(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(xa(6/i),16),mv),o=Math.min(2*a,hv),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uv(a,!1,!1),n.texture.minFilter=cn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dv(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xa(n),hv),gv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uv(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new no},alphaMap:{value:null},alphaMapTransform:{value:new no},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new no}},envmap:{envMap:{value:null},envMapRotation:{value:new no},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new no}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new no}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new no},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new no},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new no},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new no}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new no}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new no}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new no},alphaTest:{value:0},uvTransform:{value:new no}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new no},alphaMap:{value:null},alphaMapTransform:{value:new no},alphaTest:{value:0}}},vv={basic:{uniforms:vg([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:sv.meshbasic_vert,fragmentShader:sv.meshbasic_frag},lambert:{uniforms:vg([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:sv.meshlambert_vert,fragmentShader:sv.meshlambert_frag},phong:{uniforms:vg([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sv.meshphong_vert,fragmentShader:sv.meshphong_frag},standard:{uniforms:vg([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sv.meshphysical_vert,fragmentShader:sv.meshphysical_frag},toon:{uniforms:vg([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:sv.meshtoon_vert,fragmentShader:sv.meshtoon_frag},matcap:{uniforms:vg([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:sv.meshmatcap_vert,fragmentShader:sv.meshmatcap_frag},points:{uniforms:vg([Q.points,Q.fog]),vertexShader:sv.points_vert,fragmentShader:sv.points_frag},dashed:{uniforms:vg([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sv.linedashed_vert,fragmentShader:sv.linedashed_frag},depth:{uniforms:vg([Q.common,Q.displacementmap]),vertexShader:sv.depth_vert,fragmentShader:sv.depth_frag},normal:{uniforms:vg([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:sv.meshnormal_vert,fragmentShader:sv.meshnormal_frag},sprite:{uniforms:vg([Q.sprite,Q.fog]),vertexShader:sv.sprite_vert,fragmentShader:sv.sprite_frag},background:{uniforms:{uvTransform:{value:new no},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sv.background_vert,fragmentShader:sv.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new no}},vertexShader:sv.backgroundCube_vert,fragmentShader:sv.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sv.cube_vert,fragmentShader:sv.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sv.equirect_vert,fragmentShader:sv.equirect_frag},distance:{uniforms:vg([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sv.distance_vert,fragmentShader:sv.distance_frag},shadow:{uniforms:vg([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:sv.shadow_vert,fragmentShader:sv.shadow_frag}};vv.physical={uniforms:vg([vv.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new no},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new no},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new no},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new no},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new no},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new no},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new no},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new no},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new no},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new no},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new no},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new no},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new no}}]),vertexShader:sv.meshphysical_vert,fragmentShader:sv.meshphysical_frag};var yv={r:0,b:0,g:0},bv=new J,xv=new no;xv.set(-1,0,0,0,1,0,0,0,1);function Sv(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _v(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(yv,bg(e)),n.buffers.color.setClear(yv.r,yv.g,yv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new rm(1,1,1),new wg({name:`BackgroundCubeMaterial`,uniforms:_g(vv.backgroundCube.uniforms),vertexShader:vv.backgroundCube.vertexShader,fragmentShader:vv.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xv),l.material.toneMapped=oo.getTransfer(i.colorSpace)!==ta,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new dg(2,2),new wg({name:`BackgroundMaterial`,uniforms:_g(vv.background.uniforms),vertexShader:vv.background.vertexShader,fragmentShader:vv.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oo.getTransfer(i.colorSpace)!==ta,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ev(e){let t=this,n=null,r=0,i=!1,a=!1,o=new du,s=new no,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ey=256,ty=3,ny=20,ry=256,iy=16,ay=3,oy=new q,sy=new Y,cy=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lv(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oy}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sy));let h=new d0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ey,xa(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ey:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uv(e,!1,!1),n=Math.log2(e)-ty;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uv(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dv(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ry}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=dv(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/iy);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ay)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ry*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dv(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ly(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cy(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new cy(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cv(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uy(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ua(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dy(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?gl:hl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fy(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function py(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function my(e,t,n){let r=new WeakMap,i=new vo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xo(h,p,m,u);g.type=_n,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new K(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hy(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gy={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _y(e,t,n,r,i,a){let o=new bo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ru;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new Tg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new r0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new bo(t,n,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new bo(t,n,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new em(t,n),a===!0&&(l.format=tr,l.type=xn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},oo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gy[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vy=new _o,yy=new em(1,1),by=new tm(1),xy=new xo,Sy=new So,Cy=new Tp,wy=[],Ty=[],Ey=new Float32Array(16),e2=new Float32Array(9),t2=new Float32Array(4);function n2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wy[i];if(a===void 0&&(a=new Float32Array(i),wy[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function r2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function i2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function a2(e,t){let n=Ty[t];n===void 0&&(n=new Int32Array(t),Ty[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function o2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function s2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r2(n,t))return;e.uniform2fv(this.addr,t),i2(n,t)}}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(r2(n,t))return;e.uniform3fv(this.addr,t),i2(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r2(n,t))return;e.uniform4fv(this.addr,t),i2(n,t)}}function u2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),i2(n,t)}else{if(r2(n,r))return;t2.set(r),e.uniformMatrix2fv(this.addr,!1,t2),i2(n,r)}}function d2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),i2(n,t)}else{if(r2(n,r))return;e2.set(r),e.uniformMatrix3fv(this.addr,!1,e2),i2(n,r)}}function f2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),i2(n,t)}else{if(r2(n,r))return;Ey.set(r),e.uniformMatrix4fv(this.addr,!1,Ey),i2(n,r)}}function p2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r2(n,t))return;e.uniform2iv(this.addr,t),i2(n,t)}}function h2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r2(n,t))return;e.uniform3iv(this.addr,t),i2(n,t)}}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r2(n,t))return;e.uniform4iv(this.addr,t),i2(n,t)}}function _2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r2(n,t))return;e.uniform2uiv(this.addr,t),i2(n,t)}}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r2(n,t))return;e.uniform3uiv(this.addr,t),i2(n,t)}}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r2(n,t))return;e.uniform4uiv(this.addr,t),i2(n,t)}}function x2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function S2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?x2(yy):vy,n.setTexture2D(t||a,i)}function C2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sy,i)}function w2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?x2(by):Cy,n.setTextureCube(t||a,i)}function T2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xy,i)}function E2(e,t){e.uniform1fv(this.addr,t)}function e4(e,t){let n=n2(t,this.size,2);e.uniform2fv(this.addr,n)}function t4(e,t){let n=n2(t,this.size,3);e.uniform3fv(this.addr,n)}function n4(e,t){let n=n2(t,this.size,4);e.uniform4fv(this.addr,n)}function r4(e,t){let n=n2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i4(e,t){let n=n2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a4(e,t){let n=n2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o4(e,t){e.uniform1iv(this.addr,t)}function s4(e,t){e.uniform2iv(this.addr,t)}function c4(e,t){e.uniform3iv(this.addr,t)}function l4(e,t){e.uniform4iv(this.addr,t)}function u4(e,t){e.uniform1uiv(this.addr,t)}function d4(e,t){e.uniform2uiv(this.addr,t)}function f4(e,t){e.uniform3uiv(this.addr,t)}function p4(e,t){e.uniform4uiv(this.addr,t)}function m4(e,t,n){let r=this.cache,i=t.length,a=a2(n,i),o;r2(r,a)||(e.uniform1iv(this.addr,a),i2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?x2(yy):vy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h4(e,t,n){let r=this.cache,i=t.length,a=a2(n,i);r2(r,a)||(e.uniform1iv(this.addr,a),i2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sy,a[e])}function g4(e,t,n){let r=this.cache,i=t.length,a=a2(n,i),o;r2(r,a)||(e.uniform1iv(this.addr,a),i2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?x2(by):Cy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _4(e,t,n){let r=this.cache,i=t.length,a=a2(n,i);r2(r,a)||(e.uniform1iv(this.addr,a),i2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xy,a[e])}var v4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return o2;case 35664:return s2;case 35665:return c2;case 35666:return l2;case 35674:return u2;case 35675:return d2;case 35676:return f2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return h2;case 35669:case 35673:return g2;case 5125:return _2;case 36294:return v2;case 36295:return y2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return T2}}(t.type)}},y4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return E2;case 35664:return e4;case 35665:return t4;case 35666:return n4;case 35674:return r4;case 35675:return i4;case 35676:return a4;case 5124:case 35670:return o4;case 35667:case 35671:return s4;case 35668:case 35672:return c4;case 35669:case 35673:return l4;case 5125:return u4;case 36294:return d4;case 36295:return f4;case 36296:return p4;case 35678:case 36198:case 36298:case 36306:case 35682:return m4;case 35679:case 36299:case 36307:return h4;case 35680:case 36300:case 36308:case 36293:return g4;case 36289:case 36303:case 36311:case 36292:return _4}}(t.type)}},b4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x4=/(\w+)(\])?(\[|\.)?/g;function S4(e,t){e.seq.push(t),e.map[t.id]=t}function C4(e,t,n){let r=e.name,i=r.length;for(x4.lastIndex=0;;){let a=x4.exec(r),o=x4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S4(n,l===void 0?new v4(s,e,t):new y4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b4(s),S4(n,e)),n=e}}}var w4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E4=37297,e3=0,t3=new no;function n3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i3=new q;function a3(e){return e!==``}function o3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c3=/^[ \t]*#include +<([\w\d./]+)>/gm;function l3(e){return e.replace(c3,u3)}function u3(e,t){let n=sv[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l3(n)}var d3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f3(e){return e.replace(d3,p3)}function p3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g3={302:`ENVMAP_MODE_REFRACTION`},_3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a3).join(`
`)).length>0&&(g+=`
`)):(h=[m3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a3).join(`
`),g=[m3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sv.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r3[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sv.colorspace_pars_fragment,function(e,t){let n=function(e){oo._getMatrix(t3,oo.workingColorSpace,e);let t=`mat3( ${t3.elements.map(e=>e.toFixed(4))} )`;switch(oo.getTransfer(e)){case ea:return[t,`LinearTransferOETF`];case ta:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(oo.getLuminanceCoefficients(i3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i3.x.toFixed(4)}, ${i3.y.toFixed(4)}, ${i3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a3).join(`
`)),o=l3(o),o=o3(o,n),o=s3(o,n),s=l3(s),s=o3(s,n),s=s3(s,n),o=f3(o),s=f3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T4(i,i.VERTEX_SHADER,v),x=T4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n3(i,b,`vertex`),n=n3(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w4(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y3=0,b3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x3(e),t.set(e,n)),n}},x3=class{constructor(e){this.id=y3++,this.code=e,this.usedTimes=0}};function S3(e,t,n,r,i,a){let o=new os,s=new b3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vv[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,ee=L&&x.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,z=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=z&&!!i.clearcoatMap,_e=z&&!!i.clearcoatNormalMap,ve=z&&!!i.clearcoatRoughnessMap,B=le&&!!i.diffuseRoughnessMap,ye=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,V=pe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,H=!!i.specularColorMap,U=!!i.specularIntensityMap,Ce=me&&!!i.transmissionMap,we=me&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=ee?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:ee,envMapMaxLod:ee?it.length-1:null,envMapSize:ee?it[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:R,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:B,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:V,specularMap:Se,specularColorMap:H,specularIntensityMap:U,transmission:me,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:H&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&oo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&oo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vv[t];n=xg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w3),r.length>1&&r.sort(t||T3),i.length>1&&i.sort(t||T3)}}}function e6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E3,e.set(t,[i])):n>=r.length?(i=new E3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var n6=0;function r6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i6(e){let t=new t6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a6(e){let t=new i6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a6(e),t.set(n,[a])):r>=i.length?(a=new a6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l6=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],u6=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],d6=new J,f6=new q,p6=new q;function m6(e,t,n){let r=new tp,i=new K,a=new K,o=new vo,s=new n_,c=new r_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:s6,fragmentShader:c6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ru;m.setAttribute(`position`,new ml(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Z(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new bo(i.x,i.y,{format:ir,type:vn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new em(i.x,i.y,_n),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=er,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=an,d.map.depthTexture.magFilter=an}else l.isPointLight?(d.map=new cv(i.x),d.map.depthTexture=new tm(i.x,gn)):(d.map=new bo(i.x,i.y),d.map.depthTexture=new em(i.x,i.y,gn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=er,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=cn,d.map.depthTexture.magFilter=cn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=an,d.map.depthTexture.magFilter=an);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f6.setFromMatrixPosition(l.matrixWorld),e.position.copy(f6),p6.copy(e.position),p6.add(l6[t]),e.up.copy(u6[t]),e.lookAt(p6),e.updateMatrixWorld(),n.makeTranslation(-f6.x,-f6.y,-f6.z),d6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new bo(i.x,i.y,{format:ir,type:vn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h6(e,t){let n=new function(){let t=!1,n=new vo,r=null,i=new vo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=da[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new vo().fromArray(F),ee=new vo().fromArray(I);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),re(e.CULL_FACE),oe(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?R(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function z(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),z(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:z,setScissorTest:function(t){t?re(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oa(`canvas`)}function v(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ea:oo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oo.getPrimaries(oo.workingColorSpace),r=o.colorSpace===``?null:oo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ee(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===tr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[tn]:e.REPEAT,[nn]:e.CLAMP_TO_EDGE,[rn]:e.MIRRORED_REPEAT},I={[an]:e.NEAREST,[on]:e.NEAREST_MIPMAP_NEAREST,[sn]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[ln]:e.LINEAR_MIPMAP_NEAREST,[un]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ee(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ua(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=an,s=s!==1003&&s!==1006&&a.mipmaps.length>0?on:an),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=oo.getPrimaries(oo.workingColorSpace),r=o.colorSpace===``?null:oo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=le(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ee(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===tr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=iv(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=iv(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ue(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ue(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function R(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),z(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;z(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);z(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)z(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)z(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ae(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ae(i.__webglFramebuffer[0],t,0):ae(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ie(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function z(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&R(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&oe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&z(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ee(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)R(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else R(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ee(c,a),R(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ee(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)R(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else R(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(z(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(se.length=0,se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=R,this.useMultisampledRTT=z,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _6(e,t){return{convert:function(n,r=``){let i,a=oo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y6=`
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

}`,b6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wg({vertexShader:v6,fragmentShader:y6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new dg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x6=class extends fa{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new T1;T.viewport=new vo;let E=new T1;E.viewport=new vo;let D=[T,E],O=new f0,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ec,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ec,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ec,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tr:er,a=_.stencil?xn:gn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bo(d.textureWidth,d.textureHeight,{format:En,type:dn,depthTexture:new em(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bo(f.framebufferWidth,f.framebufferHeight,{format:En,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ga*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new av;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new T1,o.layers.enable(n),o.viewport=new vo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},S6=new J,C6=new no;C6.set(-1,0,0,0,1,0,0,0,1);function w6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function T6(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),eb=null,tb=class{constructor(e={}){let{canvas:t=function(){let e=oa(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([or,ar,rr]),g=new Set([dn,gn,mn,xn,yn,bn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ti;let j=0,M=0,N=null,P=-1,F=null,I=new vo,L=new vo,ee=null,te=new Y(0),ne=0,re=t.width,R=t.height,ie=1,ae=null,oe=null,se=new vo(0,0,re,R),ce=new vo(0,0,re,R),z=!1,le=new tp,ue=new rp,de=!1,fe=!1,pe=new J,me=new q,he=new vo,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return N===null?ie:1}let B=n;function ye(e,n){return t.getContext(e,n)}let be,xe,V,Se,H,U,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,gt,!1),t.addEventListener(`webglcontextcreationerror`,_t,!1),B===null){let t=`webgl2`;if((B=ye(t,e))===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),G(`WebGLRenderer: `+e.message),e}function pt(){be=new uy(B),be.init(),ut=new _6(B,be),xe=new Tv(B,be,e,ut),V=new h6(B,be),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),Se=new py(B),H=new C3,U=new g6(B,be,V,H,xe,ut,Se),Ce=new ly(T),we=new ov(B),dt=new Cv(B,we),Te=new dy(B,we,Se,dt),Ee=new hy(B,Te,we,dt,Se),st=new my(B,xe,U),it=new Ev(H),et=new S3(T,Ce,be,xe,dt,it),tt=new w6(T,H),nt=new e6,rt=new o6(be),ot=new Sv(T,Ce,V,Ee,p,s),at=new m6(T,Ee,xe),ft=new T6(B,Se,xe,V),ct=new wv(B,be,Se),lt=new fy(B,be,Se),Se.programs=et.programs,T.capabilities=xe,T.extensions=be,T.properties=H,T.renderLists=nt,T.shadowMap=at,T.state=V,T.info=Se}m!==1009&&(w=new _y(m,t.width,t.height,o,r,i));let mt=new x6(T,B);function ht(e){e.preventDefault(),ca(`WebGLRenderer: Context Lost.`),E=!0}function gt(){ca(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;pt(),Se.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function _t(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vt(e){let t=e.target;t.removeEventListener(`dispose`,vt),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&et.releaseShaderCache(e)})(e),H.remove(e)}(t)}function yt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&it.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&e!==ie&&(ie=e,this.setSize(re,R,!1))},this.getSize=function(e){return e.set(re,R)},this.setSize=function(e,n,r=!0){mt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(re=e,R=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(re*ie,R*ie).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,R=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.viewport(I.copy(se).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.scissor(L.copy(ce).multiplyScalar(ve()).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(e){V.setScissorTest(z=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),w!==null&&w.dispose(),ot.dispose(),nt.dispose(),rt.dispose(),U.dispose(),H.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),dt.dispose(),ft.dispose(),et.dispose(),mt.dispose(),mt.removeEventListener(`sessionstart`,xt),mt.removeEventListener(`sessionend`,St),Ct.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ge),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(de===!0&&(fe===!0||e!==F)){let t=e===F&&r.id===P;it.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==it.numPlanes||v.numIntersection!==it.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,U),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&st.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(eb===null&&(eb=new ff(E6,16,16,ir,vn),eb.name=`DFG_LUT`,eb.minFilter=cn,eb.magFilter=cn,eb.wrapS=nn,eb.wrapT=nn,eb.generateMipmaps=!1,eb.needsUpdate=!0),eb)),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&tt.refreshFogUniforms(j,a),tt.refreshMaterialUniforms(j,r,ie,R,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}w4.upload(B,on(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w4.upload(B,on(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,w),ft.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dt.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=we.get(c),(g=lt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=rt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,(de=it.init(this.clippingPlanes,fe))===!0&&it.setGlobalState(this.clippingPlanes,t),D!==null&&at.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new av;function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&it.setGlobalState(T.clippingPlanes,n),r&&V.viewport(I.copy(r)),i.length>0&&en(i,t,n),a.length>0&&en(a,t,n),o.length>0&&en(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new bo(1,1,{generateMipmaps:!0,type:e?vn:dn,minFilter:un,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),(ne=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&ot.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&it.setGlobalState(T.clippingPlanes,r),en(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function en(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tn(o,t,n,s,l,c)}}function tn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=ge);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sn(e,s),d}else s.uniforms=et.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=it.uniform),sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}Ct.setAnimationLoop(function(e){bt&&bt(e)}),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){bt=e,mt.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},mt.addEventListener(`sessionstart`,xt),mt.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=mt.enabled===!0&&mt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(t),t=mt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=rt.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ue.setFromArrayCamera(t):le.setFromProjectionMatrix(pe,aa,t.reversedDepth),fe=this.localClippingEnabled,de=it.init(this.clippingPlanes,fe),b=nt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,T.sortObjects)}wt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),(_e=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1)&&ot.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),de===!0&&it.beginShadows();let i=x.state.shadowsArray;if(at.render(i,e,t),de===!0&&it.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);_e&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(b,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),_e&&ot.render(e),Tt(b,e,t)}N!==null&&M===0&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),dt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),de===!0&&it.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,V.viewport(I),V.scissor(L),V.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(se).multiplyScalar(ie).round(),L.copy(ce).multiplyScalar(ie).round(),ee=z;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(I),V.scissor(L),V.setScissorTest(ee),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=ln(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=ln(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,ut.convert(u),ut.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oo._getDrawingBufferColorSpace(e),t.unpackColorSpace=oo._getUnpackColorSpace()}},nb=`
  varying vec2 screen;
  uniform sampler2D image;
  uniform highp sampler2D depthMap;
  uniform vec2 pixel,range;
  uniform mat4 eyeToWorld;
  uniform vec2 rayScale;
  uniform float exposure,night,shutter;
  uniform vec3 travel;
  float metres(vec2 uv) {
    float z=texture2D(depthMap,uv).x;
    return range.x*range.y/(range.y-z*(range.y-range.x));
  }

  // Compare opposite slopes in view space. A flat inclined plane has
  // opposite signs, a crevice sees nearby surfaces on both sides.
  float slope(vec2 offset,float z,float reach) {
    float dz=z-metres(screen+offset);
    float radius=length(offset*rayScale)*2.*z;
    return dz*inversesqrt(dz*dz+radius*radius+.000002)
      *(1.-smoothstep(reach*.26,reach,abs(dz)));
  }
  float crease(vec2 v,float z,float reach) {
    return max(0.,slope(v,z,reach)+slope(-v,z,reach)-.14);
  }
  float contact(float z) {
    float scale=clamp(1./(pixel.y*rayScale.y*z),18.,610.);
    vec2 a=pixel*clamp(.009*scale,1.35,4.25);
    vec2 b=pixel*clamp(.034*scale,2.8,13.);
    float close=crease(vec2(a.x,0.),z,.105)+crease(vec2(0.,a.y),z,.105);
    float wide=crease(b*.707,z,.43)+crease(vec2(-b.x,b.y)*.707,z,.43);
    return min(.43,close*.146+wide*.116)*(1.-smoothstep(17.,47.,z));
  }

  vec3 throughLens(vec3 color,float z,vec2 ndc) {
    // The camera is moving with the train. Keep the body and cab sharp.
    vec3 world=(eyeToWorld*vec4(ndc*rayScale*z,-z,1.)).xyz;
    float outside=max(smoothstep(1.8,2.38,abs(world.z)),1.-smoothstep(-.15,.14,world.y));
    outside=max(outside,1.-smoothstep(-13.,-11.6,world.x));
    vec2 delta=(travel.xy-ndc*travel.z)*(.5*shutter*outside/z);
    float span=length(delta/pixel);
    if(span<.65) return color;
    delta*=min(1.,7./span);
    vec3 sum=color;
    float weight=1.;
    for(int i=-2;i<=2;i++) {
      if(i==0) continue;
      vec2 uv=screen+float(i)*.24*delta;
      float w=1.-smoothstep(.05,.25,abs(metres(uv)/z-1.));
      sum+=texture2D(image,uv).rgb*w;
      weight+=w;
    }
    return mix(color,sum/weight,smoothstep(.65,1.75,span));
  }
  void main(){
    float z=metres(screen);
    vec3 color=texture2D(image,screen).rgb;
    if(z<47.) {
      if(shutter>0.) color=throughLens(color,z,screen*2.-1.);
      color*=1.-contact(z);
    }
    // A shallow toe keeps detail in dark running gear. Reduce chroma in
    // the brightest highlights before the renderer's neutral shoulder.
    color=max(vec3(0.),color)*exposure;
    float y=dot(color,vec3(.2126,.7152,.0722));
    color=mix(color,vec3(y),.045+.10*smoothstep(.5,2.5,y));
    color*=mix(vec3(.95,1.,1.065),vec3(1.024,1.008,.983),smoothstep(.016,.48,y));
    color+=min(color,vec3(.045))*(.09+.13*night)*exp(-6.*y);
    vec2 r=screen-.5;
    color*=1.-.19*dot(r,r);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,rb={type:`change`},ib={type:`start`},ab={type:`end`},ob=new sd,sb=new du,cb=Math.cos(70*Ta.DEG2RAD),lb=new q,ub=2*Math.PI,db={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fb=1e-6,pb=class extends tv{constructor(e,t=null){super(e,t),this.state=db.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Tt.ROTATE,MIDDLE:Tt.DOLLY,RIGHT:Tt.PAN},this.touches={ONE:Et.ROTATE,TWO:Et.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Ea,this._lastTargetPosition=new q,this._quat=new Ea().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ev,this._sphericalDelta=new ev,this._scale=1,this._panOffset=new q,this._rotateStart=new K,this._rotateEnd=new K,this._rotateDelta=new K,this._panStart=new K,this._panEnd=new K,this._panDelta=new K,this._dollyStart=new K,this._dollyEnd=new K,this._dollyDelta=new K,this._dollyDirection=new q,this._mouse=new K,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hb.bind(this),this._onPointerDown=mb.bind(this),this._onPointerUp=gb.bind(this),this._onContextMenu=Cb.bind(this),this._onMouseWheel=yb.bind(this),this._onKeyDown=bb.bind(this),this._onTouchStart=xb.bind(this),this._onTouchMove=Sb.bind(this),this._onMouseDown=_b.bind(this),this._onMouseMove=vb.bind(this),this._interceptControlDown=wb.bind(this),this._interceptControlUp=Tb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=db.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(rb),this.update(),this.state=db.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;lb.copy(t).sub(this.target),lb.applyQuaternion(this._quat),this._spherical.setFromVector3(lb),this.autoRotate&&this.state===db.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=ub:n>Math.PI&&(n-=ub),r<-Math.PI?r+=ub:r>Math.PI&&(r-=ub),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(lb.setFromSpherical(this._spherical),lb.applyQuaternion(this._quatInverse),t.copy(this.target).add(lb),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=lb.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=lb.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(ob.origin.copy(this.object.position),ob.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ob.direction))<cb?this.object.lookAt(this.target):(sb.setFromNormalAndCoplanarPoint(this.object.up,this.target),ob.intersectPlane(sb,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>fb||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fb||this._lastTargetPosition.distanceToSquared(this.target)>fb?(this.dispatchEvent(rb),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?ub/60/60*this.autoRotateSpeed:ub/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){lb.setFromMatrixColumn(t,0),lb.multiplyScalar(-e),this._panOffset.add(lb)}_panUp(e,t){this.screenSpacePanning===!0?lb.setFromMatrixColumn(t,1):(lb.setFromMatrixColumn(t,0),lb.crossVectors(this.object.up,lb)),lb.multiplyScalar(e),this._panOffset.add(lb)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;lb.copy(r).sub(this.target);let i=lb.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ub*this._rotateDelta.x/t.clientHeight),this._rotateUp(ub*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ub*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ub*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ub*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ub*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ub*this._rotateDelta.x/t.clientHeight),this._rotateUp(ub*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new K,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mb(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function hb(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function gb(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(ab),this.state=db.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function _b(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=db.DOLLY;break;case Tt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=db.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=db.ROTATE}break;case Tt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=db.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=db.PAN}break;default:this.state=db.NONE}this.state!==db.NONE&&this.dispatchEvent(ib)}function vb(e){switch(this.state){case db.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case db.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case db.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function yb(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===db.NONE&&(e.preventDefault(),this.dispatchEvent(ib),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ab))}function bb(e){this.enabled!==!1&&this._handleKeyDown(e)}function xb(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Et.ROTATE:if(this.enableRotate===!1){this.state=db.NONE;break}this._handleTouchStartRotate(e),this.state=db.TOUCH_ROTATE;break;case Et.PAN:if(this.enablePan===!1){this.state=db.NONE;break}this._handleTouchStartPan(e),this.state=db.TOUCH_PAN;break;default:this.state=db.NONE}break;case 2:switch(this.touches.TWO){case Et.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=db.TOUCH_DOLLY_PAN;break;case Et.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=db.TOUCH_DOLLY_ROTATE;break;default:this.state=db.NONE}break;default:this.state=db.NONE}this.state!==db.NONE&&this.dispatchEvent(ib)}function Sb(e){switch(this._trackPointer(e),this.state){case db.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case db.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case db.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case db.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=db.NONE}}function Cb(e){this.enabled!==!1&&e.preventDefault()}function wb(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Tb(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Eb(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ru;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=e8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=e8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function e8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?_n:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ml(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function t8(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function n8(e){let t=new Map,n=new Map,r=e.clone();return r8(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function r8(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)r8(e.children[r],t.children[r],n)}var i8=class extends i1{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new d8(e)}),this.register(function(e){return new f8(e)}),this.register(function(e){return new p8(e)}),this.register(function(e){return new S8(e)}),this.register(function(e){return new C8(e)}),this.register(function(e){return new w8(e)}),this.register(function(e){return new h8(e)}),this.register(function(e){return new g8(e)}),this.register(function(e){return new _8(e)}),this.register(function(e){return new v8(e)}),this.register(function(e){return new u8(e)}),this.register(function(e){return new y8(e)}),this.register(function(e){return new m8(e)}),this.register(function(e){return new x8(e)}),this.register(function(e){return new b8(e)}),this.register(function(e){return new c8(e)}),this.register(function(e){return new T8(e,s8.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new T8(e,s8.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new E8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=o0.extractUrlBase(e);a=o0.resolveURL(t,this.path)}else a=o0.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new s1(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ex){try{a[s8.KHR_BINARY_GLTF]=new rx(e)}catch(e){r&&r(e);return}i=JSON.parse(a[s8.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new e5(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case s8.KHR_MATERIALS_UNLIT:a[t]=new l8;break;case s8.KHR_DRACO_MESH_COMPRESSION:a[t]=new ix(i,this.dracoLoader);break;case s8.KHR_TEXTURE_TRANSFORM:a[t]=new ax;break;case s8.KHR_MESH_QUANTIZATION:a[t]=new ox;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function a8(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function o8(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var s8={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},c8=class{constructor(e){this.parser=e,this.name=s8.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Ei);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new a0(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new n0(s),o.distance=c;break;case`spot`:o=new e0(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),xx(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},l8=class{constructor(){this.name=s8.KHR_MATERIALS_UNLIT}getMaterialType(){return cd}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Ei),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ti))}return Promise.all(r)}},u8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},d8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},f8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},p8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_DISPERSION}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},m8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},h8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_SHEEN}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Ei)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ti)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},g8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},_8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_VOLUME}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],Ei),Promise.all(r)}},v8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_IOR}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},y8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_SPECULAR}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],Ei),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ti)),Promise.all(r)}},b8=class{constructor(e){this.parser=e,this.name=s8.EXT_MATERIALS_BUMP}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},x8=class{constructor(e){this.parser=e,this.name=s8.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return o8(this.parser,e,this.name)===null?null:e_}extendMaterialParams(e,t){let n=o8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},S8=class{constructor(e){this.parser=e,this.name=s8.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},C8=class{constructor(e){this.parser=e,this.name=s8.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},w8=class{constructor(e){this.parser=e,this.name=s8.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},T8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},E8=class{constructor(e){this.name=s8.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==ux.TRIANGLES&&e.mode!==ux.TRIANGLE_STRIP&&e.mode!==ux.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new q,a=new Ea,s=new q(1,1,1),c=new wf(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new gf(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ru,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new gf(t.array,t.itemSize,t.normalized))}ws.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ex=`glTF`,tx=12,nx={JSON:0x4e4f534a,BIN:5130562},rx=class{constructor(e){this.name=s8.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,tx),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ex)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-tx,i=new DataView(e,tx),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===nx.JSON){let r=new Uint8Array(e,tx+a,t);this.content=n.decode(r)}else if(r===nx.BIN){let n=tx+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ix=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=s8.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=hx[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=hx[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=dx[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Ei,n)})})}},ax=class{constructor(){this.name=s8.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ox=class{constructor(){this.name=s8.KHR_MESH_QUANTIZATION}},sx=class extends c_{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},cx=new Ea,lx=class extends sx{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return cx.fromArray(i).normalize().toArray(i),i}},ux={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dx={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fx={9728:an,9729:cn,9984:on,9985:ln,9986:sn,9987:un},px={33071:nn,33648:rn,10497:tn},mx={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hx={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},gx={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},_x={CUBICSPLINE:void 0,LINEAR:_i,STEP:gi},vx={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function yx(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Eg({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function bx(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function xx(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Sx(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Cx(e){let t,n=e.extensions&&e.extensions[s8.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+wx(n.attributes):e.indices+`:`+wx(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+wx(e.targets[n]);return t}function wx(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Tx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var Ex=new J,e5=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new a8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new d1(this.options.manager):new c0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new s1(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return bx(i,a,r),xx(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[s8.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(o0.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=mx[r.type],t=dx[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ml(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=mx[r.type],o=dx[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new iu(f,u/s),t.cache.add(n,c)),p=new su(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ml(f,a,d);if(r.sparse!==void 0){let t=mx.SCALAR,n=dx[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ml(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=fx[n.magFilter]||1006,t.minFilter=fx[n.minFilter]||1008,t.wrapS=px[n.wrapS]||1e3,t.wrapT=px[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new _o(e);t.needsUpdate=!0,n(t)}),t.load(o0.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),xx(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[s8.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[s8.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[s8.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vp,pu.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ip,pu.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Eg}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[s8.KHR_MATERIALS_UNLIT]){let e=r[s8.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Ei),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ti)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||vx.OPAQUE;if(l===vx.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===vx.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==cd&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==cd&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==cd){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],Ei)}return i.emissiveTexture!==void 0&&a!==cd&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ti)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),xx(n,i),t.associations.set(n,{materials:e}),i.extensions&&bx(r,n,i),n})}createUniqueName(e){let t=S0.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[s8.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return t5(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Cx(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[s8.KHR_DRACO_MESH_COMPRESSION]?i(o):t5(new ru,o,t),o.mode===ux.TRIANGLE_STRIP?e=e.then(e=>t8(e,1)):o.mode===ux.TRIANGLE_FAN&&(e=e.then(e=>t8(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?yx(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===ux.TRIANGLES||u.mode===ux.TRIANGLE_STRIP||u.mode===ux.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new uf(l,f):new Z(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===ux.LINES)d=new gp(l,f);else if(u.mode===ux.LINE_STRIP)d=new fp(l,f);else if(u.mode===ux.LINE_LOOP)d=new _p(l,f);else if(u.mode===ux.POINTS)d=new Cp(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Sx(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),xx(d,i),u.extensions&&bx(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&bx(r,c[0],i),c[0];let l=new Ts;i.extensions&&bx(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new T1(Ta.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new r0(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xx(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new J;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new hf(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new E_(i,void 0,l);return xx(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Ex)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new df:t.length>1?new Ts:t.length===1?t[0]:new ws)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),xx(o,i),i.extensions&&bx(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ts;n.name&&(i.name=r.createUniqueName(n.name)),xx(i,n),n.extensions&&bx(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(n8(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof pu||e instanceof _o)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(gx[i.path]===gx.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),gx[i.path]){case gx.weights:c=x_;break;case gx.rotation:c=C_;break;case gx.translation:case gx.scale:c=T_;break;default:c=n.itemSize===1?x_:T_}let u=r.interpolation===void 0?_i:_x[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+gx[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Tx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof C_?lx:sx)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t5(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=hx[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return oo.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oo.workingColorSpace}" not supported.`),xx(e,t),function(e,t,n){let r=t.attributes,i=new Sc;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=Tx(dx[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Tx(dx[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new bl;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}async function n5(e){let{scene:t}=await new i8().loadAsync(`./40090.glb`,e);return t.traverse(e=>{e instanceof Z&&(e.castShadow=e.receiveShadow=!0,e.material.side=[`Glass`,`Gasket`,`Lining`].includes(e.material.name)?2:0,e.material.name===`Glass`&&(e.castShadow=!1,e.material.transparent=!0,e.material.depthWrite=!1,e.material.opacity=.49,e.material.envMapIntensity=.72,e.material.color.set(`#263f48`)))}),t}var r5;function i5(){return{skinMap:{value:function(){if(r5)return r5;let e=1024,t=new Uint8Array(e*e*4),n=40090;function r(){return(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)>>>24}for(let e=0;e<t.length;e+=4)t[e]=r(),t[e+1]=r(),t[e+2]=r();for(let n=0;n<3600;n++){let n=(r()<<2)+(r()&3),i=(r()<<2)+(r()&3),a=.8+3.4*(r()/255)**3,o=r()>226?8+r()*.32:0;for(let r=-5;r<=o+5;r++)for(let s=-5;s<=5;s++){let c=Math.hypot(s,r)/a,l=r>0&&r<o?Math.max(0,1-Math.abs(s-Math.sin(r*.09))*.56)*(1-r/o):0;if(c>1&&!l)continue;let u=4*((n+s&1023)+e*(i+r&1023));t[u+3]=Math.max(t[u+3],Math.round(255*Math.max(.72*l,1-c*c)))}}return r5=new ff(t,e,e),r5.wrapS=r5.wrapT=tn,r5.generateMipmaps=!0,r5.magFilter=cn,r5.minFilter=un,r5.anisotropy=4,r5.needsUpdate=!0,r5}()},rainFilm:{value:0},ambientLevel:{value:1}}}var a5=`
  uniform sampler2D skinMap;
  uniform float rainFilm,ambientLevel;
  uniform float relief;
`;function o5(e){return`
    #include <normal_fragment_maps>
    vec4 grainSkin=texture2D(skinMap,${e}*.89);
    vec4 plateSkin=texture2D(skinMap,${e}*vec2(.007,.0026));
    float drops=grainSkin.a*rainFilm;
    float coatWater=rainFilm*(.46+.38*plateSkin.b)+.36*drops;
    vec3 dxSkin=dFdx(-vViewPosition),dySkin=dFdy(-vViewPosition);
    vec3 tx=cross(dySkin,normal),ty=cross(normal,dxSkin);
    float detSkin=dot(dxSkin,tx);
    float bump=relief*(.00009*grainSkin.b+.00051*plateSkin.g)+drops*.00085;
    vec3 gradSkin=(tx*dFdx(bump)+ty*dFdy(bump))*sign(detSkin);
    normal=normalize(normal-gradSkin/max(abs(detSkin),.0000001));
    roughnessFactor=clamp(roughnessFactor+relief*(.053*(plateSkin.r-.5)+.09*(grainSkin.r-.5)),.075,.97);
    roughnessFactor=mix(roughnessFactor,.092+relief*.027,clamp(coatWater,0.,.85));
    diffuseColor.rgb*=1.-coatWater*.105;
  `}function s5(e,t,n){if(n)return e.metalness=0,e.roughness=.087,.16;if(t)return e.metalness=.045,e.roughness=e.name===`Roof`?.48:.286,1;switch(e.name){case`Gasket`:case`Rubber`:return e.metalness=0,e.roughness=.81,1.5;case`Rail`:case`Steel`:case`Bezel`:return e.metalness=.73,e.roughness=.305,.68;case`Frame`:case`Casting`:case`Brake`:case`Tank`:return e.metalness=.28,e.roughness=.68,2.7;default:return .95}}var c5=class e extends Z{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new Y(8355711):new Y(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new du,d=new q,f=new q,p=new q,m=new J,h=new q(0,0,-1),g=new vo,_=new q,v=new q,y=new vo,b=new J,x=new bo(a,o,{samples:l,type:vn}),S=new wg({name:c.name===void 0?`unspecified`:c.name,uniforms:xg.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=()=>{super.dispose(),x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};c5.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var l5=`
  uniform float lineNight;
  uniform bool seated;
  uniform sampler2D lcd;
  uniform vec2 screenSize;
  uniform mat4 screenSpace[2];
`;function u5(){let e=40090,t=new Uint8Array(262144);for(let n=0;n<t.length;n++)e=Math.imul(e,1664525)+0x3c6ef35f>>>0,t[n]=e>>>24;let n=new ff(t,512,512,nr);return n.wrapS=n.wrapT=tn,n.generateMipmaps=!0,n.minFilter=un,n.magFilter=cn,n.needsUpdate=!0,n}var d5=`
  varying vec3 vMetres;
  varying vec3 vSurface;
  uniform sampler2D noiseMap;
  uniform float wear;
  uniform float glazing;
  uniform float retention;
  uniform float substrate;
  uniform sampler2D flankMap;
  uniform mat4 flankProjection;
  uniform float flankLive;
  uniform vec2 doorGrid;
  float grain(vec2 uv) { return texture2D(noiseMap,uv/512.).r; }
  float breakup(vec2 uv) {
    return grain(uv)*.51+grain(uv*3.04)*.27+grain(uv*9.7)*.15+grain(uv*22.1)*.07;
  }
`,f5=`
  vec3 pos=vMetres;
  vec3 nAbs=abs(normalize(vSurface));
  // Anchor texture coordinates to each part even as a wheel rotates or
  // a spring compresses. Keep the large-scale height masks in world space.
  vec2 uv=vPattern;
  float y=pos.y;
  float cloud=breakup(uv*3.8);
  float speck=grain(uv*157.);
  float detail=breakup(uv*29.5);
  float vertical=breakup(uv*vec2(46.,2.3)+.15*detail);
  float dirt=smoothstep(.22,.76,cloud*.5+vertical*.3+detail*.2);
  float chassis=1.-smoothstep(1.47,1.66,y);
  float dust=(1.-smoothstep(.97,2.78,y+.4*(cloud-.5)))*(.09+.42*dirt);
  float station=abs(pos.x);
  float upper=smoothstep(3.32,4.02,y);
  float carbon=exp(-length((pos.xz+vec2(.54,0.))*vec2(.65,1.48)))*upper;
  float seams=abs(fract((pos.x-doorGrid.x)/doorGrid.y)-.5)*2.;
  float edge=smoothstep(.87,1.,seams)*(1.-smoothstep(8.24,8.34,station));
  edge*=smoothstep(1.63,1.68,y)*(1.-smoothstep(3.72,3.76,y));
  float stains=smoothstep(.53,.81,vertical)*(.075+upper*.1+edge*.24);
  float rust=smoothstep(.615,.86,detail+.16*(speck-.5))*(.16+edge*.71+chassis*.49);
  float runoff=exp(-abs(y-2.80)*4.)*smoothstep(10.0,10.42,station);
  float grime=clamp((.1*dirt+stains+edge*.21*dirt+runoff*dirt*.36+
                carbon*(1.25+cloud*.57)+upper*dirt*.24+chassis*.13),0.,.94);
  float fading=(1.-glazing)*wear*retention;
  vec3 paint=diffuseColor.rgb;
  vec3 worn=paint*(1.-grime)*(.91+.22*detail+.09*(speck-.5));
  worn=mix(worn,vec3(.123,.071,.038),rust*.41);
  worn=mix(worn,vec3(.108,.085,.064),dust*(.76+.23*detail));
  if(substrate==1.) {
    // Broad paint fade, discrete chips at door edges and rail dirt on
    // the nose below the glazing, with longer streaks under the lamps.
    float side=abs(pos.z);
    float nose=smoothstep(10.4,10.67,station);
    float drip=exp(-abs(side-.986)*13.)*exp(-abs(y-2.226)*4.);
    drip+=exp(-side*6.)*exp(-abs(y-2.376)*6.);
    float lip=exp(-abs(y-1.875)*16.)*smoothstep(8.5,9.6,station);
    float trail=clamp(nose*drip+lip*.65,0.,1.);
    float dirtFilm=trail*(.42+.36*dirt)+upper*.19*dirt;
    float pit=smoothstep(.78,.94,speck+.26*(detail-.52));
    float chips=pit*clamp(.045+.68*edge+.26*trail,0.,1.);
    worn=mix(worn,vec3(.26,.31,.34),upper*.068*cloud);
    worn=mix(worn,vec3(.075,.045,.029),dirtFilm*(.58+.58*vertical));
    worn=mix(worn,vec3(.17,.129,.094),chips);
    roughnessFactor+=wear*(chips*.29+.14*dirtFilm);
  }else if(substrate==2.){
    // Buffer contact patch and dry, exposed rim. Use metres so both
    // opposed pairs have different wear but the same contact radius.
    vec2 q=vec2(abs(pos.z)-.95,y-1.09);
    float r=length(q*vec2(.93,1.08));
    float smear=1.-smoothstep(.15,.196,r+.137*(cloud-.5)+.053*(detail-.5));
    float grooves=grain(vec2(r*384.,.5));
    vec3 dry=vec3(.24,.222,.191)*(.68+.46*detail+.19*grooves);
    vec3 grease=vec3(.049,.047,.045)*(.38+detail+.34*grooves);
    worn=mix(dry,grease,smear);
    roughnessFactor=mix(roughnessFactor,.55-.29*smear+.15*(speck-.5),wear);
  }else if(substrate==3.){
    // Cast parts accumulate brake dust in their rough surfaces.
    float fleck=smoothstep(.64,.96,speck*.64+detail*.5);
    worn*=.79+.27*detail+.21*speck;
    worn=mix(worn,vec3(.292,.23,.157),fleck*.115);
    roughnessFactor+=.082*(speck-.5);
  }else if(substrate==4.){
    // Polished knuckle faces and handling scratches.
    float rub=nAbs.x*smoothstep(11.32,11.48,station);
    worn=mix(worn,vec3(.31,.284,.243),rub*(.16+.59*detail));
    roughnessFactor-=rub*wear*.23;
  }
  diffuseColor.rgb=mix(paint,worn,fading);
  roughnessFactor=clamp(roughnessFactor+fading*(.13*dirt+.25*dust+.12*stains),.06,.96);
`,p5=`
  // Ambient occlusion under the frame, along the walkway and behind the pilasters.
  float deckShadow=1.-.41*exp(-abs(y-1.62)*8.)*(1.-smoothstep(1.1,1.55,abs(pos.z)));
  float railShadow=1.-.37*chassis*(1.-smoothstep(.62,1.47,abs(pos.z)));
  float reveal=1.-.41*exp(-abs(y-1.25)*4.2)*chassis;
  float corners=1.-.34*exp(-abs(station-8.4)*3.8)*(1.-smoothstep(1.03,1.42,abs(pos.z)));
  float bay=(1.-smoothstep(1.1,1.46,abs(pos.z)))*(1.-smoothstep(8.06,8.42,station));
  float eaves=1.-bay*.42*exp(-abs(y-3.754)*14.);
  float well=smoothstep(4.34,4.75,station)*(1.-smoothstep(9.5,9.86,station));
  float recess=1.-well*chassis*.43*(1.-smoothstep(1.04,1.52,abs(pos.z)));
  outgoingLight*=deckShadow*railShadow*reveal*corners*eaves*recess;
  // Diffuse bounce from ballast opens up the shadowed wheel wells.
  outgoingLight+=diffuseColor.rgb*chassis*.16*ambientLevel*(.35+.65*nAbs.z)*recess;
  // The neighbouring coach projects its mirror onto the same side of the
  // locomotive. Fall back to the HDR environment away from that plane.
  if(flankLive>0. && nAbs.z>.88 && y>1.6 && (substrate==1. || glazing>0.)) {
    vec4 clip=flankProjection*vec4(pos,1.);
    vec2 uvMirror=clip.xy/max(.01,clip.w);
    vec2 edgeMirror=abs(uvMirror-.5);
    float valid=step(.01,clip.w)*(1.-smoothstep(.425,.50,max(edgeMirror.x,edgeMirror.y)));
    float rimFilm=pow(1.-clamp(abs(dot(normalize(pos-cameraPosition),normalize(vSurface))),0.,1.),4.);
    vec3 reflection=texture2D(flankMap,uvMirror).rgb;
    float gloss=mix(.045+.26*rimFilm+.095*coatWater,.48+.28*rimFilm,glazing);
    outgoingLight=mix(outgoingLight,reflection,valid*gloss*(1.-.5*grime));
  }
  #ifdef CAB_GLASS
  {
    vec3 reflected=reflect(normalize(pos-cameraPosition),normalize(vSurface));
    float alt=reflected.y+.13*(y-3.2)+.026*cloud;
    float haze=smoothstep(-.23,.17,alt);
    vec3 viewColor=mix(vec3(.011,.019,.022),vec3(.26,.38,.44),haze);
    viewColor=mix(viewColor,vec3(.035,.105,.18),smoothstep(.12,.91,alt));
    // A broad skyline and soft window reflections break up the flat tint.
    vec2 horizon=vec2(atan(reflected.z,reflected.x)*29.,alt*26.);
    float sky=breakup(horizon*vec2(.78,2.6));
    viewColor=mix(viewColor,vec3(.83,.85,.85),smoothstep(.56,.87,sky)*.32*haze);
    viewColor*=.56+.44*smoothstep(-.09,-.07,alt-.095*grain(vec2(floor(horizon.x*3.),0.)));
    float edgeFade=smoothstep(.19,.49,abs(y-3.17));
    outgoingLight=mix(outgoingLight,viewColor,.42)*(1.-.34*edgeFade);
    outgoingLight+=vec3(.058,.052,.047)*wear*(.12*dirt+edgeFade*.62);
    
  if(lineNight>=0.) {
    // Dim the daytime environment. Keep the tinted transmission and let
    // the platform lamps slide across the outside of the polished pane.
    outgoingLight *= mix(vec3(.36,.37,.42),vec3(.055,.086,.15),lineNight);
    if(seated) {
      vec3 echo=vec3(0.);
      for(int i=0;i<2;i++){
        vec3 origin=(screenSpace[i]*vec4(pos,1.)).xyz;
        vec3 ray=mat3(screenSpace[i])*reflected;
        float distanceToScreen=-origin.z/max(.001,ray.z);
        vec2 uv=.5+(origin.xy+distanceToScreen*ray.xy)/screenSize;
        if(ray.z>.001 && distanceToScreen>0. && distanceToScreen<2.
          && max(abs(uv.x-.5),abs(uv.y-.5))<.5) {
          echo+=texture2D(lcd,uv,1.25).rgb;
        }
      }
      outgoingLight += echo*mix(.17,.48,lineNight);
    } else {
      #if NUM_POINT_LIGHTS > 0
        vec3 mirror=mat3(viewMatrix)*reflected;
        for(int i=0;i<NUM_POINT_LIGHTS;i++){
          if(pointLights[i].distance < 20.) continue;
          vec3 delta=pointLights[i].position+vViewPosition;
          float dist=length(delta);
          float glint=max(0.,dot(mirror,delta/max(.001,dist)));
          outgoingLight+=pointLights[i].color*(pow(glint,205.)+.038*pow(glint,23.))
            *(1.-smoothstep(12.,21.,dist))/(5.+.6*dist*dist);
        }
      #endif
    }
  }

  }
  #endif
`,m5=`
  vec3 a = abs(normalize(vSurface));
  vec2 uv = a.y>.68 ? vMetres.zx : (a.x>a.z ? vMetres.zy : vMetres.xy);
  float fine = grain(uv*480.)-.5;
  float grainVariation = breakup(uv*80.)-.5;
  float patches = breakup(uv*13.)-.5;
  float streak = grain(uv*vec2(46.,730.))-.5;
  float smudge = smoothstep(-.08,.32,patches+grainVariation*.35);
  if(finishType==1.) {
    // Drawn metal on the shafts and fasteners.
    diffuseColor.rgb*=1.+streak*.29+fine*.18;
    roughnessFactor+=streak*.18+wear*smudge*.17;
  }else if(finishType==2.) {
    // Pebbled vinyl, softened around the cushion centre.
    diffuseColor.rgb*=1.+fine*.47+grainVariation*.26+wear*patches*.4;
    roughnessFactor+=fine*.27+grainVariation*.16-wear*smudge*.19;
  }else if(finishType==3.){
    // Moulded handles catch a softer highlight where they've been handled.
    diffuseColor.rgb*=1.+fine*.28+wear*patches*.33;
    roughnessFactor+=fine*.16+grainVariation*.18-wear*smudge*.13;
  }else{
    vec2 p=vec2(vMetres.x,-vMetres.z);
    float bases=min(length(p-vec2(.854,-.3)),length(p-vec2(.854,-.084)));
    float nearBrake=1.-smoothstep(.087,.15,bases);
    float pivot=length((p-vec2(.944,-.674))*vec2(1.8,1.));
    float lever=abs(p.y+1.027);
    float hand=exp(-9.*abs(p.x-1.09));
    float touch=clamp(nearBrake+exp(-pivot*10.)+exp(-lever*14.)+hand,0.,1.);
    float worktop=step(2.48,vMetres.y)*(1.-step(2.54,vMetres.y))*a.y;
    float polish=touch*worktop*wear;
    float scratches=smoothstep(.27,.43,streak+fine*.22);
    float rubbed=polish*(smudge*.29+scratches*.58);
    float shadow=worktop*(nearBrake*.36+exp(-abs(p.x-.61)*32.)*.42);
    diffuseColor.rgb*=1.+fine*.22+grainVariation*.16+wear*(patches*.39+fine*.08)-shadow;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.32,.26),rubbed*.52);
    roughnessFactor+=fine*.19+grainVariation*.17-polish*.14;
  }
  roughnessFactor=clamp(roughnessFactor,.12,.93);
`;function h5(e,t,n){let r={Chrome:1,Vinyl:2,SeatTrim:2,Bakelite:3,Key:3,Mushroom:3,Deck:4,Console:4,Pedal:4,CabWall:4};r[e.name]&&(e.onBeforeCompile=i=>{i.uniforms.noiseMap=t,i.uniforms.wear=n,i.uniforms.finishType={value:r[e.name]},i.vertexShader=`varying vec3 vMetres; varying vec3 vSurface;
`+i.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMetres=position;vSurface=normal;`),i.fragmentShader=d5+`uniform float finishType;
`+i.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+m5)})}var g5=[`coach`,`entrance`,`window`,`aisle`,`tail`,`link`,`rake`,`detail`,`generator`,`platform`];async function _5(){let e=new i8,[t,n]=await Promise.all([e.loadAsync(`./lwaccn.glb`),e.loadAsync(`./lwlrrm-kit.glb`)]),r=function(){let e=new c5(new dg,{textureWidth:512,textureHeight:288,multisample:0,clipBias:.002}),t=e.material,n={...i5(),grit:{value:u5()},serviceWear:{value:1},reflectionMap:{value:e.getRenderTarget().texture},reflectionMatrix:{value:new J},liveReflection:{value:0}},r=new q,i=new q,a=new J,o=-1/0,s,c=new Set;return{finish:function(e){if(c.has(e))return;c.add(e);let t=e.name===`Pane`,r=[`Crimson`,`Skirt`,`Roof`].includes(e.name);t&&(e.transparent=!0,e.depthWrite=!1,e.side=2,e.roughness=.12,e.envMapIntensity=1.35);let i=s5(e,r,t),a=t?2:+!!r;e.customProgramCacheKey=()=>`lhb-finish-`+a,e.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{relief:{value:i}}),e.vertexShader=`varying vec3 carLocal, carWorld, carNormal;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        carLocal=position;
        carNormal=mat3(modelMatrix)*normal;
        carWorld=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=a5+`
        #define LHB_MODE ${a}
        varying vec3 carLocal, carWorld, carNormal;
        uniform sampler2D grit, reflectionMap;
        uniform mat4 reflectionMatrix;
        uniform float serviceWear, liveReflection;
        float grainAt(vec2 uv){return texture2D(grit,uv/512.).r;}
      `+e.fragmentShader.replace(`#include <normal_fragment_maps>`,o5(`panelUV`)).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        vec3 axis=abs(normalize(carNormal));
        vec2 panelUV=axis.y>.72 ? carLocal.xz : (axis.x>axis.z ? carLocal.zy : carLocal.xy);
        float fleck=grainAt(panelUV*174.);
        float fade=grainAt(panelUV*3.2);
        float drip=grainAt(panelUV*vec2(62.,1.9)+fleck*.13);
        float heightLH=carLocal.y;
        float sill=1.-smoothstep(1.01,2.16,heightLH+.22*(fade-.5));
        float runoff=smoothstep(.55,.94,drip)*(.076+.105*sill);
        float soot=smoothstep(3.44,3.96,heightLH)*(.08+.21*fade);
        float film=serviceWear*(runoff+soot+.18*fade+.19*sill);
        #if LHB_MODE != 2
          diffuseColor.rgb*=1.-film+.09*serviceWear*(fleck-.5);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.099,.066,.042),
            serviceWear*sill*(.05+.26*fade+.17*drip));
          roughnessFactor=clamp(roughnessFactor+.32*film+.07*(fleck-.5),.09,.96);
        #endif
      `).replace(`#include <opaque_fragment>`,`
        #if LHB_MODE == 0
          outgoingLight*=.70+.30*smoothstep(.35,1.46,heightLH);
        #else
          vec3 N=transformDirectionByInverseViewMatrix(normal,viewMatrix);
          vec3 incident=normalize(carWorld-cameraPosition);
          vec3 ray=reflect(incident,N);
          float edgeLH=pow(clamp(1.-abs(dot(incident,N)),0.,1.),4.);
          float skyBand=smoothstep(-.14,.18,ray.y+.022*fade);
          vec3 imageLH=mix(vec3(.042,.052,.035),vec3(.44,.61,.78),skyBand);
          imageLH*=ambientLevel;
          vec4 proj=reflectionMatrix*vec4(carWorld,1.);
          vec2 sampleUV=proj.xy/max(.01,proj.w);
          vec2 border=abs(sampleUV-.5);
          float strength=liveReflection*(1.-smoothstep(.46,.5,max(border.x,border.y)))*
            (1.-smoothstep(24.,58.,length(carWorld-cameraPosition)))*step(.01,proj.w);
          if(strength>0.) imageLH=mix(imageLH,texture2D(reflectionMap,sampleUV).rgb,strength);
          vec3 streak=vec3(0.);
          #if NUM_POINT_LIGHTS > 0
            vec3 beamLH=mat3(viewMatrix)*ray;
            for(int i=0;i<NUM_POINT_LIGHTS;i++){
              if(pointLights[i].distance<20.) continue;
              vec3 delta=pointLights[i].position+vViewPosition;
              float dist=length(delta);
              float peak=max(0.,dot(beamLH,delta/max(.01,dist)));
              streak+=pointLights[i].color*(pow(peak,185.)+.08*pow(peak,18.))
                *(1.-smoothstep(11.,21.,dist))/(4.+.58*dist*dist);
            }
          #endif
          #if LHB_MODE == 2
            outgoingLight += (.32+.56*edgeLH)*imageLH*(1.-film*.53)+streak;
            outgoingLight += serviceWear*vec3(.03,.026,.02)*runoff;
          #else
            float coat=(.034+.32*edgeLH+.085*coatWater)*axis.z*(1.-film);
            outgoingLight+=coat*imageLH+.42*streak;
            outgoingLight*=1.-.24*exp(-abs(heightLH-3.405)*19.);
          #endif
        #endif
        #include <opaque_fragment>`)}},reflect:function(c,l,u,d,f,p,m){if(n.liveReflection.value=0,!f||p||(r.set(0,0,1).transformDirection(f.matrixWorld),e.position.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(u.matrixWorld).sub(e.position),r.dot(i)<0&&r.negate(),r.dot(i)<1.7))return;n.liveReflection.value=1;let h=performance.now();if(m&&f===s&&h-o<48)return;s=f,o=h,e.position.addScaledVector(r,1.62),e.quaternion.setFromUnitVectors(i.set(0,0,1),r),e.updateMatrixWorld();let g=c.shadowMap.needsUpdate;c.shadowMap.needsUpdate=!1,d.visible=!1;try{e.onBeforeRender(c,l,u,e.geometry,t,d),n.reflectionMatrix.value.multiplyMatrices(t.uniforms.textureMatrix.value,a.copy(e.matrixWorld).invert())}finally{d.visible=!0,c.shadowMap.needsUpdate=g}},uniforms:n}}(),i=new Ts;i.name=`Passenger train`;let a=new Map,o=new q,s=[],c,l=-1,u=!1;return{root:i,pose:function(e,o,d){i.visible=!!e.coach,e.cars.length!==l&&(l=e.cars.length,i.clear(),s=e.cars.map(({id:e})=>{a.has(e)||a.set(e,function(e,t,n,r){e.name=t;let i=t=>e.getObjectByName(t),a=i(`CoachBody`),o=i(`Interior`),s=t.startsWith(`G`);s&&a.add(n.clone());let c=i(`EndDetails`),l=[i(`EndDetails_Cross`),i(`CoachBody_Tail`)],u=s?void 0:function(e){let t=new wf(new pg(1,10,8),new Eg({color:3222571}),54),n=new ws;for(let e=0;e<18;e++){let r=(e*5%9-4)*z.estimated.bayPitch+.27*Math.sin(e*3.7),i=e%2?1.264:-1.271,a=2.354+.071*Math.cos(e*2.1);[[r,a,i,.103,.137,.111],[r,a-.137,i,.057,.11,.062],[r+.022,a-.397,i,.214,.281,.123]].forEach(([r,i,a,o,s,c],l)=>{n.position.set(r,i,a),n.scale.set(o,s,c),n.rotation.z=.134*Math.sin(12*e),n.updateMatrix(),t.setMatrixAt(3*e+l,n.matrix)})}return t.computeBoundingSphere(),e.add(t),t}(a),d=new Map,f=new Map,p=i(`SideDetail`);e.traverse(e=>{if(!(e instanceof Z)||e===u)return;let t=e.material;e.receiveShadow=!0,e.castShadow=t.name!==`Pane`&&e.parent!==o,t.name===`Pane`&&(d.has(t)||d.set(t,t.clone()),t=e.material=d.get(t)),e.parent!==o&&![`Tail`,`Cross`].includes(t.name)&&r.finish(t),f.set(t.name,t)}),function(e,t){function n(t,n,r,i,a,o,s){let c=document.createElement(`canvas`);c.height=128,c.width=Math.round(128*i/a);let l=c.getContext(`2d`);o&&(l.fillStyle=o,l.fillRect(0,0,c.width,128),l.strokeStyle=s,l.lineWidth=4,l.strokeRect(5,5,c.width-10,118)),l.fillStyle=s,l.textAlign=`center`,l.textBaseline=`middle`,l.font=`bold 85px Arial, sans-serif`,l.fillText(t,c.width/2,69,c.width-30);let u=new Ep(c);u.colorSpace=Ti,u.anisotropy=4;let d=new Eg({map:u,alphaTest:.35}),f=new dg(i,a);for(let t of[-1,1]){let i=new Z(f,d);i.position.set(n*t,r,1.625*t),i.rotation.y=t<0?Math.PI:0,i.receiveShadow=!0,e.add(i)}}let r=Number(t.slice(1));if(t.startsWith(`G`))n(`LUGGAGE   BRAKE  &  GENERATOR  CAR`,-3.6,3.164,5.48,.235,``,`#ffedbe`),n(`LWLRRM     NF   20`+(3100+r),8.3,3.12,2.37,.21,``,`#ffedbe`),n(`सामान`,4.6,1.923,.82,.24,`#ffd762`,`#231b16`);else{n(t,0,3.08,.45,.46,`#ffcc3a`,`#251d13`),n(`AC THREE TIER`,5.05,3.12,2.32,.23,``,`#fff1c7`),n(`वातानुकूलित ३ टियर`,-5.05,3.12,2.45,.25,``,`#fff1c7`),n(`पू सी    NF   `+(214505+r),-8.57,3.12,2.23,.22,``,`#fff1c7`),n(`NEW JALPAIGURI    •    HOWRAH`,8.55,3.08,2.34,.26,`#ffd457`,`#251d13`),n(`LWACCN    72`,-8.94,1.43,1.22,.19,``,`#21231f`);for(let[e,t]of[[-9.12,`1 – 36`],[9.12,`37 – 72`]])n(t,e,2.5,.59,.19,`#f7e5b3`,`#282118`);n(`TARE 45.60 t    •    110 V`,6.42,1.38,1.49,.127,``,`#373631`),n(`EMERGENCY WINDOW`,-3.68,1.797,1.09,.092,``,`#fff6dc`),n(`आरक्षण    RESERVATION`,9.2,2.107,1.071,.129,`#f0e5c9`,`#29261b`),n(`ENTRY`,-9.382,2.167,.449,.131,``,`#fff6dc`)}}(a,t);let m=[0,1].map(e=>({pivot:i(`FIAT_`+e),wheels:[0,1].map(t=>i(`Wheelset_`+e+`_`+t)),doors:[0,1].map(t=>i(`Entry_`+e+`_`+t))})),h=new q(0,1,0),g=new q,_=new q,v=new Ts,y=new rm(3.65,.86,2.33);for(let e of[-1,1]){let t=new Z(y,f.get(`Frame`));t.position.set(e*z.pivotSpacing/2,.53,0),v.add(t)}return e.add(v),{root:e,body:a,pose:function(t,n,r,i){for(let e of l)e.visible=n===t.cars.at(-1);u&&(u.count=3*Math.round(n.passengers/4),u.visible=!i);let o=t.ride.frame,c=n.frame;e.position.set(c.x-o.x,c.y-o.y,c.z-o.z).applyAxisAngle(h,o.heading),e.rotation.y=o.heading-c.heading,a.rotation.set(n.lean.value,0,n.pitch.value),a.position.set(n.pitch.value,n.bounce.value,0),m.forEach(({pivot:e,wheels:r,doors:i},a)=>{let o=c.pivots[a],l=n.station+e.position.x,u=C(l-z.wheelbase/2),d=C(l+z.wheelbase/2);e.position.y=(u+d)/2-c.y,e.rotation.set(o.bank,c.heading-o.heading,(d-u)/z.wheelbase,`YXZ`),r.forEach(e=>e.rotation.z=n.angle),i.forEach((e,n)=>e.rotation.y=(a===n?1:-1)*1.49*(s||n!==1?0:t.entries.fraction))});let d=r&&t.powered,p=f.get(`Tail`);p.emissive.setHex(0xff1103),p.emissiveIntensity=r?3.2:.4;let g=f.get(`Pane`);g.opacity=i?.1:d?.26:.69,g.emissive.setHex(d?0xefcc8c:0),g.emissiveIntensity=i?.04:.16;for(let e of[`Cushion`,`Wall`,`Blue`,`Curtain`,`Lamp`]){let n=f.get(e);n.emissive.copy(n.color),n.emissiveIntensity=t.powered?e===`Lamp`?1.5:r?.53:.16:.008}e.updateMatrixWorld(!0)},follow:function(t,n,r){if(!g5.includes(n))return;let i=r?e:a,o=48;n===`entrance`?(g.set(-10.45,2.78,1.98),_.set(-28,1.79,.41)):n===`window`?(g.set(.11,2.27,1.18),_.set(-.26,2.25,2.3),o=64):n===`aisle`?(g.set(7.4,2.81,-.61),_.set(-6,1.56,-.39),o=68):n===`link`?(g.set(-12.12,.52,1.62),_.set(-12,1.01,0)):n===`platform`?(g.set(-8.12,2.32,-3.18),_.set(-12.72,2.01,-1.14),o=54):n===`rake`?(g.set(30,13.4,14.2),_.set(-21,.1,-.45),o=46):n===`detail`||n===`generator`?(g.set(10.1,2.52,5.69),_.set(4.38,2.17,0),o=37):n===`tail`?(g.set(19.6,3.94,-3.52),_.set(8,2.22,0),o=37):(g.set(19.5,4.7,9.2),_.set(-.72,1.97,0),o=39),t.position.copy(i.localToWorld(g)),t.lookAt(i.localToWorld(_)),t.fov=Math.min(84,Math.max(o,o*1.35/t.aspect)),t.updateProjectionMatrix()},detail:function(t,n){let r=t.distanceToSquared(e.position);e.visible=r<(n+16)**2,o.visible=!s&&r<2025,p.visible=r<2304,c.visible=r<5625||l[0].visible,v.visible=r>3844;for(let e of m)e.pivot.visible=!v.visible}}}(t.scene.clone(),e,n.scene,r));let o=a.get(e);return i.add(o.root),o}));let f=d===`ride`?s[0]:d===`tail`||d===`rake`?s.at(-1):d===`link`||d===`generator`?s[0]:s.find(t=>t.root.name===e.viewCar)??s[0];c=f,u=[`ride`,`entrance`,`coach`,`detail`,`generator`,`rake`,`tail`,`platform`].includes(d),s.forEach((t,n)=>t.pose(e,e.cars[n],o,f===t&&(d===`window`||d===`aisle`)))},follow:function(e,t,n){c?.follow(e,t,n)},prepare:function(e,t,n,a,l){o.setFromMatrixPosition(n.matrixWorld);let d=t.fog instanceof oc?t.fog.far:220;for(let e of s)e.detail(o,d);if(r.reflect(e,t,n,i,u?c?.body:void 0,a,l),r.uniforms.liveReflection.value)return r.uniforms},sideMount(e){return e?s[0]?.root:s[0]?.body},get focus(){return c?.root},surface(e,t){r.uniforms.rainFilm.value=e,r.uniforms.ambientLevel.value=t},setWear(e){r.uniforms.serviceWear.value=Number(e)}}}var v5=`
  vec3 V = normalize(vViewPosition);
  vec3 reflectedRay = reflect(-V,normal);
  float grazing = 1.-clamp(dot(normal,V),0.,1.);
  vec3 glints = vec3(0.);
  #if NUM_POINT_LIGHTS > 0
    for(int i=0;i<NUM_POINT_LIGHTS;i++){
      if(pointLights[i].distance < 20.) continue;
      vec3 delta = pointLights[i].position+vViewPosition;
      float dist = length(delta);
      vec3 L = delta/max(.001,dist);
      float amount = max(0.,dot(reflectedRay,L));
      // Spread a tube's reflection over a wider angle at close range.
      float lobe = pow(amount, mix(54.,360.,smoothstep(1.,10.,dist)));
      float tail = pow(amount,12.)*.07;
      glints += pointLights[i].color*(lobe+tail)*(1.-smoothstep(11.,21.,dist))
              / (7.+dist*dist*.52);
    }
  #endif
`;function y5(e={value:0}){let t=u5(),n=new Eg({roughness:.91});return n.onBeforeCompile=n=>{n.uniforms.rain=e,n.uniforms.grainMap={value:t},n.vertexShader=`varying vec3 slab; varying vec2 tile;
`+n.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        slab=(instanceMatrix*vec4(position,1.)).xyz;
        tile=position.xz*vec2(4.,8.);
      `),n.fragmentShader=`
      uniform float rain;
      uniform sampler2D grainMap;
      varying vec3 slab;
      varying vec2 tile;
      float grit(vec2 p){ return texture2D(grainMap,p/512.).r; }
    `+n.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        vec2 p=slab.xz;
        float aggregate=grit(p*105.);
        float patches=.53*grit(p*.71)+.26*grit(p*2.37)+.14*grit(p*7.5)+.07*aggregate;
        float wet=smoothstep(.48,.64,patches+.146*rain);
        vec2 seam=abs(fract(tile+.5)-.5);
        vec2 grout=1.-smoothstep(vec2(.002),.009+fwidth(tile),seam);
        float joint=max(grout.x,grout.y)*(1.-smoothstep(.02,.18,length(fwidth(tile))));
        float variation=grit(floor(tile)+floor(slab.x/3.)*32.);
        diffuseColor.rgb *= (.76+.39*aggregate+.14*variation)*(1.-.44*wet)*(1.-.55*joint);
        roughnessFactor=mix(.89,.16,wet*(1.-joint));
      `).replace(`#include <opaque_fragment>`,v5+`
        outgoingLight += wet*(1.-joint)*(.12+.88*grazing)*glints;
        outgoingLight += wet*pow(grazing,3.)*vec3(.026,.044,.072);
        #include <opaque_fragment>
      `)},n}function b5(){let e=u5(),t=new Eg({roughness:.86});return t.onBeforeCompile=t=>{t.uniforms.grain={value:e},t.vertexShader=`varying vec3 metre; varying vec3 part; varying vec3 extent;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          metre=(instanceMatrix*vec4(position,1.)).xyz;
          extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        #else
          metre=position;
          extent=vec3(1.);
        #endif
        part=position;
      `),t.fragmentShader=`
      varying vec3 metre; varying vec3 part; varying vec3 extent;
      uniform sampler2D grain;
      float dust(vec2 p){return texture2D(grain,p/512.).r-.5;}
    `+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 p=vec2(metre.x+metre.z,metre.y+.43*metre.z);
      float chips=.35*dust(p*177.)+.29*dust(p*39.)+.22*dust(p*6.)+.23*dust(p*1.4);
      float stains=dust(p*vec2(11.,.82))+.5*dust(p*vec2(43.,1.42));
      float base=smoothstep(-.46,1.19,metre.y+.29*stains);
      float eave=smoothstep(.0,.18,.5-part.y);
      float wall=step(2.,extent.y)*step(2.,extent.x)*step(2.,extent.z);
      float roof=step(3.,extent.x)*step(2.,extent.z)*(1.-step(.21,extent.y));
      if(wall>.5) {
        vec2 face=vec2(part.x*extent.x+part.z*extent.z,part.y*extent.y);
        vec2 brick=face/vec2(.251,.089);
        brick.x+=.5*mod(floor(brick.y),2.);
        float fired=dust(floor(brick)+91.);
        vec2 seam=abs(fract(brick)-.5);
        float mortar=smoothstep(.41,.48,max(seam.x,seam.y));
        float sharp=1.-smoothstep(.25,1.35,length(fwidth(brick)));
        vec3 clay=mix(vec3(.36,.119,.066)*(1.+.53*fired*sharp),vec3(.4,.31,.225),mortar*sharp);
        float wear=.64*dust(face*1.5)+.29*dust(face*5.)+.18*chips-.09*base;
        float exposed=max(1.-step(.16,diffuseColor.g),smoothstep(.26,.34,wear));
        diffuseColor.rgb=mix(diffuseColor.rgb,clay,exposed);
        diffuseColor.rgb*=1.-.28*smoothstep(.11,.47,stains);
      }
      float ribs=sin(67.*metre.x)*(1.-smoothstep(.014,.07,fwidth(metre.x)));
      diffuseColor.rgb *= (.82+chips+.21*stains)*(.64+.36*base)
         * (1.-wall*.42*(1.-eave))*(1.+roof*.3*ribs);
    `)},t}var x5=new q(-1,.237,.66).normalize();function S5(e,t,n,r){if(!e)return r;let i=n*e.side,a=Math.min(t,63-t,i-4,36-i),o=Ta.smoothstep(a,0,3.7),s=Math.min(a-4,Math.abs(t-e.divide),Math.abs(i-21)),c=.07*Math.sin(t*1.4+n*.9)+.042*Math.sin(2.75*n-t),l=e.level+.21+c-.58*Ta.smoothstep(s,0,1.26);return Ta.lerp(r,l,o)}function C5(e){let t=[],n=[],r=[];for(let i=0;i<e;i++){let e=t.length/3,a=i*2.4,o=Math.cos(a),s=Math.sin(a),c=.39+.81*y(i,17),l=.19+y(i,23)*.72,u=.26*y(i,8),d=.32*(y(i,3)-.5);for(let[e,r,a]of[[u,0,.049],[u+l*.31,c*.64,.033]])for(let c of[-1,1]){t.push(o*e-s*a*c,r,s*e+o*a*c);let l=r?.64+.35*y(i,1):.14;n.push(l,l,l*.77)}t.push(o*l+d,c,s*l),n.push(1.23,1.13,.91),r.push(e,e+1,e+2,e+2,e+1,e+3,e+2,e+3,e+4)}let i=new ru;return i.setAttribute(`position`,new X(t,3)),i.setAttribute(`color`,new X(n,3)),i.setIndex(r),i.computeVertexNormals(),i}var w5=4e3,T5=[2.4,4,6,8,9,10,13,17,20,21,22,26,29,31,32,34,36,42,51,64,79,96,116,140,170,202,240],E5=[...T5.map(e=>-e).reverse(),0,...T5.map(e=>e+xe)],e7=E5.length,t7=50;function n7(e,t){let n=Ta.smoothstep(Math.abs(t),7,26);return Math.min(1,Math.abs(t)/17)*(.44*Math.sin(e/19+t/8)+.19*Math.sin(t+e/5))+n*(1.56*Math.sin(e/114)+1.13*Math.cos(t/26+e/194))}function r7(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`#fff`),n.addColorStop(.12,`#ffffffe0`),n.addColorStop(.25,`#ffffff60`),n.addColorStop(.58,`#ffffff16`),n.addColorStop(1,`#ffffff00`),t.fillStyle=n,t.fillRect(0,0,128,128),new Ep(e)}function i7(e,t){let n=[],r=2500136,i=4737092;function a(e,t,r,i,a){let o=e.translate(r,i,a),s=new Y(t),c=new ml(new Float32Array(3*o.attributes.position.count),3);for(let e=0;e<c.count;e++)c.setXYZ(e,s.r,s.g,s.b);o.setAttribute(`color`,c),n.push(o)}function o(e,t,n,r,i,o,s,c=0){a(new rm(i,o,s).rotateZ(c),e,t,n,r)}let s=e?9.85:6.55;o(r,0,1.05,0,2*s,.36,2.88),o(i,0,.69,0,e?5.9:3.8,.5,2.01);for(let t of[-1,1]){let n=t*(e?5.87:4.41);o(r,t*s,1.08,0,1.03,.28,.29);for(let t of[-1,1]){o(i,n,.61,t*1.14,e?4.73:3.36,.31,.23);for(let s of e?[-1.8,0,1.8]:[-1.03,1.03])a(new am(.46,.46,.19,18).rotateX(Math.PI/2),r,n+s,.46,t*.87),o(r,n+s,.49,t*1.25,.32,.31,.16),o(i,n+s,.48,t*1.35,.21,.19,.086)}}if(e){o(t,0,2.51,0,19.65,2.69,3.07),o(7698042,0,3.91,0,19.74,.21,3.14),o(7368040,0,4.06,0,19.45,.15,2.54),o(0xe8bb52,0,2.46,0,19.73,.28,3.09),o(0xe2d8ad,0,1.44,0,19.73,.085,3.09);for(let e of[-1,1]){o(2434852,9.844,3.18,e*.71,.06,.83,1.27),o(2505799,9.881,3.18,e*.71,.027,.73,1.16);for(let t=0;t<7;t++)o(r,9.92,2.87+t*.1,e*.71,.028,.024,1.21);o(r,9.94,1.015,e*.97,.38,.31,.33),o(0xddd8c3,10.14,1.015,e*.97,.09,.37,.39),o(i,9.63,.61,0,.21,.76,2.78),o(i,e*5,4.28,0,2,.27,1.28);for(let n of[-1,1]){let a=n*1.55;o(r,e*8.94,3.18,a,1.15,.81,.055),o(2635070,e*8.94,3.18,a*1.025,1.04,.7,.036),o(4798004,e*7.77,2.48,a,.86,2.26,.045),o(t,e*7.77,2.48,a*1.014,.79,2.19,.05),o(r,e*7.77,3.12,a*1.04,.51,.59,.03);for(let t=0;t<4;t++)o(i,e*7.77,1.32-.22*t,a,.71,.052,.17);for(let t=0;t<3;t++){let n=e*(1.24+2.18*t);o(r,n,3.15,a,1.62,.78,.067);for(let e=0;e<7;e++)o(i,n,2.84+.1*e,a*1.035,1.56,.047,.055)}}}for(let e of[-1,1])o(7354921,-5.61,4.58,e*.47,2.31,.072,.073,.46),o(i,-5.61,5.2,e*.47,2.19,.062,.064,-.33);o(r,-6.61,5.48,0,.19,.055,1.87)}else{o(t,0,2.46,0,s*2,2.58,3.08),o(6708307,0,3.84,0,s*2,.22,3.14),o(6379342,0,4,0,s*2,.11,2.22);for(let e of[-1,1]){for(let n=-7;n<=7;n++)o(t,n*.917,2.5,e*1.548,.103,2.48,.119);o(i,0,2.33,e*1.634,2.28,2.21,.073),o(t,0,2.34,e*1.68,2.21,2.13,.046);for(let t=0;t<4;t++)o(i,0,1.42+t*.56,e*1.71,2.24,.066,.041);for(let t of[-1,1]){let n=4.15*t;o(3947062,n,2.75,e*1.56,.69,.61,.044);for(let t=0;t<5;t++)o(0xe2d8ad,n,2.92-.085*t,e*1.586,.54-t%3*.095,.029,.012);o(0xb79649,n,1.39,e*1.59,.44,.093,.019),o(i,t*1.04,2.29,e*1.748,.048,1.81,.043),o(7828073,t*.24,2.09,e*1.758,.41,.093,.056)}for(let t=0;t<6;t++)o(i,5.96,1.29+t*.31,e*1.65,.45,.041,.072);for(let t of[5.75,6.18])o(i,t,2.02,e*1.65,.044,1.83,.072);o(7829104,0,3.67,e*1.594,13.02,.051,.059),o(i,0,1.25,e*1.57,13.1,.09,.14)}}return Eb(n)}var a7=new q;function o7(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;a7.copy(t),a7[r]=0,a7.normalize();let l=.5*o/(o+s),u=1-a7.angleTo(e)/c;return Math.sign(a7[n])===1?u*l:s/(o+s)+l+l*(1-u)}var s7=class e extends rm{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new q,c=new q,l=new q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=o7(m,c,`z`,`y`,i,n),f[a+1]=1-o7(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-o7(m,c,`z`,`y`,i,n),f[a+1]=1-o7(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-o7(m,c,`x`,`z`,i,e),f[a+1]=o7(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-o7(m,c,`x`,`z`,i,e),f[a+1]=1-o7(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-o7(m,c,`x`,`y`,i,e),f[a+1]=1-o7(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=o7(m,c,`x`,`y`,i,e),f[a+1]=1-o7(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function c7(){let e=new Eg({vertexColors:!0,roughness:.48,metalness:.18}),t=2368035,n=0xa7a69e,r=2110529,i=0xe7a125,a=[];function o(e,t,n,r,i){let o=e.index?e.toNonIndexed():e,s=o.getAttribute(`position`).count,c=new Y(t),l=new ml(new Float32Array(s*3),3);for(let e=0;e<s;e++)l.setXYZ(e,c.r,c.g,c.b);o.setAttribute(`color`,l),a.push(o.translate(n,r,i))}function s(e,t,n,r,i,a,s,c=0,l=0){o((c?new s7(i,a,s,2,c):new rm(i,a,s)).rotateX(l),e,t,n,r)}function c(){let t=new Z(Eb(a.splice(0)),e);return t.castShadow=t.receiveShadow=!0,t}function l(e){let r=(e,t,n,r)=>{o(new am(n,n,r,20).rotateZ(Math.PI/2),e,t,0,0)};r(t,0,1,.61),r(n,0,.58,.64),r(5461849,0,.38,.65);for(let t=0;t<6;t++){let r=t*Math.PI/3;s(n,.34*e,.358*Math.cos(r),.358*Math.sin(r),.025,.126,.126)}return c()}let u=[l(-1),l(1)];function d(e,a){let l=e===0,d=e===1,f=l?.237:d?.371:.317,p=l?.716:d?.937:.886,m=l?1.306:d?2.35:2.064,h=l?1.026:d?1.581:1.308,g=l?-.76:d?-1.44:-1.32;if(l){s(a,0,.569,-.158,1.455,.683,2.324,.161),s(t,0,.837,-.526,1.239,.156,.763,.07),s(i,0,1.714,-.261,1.49,.25,2.132,.113),s(i,0,1.249,-1.151,1.45,.861,.329,.117),s(r,0,1.31,-1.318,.943,.46,.031,.015),s(i,0,.815,.967,1.25,.49,.414,.128),s(r,0,1.353,.87,1.22,.661,.056,.024,-.365),s(a,0,.502,1.13,.416,.099,.416,.042),s(t,0,.789,.39,.762,.19,.498,.079),s(t,0,.984,.59,.623,.037,.052),s(n,0,.938,.589,.041,.24,.041),s(t,0,1.23,.94,.963,.02,.017,0,-.364);for(let e of[-1,1])s(0x9f7852,e*.204,1.096,.41,.087,.099,.361,.04,.47),s(t,e*.676,.914,.133,.08,.06,.982),s(n,e*.698,.537,.143,.061,.04,.691);s(0x9f7852,0,1.114,.276,.38,.518,.21,.094),o(new pg(.131,12,9),7488298,0,1.454,.341),o(new pg(.134,12,9),t,0,1.51,.328);for(let e of[-1,1])s(i,e*.6,1.326,.851,.062,.797,.086,0,-.364),s(t,e*.665,1.24,-.424,.069,.973,.069),s(t,e*.693,.86,-.671,.041,.044,.644),s(t,e*.597,.572,1.016,.294,.162,.191,.053),s(t,e*.696,.562,-.773,.126,.172,.78,.063)}else if(d){s(t,0,.56,0,1.652,.315,4.392),s(a,0,1.231,1.577,1.88,1.726,1.544,.172),s(r,0,1.581,2.324,1.709,.679,.096,.047,-.085),s(0xe9e4cd,0,2.093,1.597,1.955,.123,1.683,.054),s(7754045,0,1.091,-.809,1.91,.703,3.016,.059),s(7766127,0,1.866,-.816,1.824,1.146,2.951,.268);for(let e of[-1,1]){s(r,e*.932,1.59,1.562,.048,.678,1.09),s(n,e*.933,.832,1.476,.066,.092,1.25);for(let t=0;t<6;t++)s(a,e*.97,1.107,-2.21+t*.561,.073,.771,.074),s(5261368,e*.909,1.822,-2.21+t*.561,.049,1.009,.046);for(let t=0;t<4;t++)s(0xc5864b,e*.956,.862+t*.158,-.8,.049,.126,2.998)}}else{s(a,0,.655,0,1.812,.774,4.127,.226),s(r,0,1.217,-.234,1.687,.739,2.628,.228),s(a,0,1.574,-.293,1.701,.139,2.162,.067),s(r,0,1.266,1.03,1.533,.766,.113,.049,-.619);for(let e of[-1,1]){s(a,e*.797,1.25,1.02,.09,.786,.119,.034,-.61),s(a,e*.823,1.27,-1.422,.123,.727,.236,.048,.39),s(t,e*.844,1.245,-.188,.056,.618,.092),s(n,e*.896,.797,-.151,.025,.031,3.568);for(let r of[-1.194,-.091])s(t,e*.901,.693,r,.015,.582,.018),s(n,e*.908,.876,r+.162,.035,.042,.153);s(t,e*.706,.341,0,.144,.087,2.014)}}let _=l?1.172:m,v=l?.739:d?.824:.75;for(let e of[-1,1])s(t,e*(p+.028),l?1.36:d?1.604:1.127,l?.711:d?2.156:.832,.211,d?.254:.134,.145,.054),s(n,0,l?.369:.442,m*e,p*1.94,.129,.105,.042),s(6100755,e*p*.756,.74,-m,.263,.17,.05),l||s(0xec8c1d,e*p*.871,v+.061,_,.106,.101,.036);if(!l){s(t,0,v,_,.852,.294,.067);for(let e=0;e<4;e++)s(n,0,v-.102+e*.063,_+.038,.818,.018,.026)}s(0xe4b34b,0,l?.548:.471,_+.061,.391,.112,.03),s(i,0,.601,-m-.045,.399,.106,.033);let y=c();for(let e of[-1,1])s(0xffffff,e*p*.703,v,_+.039,l?.194:.289,.154,.066,.033);let b=c();for(let e of[-1,1])s(0xffffff,e*p*.756,.747,-m-.034,.224,.115,.02);let x=c();y.add(b,x);for(let e of[h,g])for(let t of l&&e===h?[0]:[-1,1]){let n=u[Number(t>0)].clone();n.position.set(t*(p-.049),f,e),n.scale.setScalar(f),y.add(n)}return{body:y,r:f,front:h,rear:g,length:m}}let f=[d(0,2187591),d(1,0xac5031),d(2,0xd6c7ae),d(0,2568496),d(1,3766149),d(2,0xe5aa37)],p=e=>new cd({color:e,toneMapped:!1}),m=p(0xffefbd),h=p(0xa9aca7),g=p(0xff3214),_=p(0xaf180d),v=p(7937816);return f.map(({body:e,r:t,front:n,rear:r,length:i})=>({body:e,r:t,front:n,rear:r,length:i,lights(e,t,n){let[r,i]=e.children;r.material=t?h:m,i.material=n?g:t?v:_}}))}function l7(e){let t=e.position-A.overBuffers/2,n=e.cars.at(-1);return{first:t,last:n?n.station+z.overCouplers/2:e.position+A.overBuffers/2}}function u7(e,t,n,r,i=0){let{first:a,last:o}=l7(e),s=n<0?a-t:t-o,c=n<0?o-t:t-a;return r!==void 0&&e.service.call===r&&i===n||s<=0&&c>-165?0:s<=0&&c>-330||r!==void 0&&e.service.call===r?1:2}var d7=class{closed=1;vehicles;speed;rolled;next;constructor(e=!1){this.vehicles=e?[-16,-17,-22.5,-23.5,-29,-30]:[-18,-30],this.next=this.vehicles.slice(),this.rolled=this.vehicles.map(()=>0),this.speed=this.vehicles.map((e,t)=>5.6+t%2*.54)}update(e,t){if(e<=0)return;let n=this.vehicles.some(e=>e>-13&&e<12);this.closed=Math.max(0,Math.min(1,this.closed+e*(t&&!n?.47:-.47)));for(let n=0;n<this.vehicles.length;n++){let r=this.vehicles[n],i=r<=-13&&(t||this.closed>0)?-13-r:1/0;for(let e=n%2;e<this.vehicles.length;e+=2)e!==n&&(i=Math.min(i,(this.vehicles[e]-r+64)%64-5.5));let a=5.6+n%2*.54,o=Math.max(0,i),s=Math.min(a,this.speed[n]+e*2.65,Math.sqrt(7*o)),c=Math.min(o,e*s);this.speed[n]=c/e,this.rolled[n]+=c,this.next[n]=r+c>32?r+c-64:r+c}for(let e=0;e<this.next.length;e++)this.vehicles[e]=this.next[e]}};function f7(e){return-.025-.283*Ta.clamp((Math.max(-e,e-xe)-2.14)/4,0,1)}var p7=4,m7=Ta.smoothstep;function h7(e,t){let n=e+t;return{x:t*9+3.1+y(n,81)*2.8,depth:3.19+.35*y(n,401)}}function g7(e,t){let n=[];for(let r of e.cars){if(r.powerCar)continue;let e=r.station-z.estimated.doorCenter;if(e<t||e>=t+63)continue;let i=Math.floor((e-t)/9),{x:a,depth:o}=h7(t,i),s=w(t+a),c=r.frame,l=c.x-Math.cos(c.heading)*z.estimated.doorCenter-s.x,u=c.z-Math.sin(c.heading)*z.estimated.doorCenter-s.z;n.push({slot:i,depth:o,along:l*s.dx+u*s.dz,rail:u*s.dx-l*s.dz,height:c.y+z.floor-(s.y+.714),delay:y(Math.floor(r.station),461)*.84})}return n}function _7(e,t){let n=(e*.083+y(t,55)*2)%2,r=n>=1,i=n%1,a=9.4*(m7(i,0,.89)-.5),o=m7(i,.89,1);return{x:r?-a:a,yaw:Math.PI*(o+ +!!r)-.5*Math.PI,stride:m7(i,0,.13)*(1-m7(i,.76,.89))}}var v7=0xd5c7a5,y7=4738633;function b7(e,t,n,r,i,a){let o=t+i*3.74;for(let s of[-1,1]){let c=n+s*.87;e(a,t+i*3.67,1.34,c,.09,1.08,.54);for(let t=0;t<8;t++)e(a,o,.93+t*.117,c,.054,.078,.49,0,i*.27);for(let t of[.89,1.79])e(y7,o,t,n+s*.63,.076,.059,.22);e(y7,o,1.34,n+s*.32,.044,1.04,.026),e(y7,o,1.89,n+s*.59,.47,.04,.044,0,i*.61),e(v7,t+i*3.62,r-.47,n+s*1.37,.089,.39,.71);for(let a=0;a<3;a++)e(3485738,t+i*3.68,r-.56+a*.087,n+s*1.37,.043,.052,.6)}for(let t=0;t<5;t++)e(y7,o,.97+.174*t,n,.04,.023,1.08)}function x7(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=144;let r=n.getContext(`2d`);r.fillStyle=t?`#1e3f73`:`#ebe1c2`,r.fillRect(0,0,512,144),r.strokeStyle=r.fillStyle=t?`#ffffff`:`#232525`,r.lineWidth=5,r.strokeRect(6,6,500,132),r.font=`bold 92px Arial`,r.textAlign=`center`,r.fillText(e,256,105,454);let i=new Ep(n);return i.colorSpace=Ti,i.anisotropy=4,new Eg({map:i,emissiveMap:i,emissive:0xffffff,emissiveIntensity:.12})}function S7(e,t,n,r,i){let{kind:a,column:o,bench:s,trim:c}=t;if(r){for(let t of[-1,1])a===1?(e(o,n+t*.57,3.63,-5.68,.122,1.97,.21,0,-t*.64),e(c,n+t*3.76,4.22,-2.56,7.52,.094,.091)):a===0?(e(o,n+t*.87,3.86,-5.64,1.99,.08,.108,0,t*.45),e(c,n+t*.87,4.08,-5.64,.064,.49,.089)):(e(s,n+t*1.34,3.96,-5.66,2.86,.139,.126,0,t*.29),e(c,n+t*1.34,4.19,-5.67,.089,.36,.141));e(o,n,4.07,-2.57,15.02,.073,.083);for(let t=-7;t<8;t++)e(o,n+t,4.207,-2.577,.061,.381,.06,0,t%2?.82:-.82)}for(let t=0;t<3;t++)e(s,n,1.14+t*.116,-5.296,2.98,.092,.058,-.13);for(let t of[-1,1])e(o,n+t*1.09,1.072,-5.285,.051,.745,.057,-.12),e(o,n+t*1.37,1.187,-5.05,.044,.039,.447),e(o,n+t*1.37,1.111,-4.85,.044,.18,.039);let l=n+1.88;e(y(i,18)>.5?7158064:3163491,l,1.041,-5.19,.394,.592,.255);for(let t of[-1,1])e(2500658,l+t*.139,.748,-5.16,.048,.067,.067),e(0xb5afa1,l+t*.077,1.473,-5.21,.019,.315,.019),e(2500658,l+t*.139,1.041,-5.053,.029,.587,.017);e(2565928,l,1.631,-5.21,.194,.044,.041),e(0xe8dfc2,l+.046,1.31,-5.037,.066,.095,.016)}var C7=new q(0,1,0);function w7(e,t){let n=new Ep(e);n.colorSpace=Ti;let r=new t_({map:n,alphaTest:.21,side:2,vertexColors:t});return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`)},r}function T7(e){let t=D(e);return{...t,plot:function(e,t){let n=e===-2||e===-3;if(!(!t||!n&&y(e,284)<.44))return{side:n||y(e,736)>.5?1:-1,level:S((e+.5)*63)-.86,divide:(17+Math.floor(y(e,34)*17))*1.26}}(e,!t.village&&!t.wooded&&!t.crossing&&e!==-1)}}var E7=class extends u1{constructor(e){super(e),this.type=vn}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=rv.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=rv.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=rv.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=rv.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case _n:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=_n;break;case vn:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=vn;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:Ei,minFilter:cn,magFilter:cn,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};async function e9(){let e=new d1,[t,n,r]=await Promise.all([new E7().loadAsync(`./yard/sky.hdr`),e.loadAsync(`./yard/ground.jpg`),e.loadAsync(`./yard/normal.jpg`)]);t.mapping=303,n.colorSpace=Ti;for(let e of[n,r])e.wrapS=e.wrapT=tn,e.repeat.set(67,67),e.anisotropy=8;return{sky:t,ground:n,normal:r}}var t9,n9=5;function r9(e,t,n,r){let i=new ru,a=t.reduce((e,t)=>e+t.length,0),o=new ml(new Float32Array((n+1)*a*3),3),s=[],c=[];for(let e=0,r=0;e<=n;e++)for(let i of t)for(let t=0;t<i.length;t++,r++)c.push(e/n*15,i[t][0]/4.2),e<n&&t>0&&s.push(r-1,r,r+a,r-1,r+a,r+a-1);i.setIndex(s),i.setAttribute(`uv`,new X(c,2)),i.setAttribute(`position`,o);let l=new Z(i,r);return l.receiveShadow=!0,e.add(l),(e,r=0,s=n)=>{if(l.visible=!!e,e){i.setDrawRange(r*(a-t.length)*6,(s-r)*(a-t.length)*6);for(let r=0,i=0;r<=n;r++){let a=e[r*(e.length-1)/n];for(let e of t)for(let[t,n]of e){let e=a.bank,r=t*Math.cos(e)+n*Math.sin(e),s=n*Math.cos(e)-t*Math.sin(e);o.setXYZ(i++,a.x-a.dz*r,a.y+s,a.z+a.dx*r)}}o.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}}}function i9(e){return[-V,V].map(t=>e.map(([e,n])=>[t+e,n]))}async function a9(){let{sky:e,ground:t,normal:n}=await(t9??=e9().catch(e=>{throw t9=void 0,e})),r=new Ts;r.name=`Endless`;let i=function(e){let t=new wg({uniforms:{panorama:{value:e},hazeColor:{value:new Y},sun:{value:x5},evening:{value:0},night:{value:0},rain:{value:0},line:{value:0}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        // The local track frame turns under a fixed sky.
        direction = position * mat3(modelMatrix);
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:`
      uniform sampler2D panorama;
      uniform float evening, night, line, rain;
      uniform vec3 sun, hazeColor;
      varying vec3 direction;
      void main(){
        vec3 d=normalize(direction);
        vec2 uv=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);
        vec3 col=texture2D(panorama,uv).rgb;
        vec3 sky=col*vec3(.91,1.05,1.08)*1.09;
        vec3 twilight=mix(vec3(1.,.42,.185),vec3(.102,.179,.38),smoothstep(.0,.19,d.y));
        vec3 horizon=mix(vec3(.5,.57,.655),vec3(.101,.136,.208),evening);
        vec3 result=mix(sky,twilight*(.17+col*.55),evening);
        horizon=mix(horizon,vec3(.009,.017,.039),night);
        vec3 midnight=vec3(.008,.015,.041)*(.36+col*.9);
        result=mix(result,midnight,night);
        if(line>.5) {
          vec3 moon=normalize(vec3(-1.,.183,.52));
          float angle=length(d-moon);
          float disc=1.-smoothstep(.0054,.0063,angle);
          float scatter=.095*exp(-angle*12.)+.18*exp(-angle*51.);
          result+=night*vec3(.64,.78,1.)*(scatter+1.8*disc);
          result+=(1.-night)*vec3(.18,.047,.009)*exp(-angle*2.9);
        }
        result=mix(horizon,result,smoothstep(.0,.104,d.y));
        if (line>.5) {
          // Retain the HDR panorama's cloud structure. Compress the
          // recorded sun so the only distinct disc matches the key.
          float a=length(d-sun);
          float height=smoothstep(.015,.40,d.y);
          vec3 cloud=clamp(col,0.,2.5);
          float luma=dot(cloud,vec3(.23,.67,.10));
          vec3 clear=mix(vec3(.73,.74,.71),vec3(.105,.326,.638),sqrt(height));
          vec3 morning=mix(clear,cloud*vec3(.89,.95,1.03),.63*smoothstep(.01,.16,d.y));
          morning+=vec3(1.,.83,.58)*(.095*exp(-a*2.6)+.52*exp(-a*14.)+1.55*exp(-a*89.));
          morning+=vec3(9.,8.4,7.)*(1.-smoothstep(.006,.0085,a));
          vec3 sunset=mix(vec3(.97,.39,.145),vec3(.085,.158,.34),smoothstep(-.065,.31,d.y));
          sunset*=.54+.63*luma;
          sunset+=vec3(1.,.36,.096)*.87*exp(-4.9*length(d-normalize(vec3(sun.x,.02,sun.z))));
          result=mix(morning,mix(sunset,result,night),evening);
          vec3 cloudDeck=vec3(.40,.46,.53)*(.47+.7*luma)*mix(1.,.22,evening)*mix(1.,.12,night);
          result=mix(result,cloudDeck,rain);
          result=mix(hazeColor,result,smoothstep(.0,.092,d.y));
        }
        gl_FragColor=vec4(result,1.);
        if(line>.5 && d.y<.15) {
          float a=atan(d.z,d.x);
          float crest=.067+.026*sin(7.*a)+.013*sin(18.*a+.7)
                        +.005*cos(39.*a)+.003*sin(124.*a)*sin(27.*a);
          float ridge=1.-smoothstep(crest-.002,crest+.001,d.y);
          float haze=smoothstep(.0,.052,d.y);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor*vec3(.78,.84,.94),ridge*haze*mix(.16,.79,evening));
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new Z(new pg(1,48,24),t);return n.frustumCulled=!1,n.renderOrder=-1,n}(e);i.material.uniforms.evening.value=1,i.material.uniforms.line.value=1,r.add(i);let o=t.clone(),s=n.clone();for(let e of[o,s])e.repeat.set(1,1),e.needsUpdate=!0;let l=function(e,t){let n=new Eg({map:e,normalMap:t,vertexColors:!0,roughness:.97});n.shadowSide=2;let r=u5();return n.onBeforeCompile=e=>{e.uniforms.earthNoise={value:r},e.vertexShader=`attribute vec2 land; varying vec2 groundMetres;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 groundMetres=land;`),e.fragmentShader=`
      varying vec2 groundMetres;
      uniform sampler2D earthNoise;
      float earth(vec2 xy){return texture2D(earthNoise,xy/512.).r-.5;}
    `+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 p=groundMetres;
      float edge=max(-p.y,p.y-${xe.toFixed(2)});
      float coarse=earth(p*.125)+.58*earth(p*.5)+.24*earth(p*2.);
      float fine=earth(p*6.)+.61*earth(p*16.)+.31*earth(p*72.);
      float soil=1.-smoothstep(2.55,4.5,edge+1.4*coarse+.56*fine);
      float green=smoothstep(-.4,.22,coarse+.27*fine);
      vec3 meadow=mix(vec3(.61,.43,.18),vec3(.205,.363,.111),green);
      vec3 detail=texture2D(map,vMapUv).rgb;
      vec3 broad=texture2D(map,vec2(.0625*p.x+.076*p.y,.125*p.x-.12*p.y)).rgb;
      detail=mix(detail,broad,.47+.42*coarse);
      vec3 dust=vec3(.515,.45,.37)*(1.+fine*.48);
      diffuseColor.rgb *= detail*mix(meadow,dust,soil)*(1.05+.28*fine);
    `)},n}(o,s),u=function(){let e=1024,t=new Uint8Array(e*e*4),n=new Uint8Array(e*e),r=464,i=()=>((r=Math.imul(r,1664525)+0x3c6ef35f|0)>>>0)/4294967296,a=Array.from({length:1024},()=>({x:i(),y:i(),shade:65+i()*91,tiltX:i()-.5,tiltY:i()-.5,hue:i()-.42}));for(let r=0;r<n.length;r++){let o=r%e*32/e,s=(r/e|0)*32/e,c=Math.floor(o),l=Math.floor(s),u=10,d=10,f=0,p=a[0];for(let e=c-1;e<=c+1;e++)for(let t=l-1;t<=l+1;t++){let n=a[(e+32)%32+(t+32)%32*32],r=o-e-n.x,i=s-t-n.y,c=r*r+i*i;c<u?(d=u,u=c,f=r*n.tiltX+i*n.tiltY,p=n):d=Math.min(d,c)}let m=Math.min(1,(d-u)*6.5),h=Math.abs(f+.05*Math.sin(Math.PI*(o*4+s*2))),g=(p.shade+67*f+16*h+(i()-.5)*39)*(.33+.67*m);t[r*4]=g*(.93+p.hue*.19),t[r*4+1]=g*.86,t[r*4+2]=g*(.81-p.hue*.18),t[r*4+3]=255,n[r]=Math.max(0,Math.min(255,35+145*m+f*126+i()*15))}let o=new ff(t,e,e);o.colorSpace=Ti;let s=new ff(n,e,e,nr);for(let e of[o,s])e.wrapS=e.wrapT=tn,e.repeat.set(4,4),e.generateMipmaps=!0,e.minFilter=un,e.magFilter=cn,e.anisotropy=4,e.needsUpdate=!0;let c=new Eg({map:o,bumpMap:s,bumpScale:.026,roughness:.86});return c.onBeforeCompile=e=>{e.vertexShader=`varying vec2 stoneUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 stoneUV=uv;`),e.fragmentShader=`varying vec2 stoneUV;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float z=abs(stoneUV.y*4.2);
        float grime=smoothstep(1.65,2.7,z)+.51*exp(-7.*abs(z-.87));
        float mottling=texture2D(map,stoneUV*.032).r;
        diffuseColor.rgb*=mix(vec3(.78,.81,.87),vec3(.55,.43,.34),grime)*(.74+mottling*2.);
      `)},c}(),d=new Eg({color:5389105,roughness:.79}),f=function(){let e=new Eg({color:0xb2b5b9,roughness:.23,metalness:.88,envMapIntensity:2.4});return e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 railUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 railUV=uv;`),e.fragmentShader=`varying vec2 railUV;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        float phase = railUV.x * 6.2831853 / 15.;
        float damp=smoothstep(.35,1.,sin(phase*2.)+.38*cos(phase*7.)+.18*sin(phase*15.));
        roughnessFactor-=.124*damp;
      `).replace(`#include <opaque_fragment>`,v5+`
        vec3 worldRay=(vec4(reflectedRay,0.)*viewMatrix).xyz;
        float skyBand = smoothstep(.025,.14,worldRay.y)*(1.-smoothstep(.19,.54,worldRay.y));
        outgoingLight += glints*(.18+.65*damp)*grazing;
        outgoingLight += vec3(.11,.15,.21)*skyBand*pow(grazing,3.)*(.33+.67*damp);
        #include <opaque_fragment>
      `)},e}(),p=new Eg({color:0xc2b7aa,map:o,normalMap:s}),m=new rm(.25,.16,2.74),h=Eb([-V,V].flatMap(e=>[new rm(.206,.023,.325).translate(0,.087,e),...[-1,1].map(t=>new rm(.132,.042,.105).rotateX(t*.27).translate(0,.119,e+t*.098))])),g=new Eg({color:4273715,roughness:.69,metalness:.45}),_=function(e){let t=new rm,n=new dg().translate(0,.5,0),r=c?function(){let e=a,{mat:t,dusk:n}=function(){let e={value:0},t=new Eg({roughness:.85});return t.onBeforeCompile=t=>{t.uniforms.lamps=e,t.vertexShader=`varying vec3 wall;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float w=abs(normal.z)>.5 ? length(instanceMatrix[0].xyz) : length(instanceMatrix[2].xyz);
      float h=length(instanceMatrix[1].xyz);
      wall=vec3(uv*vec2(max(1.,floor(w/3.1)),max(1.,floor(h/3.12))),instanceMatrix[3].x);
    `),t.fragmentShader=`varying vec3 wall; uniform float lamps;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 q=fract(wall.xy);
      float rnd=fract(sin(dot(floor(wall.xy),vec2(76.7,33.8))+wall.z)*3351.21);
      float stain=fract(sin(floor(wall.x*44.)+wall.z)*1321.16);
      diffuseColor.rgb*=.87+.09*stain+.085*rnd;
      diffuseColor.rgb*=.78+.22*smoothstep(.01,.22,1.-q.y);
      if(q.y>.932) diffuseColor.rgb*=.59;
      if(q.x>.176 && q.x<.82 && q.y>.195 && q.y<.803) {
        diffuseColor.rgb*=.49;
        if(q.x>.217 && q.x<.78 && q.y>.24 && q.y<.75) {
          diffuseColor.rgb=mix(vec3(.024,.036,.044),vec3(.146,.175,.185),rnd*.8+.13*q.y);
          if(rnd>.67) totalEmissiveRadiance+=lamps*vec3(1.,.54+.34*rnd,.27)*(.28+.57*q.y);
          if(abs(q.x-.5)<.021 || fract(q.y*13.)<.13) {
            diffuseColor.rgb*=.51;
            totalEmissiveRadiance*=.27;
          }
        }
      }
    `)},{mat:t,dusk:e}}(),r=b5(),i=new rm,o=new am(.5,.5,1,12),s=function(e){let t=new Eg({vertexColors:!0,roughness:.78}),n=new cd({color:0xffdc9e}),r=c7(),i=e.bridges.flatMap(([e,i,a,o])=>{let s=Number(e);if(s===126)return[];let c=new Ts;c.name=String(a)||(o?`BBS footbridge`:`Road overbridge`);let l=o?3.9:a===`Raj Path`?9.7:10.4,u=o?8.72:10.64,d=9866112,f=3629440,p=0xe3d8be,m=[];function h(e,t,n,r,i,a,o,s=0){let c=new rm(i,a,o).rotateX(s).translate(t,n,r),l=new Y(e),u=new ml(new Float32Array(c.attributes.position.count*3),3);for(let e=0;e<u.count;e++)u.setXYZ(e,l.r,l.g,l.b);m.push(c.setAttribute(`color`,u))}let g=o?39:115;h(o?6317932:d,0,u-.31,0,l,.59,g*2);for(let e=0;e<5;e++)h(o?f:7958372,(e-2)*l*.2,u-.99,0,.48,o?.45:.91,g*2);for(let e of o?[-29,-9,19,33]:[-100,-71,-43,-16,23,51,79,106]){h(d,0,u-1.81,e,l*.95,.81,1.59);for(let t of[-1,1])h(o?5793137:d,t*l*.31,u*.5-2,e,o?.33:1.38,u,o?.33:1.61),h(8549993,t*l*.31,u-2.31,e,1.78,.47,1.96)}let _=[];for(let e of[-1,1]){let t=e*(l/2-.15);if(h(o?f:p,t,u+.33,0,.28,.77,g*2),h(5526615,t,u+1.12,0,.093,.087,g*2),o){h(f,t*.52,u+2.9,0,l*.61,.21,2*g);for(let e=-38;e<39;e+=2.5)h(f,t,u+1.45,e,.089,2.91,.11),h(p,t,u+1.8,e,.086,.077,3.19,Math.sign(e)*.666)}else{for(let n=-g;n<g;n+=2)h(n%4==1?3420979:0xd6a238,t+e*.15,u+.3,n+1,.044,.68,1.97),h(4277061,t,u+.86,n,.062,.55,.086);for(let r=-96;r<=96;r+=24){e===1&&h(p,0,u+.009,r,.11,.02,6),h(5198935,t,u+3.2,r,.12,6.7,.12),h(5198935,t-e*.8,u+6.5,r,1.7,.1,.091);let i=new Z(new rm(.83,.11,.29),n);i.position.set(t-e*1.47,u+6.43,r),_.push(i),c.add(i)}}}let v=new Z(Eb(m),t);v.castShadow=v.receiveShadow=!0,c.add(v);let y=o?[]:Array.from({length:8},(e,t)=>{let n=r[(Math.abs(s)+t)%r.length],i=n.body.clone(),a=t%2?1:-1;return i.rotation.y=a===1?0:Math.PI,c.add(i),(e,r)=>{let o=e*(a===1?9.3:11.7);i.position.set(a*1.85,u,(o+Math.abs(s)+Math.floor(t/2)*54)%216*a-108*a),n.lights(i,r,!1);for(let e=2;e<i.children.length;e++)i.children[e].rotation.x=o/n.r}});return[{s,root:c,angle:Math.atan(Number(i)),traffic:y,lit:_}]});return e=>{let t=[];return{fill(n,r){for(let n of t)n.root.parent===e&&e.remove(n.root);t=i.filter(e=>Math.floor(e.s/63)===n);for(let{s:n,root:i,angle:a}of t){let t=w(n);e.add(i),i.position.set(t.x-r.x,t.y,t.z-r.z),i.rotation.y=a-t.heading}},animate(e,n){for(let r of t){for(let t of r.traffic)t(e,n);for(let e of r.lit)e.visible=!n}}}}}(e),c=[0xd8b584,0xc8b697,0xdbb18d,0xcab199,0xb9c4bb,0xb4b3a9,0xdecbaa,0xc5ac9c,0xb7b9bf,0xafbea9],l=new Map,u=new Map;function d(e,t,n){let r=Math.floor(t/63);e.has(r)||e.set(r,[]),e.get(r).push(n)}for(let t of e.buildings)d(l,t[0],t);for(let t of e.roads){let[e,n,r,i]=t;Math.min(Math.abs(n),Math.abs(i))<15||n*i<0||Math.max(Math.abs(n),Math.abs(i))>148||d(u,(e+r)/2,t)}return{section:function(n){function a(e,t,r){let i=new wf(e,t,r);return i.castShadow=i.receiveShadow=!0,n.add(i),i}let d=a(i,t,65),f=a(i,r,1080),p=a(o,r,130),m=s(n),h=new ws,g=new Y;return{fill:function(t){let n=t*63,r=w(n);d.count=f.count=p.count=0,m.fill(t,r);let i=(e,t,n,i,a,o,s,c,l=0,u=0)=>{let d=w(n);h.position.set(d.x-i*d.dz-r.x,d.y+a,d.z+i*d.dx-r.z),h.rotation.set(0,-d.heading-l,u,`YXZ`),h.scale.set(o,s,c),h.updateMatrix(),e.setMatrixAt(e.count,h.matrix),e.setColorAt(e.count++,g.setHex(t))},a=(e,t,n,r,a,o)=>{let s=Math.floor(e*29+t*17),l=e=>y(s,e),u=Math.min(8,o||(n<7?1:2)+Math.floor(l(21)**2*(e>-1700?5:3))),m=c[Math.floor(l(26)*c.length)],h=u*3.16,g=Math.cos(a),_=Math.sin(a),v=(n,r,o,s,c,l,u,d=f)=>i(d,u,e+g*n-_*r,t+_*n+g*r,o,s,c,l,a);if(v(0,0,h/2-1.54,n,h+2.1,r,m,d),v(0,0,h-.42,n+.51,.23,r+.51,8681839),v(0,0,h-.28,n+.34,.11,r+.34,0xe2d3bb),v(-n*.22,0,h+.67,n*.36,1.86,r*.51,m),v(-n*.22,0,h+1.59,n*.36+.21,.135,r*.51+.18,9142389),n>6&&(v(n*.26,0,h+.41,1.31,1.38,1.31,3486260,p),v(n*.26,0,h+1.14,1.19,.12,1.19,2433831,p)),Math.abs(t)<72){let e=-Math.sign(t*g);for(let t=1;t<=u;t++){let i=t*3.16-2.58;v(0,e*(r/2+.24),i,n+.28,.128,.69,0xded3c1),n>7&&l(12)>.35&&(v(-.14*n,e*(r/2+.72),i,.47*n,.18,1.51,0xb09984),v(-.14*n,e*(r/2+1.37),i+.49,.47*n,.86,.14,m),v(-.14*n,e*(r/2+1.37),i+.95,.47*n,.09,.19,5458498))}u>=2&&v(-n*.22,.12,h+3.25,.045,3.4,.045,3356474)}},o=t>=-5;for(let[e,n,r,i,s,c]of l.get(t)??[])o&&Math.abs(n)<44+Math.max(r,i)*.5||a(e,n,r,i,s,c);for(let r of[-1,1]){if(r<0&&n<-1990&&n>-3890||Math.abs(n+2010)<114)continue;let i=o||n>-1800,s=l.get(t)??[],c=s.filter(([,e])=>e*r>0&&Math.abs(e)<61).length<3;for(let l=0;l<(c?6:2);l++){let u=e=>y(t*30+l+r*8,e),d=n+10+l%3*21+u(54)*4,f=r*(o?55+l*13:c?(r<0?24:37)+Math.floor(l/3)*36+u(2)*9:98+u(2)*25);s.some(([e,t,n,r])=>Math.abs(e-d)<(n+15)/2&&Math.abs(f-t)<(r+16)/2)||e.bridges.some(([e,t])=>Math.abs(d-Number(e)-Number(t)*f)<19)||a(d,f,10+u(5)*8,9+u(6)*10,(u(8)-.5)*.42,1+Math.floor(u(7)*(i?6:3)))}}for(let[e,n,r,a,s]of u.get(t)??[]){let t=(e+r)/2,c=(n+a)/2;if(o&&Math.abs(c)<43)continue;let l=Math.hypot(r-e,a-n);i(f,7695973,t,c,-.59,l+.45,.34,2.9*s,Math.atan2(a-n,r-e),Math.atan2(w(r).y-w(e).y,l))}for(let e of[-1,1]){let t=e<0?o?-37:-10.5:o?32:23;for(let r=0;r<15;r++){let a=n+r*4.2+2.1,s=e<0&&n<-1990&&n>-3890?2.2:1.12;i(f,0xb19b80,a,t,s*.5-.76,4.24,s+.68,.17),i(f,9008485,a,t,s-.4,4.24,.11,.28),i(f,0xd6c4a6,a-2.1,t,s*.5-.7,.245,s+.89,.28),o||i(f,9997952,a,e<0?-4.73:14.86,-.476,4.19,.126,.58)}}if(o){if(t===-5)for(let e of[-12.25,-17.56]){i(f,0x9a3222,n+1.5,e,.91,.28,.34,2.68);for(let t of[-1,1])i(f,3487541,n+.95,e+.87*t,.44,.19,1.6,.21,0,-.82),i(f,0xe4dfd2,n+1.65,e+.87*t,.92,.1,.3,.42)}for(let e=0;e<21;e++){let t=n+1.5+e*3;for(let e of[-12.25,-17.56]){i(f,6838348,t,e,-.36,3.035,.34,4.72);for(let n of[-1,1])i(f,7960182,t,e+.87*n,-.079,3.06,.155,.082);for(let n=-2;n<=2;n++)i(f,0xbeb8ac,t+n*.6,e,-.2,.21,.118,2.64)}i(f,0xa8957f,t,-25,-.09,3.05,1.6,10.4),i(f,e%2?0xc33c29:0xf2e4c8,t,-19.8,.62,3.04,.2,.22),i(f,0xeeb536,t,-20.37,.727,3.04,.022,.134),e%3==1&&(i(f,3431042,t,-24,5.32,9.03,.21,9.05),i(f,0xedebd9,t,-19.5,5.15,9.05,.45,.16),i(f,4805994,t,-23.6,2.92,.24,4.91,.21))}}for(let e of[d,f,p]){if(e.count>e.instanceMatrix.count)throw Error(`Odisha section capacity `+t);e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere()}},animate:m.animate}},light:e=>{n.value=e}}}():void 0,i=function(){let e=O.map(e=>{let t=document.createElement(`canvas`);t.width=768,t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#ffbf28`,n.fillRect(0,0,768,256),n.strokeStyle=n.fillStyle=`#161610`,n.lineWidth=9,n.strokeRect(5,5,758,246),n.textAlign=`center`,n.font=`bold 74px sans-serif`,n.fillText(e[0],384,84,714),n.font=`bold 62px sans-serif`,n.fillText(e[1],384,155,714),n.font=`bold 71px Arial`,n.fillText(e[2],384,229,714);let r=new Ep(t);return r.colorSpace=Ti,r.anisotropy=4,new Eg({map:r,emissiveMap:r,emissive:0xffe4b3,emissiveIntensity:.18})}),t=new dg(2.88,.96),n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`),i=r.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,.7],[.13,.17],[.34,.037],[.63,.007],[1,0]])i.addColorStop(e,`rgba(255,211,149,`+t+`)`);r.fillStyle=i,r.fillRect(0,0,128,128);let a=new mu({map:new Ep(n),depthWrite:!1,transparent:!0,blending:2});return Object.assign(n=>{let r=Array.from({length:6},()=>new Z(t,e[0])),i=Array.from({length:15},()=>new td(a));n.add(...r,...i);let o=0,s=4;return{reset(t){o=0,s=4;let n=k(t);for(let t of r)t.material=e[n],t.visible=!1;for(let e of i)e.visible=!1},bulb(e){let t=i[o++];t.visible=!0,t.position.copy(e),t.position.y-=.072,t.scale.set(2.24,1.52,1)},backboard(e,t){let n=r[s++];n.visible=!0,n.position.copy(e),n.rotation.y=t,n.translateZ(.069)},board(e,t,n){for(let i of[0,1]){let a=r[2*e+i];a.visible=!0,a.position.copy(t),a.rotation.y=n+i*Math.PI,a.translateZ(.074)}}}},{day:e=>{a.visible=!e}})}(),o=function(){let e=new rm(.56,.025,.133).rotateX(.17).translate(.362,0,0),t=new Eg({color:0xb9b09c,metalness:.29,roughness:.56}),n=new dg(.49,.66).translate(0,.33,0),r={value:0},i=new wg({transparent:!0,depthWrite:!1,uniforms:{time:r},vertexShader:`
      varying vec2 st;
      varying float phase;
      void main(){
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        phase=modelMatrix[1].y>1.05 ? 3. : 0.;
        // Vertical in world space, broadside to the eye along the horizontal.
        center.xyz+=modelViewMatrix[1].xyz*position.y;
        center.x+=position.x;
        gl_Position=projectionMatrix*center;
        st=uv;
      }`,fragmentShader:`
      uniform float time;
      varying vec2 st;
      varying float phase;
      void main(){
        float h=st.y, t=phase+time*2.1;
        float drift=h*(.14+.15*sin(7.*h-t)+.08*sin(14.*h-1.7*t));
        float x=(st.x-.43-drift)/(.039+.16*h);
        float curl=sin(19.*h-2.4*t+x*2.)*.5+.5;
        float alpha=exp(-x*x)*smoothstep(0.,.08,h)*(1.-smoothstep(.21,1.,h));
        gl_FragColor=vec4(.93,.86,.76,alpha*(.1+.16*curl));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return a=>{let o=new wf(e,t,12);o.name=`Canopy fans`,o.instanceMatrix.setUsage(ia);let s=[new Z(n,i),new Z(n,i)];s.forEach(e=>e.name=`Tea steam`),a.add(o,...s);let c=[],l=new ws;function u(e){if(r.value=e,c.length){for(let t=0;t<c.length;t++){l.position.copy(c[t]);for(let n=0;n<3;n++)l.rotation.y=(5.1+t*.37)*e+t+2*Math.PI*n/3,l.updateMatrix(),o.setMatrixAt(t*3+n,l.matrix)}o.instanceMatrix.needsUpdate=!0}}return{reset(){c.length=0,o.visible=!1,o.count=0;for(let e of s)e.visible=!1},urn(e,t,n){let r=s[e];r.visible=!0,r.scale.y=1+e*.09,r.position.copy(t),r.rotation.y=n,r.translateX(e?.12:-.12),r.translateZ(.131),r.position.y+=.298},fan(e){let t=e.clone();t.y-=.038,c.push(t),o.visible=!0,o.count=c.length*3,o.boundingSphere??=new bl,o.boundingSphere.setFromPoints(c),o.boundingSphere.radius+=.69,u(r.value)},animate:u}}}(),s=new Eg({metalness:.65,roughness:.28}),l=new am(.5,.5,1,18),u=new dg,d=x7(`P.WAY  01`,!1),f=(c?[`ଚା  •  चाय  •  TEA & SNACKS`,`ବହି  •  पुस्तकें  •  BOOK STALL`,`ପିଇବା ପାଣି  •  पेयजल  •  WATER`]:[`চা    •    चाय    •    TEA & SNACKS`,`বই    •    पुस्तकें    •    BOOK STALL`,`পানীয় জল    •    पेयजल    •    WATER`]).map((e,t)=>{let n=document.createElement(`canvas`);n.width=1024,n.height=144;let r=n.getContext(`2d`);r.fillStyle=[`#973123`,`#195076`,`#1f645b`][t],r.fillRect(0,0,1024,144),r.fillStyle=r.strokeStyle=`#fff2cc`,r.lineWidth=4,r.strokeRect(6,6,1012,132),r.textAlign=`center`,r.font=`bold 72px sans-serif`,r.fillText(e,512,98,959);let i=new Ep(n);return i.anisotropy=4,i.colorSpace=Ti,new Eg({map:i,emissiveMap:i,emissive:0xffeecc,emissiveIntensity:.51})}),p=x7(`PLATFORM  1`,!0),m=new cd,h={value:0},g=y5(h),_=b5(),v=function(){let e=new Eg({vertexColors:!0,roughness:.9});e.onBeforeCompile=e=>{let t=`varying vec4 cloth; varying float coverage;
`;e.vertexShader=t+`attribute float textile;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      cloth=vec4(position,textile);
      vec3 foot=(modelMatrix*instanceMatrix[3]).xyz;
      float r=length(vec2(distance(foot.xz,cameraPosition.xz),max(0.,abs(foot.y+1.-cameraPosition.y)-.9)));
      coverage=smoothstep(.31,.77,r);
      if(coverage==0.) gl_Position=vec4(2.,2.,2.,1.);
    `),e.fragmentShader=t+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      if(coverage<1. && coverage<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))) discard;
      vec2 weave=vec2(cloth.x+.74*cloth.z,cloth.y)*vec2(25.,21.);
      float fade=1.-smoothstep(.24,.8,length(fwidth(weave)));
      vec2 pattern=abs(fract(weave)-.5);
      if(cloth.w>1.5) {
        float embroidery=1.-smoothstep(.13,.22,pattern.x+pattern.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.57,.24),.5*fade*embroidery);
      } else if(cloth.w>.5) {
        diffuseColor.rgb*=1.-.18*fade*smoothstep(.33,.5,pattern.x);
      }
    `).replace(`#include <opaque_fragment>`,`
      // A little warm diffuse wrap for skin under the canopy.
      if(cloth.w<-.5) outgoingLight+=diffuseColor.rgb*irradiance*.068;
      #include <opaque_fragment>
    `)};let t=Array.from({length:10},(e,t)=>function(e){let t=e===6||e===7,n=e===0||e===4,r=e===2||e===6,i=n||r,a=[9972297,0xd6c5a7,3312774,4617368,0xd88a36,8548449,8927327,5865599,6452880,0xe2cbae][e],o=[0xeba440,7885624,0xf1cb81,0xd2dfdf,9908539,0xede2c4,0xd49c54,0xa3b4a1,0xbdb491,0x993020][e],s=[9525047,0xaf7448,0x9d603a,7947561][e%4],c=r?0xe6cb97:e===1||e===7?4602165:2634821,l=e===7?5327430:2169113,u=e===3||e===8,d=t?.447:.894,f=d+.536,p=[],m=[],h=[],g=[],_=[],v=Array.from({length:6},()=>[]),y=new q,b=new q,x=new Y,S=new q(0,1,0),C=`body`,w=0;function T(n,r){let o=m.length/3,c=n.getAttribute(`position`),l=n.getAttribute(`normal`);x.setHex(r);for(let n=0;n<c.count;n++){y.fromBufferAttribute(c,n),m.push(y.x,y.y,y.z),g.push(l.getX(n),l.getY(n),l.getZ(n)),_.push(r===a?i?2:1:r===s?-1:0);let o=(.76+.24*Ta.smoothstep(y.y,0,d))*(C===`head`?.79+.21*Ta.smoothstep(y.y-f,.04,.18):1),p=u&&C===`head`&&r===s&&y.z<-.014?Ta.smoothstep(f+.066+Math.abs(y.x)*.76-y.y,-.014,.018):0;h.push(x.r*o*(1-.94*p),x.g*o*(1-.88*p),x.b*o*(1-.79*p));for(let n=0;n<v.length;n++){if(b.copy(y),n>=p7&&C===`head`&&e!==1&&(b.y-=f,b.applyAxisAngle(S,n===p7?.6:-.6),b.y+=f),n<p7&&!t){let e=w*Math.cos(n*Math.PI/2),t=Math.max(0,w*Math.sin(n*Math.PI/2));if(C===`leg`){let n=Ta.clamp((d-y.y)/.82,0,1),r=Math.sin(Math.PI*n);b.z+=.251*e*n-.148*t*r,b.y+=t*(.106*n+.025*r)}else if(C===`arm`){let t=.34*e,n=y.y-f+.062;b.z=n*Math.sin(t)+y.z*Math.cos(t),b.y=f-.062+n*Math.cos(t)-y.z*Math.sin(t)}else C===`skirt`&&(b.z+=Math.sign(y.x)*Math.cos(n*Math.PI/2)*.116*(d-y.y))}v[n].push(b.x-y.x,b.y-y.y,b.z-y.z)}}for(let e of n.index.array)p.push(e+o)}function E(e,t,n,r,i,a,o){let s=Math.max(i,a,o)<.04;T(new pg(1,s?7:12,s?5:8).scale(i,a,o).translate(t,n,r),e)}function D(e,t,n,r,i,a,o){T(new rm(i,a,o).translate(t,n,r),e)}function O(e,t,n,r,i){let a=new q(...n).sub(new q(...t)),o=new q(...t).addScaledVector(a,.5),s=new am(i,r,a.length(),r<.022?6:10);s.applyQuaternion(new Ea().setFromUnitVectors(S,a.normalize())),T(s.translate(o.x,o.y,o.z),e)}function k(e,t,n=0){let r=new ru,i=[],a=[],o=n?32:16;t.forEach(([e,t,r,s=0],c)=>{for(let l=0;l<o;l++){let u=l*2*Math.PI/o,d=1+n*Math.sin(u*11+.6*e);i.push(t*d*Math.cos(u),e,s+r*d*Math.sin(u));let f=c*o+l,p=c*o+(l+1)%o;c&&a.push(f-o,f,p,p,p-o,f-o)}}),r.setAttribute(`position`,new X(i,3)),r.setIndex(a),r.computeVertexNormals(),T(r,e)}for(let r of[-1,1]){w=r;let l=r*.094,u=t?-.426:.018*r,p=[l,.449,u-.033];C=`leg`,O(c,[l,.073,u],p,.067,.076),O(c,[l,.079,u],[l,.111,u-.003],.07,.073),O(c,p,[l,d+.024,0],.076,.099),E(c,...p,.074,.081,.075),E(2367264,l,.066,u-.052,.067,.056,.131),E(1513242,l,.029,u-.052,.07,.026,.136);for(let e=0;e<3;e++)D(5655101,l,.118-e*.005,u-.061-e*.019,.066,.007,.008);let m=e===1&&r===1;C=m?`body`:`arm`;let h=[r*(m?.267:.239),f-(m?.21:.31),m?-.18:-.017],g=t?[l,.554,-.31]:m?[.131,f+.135,-.046]:[r*.212,d-.011,e===5?-.177:-.093],_=[r*.168,f-.086,0],v=(e,t,n)=>[e[0]+n*(t[0]-e[0]),e[1]+n*(t[1]-e[1]),e[2]+n*(t[2]-e[2])],y=v(_,h,n?.52:.75);E(a,..._,.073,.071,.081),O(a,_,y,.078,.062),O(o,y,v(y,_,.079),.064,.066),O(s,y,h,.051,.043),E(s,...h,.044,.045,.044);let b=v(h,g,.23);if(O(s,h,b,.043,.048),O(s,b,g,.048,.029),i)for(let e of[.81,.86,.91])O(o,v(h,g,e),v(h,g,e+.024),.039,.039);E(s,...g,.026,.054,.035);let[x,S,T]=g,k=m?1:-1;for(let e=-1;e<=2;e++)E(s,x-r*.009,S+k*(.051-.004*e*e),T+.015*e,.013,.031,.009);if(E(s,x-r*.019,S+k*.01,T-.031,.014,.034,.014),m&&(D(1381660,.113,f+.151,-.045,.014,.147,.072),D(4739168,.122,f+.207,-.071,.006,.021,.015)),!t&&r===1&&(e===8||e===5)){let[e,t,n]=g;D(2433831,e,t-.042,n,.025,.02,.146);for(let r of[-1,1])D(2433831,e,t-.081,n+r*.063,.022,.091,.016);D(7357230,e,t-.258,n,.145,.29,.374),D(5321768,e,t-.21,n,.154,.037,.381);for(let r of[-1,1])D(3746085,e,t-.258,n+r*.119,.157,.294,.025),D(0xc5a468,e+.08,t-.225,n+r*.119,.009,.033,.029)}}if(C=`body`,E(c,0,d-.01,0,.192,.117,.136),k(a,[[d-.109,.211,.153],[d-.078,.208,.15],[d+.05,.19,.14],[d+.103,.187,.132],[d+.132,.178,.121],[d+.154,.182,.124],[d+.17,.171,.119],[d+.25,.187,.133,-.007],[d+.336,.197,.14,-.009],[f-.106,.204,.122,-.005],[f-.049,.195,.099],[f-.028,.154,.08],[f-.009,.071,.069],[f-.012,.044,.048]],.019),n)C=`skirt`,k(a,[[.117,.229,.189],[.486,.21,.16],[d,.19,.153],[d+.15,.17,.12]],.065),k(o,[[.118,.232,.191],[.151,.231,.19]],.065),k(o,[[.175,.23,.19],[.184,.23,.19]],.065),C=`body`,O(o,[-.142,d+.04,-.105],[.148,f-.016,-.112],.052,.075),O(a,[-.133,d+.067,-.136],[.149,f-.025,-.15],.035,.051);else if(r){t||k(a,[[.612,.235,.19],[.775,.213,.16],[d+.071,.189,.148]],.044);for(let e of[-1,1])O(o,[e*.109,f-.025,-.063],[e*.071,d+.014,-.171],.044,.034)}else{let t=[[0,f-.05,-.098],[0,f-.112,-.134],[0,f-.205,-.157],[0,f-.29,-.142],[0,f-.373,-.123],[0,f-.471,-.142],[0,d-.107,-.156]];for(let e=1;e<t.length;e++){O(a,t[e-1],t[e],.009,.009);let[,n,r]=t[e];e<6&&E(o,0,n,r-.009,.005,.005,.003)}for(let t of[-1,1])if(T(new rm(.064,.102,.017).rotateZ(t*.46).rotateX(.68).translate(t*.053,f-.059,-.093),a),e===3||e===8){let e=[[t*.122,d+.29,.194],[t*.128,f-.026,.072],[t*.127,f-.021,-.044],[t*.133,f-.162,-.123],[t*.155,d+.049,-.104]];for(let t=1;t<e.length;t++)O(3159351,e[t-1],e[t],.019,.019);D(8684665,t*.139,f-.238,-.124,.046,.032,.016)}T(new rm(.089,.102,.009).rotateY(-.34).translate(.088,f-.208,-.139),a),T(new rm(.091,.012,.01).rotateY(-.34).translate(.088,f-.158,-.141),o),(e===3||e===8)&&(E(3158579,0,d+.236,.189,.178,.251,.122),E(5592644,0,d+.165,.263,.142,.126,.073),D(0xb38d55,0,d+.165,.337,.047,.024,.006))}E(s,0,f+.008,-.013,.06,.101,.062),C=`head`;let A=f+.164,j=i?.94:e===5?1.06:1,M=[7880245,9127734,8272945,6041640][e%4];k(s,[[A-.127,.027*j,.037,-.079],[A-.114,.057*j,.069,-.056],[A-.087,.076*j,.086,-.039],[A-.058,.083*j,.095,-.035],[A-.025,.094*j,.107,-.026],[A-.008,.093*j,.106,-.022],[A+.008,.091*j,.104,-.02],[A+.023,.093*j,.111,-.021],[A+.067,.092*j,.109,-.018],[A+.103,.08*j,.091,-.012],[A+.13,.05*j,.056,-.009],[A+.135,.001,.001]]),k(s,[[A-.049,.011,.006,-.131],[A-.04,.017,.018,-.138],[A-.031,.014,.02,-.138],[A+.017,.009,.009,-.123],[A+.024,.011,.006,-.121]]),E(M,0,A-.071,-.127,.025,.006,.006),E(4727329,0,A-.07,-.132,.024,.0018,.002),E(l,0,A+.084,-.008,.101*j,.066,.115),E(l,0,A+.038,.036,.099*j,.087,.08);let N=e===7||e===1;for(let t of[-1,1]){let n=t*.038*j;E(s,t*.015,A-.041,-.135,.009,.007,.011),E(M,t*.012,A-.046,-.144,.005,.002,.004),E(s,t*.093*j,A-.015,-.015,.015,.031,.019),E(M,t*.102*j,A-.013,-.021,.006,.018,.01),i&&E(o,t*.098*j,A-.053,-.019,.007,.017,.008);let r=(e,r,i,a,o,s)=>T(new pg(1,8,5).scale(a,o,s).rotateY(-t*.42).translate(n,A+r,i),e);r(6567973,.001,-.116,.021,.008,.006),r(0xc49c80,0,-.119,.018,.005,.005),r(2693143,0,-.123,.0065,.006,.003),r(l,.02,-.122,.023,i?.0038:.006,.004),N&&(T(new mg(.024,.0023,4,14).scale(1.26,.83,1).rotateY(-t*.23).translate(n,A,-.14),4208179),O(4208179,[t*.067,A,-.133],[t*.098,A+.011,-.018],.002,.003)),E(l,t*.081*j,A+.05,-.009,.021,.052,.071),E(l,t*.074*j,A+.065,-.07,.021,.033,.033),(e===5||e===7||u)&&O(l,[0,A-.055,-.131],[t*.039,A-.065,-.118],.008,.006)}if(N&&O(4208179,[-.01,A+.004,-.146],[.01,A+.004,-.146],.002,.002),i)E(l,0,A+.09,-.075,.089,.052,.062),E(l,0,A+(n?-.02:.035),.105,.066,.061,.063),E(9971753,0,A+.036,-.132,.005,.006,.003);else{let t=e%2?1:-1;E(l,-t*.023,A+.099,-.084,.079,.046,.055),E(l,t*.048,A+.091,-.081,.047,.041,.05)}let P=new ru;for(let[e,t]of Object.entries({position:m,color:h,normal:g}))P.setAttribute(e,new X(t,3));return P.setAttribute(`textile`,new X(_,1)),P.setIndex(p),P.morphTargetsRelative=!0,P.morphAttributes.position=v.map(e=>new X(e,3)),P}(t)),n=new dg(1.12,.71).rotateX(-Math.PI/2),r=new cd({color:1116938,transparent:!0,depthWrite:!1});r.onBeforeCompile=e=>{e.vertexShader=`varying vec2 radius;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
radius=uv*2.-1.;`),e.fragmentShader=`varying vec2 radius;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a*=.46*pow(max(0.,1.-dot(radius,radius)),2.);
#include <opaque_fragment>`)};let i=new Z(t[0],e),a=i.morphTargetInfluences;return o=>{let s=t.map((t,n)=>{let r=new wf(t,e,24);return r.name=`Platform traveller `+n,r.castShadow=r.receiveShadow=!0,r.setMorphAt(0,i),r.instanceMatrix.setUsage(ia),o.add(r),r}),c=new wf(n,r,80);c.name=`Foot contact`,o.add(c);let l=[],u=[],d=[],f=new ws,p=!1;function m(e,t,n,r=0){if(c.count=0,l.length){if(t&&!p&&n&&d.length){for(let e of[...d,...u])e.door=void 0;for(let{slot:e,...t}of g7(n,r))d[e].door=u[e].door=t;p=!0}t||(p=!1);for(let{mesh:n,slot:r,base:o,seed:s,role:u,door:d}of l){let l=e*1.46+s,p=0,m=0,h=0,g=!1;if(f.copy(o,!1),u===`walk`){let t=_7(e,s);f.translateX(t.x),h=t.yaw,m=t.stride,p=t.yaw>0?4.7-t.x:t.x+4.7}else if(u===`in`||u===`out`){if(!d)g=u===`out`;else{let e=u===`out`,n=12-t-d.delay,r=e?3.78-n:n-4.25,i=m7(r,0,e?1.53:2.91),a=r-(e?1.53:2.91),o=m7(a,0,2.18),c=(m7(a,.82,1.1)+m7(a,1.1,1.48))*.5,l=e?d.along>0?1.12:-1.12:0,_=d.along+l;f.translateX(Ta.lerp(e?_:0,d.along,i)),f.translateZ((d.depth+d.rail-.89)*o),f.position.y+=d.height*c;let v=e?-l:d.along;if(h=Math.sign(v)*Math.PI*.5*(1-m7(r,(e?1.53:2.91)-.55,e?1.53:2.91)),h+=e?0:Math.PI,!e&&r<0){let e=.95*(y(s,30)-.5);h=Math.PI+Ta.lerp(e,h-Math.PI,m7(r,-1,0))}p=Math.abs(v)*i+2.42*o,m=m7(r,0,.32)*(1-m7(a,1.84,2.18)),g=a>=2.18}!d&&!g&&(h=Math.PI+.95*(y(s,30)-.5))}else u===`waiting`&&t&&(p=.61*m7(12-t,0,3.2)*m7(t,0,3),f.translateZ(-p),m=.53*Math.sin(Math.PI*p/.61));f.rotateY(h+.045*Math.sin(l*.35)),f.rotateZ(.012*Math.sin(l)+.016*m*Math.sin(p*6.28)),g&&f.scale.setScalar(0),f.updateMatrix(),n.setMatrixAt(r,f.matrix),!g&&f.position.y-o.position.y<.04&&(f.position.y=o.position.y+.014,f.rotation.set(0,o.rotation.y+h,0),f.updateMatrix(),c.setMatrixAt(c.count++,f.matrix)),a.fill(0);let _=Math.max(0,p)*4/o.scale.x,v=Math.floor(_),b=_-v;a[v%4]=m*(1-b),a[(v+1)%4]=m*b;let x=Math.sin(l*.33)*.61+Math.sin(l*.76)*.2;a[x>0?4:5]=Math.abs(x)*(1-m*.74),n.setMorphAt(r,i)}c.instanceMatrix.needsUpdate=!0;for(let e of s)e.count&&(e.instanceMatrix.needsUpdate=!0,e.morphTexture.needsUpdate=!0)}}return{animate:m,put:function(e,t,n,r,i=`idle`){let a=s[e];if(a.count>=a.instanceMatrix.count)throw Error(`Passenger capacity exceeded`);f.position.copy(t),f.rotation.set(0,n,0),f.scale.setScalar(e===6||e===7?1:.9+.15*y(r,171)),f.updateMatrix();let o={mesh:a,slot:a.count++,base:f.clone(),seed:r,role:i===!0?`waiting`:i===!1?`idle`:i};l.push(o),i===`in`&&d.push(o),i===`out`&&u.push(o),a.setMatrixAt(o.slot,f.matrix)},reset(){p=!1,l.length=u.length=d.length=0;for(let e of s)e.count=0},finish(){m(0,0),c.visible=!!l.length,c.computeBoundingSphere(),c.count&&(c.boundingSphere.radius+=6);for(let e of s)e.visible=!!e.count,e.computeBoundingSphere(),e.count&&(e.boundingSphere.radius+=5.6)}}}}(),b=new am(.5,.5,1,14).rotateZ(Math.PI/2),x=new pg(.113,10,8),S=[0xff3417,0xffbd28,3733652].map(e=>new cd({color:e,toneMapped:!1})),C=function(){let e=[],t=new Eg({vertexColors:!0,roughness:.54,metalness:.2});function n(t,n,r,i,a,o,s,c=!1){let l=c?new am(o/2,o/2,a,14).rotateZ(Math.PI/2):new rm(a,o,s),u=new Y(t),d=new ml(new Float32Array(l.attributes.position.count*3),3);for(let e=0;e<d.count;e++)d.setXYZ(e,u.r,u.g,u.b);e.push(l.setAttribute(`color`,d).translate(n,r,i))}let r=c7(),i=new dg(2.35,11,1,44).rotateX(-Math.PI/2).translate(0,0,2.25),a=new wg({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 metres;
      varying vec3 lamps;
      void main(){
        metres=position.xz;
        lamps=instanceColor;
        vec4 p=instanceMatrix*vec4(position,1.);
        float grade=clamp((max(-p.z,p.z-${xe.toFixed(2)})-2.14)/4.,0.,1.);
        p.y=-.005-.283*grade;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`
      varying vec2 metres;
      varying vec3 lamps;
      void main(){
        float edge=1.-smoothstep(.74,1.175,abs(metres.x));
        float shade=(1.-smoothstep(lamps.x-.4,lamps.x+.25,abs(metres.y)))*.56;
        float d=metres.y-lamps.x;
        float cone=smoothstep(0.,.82,d)*(1.-smoothstep(.78,3.84,d));
        float back=smoothstep(0.,.22,-d-2.*lamps.x)*(1.-smoothstep(0.,.85,-d-2.*lamps.x));
        float strip=1.-smoothstep(.14,.59,abs(abs(metres.x)-.57));
        float front=.68*cone*lamps.y*(.56+.44*strip);
        float brake=back*strip*lamps.z*.38;
        gl_FragColor=vec4(vec3(.41,.292,.136)*front+vec3(.52,.018,.004)*brake,
          edge*max(shade,max(front*.76,brake)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new ws,s=new Y;for(let e=0;e<12;e++)n(e%2?0xe3a83c:2368291,(e+.5)*.45,0,0,.45,.14,.15);n(0xc62a1d,2.7,0,0,.48,.48,.17);let c=function(){let n=new Z(Eb(e.splice(0)),t);return n.castShadow=n.receiveShadow=!0,n}(),l=new Z(new pg(.119,8,6),new cd({color:0xff3218,toneMapped:!1}));return e=>{let t=new Ts;t.visible=!1,e.add(t);let n=r.map(e=>e.body.clone()),u=[c.clone(),c.clone()],d=[l.clone(),l.clone()],f=new wf(i,a,n.length);f.setColorAt(0,s),f.frustumCulled=!1,t.add(...n,...u,...d,f);let p=0,m=0,h=new d7(!0);return{locate(e,n,r){if(t.visible=r,!r)return;p=e;let i=w(e);t.position.set(i.x-n.x,i.y,i.z-n.z),t.rotation.y=-i.heading,m=-1,h=new d7(!0)},update(e,i,a){if(!t.visible)return;let c=function(e,t,n){let{first:r,last:i}=l7(e),a=U(t)-n,o=11*Math.abs(e.speed)+(e.direction?50:0);return a>=-172.35000000000002&&a<=205||r-t<=9+(e.direction<0?o:0)&&t-i<=9+(e.direction>0?o:0)}(e,p,i),l=e.lineTime;l<m&&(h=new d7(!0),m=-1),m<0&&(h.closed=Number(c)),h.update(m<0?0:Math.min(.25,l-m),c),m=l;for(let e=0;e<n.length;e++){let t=e%2?-1:1,i=h.vehicles[e]*t+xe/2,c=n[e],l=r[e],u=f7(i+t*l.front),d=(u-f7(i+t*l.rear))/(l.front-l.rear);c.position.set(1.18*t,u-l.front*d,i),c.rotation.set(-Math.atan(d),t===1?0:Math.PI,0,`YXZ`),l.lights(c,a,h.speed[e]<3),o.position.copy(c.position),o.rotation.y=c.rotation.y,o.updateMatrix(),f.setMatrixAt(e,o.matrix),f.setColorAt(e,s.setRGB(l.length,+!a,+(h.speed[e]<3&&!a)));for(let t=2;t<c.children.length;t++)c.children[t].rotation.x=h.rolled[e]/l.r}f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0;for(let[e,t]of[-1,1].entries())u[e].position.set(-2.7,.98,6.82*t+(e?xe:0)),u[e].rotation.z=(1-h.closed)*1.37,d[e].position.copy(u[e].position),d[e].position.y+=.3,d[e].visible=(c||h.closed>0)&&Math.floor(l*3)%2===e}}}}(),T=function(){let e=document.createElement(`canvas`);e.width=256,e.height=192;let t=e.getContext(`2d`);t.beginPath(),t.moveTo(128,5),t.lineTo(251,187),t.lineTo(5,187),t.closePath(),t.fillStyle=`#ffcf31`,t.fill(),t.strokeStyle=`#141511`,t.lineWidth=8,t.stroke(),t.fillStyle=t.strokeStyle,t.font=`bold 67px sans-serif`,t.textAlign=`center`,t.fillText(`100`,128,160);let n=new Ep(e);return n.colorSpace=Ti,new Z(new dg(1.2,.9),new Eg({map:n,alphaTest:.4}))}(),E=[],A=[],j=new cd({toneMapped:!1}),M=!1,N=function(){let e=function(){let e=document.createElement(`canvas`);e.width=e.height=384;let t=e.getContext(`2d`),n=42,r=()=>y(n++);for(let e=0;e<62;e++){let n=e*2.4,i=r()**.54,a=191+Math.cos(n)*i*155,o=197+Math.sin(n)*i*136,s=68+r()*27,c=17+r()*14+(200-o)*.038;for(let e=0;e<31;e++){let e=r()*6.28,n=r()**.8*44;t.fillStyle=`hsl(`+s+` 32% `+(c+r()*12-n*Math.sin(e)*.36)+`%)`,t.beginPath(),t.ellipse(a+n*Math.cos(e),o+n*Math.sin(e),2+r()*2,5+r()*8,e+.6*r(),0,Math.PI*2),t.fill()}}return e}(),t=w7(e,!0),n=new t_({vertexColors:!0}),r=[0,1,2].map(r=>{let i=function(e){let t=501+e*1e4,n=()=>y(++t),r=[],i=[],a=e===2,o=new q,s=new q(n()*.056-.028,a?.09:e?.32:.21,-.013),c=a?.024:.017,l=s.clone().multiplyScalar(.45);l.z+=.014,r.push({base:o,tip:l,radius:c*1.52,end:c},{base:l,tip:s,radius:c,end:c*.91});for(let t=0;t<10;t++){let o=t*2.4+n()*1.31,l=(1-t*.082)*(.32+n()*.083),u=(a?.26:e?.53:.45)+t*(a?.057:.039)+n()*.117,d=s.clone().lerp(new q(Math.sin(o)*l,u,Math.cos(o)*l),.55);d.x+=n()*.084-.042,d.y-=n()*.099,r.push({base:s,tip:d,radius:c*(.42+n()*.38),end:.005});for(let t=-2;t<=2;t++){let s=o+t*.36+n()*.2,c=l*(.56+n()*.61),f=new q(Math.sin(s)*c,u+n()*.22-.14,Math.cos(s)*c);r.push({base:d,tip:f,radius:.005,end:.0012});let p=(a?.29:e?.192:.235)*(.72+n()*.78);for(let e=0;e<2;e++){let t=s+e*2.1+n()*.48,r=f.clone();r.x+=.077*Math.sin(t),r.z+=.077*Math.cos(t),r.y+=n()*.1-.045,i.push({p:r,angle:t,width:p,light:(.34+.64*f.y)*(.72+n()*.51)})}}}return{wood:r,crown:i}}(r),a=document.createElement(`canvas`);a.width=a.height=512;let o=a.getContext(`2d`);o.strokeStyle=`#574738`,o.lineCap=`round`;for(let{base:e,tip:t,radius:n}of i.wood)o.lineWidth=n*724,o.beginPath(),o.moveTo(256+e.x*440,512-e.y*437),o.lineTo(256+t.x*440,512-t.y*437),o.stroke();for(let{p:t,width:n,light:r}of i.crown){let i=n*440;o.globalAlpha=Math.min(1,r+.21),o.drawImage(e,256+t.x*440-i/2,512-t.y*437-i*.41,i,i*.82)}return{...function(e){let t=[],n=[],r=[];for(let{base:i,tip:a,radius:o,end:s}of e.wood){let e=a.clone().sub(i).normalize(),c=e.clone().cross(new q(1,0,0)).normalize(),l=c.clone().cross(e),u=t.length/3,d=o>.01?8:4;for(let e=0;e<d;e++){let f=e*2*Math.PI/d,p=c.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f));t.push(...i.clone().addScaledVector(p,o).toArray(),...a.clone().addScaledVector(p,s).toArray());let m=u+e*2,h=u+(e+1)%d*2;r.push(m,m+1,h,h,m+1,h+1);let g=.68+.54*y(e+u);for(let e of[.86*g,g])n.push(.153*e,.113*e,.075*e)}}let i=new ru;i.setAttribute(`position`,new X(t,3)),i.setAttribute(`color`,new X(n,3)),i.setIndex(r),i.computeVertexNormals();let a=[],o=[],s=[],c=[],l=[];for(let{p:t,angle:n,width:r,light:i}of e.crown){let e=a.length/3,u=Math.sin(n*7)*.72;for(let[e,l]of[[0,0],[1,0],[0,1],[1,1]]){let d=(e-.5)*r,f=(l-.5)*r*.83,p=t.clone().add(new q(d,f,f*u).applyAxisAngle(C7,n));a.push(...p.toArray()),s.push(...new q(p.x,.13+l*.35,p.z).normalize().toArray()),c.push(e,l);let m=i*(.54+.66*l);o.push(m,m,m)}l.push(e,e+1,e+2,e+2,e+1,e+3)}let u=new ru;for(let[e,t]of Object.entries({position:a,color:o,normal:s,uv:c}))u.setAttribute(e,new X(t,e===`uv`?2:3));return u.setIndex(l),{trunk:i,spray:u}}(i),foliage:t,bark:n,distant:w7(a,!1)}});return r.push(function(e){let t=new am(.009,.017,.79,8,18,!0).translate(0,.395,0),n=t.getAttribute(`position`),r=[];for(let e=0;e<n.count;e++){let t=n.getY(e);n.setX(e,n.getX(e)-.044*Math.sin(Math.PI*t/.79));let i=e%18<9?1:.78;r.push(.29*i,.224*i,.151*i)}t.setAttribute(`color`,new X(r,3)),t.computeVertexNormals();let i=document.createElement(`canvas`),a=document.createElement(`canvas`);i.width=256,i.height=a.width=a.height=512;let o=i.getContext(`2d`),s=a.getContext(`2d`);s.strokeStyle=`#76634f`,s.lineWidth=10,s.beginPath(),s.moveTo(256,516),s.quadraticCurveTo(213,347,256,110),s.stroke(),o.fillStyle=`#786d39`,o.fillRect(125,0,6,512);for(let e=0;e<120;e++){let t=e/120,n=512*(1-t);for(let r of[-1,1]){let i=(.19+.81*Math.sin(Math.PI*t))*(77+y(e+r)*42);o.fillStyle=[`#6b8039`,`#485d2e`,`#627435`,`#899544`][e%4],o.beginPath(),o.moveTo(128,n),o.quadraticCurveTo(128+r*i*.76,n-4,128+r*i,n-42*y(e)),o.lineTo(128,n-8),o.fill()}}let c=[],l=[],u=[],d=[];for(let e=0;e<22;e++){let t=e*2.4,n=.53+e*.027,r=.23+.2*Math.sin(e*.15),i=256,a=110;for(let o=0;o<=10;o++){let f=o/10,p=.79+(.15+e*.015)*f-(.45-e*.009)*f*f,m=c.length/3;for(let e of[-1,1]){let i=new q(f*r,p,e*.063).applyAxisAngle(C7,t);c.push(...i.toArray()),l.push(n,n,n),u.push(+(e>0),f)}if(!o)continue;d.push(m-2,m-1,m,m,m-1,m+1);let h=256+f*r*512*Math.cos(t),g=512*(1-p);s.strokeStyle=[`#4e602c`,`#59652d`,`#364822`,`#737a40`][e%4],s.lineWidth=3;for(let n=0;n<7;n++){let r=i+(h-i)*n/7,o=a+(g-a)*n/7;s.beginPath(),s.moveTo(r,o-6),s.lineTo(r+Math.cos(t)*11,o+(8+y(e*10+n)*24)*Math.sin(f*3.1)),s.stroke()}i=h,a=g}}let f=new ru;return f.setAttribute(`position`,new X(c,3)),f.setAttribute(`color`,new X(l,3)),f.setAttribute(`uv`,new X(u,2)),f.setIndex(d),f.computeVertexNormals(),{trunk:t,spray:f,bark:e,foliage:w7(i,!0),distant:w7(a,!1)}}(n)),r}(),P=[N[0].distant,N[1].distant,N[3].distant],F=n.getAttribute(`normal`);for(let e=0;e<F.count;e++)F.setXYZ(e,0,1,0);let I=C5(14),L=C5(7),ee=new t_({vertexColors:!0,side:2}),te={value:0};ee.onBeforeCompile=e=>{e.uniforms.wind=te,e.vertexShader=`uniform float wind;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vec3 root = (modelMatrix * instanceMatrix[3]).xyz;
        vec2 delta = root.xz - cameraPosition.xz;
        float cover = 1. - smoothstep(36.*36., 72.*72., dot(delta,delta));
        vec2 tuftXZ = instanceMatrix[3].xz;
        float gust = sin(wind + dot(tuftXZ,vec2(.32,.18))) +
                     .42*sin(2.41*wind+tuftXZ.y);
        transformed.x += position.y*position.y*.16*gust;
        transformed *= cover;
      `)};let ne=function(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=5,r=()=>y(n++);for(let e=0;e<35;e++){let e=40+430*r(),n=(72+r()*116)*Math.sin(e*Math.PI/512)**.55;for(let i=0;i<17;i++){let a=e+r()*49-25,o=264-r()*19,s=r()*98-63,c=n*(.47+r()*.65);t.fillStyle=`hsl(47 16% `+(65+r()*29)+`%)`,t.beginPath(),t.moveTo(a-1.27,o),t.quadraticCurveTo(a+s*.21,o-c*.78,a+s,o-c),t.quadraticCurveTo(a+2.2+s*.21,o-c*.75,a+1.27,o),t.fill(),i%20==0&&(t.beginPath(),t.ellipse(a+s,o-c,1.5,7,Math.atan2(s,c),0,6.29),t.fill())}}let i=t.createLinearGradient(0,80,0,256);i.addColorStop(0,`#10140400`),i.addColorStop(1,`#282b1b75`),t.globalCompositeOperation=`source-atop`,t.fillStyle=i,t.fillRect(0,0,512,256);let a=new Ep(e);return a.colorSpace=Ti,new t_({map:a,side:2,alphaTest:.23})}();ne.onBeforeCompile=(e,t)=>{ee.onBeforeCompile(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`)};let re=new sm(.5),R=new t_,ie=Array.from({length:4},()=>{let t=new n0(0xffc488,0,22,1.8);return e.add(t),t}),ae=new ws,oe=new Y,se=[],ce=[],z=[],le=[],ue=new q;return{section:function(e,a,h){let O=r?.section(e),M=i(e),F=o(e),te=S.map(e=>new Z(x,e)),ie=C(e),ce=[-1,1].map(t=>{let n=S.map(e=>new Z(x,e)),r=T.clone();return e.add(...n,r),{direction:t,lamps:n,sign:r}}),ue=0,de=0,fe=1/0,pe=0;e.add(...te);let me={lenses:te,at:1/0,lamp:-1};A.push(me);let he=v(e);E.push((e,t,n)=>{if(O?.animate(e.lineTime,n),ie.update(e,t,n),F.animate(e.lineTime),he.animate(e.lineTime,e.service.call===ue?e.service.dwell:0,e,pe),Number.isFinite(fe))for(let t of ce){let n=u7(e,fe,t.direction,de?ue:void 0,de);t.lamps.forEach((e,t)=>e.visible=n===t)}});let ge=[];se.push(ge);let _e=[];function ve(t,n,r,i=!0){let a=new wf(t,n,r);return a.setColorAt(0,oe),a.castShadow=i,a.receiveShadow=!0,e.add(a),_e.push(a),a}let B=P.map(e=>ve(n,e,320)),ye=N.map(e=>({trunk:ve(e.trunk,e.bark,96),foliage:ve(e.spray,e.foliage,96)})),be=P.map(e=>ve(n,e,164));for(let e of be)le.push({mesh:e,simple:!0});for(let{trunk:e,foliage:t}of ye)le.push({mesh:e,simple:!1},{mesh:t,simple:!1});let V=ve(I,ee,2200,!1),H=ve(L,ee,w5,!1),Ce=ve(n,ne,960,!1),we=ve(re,R,500,!1),Te=[{mesh:V,ratio:.5,full:0},{mesh:H,ratio:.5,full:0},{mesh:Ce,ratio:.67,full:0},{mesh:we,ratio:0,full:0}];z.push(...Te);let Ee=ve(u,f[0],1,!1),et=ve(l,s,16),tt=ve(l,_,96),nt=ve(u,d,2,!1),rt=ve(u,p,8,!1),it=ve(t,m,50,!1),at=ve(b,_,12),ot=ve(t,g,42),st=ve(t,_,2304),ct=ve(t,j,110,!1);return function(e){F.reset(),M.reset(D(e).halt),fe=1/0;for(let e of ce){e.sign.visible=!1;for(let t of e.lamps)t.visible=!1}me.at=1/0,me.lamp=-1;for(let e of te)e.visible=!1;he.reset(),ge.length=0;for(let e of _e)e.count=0;let t=e*63,n=w(t),{platform:r,boarding:i,delta:o,village:s,wooded:l,plot:u,crossing:d,cutting:p,approach:m}=T7(e);O?.fill(e),ie.locate(t+31.5,n,d);let g=function(e){let t=k(e),n=t===0?0:t%2==0?1:2;return{kind:n,roof:[4946289,3498372,9588792][n],column:[3425605,3493990,7557434][n],trim:[0xe8d2a1,0xebe9dc,0xf8deab][n],paving:[0xad9e90,0xa4a7a3,0xb49a83][n],bench:[8800819,4810868,0x995441][n]}}(e-o);pe=t,ue=e-o,de=m===1?Math.sign(o):0;let _=c||m<=1?xe*2:xe,v=e=>e>0?e+_:e,b=!0,x=e*1e5,S=()=>y(x++),C=NaN,T=n;function E(e){return e!==C&&(C=e,T=w(t+e)),T}function A(e,t,r,i,a,o,s,c,l=0,u=0,d=0){b&&(a=v(a));let f=E(r);ae.position.set(f.x-n.x-a*f.dz,f.y+i,f.z-n.z+a*f.dx),ae.rotation.set(u,l-f.heading,d,`YXZ`),ae.scale.set(o,s,c),ae.updateMatrix(),e.setMatrixAt(e.count,ae.matrix),e.setColorAt(e.count++,oe.setHex(t))}function j(e,t,n,r,i,a,o,s=0,c=0){A(st,e,t,n,r,i,a,o,0,s,c)}function N(e,r,i,a=!1){A(ct,0xffefbc,e,r,i,.77,.11,.24),M.bulb(ae.position),ge.push({s:t+e,counter:a,position:ae.position.clone().add(new q(n.x,-.2,n.z))})}let I=4277317,L=0xe3d5b2,ee=0x9d4030,ne=(e,t,n,r,i,a,o)=>A(tt,e,t,n,r,i,a,o);function re(t,n,i,a){h.shade(t,v(n),7);let o=Math.sign(n),s=function(e,t,n){let r=e*100+Math.floor(t);return{terrace:!n&&y(r,937)>.36,brick:!n&&y(r,461)>.49,trimColor:[5597535,7750706,4809066,8545860][Math.floor(y(r,117)*4)]}}(e,t,e===-1||d||r&&t===31),c=[0xd1b784,0xb58a6f,0x998e7c,0x9baba3,0xb08a58][Math.floor(S()*5)],l=n-o*2.43,u=S()>.43||a,f=[5988960,8277560,5396826][Math.floor(S()*3)];if(u){j(f,t,i-.17,l-o*.82,7.98,.062,1.84,-o*.17);for(let e of[-3.3,-1.02,1.02,3.3])j(I,t+e,i/2-.56,l-o*1.51,.068,i+.4,.075),j(0x99927f,t+e,.19,l-o*1.51,.185,.48,.18);j(8945521,t,-.21,l-o*.97,7.48,.68,2.06),j(L,t,i-.33,l-o*1.7,8.03,.103,.092)}for(let e of[-3.05,-1.29,1.29,3.05])j(5395531,t+e,1.54,l-o*.081,.097,1.28,.135);for(let e of[-1,1]){j(L,t+e*2.17,.93,l-o*.09,1.88,.13,.37);for(let n=0;n<5;n++)j(I,t+e*2.17,1.17+n*.19,l-o*.135,1.7,.027,.027);for(let n of[-1,1])j(I,t+e*2.17+n*.33,1.54,l-o*.126,.03,1.09,.03)}for(let e=0;e<4;e++)j(7824204,t-.372+e*.246,1.18,l-o*.091,.224,2.21,.06);if(j(3354926,t+.32,1.26,l-o*.14,.057,.23,.053),j(s.brick?0xab6043:c,t,i/2-1.1,n,7.2,i+2.2,4.8),function(e,t,n,r,i,a,o,s){if(n.terrace){e(0x9a988a,r,a,i,7.74,.23,5.28);for(let t of[-1,1])e(o,r+t*3.51,a+.34,i,.16,.56,4.83),e(v7,r+t*3.51,a+.64,i,.23,.072,4.86),e(o,r,a+.34,i+t*2.31,7.12,.56,.17),e(v7,r,a+.64,i+t*2.31,7.24,.072,.23);let n=i+Math.sign(i)*.86;e(o,r-2,a+1.13,n,2.73,2.16,2.32),e(0x9d9882,r-2,a+2.22,n,2.98,.16,2.53);for(let t=0;t<4;t++)e(y7,r-2,a+1.58+t*.082,n-Math.sign(i)*1.17,1.08,.045,.055);e(7828325,r+2,a+.34,n,1.76,.47,1.76),t(2434346,r+2,a+1.24,n,1.31,1.36,1.31);for(let e=0;e<5;e++)t(3684410,r+2,a+.67+.27*e,n,1.37,.075,1.37);t(2368809,r+2,a+1.98,n,.69,.14,.69),e(y7,r+2.75,a+1.96,n,1.24,.063,.06),e(y7,r+3.34,a+1.04,n,.064,1.85,.064)}else{for(let t=0;t<9;t++)e(o,r,a+.034+t*.059,i,7.197,.075,4.65-.51*t);e(y7,r,a+.63,i,8.05,.12,.23);for(let t of[-1,1]){e(s,r,a+.27,i+t*1.34,8,.145,2.95,t*.24),e(y7,r,a-.12,i+t*2.76,8.03,.16,.17);for(let n of[-1,1])e(v7,r+n*3.99,a+.24,i+t*1.34,.089,.134,2.97,t*.24);let n=r+t*3.49;e(y7,n,a*.5-.19,i+t*2.52,.094,a+.24,.094),e(y7,n,a-.15,i+t*2.62,.107,.1,.37);for(let r=0;r<3;r++)e(v7,n,.42+r*.94,i+t*2.52,.138,.05,.145)}}}(j,ne,s,t,n,i,c,f),s.terrace){let e=l-o*2.78;for(let r of[-1,1]){j(9729638,t+r*2.71,-.52,e,3.63,2.1,.23),j(L,t+r*2.71,.55,e,3.73,.095,.31),j(8549737,t+r*4.42,-.52,n-o*1.62,.21,2.1,7.34),j(L,t+r*.89,-.42,e,.34,2.51,.34);for(let n=0;n<7;n++)j(s.trimColor,t+r*(.07+n*.116),.19,e,.084,1.08,.057);for(let n of[-.19,.57])j(I,t+r*.44,n,e,.86,.072,.084)}}j(L,t,i-.19,n,7.28,.13,4.93),j(L,t,.41,n,7.33,.09,4.98),j(ee,t,0,n,7.28,.75,4.87),j(I,t,1.16,l,1.03,2.45,.14);for(let r of[-1,1]){b7(j,t,n,i,r,s.trimColor),e===-1&&A(nt,0xffffff,t+r*3.67,2.62,n,1.68,.47,1,r*Math.PI/2),j(L,t+r*2.18,2.19,l,1.77,.123,.68);for(let e of[-1,1]){let n=a||S()>.52;A(n?it:st,n?0xffb75c:2699312,t+r*2.18+e*.36,1.54,l,.65,1.02,.12)}j(L,t+r*3.68,2.05,n,.68,.11,1.94),j(L,t+r*3.65,.79,n,.31,.093,1.34),j(I,t+r*3.62,1.34,n,.12,1.11,1.15),j(I,t+r*3.72,1.34,n,.053,1.05,.063),j(I,t+r*3.72,1.58,n,.053,.058,1.03),j(I,t+r*3.58,i/2,n+2.34,.13,i+.2,.12),a&&A(it,0xffbc67,t+r*3.69,1.34,n,.025,.99,1)}a&&!r&&N(t,2.65,l-o*.6)}if(d){let e=31.5,t=E(e).bank,n=5460818;b=!1;for(let n of[0,xe]){j(8943457,e,-.13,n,5,.215,1.48,t);for(let r of[-1,1])j(8879216,e,-.13-r*1.56*t,n+r*1.56,5,.215,1.19,t)}j(n,e,-.131,xe/2,5,.213,1.01,-4.3*t),b=!0;for(let r of[-1,1]){let i=(.29-r*2.14*t)/4;j(n,e,-.26-r*1.07*t,r*4.14,5,.2,4.025,r*i),j(n,e,-.408,r*21.1,5,.2,30);for(let t=0;t<8;t++)j(L,e,-.302,r*(8.3+t*3.6),.11,.012,1.6);for(let t of[-1,1]){let n=e+t*2.91;for(let e=0;e<7;e++){let t=r*(4+e*1.6);j(L,n,.12,t,.16,1.24,.16),j(I,n,.48,t,.18,.2,.18)}j(L,n,.36,r*8.8,.09,.09,9.8)}j(I,28.8,.36,r*6.82,.34,1.6,.35),j(L,34.47,2,r*4.05,.14,5.21,.14),N(34.47,4.56,r*4.05);for(let e of[-1,1])j(L,27.92,2.33,r*4.1,1.58,.18,.12,0,e*.61);j(I,27.92,.88,r*4.1,.105,3.05,.105)}re(22.5,9.3,3.2,!0)}else if(!c&&e===-1){re(40,8.6,3.34,!0),j(I,42,5.03,9.8,.052,3.6,.052);for(let e=0;e<3;e++)j(I,42,6.11+e*.28,9.8,1.1-e*.24,.045,.045);for(let e=0;e<7;e++)j(L,40,.16*e-.52,5.98-.165*(6-e),1.54,.16,.19);for(let e=0;e<14;e++)j(L,31+e*1.48,.06,4.6,.14,1.37,.14),j(ee,31+e*1.48,.8,4.6,.16,.18,.16);for(let e of[.15,.56])j(L,40.6,e,4.6,19.3,.095,.09)}else if(!c&&s){let t=y(e,651),n=t>.63&&!i;for(let e=0;e<(n?5:4);e++)!n&&e>0&&(S()<.33||r)||re(6+e*(n?12:14)+S()*3,((e+Number(t<.35))%2?1:-1)*(n?10+S()*2:13+S()*8),2.8+S()*1.7,e===1)}if(p)for(let e of[-1,1])for(let t=0;t<19;t++){let n=4.5+3*t,r=.41+1.95*Math.sin(Math.PI*n/63)**2;j(6643281,n,r/2-.58,e*4.62,3.03,r+.74,.5),j(0x9a9384,n,r-.167,e*4.62,3.05,.12,.62),j(3750709,n,r-.63,e*4.34,.19,.14,.09)}if(m===1){let t=2+Math.floor(y(e,553)*4);for(let e=0;e<t;e++){let t=23+e*1.4;j(7828841,t,-.29,4.3,1.25,1,.97),j(9805204,t,.88,4.3,1.04,1.45,.58),j(I,t,1.62,4.3,1.16,.07,.69);for(let e=0;e<4;e++)j(I,t,.52+e*.065,3.99,.65,.023,.044)}j(I,22,1.12,4.42,.079,4.14,.079),N(22,3.15,4.42)}if(r){function t(t,r,i,a){let o=E(r),s=v(i),c=new q(o.x-n.x-s*o.dz,o.y+(t>=6?.853:.716),o.z-n.z+s*o.dx);he.put(t,c,a-o.heading,e*317+r)}for(let[n,r]of[9,21,33,45].entries()){t(6+n%2,r-.74,5.13,.04),n%2&&t(7-n%2,r+.47,5.15,-.17);let i=2+Math.floor(y(n+e,273)*3);for(let e=0;e<i;e++)t((n*4+e)%6,r-3.6+e*1.62,3.54+y(e+r,68)*.83,.7-y(e+r,81)*1.55);j(4278871,r-1.55,.972,4.34,.38,.5,.33),j(2370350,r-1.55,1.255,4.34,.18,.086,.043),j(4221277,r+2.38,1.11,5.69,.51,.82,.53),j(3227197,r+2.38,1.55,5.69,.56,.092,.59);for(let e of[-1,1])j(I,r+e*2.14,3.63,4.33,.05,.98,.05),j(3162981,r+e*2.14,3.19,4.33,1.22,.46,.12),j(L,r+e*2.14,3.19,4.26,.86,.066,.02),j(I,r+e*2.8,3.77,5.48,5.93,.08,.091,0,e*.095)}re(31,11.7,3.98,!0),j(0x9f9382,31,.201,9.32,10.4,1.014,3.11);for(let e=0;e<13;e++)j(7038298,6+e*3.53,.978,7.93,.09,.59,.09);j(I,27,1.286,7.93,43,.055,.063);for(let e=0;e<21;e++){let t=1.5+e*3;A(ot,9800066,t,-.12,5.23,3.047,1.66,6),j(e%2?L:ee,t,.67,2.32,3.04,.18,.32),j(0xebb12b,t,.724,3.02,3.04,.023,.16)}let r=[4682633,5794131,9655105][Math.floor(y(e,781)*3)];for(let[e,t]of[2,61].entries()){for(let e of[3.34,5.76])j(I,t,1.63,e,.092,1.84,.092),j(L,t,.86,e,.23,.31,.23);let n=e?62.98:.02;j(L,n,.63,5.23,.15,.14,6);for(let e=0;e<6;e++)j(e%2?L:ee,n,.42,2.73+e,.14,.28,1);A(st,I,t,2.38,4.55,2.94,1.02,.13,(e?1:-1)*Math.PI/2),M.board(e,ae.position,ae.rotation.y)}for(let e of[9,21,33,45]){j(I,e,2.41,5.53,.16,3.42,.16),j(r,e,4.18,5.32,12.1,.18,5.34,.06),j(L,e,4.27,2.68,12.1,.32,.1),j(I,e,4,3.48,1.03,.095,.34),N(e,3.91,3.48);for(let t of[-1,1])j(I,e,3.58,5.53+t*.62,.088,.09,1.52,-t*.52),j(L,e+t*1.23,1.37,5.39,.07,.5,.09);for(let t of[1.39,1.56])j(8671543,e,t,5.39,3.49,.125,.08);j(9261890,e,1.17,5.11,3.49,.12,.53);for(let t of[-1,1])j(I,e+t,.94,5.11,.1,.46,.45)}for(let e=0;e<24;e++)j(I,3.5+e*2,3.93,5.33,.064,.13,5.1,.06);let i=7.68;b=!1,j(I,53,7.14,_/2,2.56,.48,15.92+_);for(let e of[-1,1]){for(let t of[7.8,8.59])j(9676710,53+e*1.22,t,_/2,.09,.08,15.92+_);for(let t=0;t<=26;t++){let n=-7.92+t*(15.84+_)/26;j(I,53+e*1.22,7.97,n,.075,1.34,.075),t<26&&j(7700347,53+e*1.22,8.08,n+.5,.044,.05,1.47,t%2?.79:-.79)}}b=!0;for(let e of[-1,1]){j(L,53,3.14,e*6.99,1.09,7.8,.66);for(let t of[7.8,8.59])j(I,53,t,e*7.95,2.48,.08,.09);let t=6.67;for(let n of[-1,1]){let r=e*6.99+n*.92;for(let n of[7.15,8.35])j(I,53+e*5.12,n-t/2,r,Math.hypot(i,t),.085,.085,0,-e*Math.atan2(t,i));for(let n=0;n<=32;n+=4)j(I,53+e*(1.28+i*n/32),7.73-t*n/32,r,.065,1.31,.065)}for(let n=0;n<31;n++)j(9342080,53+e*(1.28+i*(n+.5)/32),7.27-t*(n+1)/32,e*6.99,.25,.22,1.86)}N(53,6.82,3.2)}if(i){for(let e=0;e<21;e++){let t=1.5+3*e;A(ot,g.paving,t,-.11,-5.09,3.053,1.64,6.3),j(e%2?ee:L,t,.652,-2.024,3.04,.14,.238),j(0xe7ab31,t,.722,-2.65,3.04,.019,.145),j(L,t,.717,-2.89,3.04,.013,.055),j(8484199,t,.63,-8.13,3.04,.21,.23)}for(let e=0;e<21;e++){let t=1.5+3*e;if(!(r&&t>40&&t<56)){j(g.trim,t,.906,-8.096,3.034,.391,.21),j(g.column,t,1.113,-8.096,3.034,.083,.254),j(g.column,t-1.46,1.467,-8.096,.072,.758,.071);for(let e of[1.364,1.767])j(g.column,t,e,-8.096,3.048,.055,.051);if(g.kind===1)for(let e=0;e<9;e++)j(g.column,t-1.24+e*.31,1.442,-8.096,.028,.628,.028)}}for(let e of[18,46])if(!(r&&e===46)){for(let t of[-1,1])j(I,e+t*1.18,1.89,-8.01,.062,2.38,.062);A(st,I,e,2.64,-8,2.95,1.025,.118),M.backboard(ae.position,ae.rotation.y)}for(let i of[9,24,39,54]){if(r&&i===54)continue;let a=g.kind===2?i===24||i===39:r||g.kind===1||i>15&&i<49;if(S7(j,g,i,a,t+i),j(g.column,i,2.53,-5.62,.135,3.74,.135),j(L,i,1.27,-5.62,.24,1.13,.24),j(I,i,4.32,-4.75,.105,.128,2.08),a){j(g.roof,i,4.53,-5.14,15.03,.134,5.28,-.053),j(g.trim,i,4.32,-2.523,15.03,.23,.082);for(let e=-3;e<=3;e++)j(I,i+e*2.12,4.421,-5.11,.064,.086,5.22,-.053)}if(a){let e=i+3.12;ne(I,e,4.119,-4.22,.037,.685,.037),ne(0xc1b495,e,4.363,-4.22,.195,.108,.195),ne(0x9b927d,e,3.771,-4.22,.26,.149,.26),F.fan(ae.position),j(I,i,4.087,-5.16,.116,.087,4.93);for(let e of[-1,1]){j(I,i,3.734,-5.62+e*.88,.093,.085,1.91,-e*.43);for(let t=0;t<3;t++)j(I,i,4.21,-5.15+e*(.52+t*.75),.065,.064,.83,e*.42)}if(i===24||i===39){let e=i-3.24;for(let t of[-1,1])j(I,e,3.93,-4.15+t*.57,.043,.95,.042),A(rt,0xffffff,e+t*.064,3.43,-4.15,1.53,.43,1,t*Math.PI/2);j(I,e,3.43,-4.15,.11,.48,1.58)}}N(i,4.168,-3.85),j(g.bench,i,.984,-5.071,2.95,.12,.48);for(let e of[-1,1])j(I,i+e,.847,-5.071,.12,.27,.4);let o=E(i+.93);he.put(6+Math.abs(e+i)%2,new q(o.x-n.x+5.08*o.dz,o.y+.714,o.z-n.z-5.08*o.dx),Math.PI-o.heading,t+i);for(let r=0;r<2;r++){let a=i+r*1.16-1.73,o=-4.04-.17*S(),s=E(a);he.put((r+Math.abs(e)+Math.round(i/15))%6,new q(s.x-n.x-o*s.dz,s.y+.714,s.z-n.z+o*s.dx),Math.PI+.7*(S()-.5)-s.heading,t+a,!0)}}if(r){if(function(e,t,n,r){let{kind:i,trim:a,roof:o,column:s}=n,c=31.38,l=-5.58,u=[4488295,376e4,4752505][i];e(7365715,c,.757,-6.62,4.64,.09,2.26),e(u,c,2.073,-7.67,4.39,2.57,.14),e(o,c,3.407,-6.416,4.91,.157,2.94,-.043),e(a,c,3.366,-4.96,4.95,.182,.093),e(s,c,3.04,-5.068,4.62,.584,.114);for(let t of[-1,1]){e(u,c+t*2.144,1.39,-6.647,.098,1.29,2.11);for(let n of[l,-7.67])e(s,c+t*2.139,2.11,n,.102,2.69,.113);e(a,c+t*2.14,2.588,-6.67,.105,.089,2.25);for(let n=0;n<6;n++)e(s,c+t*2.134,2.282,-7.46+n*.34,.031,1.126,.026)}e(u,c,1.231,l,4.39,.91,.47);for(let t=-12;t<=12;t++)e(s,c+t*.168,1.211,-5.337,.026,.841,.019);if(e(a,c,1.692,l,4.62,.078,.632),e(a,c,.885,-5.34,4.4,.103,.06),i===2){e(9674137,c,2.166,l,3.83,.86,.19);for(let t=-2;t<=2;t++)e(0xb8b8a9,c+t*.73,2.012,-5.41,.061,.062,.294),e(s,c+t*.73,1.97,-5.274,.065,.135,.057),e(2437426,c+t*.73,1.744,-5.405,.29,.024,.18);for(let e of[-1,1])t(5399925,c+e*1.08,3.879,-6.86,1.04,.86,1.04);return}let d=[0x99362b,0xdeb453,2644345,7966793,0xe9d8b9,0xc4572a];for(let t=0;t<3;t++){let n=1.72+t*.346;e(a,c,n,-7.41,4.13,.047,.38);for(let r=0;r<25;r++){let i=.159+y(31*t+r)*.138;e(d[(r*5+t)%6],29.477+r*.155,n+i/2+.023,-7.314,.126,i,.16)}}if(i===1)for(let t=0;t<10;t++)for(let n=0;n<2+t%3;n++)e(d[(t+n)%6],29.56+t*.394,1.752+n*.049,l,.309,.046,.39);else{for(let n of[0,1]){let i=29.61+.5*n;r(n,i,1.972,l,.417,.485),r(n,i,2.235,l,.461,.053);for(let e of[1.762,2.167])r(n,i,e,l,.432,.026);for(let t of[-1,1])e(4209461,i+t*.199,2.082,-5.509,.071,.035,.093),e(3683632,i+t*.218,2.049,-5.509,.027,.077,.091);t(4210493,i,1.83,-5.276,.044,.081,.044),e(9843495,i,1.924,-5.311,.076,.034,.041),t(2433826,i,2.294,l,.071,.082,.071),e(4473146,i,1.87,-5.346,.046,.064,.173)}for(let e=0;e<7;e++)t(0xb67448,30.529999999999998+.117*e,1.804,-5.438,.096,.151,.096),t(0xe1aa73,30.529999999999998+.117*e,1.881,-5.438,.103,.012,.103),t(6173731,30.529999999999998+.117*e,1.888,-5.438,.086,.004,.086),t(0xe8e4c7,32.56+e*.119,1.912,l,.091,.081,.091),t(4290426,32.56+e*.119,1.92,l,.087,.381,.087),t(7582159,32.56+e*.119,2.12,l,.054,.039,.054);for(let n=0;n<3;n++)if(e(9345170,31.997,1.751+n*.208,l,.859,.026,.436),n<2)for(let e=0;e<5;e++)t(0xdb9749,31.692+e*.153,1.834+n*.208,-5.498,.137,.12,.137);for(let t of[-1,1])e(5855047,31.997+t*.409,1.965,-5.369,.028,.425,.031)}}(j,ne,g,(e,t,n,r,i,a)=>{A(et,0xd8d6cd,t,n,r,i,a,i),a>.4&&F.urn(e,ae.position,ae.rotation.y)}),Ee.material=f[g.kind],A(Ee,0xffffff,31.38,3.04,-4.997,4.55,.557,1),N(31.38,2.71,-5.285,!0),g.kind!==2)for(let e=0;e<3;e++)A(ct,0xffdb91,31.38,1.69+e*.346,-7.19,4.08,.025,.045);if(g.kind!==2){let e=E(31.49);he.put(9,new q(e.x-n.x+6.02*e.dz,e.y+.862,e.z-n.z-6.02*e.dx),Math.PI-e.heading-.14,t+9)}let e=E(32.78);he.put(5,new q(e.x-n.x+4.586*e.dz,e.y+.714,e.z-n.z-4.586*e.dx),.23-e.heading,t+5)}for(let e=0;e<7;e++){let{x:r,depth:i}=h7(t,e),a=E(r),o=new q(a.x-n.x+i*a.dz,a.y+.714,a.z-n.z-i*a.dx),s=Math.round(t+r);he.put([8,2,3,5,9][Math.floor(y(s,871)*5)],o,-a.heading,s,`in`),he.put(e%2?5:2,o,-a.heading,s+123,`out`)}for(let e of[11,42]){let r=E(e);he.put(e===11?8:3,new q(r.x-n.x- -6.12*r.dz,r.y+.714,r.z-n.z+-6.12*r.dx),-r.heading,t+e,`walk`)}if(o&&(!c||Math.abs(o)===1||D(e+Math.sign(o)).approach===1)){let e=o<0?3:60;for(let t of[-4.1,-6.49])j(I,e,1.59,t,.102,1.94,.102);A(st,I,e,2.41,-5.3,2.94,1.02,.13,Math.PI/2),M.board(0,ae.position,ae.rotation.y)}}b=!1;let R=4737865;for(let t of[5,36.5]){let n=_+(r?8.65:3.68),a=i?-8.74:-3.68;for(let e of[a,n]){j(8420465,t,.02,e,.64,1.35,.64);for(let n of[-1,1])j(5397081,t,3.94,e+n*.15,.18,7.6,.066);for(let n=0;n<9;n++)j(6646115,t,.96+.8*n,e,.06,.83,.052,n%2?.36:-.36)}for(let e of[7.25,7.75])j(R,t,e,(n+a)/2,.22,.085,n-a);let o=Math.ceil((n-a)/.84),s=(n-a)/o;for(let e=0;e<o;e++)j(R,t,7.5,a+(e+.5)*s,.068,.059,Math.hypot(s,.5),e%2?.56:-.56);for(let n of[0,1,2]){let r=t=>{let r=Math.floor(t/63);return n===2?xe+Se(e+r,t-r*63):n*xe};if(n===2&&r(t)===5.3&&r(t+31.5)===5.3)continue;let i=r(t),a=t===5?.16:-.16,o=n===0?-1:1;(n<2||i>6.8)&&(j(I,t,6.4,i+o,.071,1.74,.074),j(7358774,t,6.91,i+o,.154,.45,.145),j(R,t,5.67,i+o*.5,.051,.055,1.35,-o*.31),j(R,t,6.32,i+o*.5,.04,.045,1.18));for(let e=0;e<6;e++){let n=e/6,i=(e+1)/6,o=t+31.5*n,s=t+31.5*i,c=r(o)+a*(1-2*n),l=r(s)+a*(1-2*i),u=(o+s)/2,d=e=>6.32-1.64*e*(1-e);for(let e of[!1,!0]){let t=e?d(n):5.5,r=e?d(i):5.5;A(st,R,u,(t+r)/2,(c+l)/2,Math.hypot(s-o,l-c,r-t)+.055,.019,.019,-Math.atan2(l-c,s-o),0,Math.atan2(r-t,s-o))}e&&j(R,o,(d(n)+5.5)/2,c,.014,d(n)-5.5,.014)}}}if(m===1||!i&&e%6==-4&&!d)for(let e of[-1,1]){let n=e===1?de===1?15:48:11,r=e===1?-2.85:xe+2.71,i=e<0&&m===1?xe*2+2.95:r;j(7959399,n,-.04,i,.61,1.33,.74),j(0xb9b7ac,n,2.05,i,.125,3.41,.125);for(let t=0;t<9;t++)j(I,n-e*.22,.69+t*.32,i,.045,.036,.42);for(let t of[-1,1])j(I,n-e*.22,1.96,i+t*.205,.04,3.03,.041);j(1776667,n,3.98,i,.34,1.54,.52),j(L,n,2.76,i,.144,.22,.39);for(let r=0;r<3;r++){let a=3.53+.45*r;if(j(1381653,n+e*.305,a+.158,i,.35,.054,.32),A(at,2303781,n+e*.19,a,i,.13,.284,.284),e<0)te[r].position.copy(ae.position),te[r].position.x-=.081,me.at=U(t+n);else{fe=t+n;for(let e of ce){e.direction===1&&(j(1381653,n-.305,a+.158,i,.35,.054,.32),A(at,2303781,n-.19,a,i,.13,.284,.284));let t=E(n);e.lamps[r].position.copy(ae.position),e.lamps[r].position.x-=e.direction*.081*t.dx,e.lamps[r].position.z-=e.direction*.081*t.dz,r===0&&de&&(e.sign.position.copy(ae.position),e.sign.position.y=t.y+2.36,e.sign.rotation.y=-e.direction*Math.PI/2-t.heading,e.sign.visible=!0)}}}}if(!c&&m===1){let t=D(e-1).boarding,n=e=>t?63-e:e;j(I,n(10),-.13,xe+1.84,1.07,.26,.61),j(8749175,n(10),-.09,xe,.11,.065,3.41);for(let r of[-1,1]){j(I,n(25),-.065,xe+r*.75,5.3,.11,.065);for(let i=0;i<8;i++){let a=n(2.5+i),o=Se(e,a);A(st,8222576,a,-.048,xe+r*.872+o,1.02,.08,.008+i*.008,(t?1:-1)*i*.008)}}}if(b=!0,!r&&!d&&(S()>.48||e===-6||e===-1)){j(I,14,.47,3.05,.11,2.15,.11),j(1579546,14,1.43,3.05,.12,.85,.63);for(let e of[-1,1])j(0xffdc4c,14+.08*e,1.43,3.05,.045,.65,.48);if(e%3==0)for(let e=0;e<3;e++)j(0xb7bdba,18+e*1.16,.16,4.6,.74,1.54,.61)}function se(e,n,r,i,a,o,s){let c=ye[e];e===3&&(a*=1.13);let l=[0xeddaab,0xa5c278,0xb8be9c,0xfff2c1,0xc4d79c][Math.floor(y(Math.floor((t+n)*100))*5)];A(c.trunk,0xe3ddd5,n,r,i,a,o,a,s),A(c.foliage,l,n,r,i,a,o,a,s);let u=be[e===3?2:e%2];for(let e of[s,s+Math.PI/2])A(u,l,n,r,i,a*1.09,o,1,e)}for(let t=0;t<(c?i?6:l?24:14:s?43:22);t++){let n=2+S()*59,r=t%2?1:-1;if(c&&(e>=-5&&r<0||l&&r<0)||i&&r<0||u?.side===r||d&&Math.abs(n-31.5)<8)continue;let a=r*(s?24+S()*9:9+S()*20),o=(t%4==0?6.8:.75)+S()*4,f=h.height(n,v(a))-E(n).y-.16;e===-1&&r>0&&n>33&&n<47&&a<16||(se(o>5?t%2:2,n,f,a,Math.min(o*1.28,Math.abs(a)-4),o,S()*6.28),h.shade(n,v(a),Math.max(2,o*.54)))}for(let t=0;t<(c?46:110);t++){let n=t%2?1:-1,r=S()*63;if(c&&l&&n<0)continue;let o=t<(l?38:9),f=n*(o?7.8+S()*16:34+S()*108);if(d&&(Math.abs(r-31.5)<10||o&&r<31)||o&&(i||s||e===-1&&r>30)||u&&n===u.side&&Math.abs(f)<37)continue;let p=E(r),m=o&&t%3==0?1.7+S()*3.1:6.5+S()*10,g=h.height(r,v(f))-p.y-.15;h.shade(r,v(f),Math.max(2.5,m*.58));let _=t%7==0&&m>6,y=_?2:(t>>1)%2,b=B[y],x=S()*Math.PI,C=Math.min(2*(Math.abs(f)-5.1),m*(_?.73:.79+S()*.6));if(u&&u.side===n&&Math.abs(f)<65&&a((r-31.5)*n,p.y+g-u.level,C,m,P[y].map.image),o)se(_?3:m>5?y:2,r,g,f,C*.87,m,x);else{let e=[0xdbd6ba,0xc2ca9d,0xb0c6ac,0xe5d7a3][t%4];for(let t of[x,x+Math.PI/2])A(b,e,r,g,f,C,m,1,t)}}for(let t of[-1,1]){let n=u?.side===t,r=c?4:l?27:15;for(let i=0;i<r;i++){let r=e*1e3+t*(i+1),a=y(r,77)*63;if(d&&Math.abs(a-31.5)<6)continue;let o=t*((n?37:s?25:16)+y(r,78)*15),c=h.height(a,v(o))-E(a).y-.14,l=1.1+y(r,79)**2*3.2;for(let e of[.42,2])A(B[i%2],9542010,a,c-l*.24,o,2.2*l,l,1,e+y(r,82))}}if(u&&function(e,t,n){let r=y(t,937);for(let i=0;i<100;i++){let a=i%50*2+Math.floor(i/50),o=5.5+a*.525;if(!(Math.abs(o-e.divide)<1.1))for(let i=0;i<40;i++){let s=t*w5+a*40+i,c=9.54+i*.54;if(Math.abs(c-21)<1.04||y(s,713)<.08)continue;let l=.26+r*.17+y(s,22)*.14;n(o+.08*y(s,905),e.side*(c+.089*y(s,701)),l,y(s,44)*6.28)}}}(u,e,(e,t,n,r)=>{A(H,0x9fbc52,e,u.level-E(e).y-.043,t,.21,n,.21,r)}),!i)for(let n=0;n<2200;n++){let r=S()*63,i=n%2?1:-1,a=2.58+S()**1.27*(u?.side===i?5.55:10.7),o=i*a;if(d&&Math.abs(r-31.5)<3.8||e===-1&&i>0&&a>4.52&&r>35&&r<45)continue;let s=.48+.24*Math.sin((t+r)*.95+o*.61)+.28*Math.cos((t+r)*.41-o*1.22),c=(.14+S()*.43)*(.48+s)*Math.min(1,.26+(a-2.5)*.71),l=.23+S()*.41,f=s>.66?7963712:S()>.38?0x9a914b:0xc3a964;A(V,f,r,h.height(r,v(o))-E(r).y-.028,o,l,c,l,S()*6)}if(!i)for(let t=0;t<960;t++){let n=S()*63,r=t%2?1:-1;if(d&&Math.abs(n-31.5)<4)continue;if(t<500){let e=r*(2.82+S()**2*.77),i=h.height(n,v(e))-E(n).y,a=.052+.109*S();A(we,t%3?7893093:6643029,n,i,e,a,.61*a,.82*a,S()*6,.3)}let i=r*(3.11+S()*(u?.side===r?4.9:11));if(e===-1&&r>0&&n>35&&n<45&&i>4.5)continue;let a=h.height(n,v(i))-E(n).y,o=.22+S()*.51+.16*Math.cos(n*.8+i*.27);A(Ce,t%3?9938010:0xc9b677,n,a-.095,i,.64+S()*1.02,o,1,S()*Math.PI)}for(let e of Te)e.full=e.mesh.count;he.finish();for(let e of _e){if(e.instanceMatrix.needsUpdate=!0,e.count>e.instanceMatrix.count)throw Error(`Scenery capacity exceeded`);e.instanceColor.needsUpdate=!0,e.visible=e.count>0,e.computeBoundingSphere()}}},update:function(e,t,n,r){if(r)for(let e of E)e(r,n,M);for(let e of A){if(!Number.isFinite(e.at))continue;let t=Ce(n,e.at);t!==e.lamp&&(e.lamp=t,e.lenses.forEach((e,n)=>{e.visible=n===t}))}ce.length=0;let i;for(let t of se)for(let n of t)n.counter?i=n:Math.abs(e-n.s)<21&&ce.push(n);ce.sort((t,n)=>Math.abs(e-t.s)-Math.abs(e-n.s)),ie.forEach((n,r)=>{if(i&&r===ie.length-1){n.position.subVectors(i.position,t),n.distance=4.8,n.intensity=M?0:3.6;return}n.distance=22;let a=ce[r];n.intensity=a&&!M?26*(1-Ta.smoothstep(Math.abs(a.s-e),11,21)):0,a&&n.position.subVectors(a.position,t)})},prepare:function(e,t,n=!1){te.value=t*.048;let r=e.matrixWorld.elements;for(let{mesh:e,simple:t}of le)e.visible=e.count>0&&t===n;for(let{mesh:e,full:t,ratio:i}of z){e.count=n?Math.floor(t*i):t;let a=e.boundingSphere;ue.copy(a.center).applyMatrix4(e.matrixWorld),e.visible=e.count>0&&(ue.x-r[12])**2+(ue.z-r[14])**2<(73+a.radius)**2}},lighting:function(e){r?.light(Number(!e)),M=e,i.day(e),m.color.setHex(e?2377352:0xffdda6),j.color.setHex(e?4344914:0xffffff);for(let t of ie)t.visible=!e},wet:h}}(r),v=function(e,t){let n=b5();n.vertexColors=!0;let r=[8997940,4741474,7162168].map(e=>i7(!1,e)),i=Array.from({length:12},(t,i)=>{let a=new Z(i?r[(i+i%2)%3]:i7(!0,0xa3402c),n);return a.name=i?`Goods wagon `+i:`Through freight`,a.castShadow=a.receiveShadow=!0,e.add(a),a});function a(e,t,n,r,a,o){let s=new Z(new pg(o,10,8),new cd({color:a,toneMapped:!1}));s.position.set(t,n,r),i[e].add(s)}for(let e of[-1,1])a(0,9.97,2.23,e*.14,0xfff3ce,.115),a(0,9.91,2.22,e*1.16,0xffedd3,.068),a(11,-6.58,1.49,e*1.22,0xff2811,.096);let o=new e0(0xffe3b8,0,92,.195,.74,1.85);o.name=`Freight beam`,e.add(o,o.target);let s=new td(new mu({map:t??null,color:0xffe9be,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));s.position.set(10.13,2.23,0),i[0].add(s);function c(e){let t=e;for(let n=0;n<3;n++)t+=e-U(t);return H(w(t),xe)}return(e,t,n,r,a=0)=>{let l=a-t,u=(1-Ta.smoothstep(Math.abs(l),135,215))*Ta.smoothstep(r,.24,1);o.intensity=u*1460,s.material.opacity=u*Ta.smoothstep(l,9,27)*.84,s.scale.setScalar(1.08+Math.max(0,l)*.024);for(let r=0;r<i.length;r++){let s=i[r],l=r?17.3+(r-1)*we:0;if(s.visible=Math.abs(t-l-a)<285,!s.visible)continue;let u=e+t-l,d=r?4.41:5.87,f=c(u-d),p=c(u+d);s.position.set((f.x+p.x)/2,(f.y+p.y)/2,(f.z+p.z)/2).sub(n),s.rotation.set((f.bank+p.bank)/2,-Math.atan2(p.z-f.z,p.x-f.x),Math.atan2(p.y-f.y,2*d),`YXZ`),r===0&&(o.position.set(10.18,2.23,0).applyQuaternion(s.quaternion).add(s.position),o.target.position.set(54,.32,0).applyQuaternion(s.quaternion).add(s.position))}}}(r,r7()),b=function(e,t){let n=t.clone();n.repeat.set(6,3),n.needsUpdate=!0;let r=new Eg({color:2702643,roughness:.28,normalMap:n,normalScale:new K(.048,.085),envMapIntensity:.2}),i={value:0},a={value:new q},o=new q(-1,.183,.52).normalize(),s=new q(0,1,0),c=new dg(55.5,24.5).rotateX(-Math.PI/2);return{daylight:i,add(t){let n=document.createElement(`canvas`);n.width=512,n.height=128;let o=n.getContext(`2d`),s=new Ep(n),l=r.clone();{let t=l,n=s;t.onBeforeCompile=t=>{t.uniforms.skyline={value:n},t.uniforms.moon=a,t.vertexShader=`varying vec3 fieldPoint; varying vec3 fieldEye;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        fieldPoint = position;
        fieldEye = (cameraPosition - modelMatrix[3].xyz) * mat3(modelMatrix);
      `),t.uniforms.night=e,t.uniforms.daylight=i,t.fragmentShader=`uniform vec3 moon; uniform sampler2D skyline; varying vec3 fieldPoint; varying vec3 fieldEye; uniform float night, daylight;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 reflected = reflect(-normalize(vViewPosition),normal);
        vec3 direction = (vec4(reflected,0.) * viewMatrix).xyz;
        float altitude = abs(direction.y);
        float fresnel = pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        vec3 waterSky = mix(vec3(.27,.18,.14),vec3(.043,.082,.154),smoothstep(.045,.24,altitude));
        waterSky = mix(waterSky,vec3(.009,.019,.042),night);
        vec3 ray = normalize(fieldPoint-fieldEye);
        ray.y = altitude;
        float travel = (23.-fieldPoint.z)/max(.001,ray.z);
        vec2 hit = fieldPoint.xy + travel*ray.xy;
        vec2 coords = vec2(.5+hit.x/96., hit.y/20.);
        float fade = 1.-smoothstep(.36,.5,abs(coords.x-.5));
        float trees = texture2D(skyline,clamp(coords,0.,1.)).a*fade;
        vec3 separation = (direction-moon)*vec3(1.,.31,1.);
        waterSky += night*vec3(.53,.64,.86)*exp(-dot(separation,separation)*1600.);
        waterSky = mix(waterSky,mix(vec3(.85,.72,.59),vec3(.31,.49,.72),smoothstep(.04,.4,altitude))
          +vec3(1.,.72,.38)*exp(-dot(separation,separation)*105.),daylight);
        waterSky *= 1.-.83*trees*(1.-smoothstep(45.,110.,travel));
        outgoingLight += waterSky*(.13+.72*fresnel)*smoothstep(.01,.087,altitude);
        #include <opaque_fragment>
      `)}}let u=new Z(c,l);return u.receiveShadow=!0,t.add(u),{fill:function(e,t){if(u.visible=!!e,!e)return;o.clearRect(0,0,512,128),s.needsUpdate=!0,u.rotation.y=-t.heading+(e.side<0?Math.PI:0);let n=e.side*20+(e.side>0?xe:0);u.position.set(t.x-t.dz*n,e.level,t.z+t.dx*n)},tree:function(e,t,n,r,i){o.drawImage(i,(48+e-n/2)*512/96,(20-t-r)*128/20,n*512/96,r*128/20)}}},animate(e,t){a.value.copy(i.value?x5:o).applyAxisAngle(s,t),n.offset.set(e*32e-5%1,e*13e-5%1)}}}(i.material.uniforms.night,n),x=new ws,S=function(){let e=Array.from({length:8},()=>new vo),t={value:0},n={value:new Float32Array(e.length)};return{shade:function(r,i=!1){let a=r.onBeforeCompile,o=r.customProgramCacheKey();r.customProgramCacheKey=()=>o+(i?`-ballast-contact`:`-rail-contact`),r.onBeforeCompile=(o,s)=>{a.call(r,o,s),o.uniforms.footprints={value:e},o.uniforms.vehicles=t,i&&(o.uniforms.passengerWindows=n),o.vertexShader=`varying vec2 groundXZ;
`+o.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        vec4 groundPoint=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          groundPoint=instanceMatrix*groundPoint;
        #endif
        groundXZ=(modelMatrix*groundPoint).xz;`),o.fragmentShader=`
        varying vec2 groundXZ;
        uniform vec4 footprints[8];
        uniform int vehicles;
        ${i?`uniform float passengerWindows[8];`:``}
        vec2 underBody(int i){
          if(i<0 || i>=vehicles) return vec2(0.);
          vec4 body=footprints[i];
          vec2 p=groundXZ-body.xy;
          float along=abs(dot(p,body.zw));
          vec2 lateral=vec2(-body.w,body.z);
          float side=dot(p,lateral);
          float across=abs(side);
          float axle=abs(along-(i==0 ? ${A.estimated.bogieCenters[1]} : ${z.pivotSpacing/2}));
          float truck=(1.-smoothstep(.95,i==0 ? 3.7 : 2.91,axle))*(1.-smoothstep(.78,1.79,across));
          float frame=(1.-smoothstep(9.6,13.6,along))*(1.-smoothstep(.71,2.74,across));
          float spill=0.;
          ${i?`
          // Project soft window light onto the actual stones outside the skirt.
          // At low angles the floor and bogies occlude the opposite shoulder.
          if(passengerWindows[i]>0. && along<8.5 && across>1.8 && across<2.83){
            float viewer=sign(side)*dot(cameraPosition.xz-body.xy,lateral);
            float visible=smoothstep(-.2,1.6,viewer);
            float shoulder=smoothstep(1.8,2.28,across)*(1.-smoothstep(2.38,2.83,across));
            float bay=cos(along*${2*Math.PI/z.estimated.bayPitch});
            spill=passengerWindows[i]*visible*shoulder*(.65+.35*bay)*(1.-smoothstep(7.4,8.5,along));
          }`:``}
          return vec2(.46*frame+.37*truck,spill);
        }
      `+o.fragmentShader.replace(`#include <opaque_fragment>`,`
        if(groundXZ.x > -14. && groundXZ.x < float(vehicles)*24.) {
          int i=int(floor(groundXZ.x/24.));
          vec2 footprint=max(underBody(i),underBody(i+1));
          outgoingLight*=1.-footprint.x;
          ${i?`outgoingLight+=diffuseColor.rgb*vec3(.19,.16,.115)*footprint.y;`:``}
        }
        #include <opaque_fragment>`)}},update:function(r,i=0){n.value.fill(0);let a=r.ride.frame,o=Math.cos(a.heading),s=Math.sin(a.heading);t.value=Math.min(r.cars.length+1,e.length),e[0].set(0,0,1,0);for(let c=1;c<t.value;c++){let t=r.cars[c-1];r.powered&&!t.powerCar&&(n.value[c]=Ta.smoothstep(i,.64,1));let l=t.frame,u=l.x-a.x,d=l.z-a.z;e[c].set(o*u+s*d,o*d-s*u,Math.cos(l.heading-a.heading),Math.sin(l.heading-a.heading))}}}}();S.shade(u,!0);for(let e of[d,f,p,g])S.shade(e);let C=new Y;function E(){let e=new Ts;r.add(e);let t=b.add(e),n=function(e,t){let n=new ru,r=51*e7,i=new ml(new Float32Array(3*r),3),a=new ml(new Float32Array(3*r),3),o=new ml(new Float32Array(2*r),2),s=new ml(new Float32Array(2*r),2);n.setAttribute(`land`,s),n.setAttribute(`position`,i),n.setAttribute(`color`,a),n.setAttribute(`uv`,o);let l=[];for(let e=0;e<t7;e++)for(let t=0;t<e7-1;t++){let n=e*e7+t,r=n+e7;l.push(n,n+1,r+1,n,r+1,r)}n.setIndex(l);let u=new Z(n,t);u.castShadow=u.receiveShadow=!0,e.add(u);let d=t7;return{fill:function(e,t,r,l){let u=l===void 0?void 0:D(l);d=r?t7:t7/2;for(let n=0,f=0;n<=d;n++){let p=e[n*(e.length-1)/d],m=p.x+t;for(let e of E5){let t=e>0?e-xe:e,h=S5(r,n*63/d,t,p.y-.54+(c?.018:1)*n7(m,t)),g=n*63/d;if(u?.cutting){let e=Ta.smoothstep(Math.abs(t),4,12);h+=4.1*e*Math.sin(Math.PI*g/63)**2}if(u?.crossing){let t=Math.max(Math.abs(g-31.5)-4,Math.abs(e)-36);h=Ta.lerp(p.y-.55,h,Ta.smoothstep(t,0,7))}if(e>0&&u&&u.approach<=1){let t=Math.min(g,63-g),n=Ta.smoothstep(t,0,10)*(1-Ta.smoothstep(e,13,18));h=Ta.lerp(h,p.y-.59,n)}i.setXYZ(f,p.x-p.dz*e,h,p.z+p.dx*e),s.setXY(f,(l??0)*63%4096+g,e),o.setXY(f,n*15/d,e/4.2);let _=Math.sin(.083*m+.19*e)*Math.sin(.19*m-.13*e),v=1-Ta.smoothstep(Math.abs(t),2.5,6);a.setXYZ(f++,.93+.23*_+.4*v,.91+.13*_-.21*v,.83+.23*_+.06*v)}}for(let e=d+1;e<=t7;e++)i.array.copyWithin(3*e*e7,3*d*e7,3*(d+1)*e7);n.setDrawRange(0,d*(e7-1)*6),s.needsUpdate=i.needsUpdate=o.needsUpdate=a.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()},height:function(e,t){let n=e*d/63,r=Math.min(d-1,Math.floor(n)),a=0,o=e7-1;for(;o-a>1;){let e=a+o>>1;t<E5[e]?o=e:a=e}let s=(t-E5[a])/(E5[o]-E5[a]),c=n-r,l=r*e7+a,u=l+e7,f=i.getY(l),p=i.getY(u+1);return c<s?f*(1-s)+i.getY(l+1)*(s-c)+p*c:f*(1-c)+i.getY(u)*(c-s)+p*s},shade:function(e,t,n){let r=Math.max(1,Math.ceil((e-n)*d/63)),i=Math.min(d-1,Math.floor((e+n)*d/63));for(let o=r;o<=i;o++){let r=o*63/d-e;for(let e=0;e<e7;e++){let i=(r*r+(E5[e]-t)**2)/(n*n);if(i>=1)continue;let s=o*e7+e,c=1-.65*(1-i)**2;a.setXYZ(s,a.getX(s)*c,a.getY(s)*c,a.getZ(s)*c)}}},geometry:n}}(e,l),i=_.section(e,t.tree,n);function a(t=!1){let n=r9(e,[[[-3.11,-.84],[-2.81,-.49],[-1.56,-.215],[-.48,-.195],[.48,-.195],[1.56,-.215],[2.81,-.49],[3.11,-.84]]],100,u),r=r9(e,i9([[-.074,-.153],[-.014,-.128],[-.014,-.04],[-.035,-.032],[-.035,-.009],[.035,-.009],[.035,-.032],[.014,-.04],[.014,-.128],[.074,-.153]]),100,d),i=r9(e,i9([[-.035,-.009],[-.03,-.001],[0,0],[.03,-.001],[.035,-.009]]),200,f),a=new wf(m,p,108);a.receiveShadow=!0;let o=new wf(h,g,108);return o.instanceMatrix=a.instanceMatrix,o.receiveShadow=!0,e.add(a,o),{seats:o,fill(e,l,u){let d=T7(l);if(a.visible=o.visible=c||!t||d.approach<=1,!a.visible){o.count=0,n(),r(),i();return}let f=l*63,p=!c&&t&&d.approach===1,m=p&&T7(l-1).boarding,h=u?e.map((e,n)=>{let r=n*63/200,i=t?Se(l,r):0,a=p?(Se(l,r+.1)-Se(l,r-.1))/.2:0;return H(e,xe+i,a)}):e,g=p?16:0,_=m?0:g,v=m?100-g:100;n(h,m?0:g+Number(p)*15,m?100-g-15:100),r(h,_,v),i(h,2*_,2*v),a.count=o.count=0;let b=u===1?Math.ceil(U(f)/.63-.5):l*100,S=u===1?Math.ceil(U(f+63)/.63-.5):b+100;for(let e=b;e<S;e++){let t=e-b,n=h[2*t+1];if(u===1){let r=(e+.5)*.63,i=r;for(let e=0;e<3;e++)i+=r-U(i);n=H(w(i),xe),n.x-=s.x,n.z-=s.z,t=(i-f)/.63}let r=d.approach===1?Se(l,t*.63):xe;if(p&&r<2.76)continue;let i=u===1&&r<2.76?r:0;x.position.set(n.x-n.dz*i/2,n.y-.241-n.bank*i/2,n.z+n.dx*i/2),x.rotation.set(n.bank,-n.heading,0,`YXZ`),x.scale.set(1,1,1+i/2.74),x.updateMatrix(),a.setMatrixAt(a.count,x.matrix),a.setColorAt(a.count++,C.setScalar(.52+.46*y(e+u*937)))}o.count=a.count,a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0,a.computeBoundingSphere(),o.computeBoundingSphere()}}}let o=[a(),a(),a(!0)],s=new q;return{group:e,anchor:s,fill:function(e){let r=e*63,a=w(r);s.set(a.x,0,a.z);let c=Array.from({length:201},(e,t)=>{let n=w(r+t*63/200);return n.x-=a.x,n.z-=a.z,n}),{plot:l}=T7(e);t.fill(l,c[100]),n.fill(c,a.x,l,e),i(e),o.forEach((t,n)=>t.fill(c,e,n))},roads:o}}let j=new Map,M=new q,N=0;for(let e=-5;e<=n9;e++){let t=E();t.fill(e),j.set(e,t)}let P=!1;function F(){P=!1;for(let[e,t]of j){if(Math.abs(e-N)<=n9)continue;j.delete(e);let n=e+Math.round((N-e)/11)*11;t.fill(n),t.group.position.subVectors(t.anchor,M),j.set(n,t)}}function I(e,t=T(e,A.estimated.bogieCenters[1]),n=-2460,a=e,o=0,s){M.set(t.x,t.y,t.z),r.rotation.y=t.heading;let c=U(e);s&&S.update(s,i.material.uniforms.evening.value),_.update(a,M,c+n,s),v(c,n,M,i.material.uniforms.evening.value,a-e);for(let e of j.values())e.group.position.subVectors(e.anchor,M);let l=Math.floor((e+o/2)/63);if(N!==l){let e=Math.abs(l-N)>1;N=l,e?F():P||(P=!0,setTimeout(F,0))}}let L=new q;return I(0),{root:r,sky:e,update:I,prepare(e,t,n=!1){let i=e.matrixWorld.elements;for(let{roads:e}of j.values())for(let{seats:t}of e){if(!t.count||!t.boundingSphere)continue;let e=t.boundingSphere;L.copy(e.center).applyMatrix4(t.matrixWorld),t.visible=(L.x-i[12])**2+(L.z-i[14])**2<(e.radius+47)**2}_.prepare(e,t,n),b.animate(t,r.rotation.y)},weather(e,t,n,r){i.material.uniforms.hazeColor.value.copy(r),i.material.uniforms.evening.value=e,i.material.uniforms.night.value=t,i.material.uniforms.rain.value=n,_.wet.value=n,l.color.setScalar(1-.34*n),l.roughness=.97-.35*n,b.daylight.value=1-e,f.roughness=.23-.054*n,u.roughness=.89-.24*n,u.color.setScalar(1-.32*n),p.roughness=.93-.58*n,p.color.setHex(0xc2b7aa).multiplyScalar(1-.34*n)},lighting(e,t){i.material.uniforms.evening.value=+!e,i.material.uniforms.night.value=+!!t,_.lighting(e),b.daylight.value=Number(e)}}}var o9=.63,s9=(A.gauge+.07)/2,c9=[-1,1],l9=26;function u9(e,t,n,r){let i=new wf(t,n,r.length),a=new J;return r.forEach((e,t)=>i.setMatrixAt(t,a.makeTranslation(e))),i.castShadow=i.receiveShadow=!0,e.add(i),i}function d9(e,t,n,r,i){let a=(i-r)/(n-t);e.scale.y=1+a,e.position.y=r-t*a}function f9(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=new Ep(n);i.colorSpace=Ti,i.anisotropy=8;let a=new cd({map:i,toneMapped:!1,transparent:!0,depthWrite:!1});return{ctx:r,map:i,text:function(e,t,n,i,a=`#eef2e9`,o=`Arial`){r.font=`bold `+i+`px `+o,r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=a,r.fillText(e,t,n)},plane:function(e,t,n,r,i,o,s=!1){let c=new Z(new dg(i,o),a);return c.rotation.order=`YXZ`,c.rotation.y=Math.PI/2,s&&(c.rotation.x=-Math.PI/2),c.position.set(t,r,-n),e.add(c),c},material:a}}var p9=Math.PI*1.5;function m9(e,t,n,r,i,a,o){let{ctx:s,text:c,plane:l}=f9(512,512);s.fillStyle=`#111818`,s.beginPath(),s.arc(256,256,254,0,Math.PI*2),s.fill();for(let e=0;e<=o*5;e++){let t=(e/(o*5)-.5)*p9,n=e%5==0,r=n?38:18;s.save(),s.translate(256,256),s.rotate(t),s.fillStyle=e>=o*4.5?`#ee775c`:`#e5ecdc`,s.fillRect(n?-3:-1.5,-238,n?6:3,r),s.restore(),n&&c(String(Math.round(e*a/(o*5))),256+Math.sin(t)*169,256-Math.cos(t)*169,o>8?32:37)}c(r,256,343,36),c(i,256,392,29,`#bec8b9`);let u=e.map(e=>{l(e,.657,t,2.681,2*n,2*n);let r=new Ts;r.position.set(.659,2.681,-t),e.add(r);let i=new Z(new rm(.002,1.09*n,.044*n),new cd({color:0xff5b32,toneMapped:!1}));i.position.y=.338*n,r.add(i);let a=new Z(new am(n*.115,n*.115,.006,28),new Eg({color:0xc5c8bf,metalness:.45,roughness:.46}));return a.rotation.z=Math.PI/2,r.add(a),r});return e=>{for(let t of u)t.rotation.x=(.5-Math.min(1,e/a))*p9}}function h9(e,t){if(e!==`Dynamic`)return Number(e===`Rain`);let n=Math.floor(t/210),r=t%210,i=50+55*y(n,753),a=i+48+40*y(n,754);return(.46+.54*y(n,755))*Ta.smoothstep(r,i,i+19)*(1-Ta.smoothstep(r,a-22,a))}async function g9(e,t,n){let r=document.getElementById(`world`),i=new tb({antialias:!0}),a=function(e){let t=new sc;t.name=`Photographic output`;let n=new r0(-1,1,1,-1,0,1),r=new K,i=e.getContext(),a=e.extensions.has(`EXT_color_buffer_float`),o=a?i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES):[],s={image:{value:null},depthMap:{value:null},pixel:{value:new K},range:{value:new K},eyeToWorld:{value:new J},rayScale:{value:new K},exposure:{value:1},night:{value:0},shutter:{value:0},travel:{value:new q}},c=new wg({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 screen;
      void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:nb}),l=new Z(new dg(2,2),c);l.frustumCulled=!1,t.add(l);let u,d=new vo;return Object.assign(function(i,c,l,f,p,m){if(!l||!a){u&&(u.dispose(),u=void 0,s.image.value=s.depthMap.value=null),e.render(i,c);return}e.getDrawingBufferSize(r);let{x:h,y:g}=r;if(!h||!g)return;u&&u.width===h&&u.height===g||(u?.dispose(),u=new bo(h,g,{type:vn,depthTexture:new em(h,g,gn),samples:o.length&&h*g<=26e5?Math.min(2,o[0]):0}),u.texture.name=`Railway HDR`,s.image.value=u.texture,s.depthMap.value=u.depthTexture,s.pixel.value.set(1/h,1/g)),e.setRenderTarget(u);try{e.render(i,c)}finally{e.setRenderTarget(null)}s.range.value.set(c.near,c.far),s.eyeToWorld.value.copy(c.matrixWorld);let _=c.projectionMatrix.elements;s.rayScale.value.set(1/_[0],1/_[5]),d.set(-f,0,0,0).applyMatrix4(c.matrixWorldInverse).applyMatrix4(c.projectionMatrix),s.travel.value.set(d.x,d.y,d.w),s.shutter.value=Math.abs(f)>1?1/180:0,s.exposure.value=1.015+m*.065+p*.105,s.night.value=p,e.render(t,n)},{warm:function(t,n,r,i,o){let s=e.getRenderTarget(),c=new bo(1,1,{type:r&&a?vn:dn}),l=new T1(40,1,.05,120);l.position.set(-16,3,6),l.lookAt(0,2,0);try{try{o(!i),e.setRenderTarget(r&&a?c:null),e.compile(t,n),e.setRenderTarget(c),e.shadowMap.needsUpdate=!0,e.render(t,l)}finally{o(i),e.shadowMap.needsUpdate=!0}return e.setRenderTarget(r&&a?c:null),e.compileAsync(t,n)}finally{e.setRenderTarget(s),c.dispose()}}})}(i),o=i.domElement;r.append(o),i.toneMapping=7,i.toneMappingExposure=1.14,i.shadowMap.enabled=!0,i.shadowMap.type=1,o.addEventListener(`webglcontextlost`,()=>n(`Graphics paused. Reload to reconnect to your graphics hardware.`));let s=new sc,l=new T1(32,1,.05,360),u=function(e){let t=new p1(0xcde1fa,0xa89076,.93);e.add(t);let n=new a0(0xffecd5,2.64);n.position.set(-13,14,6),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-13,right:13,top:12,bottom:-12,near:1,far:46}),n.shadow.normalBias=.014,n.shadow.bias=-14e-5,n.shadow.radius=3;let r=new a0(0xd7e6ff,1.22);r.position.set(8,10,-14),r.castShadow=!0,r.shadow.mapSize.set(2048,1024),Object.assign(r.shadow.camera,{left:-14,right:14,top:8,bottom:-6,near:.3,far:38}),r.shadow.normalBias=.012,r.shadow.bias=-16e-5,r.shadow.radius=3,e.add(n,n.target,r);let i=new Z(new dg(100,100),new gg({opacity:.074}));i.rotation.x=-Math.PI/2,i.position.y=-.445,i.receiveShadow=!0,e.add(i);let a=new Ts;e.add(a);let o=function(e){let t=90;function n(){return(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296}let r=new Eg({color:9934734,roughness:.29,metalness:.68}),i=new Eg({color:6439990,roughness:.79,metalness:.26}),a=new Eg({color:3748657,roughness:.69,metalness:.43}),o=new Eg({color:0xccbeaa,roughness:.94}),s=[],c=[],l=[];for(let e=-20;e<=20;e++){let t=e*o9;s.push(new q(t,-.271,0));for(let e of c9){let n=e*s9;c.push(new q(t,-.162,n));for(let e of c9)l.push(new q(t,-.123,n+e*.113))}}let u=new s7(.27,.194,2.74,2,.019),d=u.getAttribute(`position`);for(let e=0;e<d.count;e++){let t=Math.abs(d.getZ(e)),n=d.getY(e),r=Ta.smoothstep(Math.abs(t-s9),.19,.56);d.setX(e,d.getX(e)*(1-.21*(n+.097)/.194)),d.setY(e,n-r*(n+.097)*.24)}u.computeVertexNormals();let f=u9(e,u,o,s);for(let e=0;e<f.count;e++)f.setColorAt(e,new Y().setScalar(.45+n()*.35));u9(e,new rm(.213,.024,.317),a,c),u9(e,new hg(new _m([new q(-.067,0,-.046),new q(.054,0,-.045),new q(.068,.013,.01),new q(-.051,.036,.001),new q(-.072,.021,.046),new q(.055,.012,.05)]),22,.011,6),i,l);let p=c9.map(e=>new q(0,0,e*s9));u9(e,Eb([new rm(l9,.018,.148).translate(0,-.141,0),new rm(l9,.106,.019).translate(0,-.083,0),new rm(l9,.026,.069).translate(0,-.023,0)]),i,p);let m=new cg(new ih().moveTo(-.035,-.015).lineTo(-.035,-.005).lineTo(-.03,0).lineTo(.03,0).lineTo(.035,-.005).lineTo(.035,-.015).closePath(),{depth:l9,steps:520,bevelEnabled:!1}).rotateY(Math.PI/2).translate(-13,0,0),h=m.attributes.position;for(let e=0;e<h.count;e++)h.setY(e,h.getY(e)+rt(h.getX(e)));m.computeVertexNormals(),u9(e,m,r,p);let g=new Z(new s7(25.98,.189,3.76,2,.084),new Eg({color:4472632,roughness:1}));g.position.y=-.345,g.receiveShadow=!0,e.add(g);let _=new wf(new ug(1,0),new Eg({roughness:1,flatShading:!0}),37040),v=new ws,y=[6511956,9273969,5524552,6314326,7235686,4736585],b=new Y,x=0;for(let e=0;e<463;e++)for(let t=0;t<80;t++){let r=(e-231+n()*.92)*.056,i=(t-39.5+n()*.93)*.056,a=-.236-Math.max(0,Math.abs(i)-1.57,Math.abs(r)-12.69)*.3+n()*.028;if(a<-.43||Math.abs(i)<1.36&&Math.abs(r-Math.round(r/o9)*o9)<.106)continue;v.position.set(r,a,i),v.rotation.set(n()*3,n()*3,n()*3),v.scale.set(.037+n()*.034,.021+n()*.019,.025+n()*.025),v.updateMatrix(),_.setMatrixAt(x,v.matrix);let o=.52+.48*Ta.smoothstep(Math.abs(i),.2,1.7);b.setHex(y[Math.floor(n()*y.length)]).multiplyScalar(o*(.68+n()*.51)),_.setColorAt(x++,b)}return _.count=x,_.receiveShadow=!0,e.add(_),_}(a),s=document.createElement(`canvas`);s.width=512,s.height=128;let c=s.getContext(`2d`);c.filter=`blur(10px)`,c.fillStyle=`#202420`,c.fillRect(29,20,454,87);let l=new Z(new dg(29,6),new cd({map:new Ep(s),transparent:!0,opacity:.48,depthWrite:!1}));l.position.y=-.444,l.rotation.x=-Math.PI/2,e.add(l);let u=(a,o)=>{t.groundColor.setHex(0xa89076),i.visible=l.visible=!o,t.intensity=a?.64:.93,t.color.setHex(a?9481443:0xcde1fa),n.color.setHex(a?0xa1c2f7:0xffecd5),n.intensity=a?.66:2.64,r.color.setHex(a?0xffab65:0xd7e6ff),r.position.set(8,a?4.6:10,-14),r.intensity=a?3.12:1.22,e.environmentIntensity=o?a?.11:.45:a?.108:.24},d=function(e,t){let n=new wg({uniforms:{shadow:{value:null},project:{value:t.shadow.matrix},sun:{value:x5.clone()},density:{value:0}},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      uniform mat4 project;
      uniform vec3 sun;
      varying vec3 fromSun;
      varying vec2 spread;
      varying float altitude;
      void main() {
        vec3 right=normalize(cross(sun,vec3(0.,1.,0.)));
        vec3 up=cross(right,sun);
        spread=position.xy*1.35;
        float distanceToEye=3.+float(gl_InstanceID)*3.5;
        vec3 world=cameraPosition+distanceToEye*(sun+right*spread.x+up*spread.y);
        fromSun=(project*vec4(world,1.)).xyz;
        altitude=world.y;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform highp sampler2DShadow shadow;
      uniform float density;
      varying vec3 fromSun;
      varying vec2 spread;
      varying float altitude;
      void main() {
        vec2 border=abs(fromSun.xy-.5);
        float fade=1.-smoothstep(.38,.495,max(border.x,border.y));
        float r=dot(spread,spread);
        float air=(1.-smoothstep(3.,14.,altitude))*(1.-smoothstep(.12,.44,r));
        float scatter=.24+.76/(1.+24.*r);
        gl_FragColor=vec4(1.,.82,.59,texture(shadow,fromSun)*fade*air*scatter*density);
      }`}),r=new wf(new dg,n,12);r.frustumCulled=!1,r.visible=!1,r.onBeforeRender=()=>{n.uniforms.shadow.value=t.shadow.map?.depthTexture??null},e.add(r);let i=new q(0,1,0);return(e,a,o,s,c,l=1)=>{if(r.visible=e&&!s,!e)return;let u=n.uniforms.sun.value.copy(x5).applyAxisAngle(i,a);t.target.position.set(0,0,0),c&&t.target.position.copy(c),t.position.copy(u).multiplyScalar(118).add(t.target.position),n.uniforms.density.value=(.005+o*.012)*l}}(e,n),f=new Y(9481443),p=new Y(0xa1c2f7),m=new Y(0xffb37a),h=new Y(8495826),g=new Y(8810360),_=new Y(1516602),v=new Y(0xa2b1bb);return{stones:o,setDusk:u,rails:a,lineLighting:function(i,a,o){n.target.position.set(0,0,0),n.castShadow=!i||o,r.castShadow=!i,n.position.set(-13,14,6);let s=o?46:13,c=o?20:12;Object.assign(n.shadow.camera,{left:-s,right:s,top:c,bottom:-c,far:o?235:46}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=o?.029:.014,n.shadow.radius=o?1.4:3,d(o,0,0,!1),o?(t.color.setHex(0xbacde1),t.intensity=1.04,n.color.setHex(0xffdaa3),n.intensity=3.78,r.color.setHex(0xd6e2fc),r.intensity=.31,e.environmentIntensity=.32):i&&(t.intensity=a?.16:.62,n.intensity=a?.12:.56,r.color.setHex(a?8495826:0xffb37a),r.intensity=a?.21:.87,e.environmentIntensity=a?.038:.145)},daylight:function(i,a,o,s,c){s.color.setHex(0xd8dfe1).lerp(g,i).lerp(_,a),o&&s.color.lerp(v,.68*o*(1-i)),s.near=9+11*i,s.far=(215+i-(60+16*i)*c)*(1-.36*o),n.color.setHex(0xffe4c2).lerp(m,i).lerp(p,a),n.color.lerp(f,.54*o),t.groundColor.setHex(8877665).lerp(h,.25*i),t.color.setHex(0xbacde1).lerp(f,i),t.color.lerp(v,.55*o*(1-i)),r.color.setHex(0xd6e2fc).lerp(m,i).lerp(h,a),t.intensity=.96-.31*i-.47*a+.24*o*(1-i),n.intensity=(3.52-2.78*i-.6*a)*(1-.87*o),r.intensity=(.24+.54*i-.57*a)*(1-.51*o),e.environmentIntensity=(.32-.175*i-.107*a)*(1-.17*o)},air:d}}(s);u.rails.visible=!1,t(6,`Loading WDP-4D 40090`);let d=0,f=e=>t(6+e*36+d*19,e<1?`Loading locomotive`:`Preparing coaches and track`),p=0,[m,h,g]=await Promise.all([n5(e=>{e.lengthComputable&&f(p=e.loaded/e.total)}).then(e=>(f(p=1),e)),_5().then(e=>(d++,f(p),e)),a9().then(e=>(d++,f(p),e))]);t(82,`Preparing the railway`),s.add(g.root,m,h.root),s.environment=g.sky;let _=s.fog=new oc(0xe1d8cb,3,170),v=function(e){let t=function(e){let t={lineNight:{value:-1},seated:{value:!1},lcd:{value:null},screenSpace:{value:[new J,new J]},screenSize:{value:new K}},n=new Map;return{uniforms:t,prepare:function(r,i,a){t.lineNight.value=i?Number(a):-1;let o=r.parent?.name;if(t.seated.value=!1,!i||o!==`Cab_1`&&o!==`Cab_2`)return;let s=n.get(o);if(!s){s=[0,1].map(t=>e.getObjectByName(`Dials_`+o.slice(-1)+`_`+t)),n.set(o,s),t.lcd.value=s[0].material.map;let{width:r,height:i}=s[0].geometry.parameters;t.screenSize.value.set(r,i)}t.seated.value=!0;for(let e=0;e<2;e++)t.screenSpace.value[e].copy(s[e].matrixWorld).invert()}}}(e),n=i5(),r={flankMap:{value:null},flankProjection:{value:new J},flankLive:{value:0}},i=A.cabLengths[0]-A.estimated.cabFace,a={value:new K(i,(A.estimated.cabFace-A.cabLengths[1]-i)/28)},o={Shell:1,Panel:1,Ivory:1,Saffron:1,Blue:1,DeepBlue:1,Buffer:2,Frame:3,Tank:3,Casting:3,Knuckle:4},s={value:u5()},c={value:1},l=new Set;return e.traverse(e=>{if(!(e instanceof Z))return;let i=e.material;if(i.name===`WireScreen`){e.castShadow=!1,l.has(i)||function(e){e.transparent=!0,e.opacity=1,e.depthWrite=!1,e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 grid;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    grid=position.xy*vec2(61.,67.);
    `),e.fragmentShader=`
    varying vec2 grid;
    vec2 integral(vec2 p){
      return floor(p)*.115+min(fract(p),vec2(.115));
    }
    `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec2 size=max(fwidth(grid),vec2(.0001));
      vec2 line=clamp((integral(grid+.5*size)-integral(grid-.5*size))/size,0.,1.);
      diffuseColor.a=1.-(1.-line.x)*(1.-line.y);
      #include <opaque_fragment>
    `)}}(i),l.add(i);return}if(!(i instanceof Eg)||l.has(i)||i.transparent&&i.name!==`Glass`)return;l.add(i);for(let t=e.parent;t;t=t.parent)if(t.name.startsWith(`Interior_`)){h5(i,s,c);return}let u=s5(i,o[i.name]===1,i.name===`Glass`);i.name===`Glass`&&(i.defines={...i.defines,CAB_GLASS:1}),i.onBeforeCompile=e=>{Object.assign(e.uniforms,n,r,{relief:{value:u}}),i.name===`Glass`&&Object.assign(e.uniforms,t.uniforms),e.uniforms.wear=c,e.uniforms.noiseMap=s;let l={Steel:.15,Rubber:.12,Iron:.64,Lens:.06,Dark:.15,Brass:.24,Trim:.63,Red:.01};e.uniforms.doorGrid=a,e.uniforms.substrate={value:o[i.name]??0},e.uniforms.retention={value:l[i.name]??1},e.uniforms.glazing={value:+(i.name===`Glass`)},e.vertexShader=`varying vec2 vPattern; varying vec3 vMetres; varying vec3 vSurface;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          vMetres=(modelMatrix*vec4(position,1.)).xyz;
          vSurface=mat3(modelMatrix)*normal;
          vec3 a=abs(normal);
          vPattern=a.y>.72?position.xz:(a.x>a.z?position.zy:position.xy);
        `),e.fragmentShader=`varying vec2 vPattern;
`+(i.name===`Glass`?l5:``)+d5+a5+e.fragmentShader.replace(`#include <normal_fragment_maps>`,o5(`vPattern`)).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+f5).replace(`#include <opaque_fragment>`,p5+`
#include <opaque_fragment>`)}}),{setWear(e){c.value=+!!e},surface(e,t){n.rainFilm.value=e,n.ambientLevel.value=t},reflection(e){r.flankMap.value=e?.reflectionMap.value??null,r.flankLive.value=Number(!!e),e&&r.flankProjection.value.copy(e.reflectionMatrix.value)},prepareGlass:t.prepare}}(m);v.setWear(!0),h.setWear(!0),function(e){let t=`#811b1c`,n=`#123967`,r=A.estimated.cabFace,i=`Arial, sans-serif`,a=`"Devanagari Sangam MN", "Noto Sans Devanagari", sans-serif`;function o(e,t,n){let r=document.createElement(`canvas`);r.width=Math.min(2048,Math.round(e*750)),r.height=Math.round(t*750);let a=r.getContext(`2d`);a.scale(r.width/e,r.height/t),a.textAlign=`center`;for(let[e,t,r,o,s,c,l]of n)a.save(),a.font=`bold 200px `+(l||i),a.fillStyle=c,a.translate(t,r),a.scale(s/a.measureText(e).width,o/200),a.fillText(e,0,0),a.restore();let o=new Ep(r);o.colorSpace=Ti,o.anisotropy=8;let s=new Eg({map:o,roughness:.63,transparent:!0,depthWrite:!1});return new Z(new dg(e,t),s)}for(let s of[-1,1]){let c=o(1.84,.362,[[`डब्ल्यू डी पी 4 डी`,.475,.197,.182,.835,t,a],[`40090`,1.431,.199,.226,.697,t],[`SILIGURI`,.92,.342,.168,.627,n]]);c.rotation.y=s*Math.PI/2,c.position.set(s*(r+.033),2.037,0),e.add(c);let l=new Ts;for(let[e,t]of[0xdf7227,0xf8f2dc,1339452].entries()){let n=new Z(new dg(.254,.053),new Eg({color:t}));n.position.y=(1-e)*.053,l.add(n)}let u=new Z(new fg(.016,.022,24),new Eg({color:n})),d=new wf(new dg(.0013,.034),u.material,12);for(let e=0;e<12;e++)d.setMatrixAt(e,new J().makeRotationZ(e*Math.PI/12));u.add(d,new Z(new im(.0035,16),u.material)),u.position.z=.001,l.add(u),l.rotation.order=`YXZ`,l.rotation.y=s*Math.PI/2,l.rotation.x=-Math.atan(.53),l.position.set(s*(r-.604),3.805,s*.479),e.add(l);for(let n of[-1,1]){let i=o(1.067,.632,[[`40090`,.533,.279,.291,.925,t],[`डब्ल्यू डी पी 4 डी`,.533,.438,.143,.801,t,a],[`CAB `+(n<0?`1`:`2`),.533,.592,.116,.323,t]]);i.position.set(n*(r-1.245),2.287,s*1.526),s<0&&(i.rotation.y=Math.PI),e.add(i)}let f=o(4.7,.496,[[s>0?`INDIAN RAILWAYS`:`भारतीय रेल`,2.35,.408,.408,s>0?4.44:3.28,t,s>0?i:a]]),p=e.getObjectByName(`ServiceDoor_`+(s>0?1:2)),m=p.position.x,h=(2*r-A.cabLengths[0]-A.cabLengths[1])/28-.012,g=.0725-2.35,_=[g,m,m+h,2.4225];for(let t=0;t<3;t++){let n=_[t],r=_[t+1],i=new dg(r-n,.496),a=i.attributes.uv;for(let e=0;e<a.count;e++){let t=s>0?n:.14499999999999957-r;a.setX(e,(t-g+a.getX(e)*(r-n))/4.7)}let o=new Z(i,f.material);s<0&&(o.rotation.y=Math.PI),o.position.set((n+r)/2,2.498,s*.999),t===1?(o.position.sub(p.position),p.add(o)):e.add(o)}f.geometry.dispose()}}(m);let b=function(e){let t=function(e){let t=new e0(0xffedc7,0,146,.252,.74,1.78);t.name=`Running beam`,t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.85,t.shadow.bias=-9e-5,t.shadow.normalBias=.016,t.shadow.radius=1.4,e.add(t,t.target);let n=new wg({uniforms:{density:{value:0},shadow:{value:null},project:{value:t.shadow.matrix}},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
      uniform mat4 project;
      varying vec4 fromLamp;
      void main() {
        vec4 world = modelMatrix * instanceMatrix * vec4(position,1.);
        fromLamp = project * world;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform highp sampler2DShadow shadow;
      uniform float density;
      varying vec4 fromLamp;
      void main() {
        vec3 p = fromLamp.xyz / fromLamp.w;
        float r = length(p.xy - .5) * 2.;
        float falloff = (1.-smoothstep(.0, .94, r)) / (1.+fromLamp.w*.067);
        float lit = texture(shadow, p);
        gl_FragColor = vec4(1.,.87,.67, density * lit * falloff);
      }`}),r=new wf(new dg,n,24);for(let e=0;e<r.count;e++){let t=3+3.5*e;r.setMatrixAt(e,new J().makeScale(t*.52,t*.52,1).setPosition(0,0,t))}return r.onBeforeRender=()=>{n.uniforms.shadow.value=t.shadow.map?.depthTexture??null},e.add(r),t.visible=r.visible=!1,{economy(e){let n=e?512:1024;t.shadow.mapSize.set(n,n),r.count=e?12:24,r.scale.setScalar(e?2:1)},select(e,n){let i=e===1?-1:1,a=i*(A.estimated.cabFace+.32);t.visible=n,t.intensity=e?4200:0,t.position.set(a,2.555,0),t.target.position.set(a+i*52,0,0),r.position.copy(t.position),r.rotation.set(Math.atan2(2.555,52),i*Math.PI/2,0,`YXZ`),r.visible=n&&!!e},mist(e){n.uniforms.density.value=.012*e*(24/r.count),r.visible=t.visible&&!!t.intensity&&e>.01}}}(e),n=r7(),r=[-1,1].map(t=>{let r=new Ts,i=new Ts;e.add(r,i);function a(e,i,a,o,s,c){let l=new Z(new im(s,32),new cd({color:c,toneMapped:!1}));e===r&&l.material.color.multiplyScalar(s>.07?5.6:2.1),l.position.set(t*(A.estimated.cabFace+i),a,o),l.rotation.y=t*Math.PI/2,e.add(l);let u=new td(new mu({map:n,color:c,blending:2,depthWrite:!1,transparent:!0,toneMapped:!1}));u.position.copy(l.position),u.position.x+=t*.037,u.scale.setScalar(s*13),e.add(u)}for(let e of[-1,1])a(r,.201,2.555,e*.131,.088,0xffefbf),a(r,.13,2.367,e*1.081,.049,0xffda8a),a(i,.13,2.367,e*.899,.05,0xff2208);let o=new n0(0xffc071,0,1.55,1.8);return o.position.set(t*(A.estimated.cabFace+.408),2.528,0),e.add(o),{white:r,red:i,spill:o}});return Object.assign(function(e,n,i=!1,a=!1){t.select(e,i),r.forEach(({white:t,red:r,spill:i},o)=>{t.visible=e===o+1,r.visible=e>0&&!t.visible&&!(a&&o===1),i.intensity=t.visible?.2:0;for(let e of[r,t])e.children.forEach(e=>{e instanceof td&&(e.material.opacity=n?.76:.29)})})},{mist:t.mist,economy:t.economy})}(m),x=function(e){let t=new Ts;t.name=`SprungBody`;for(let n of[...e.children])n.name.startsWith(`Bogie_`)||t.add(n);e.add(t);function n(t){let n=e.getObjectByName(t);if(!n)throw Error(`Missing running gear part `+t);return n}let r=[1,2].map(e=>({end:e,door:n(`CrewDoor_`+e),latch:n(`Latch_`+e),sash:n(`Sash_`+e),cover:n(`ServiceDoor_`+e)})),i=[1,2].map(e=>({pivot:n(`Bogie_`+e),frame:n(`TruckFrame_`+e),wheels:[1,2,3].map(t=>{let r=e+`_`+t,i=n(`Wheelset_`+r);return{wheel:i,radius:i.position.y,journal:n(`Journal_`+r),front:n(`Shoes_`+r+`_A`),rear:n(`Shoes_`+r+`_B`)}}),suspension:[1,2].map(t=>({saddle:n(`Saddle_`+e+`_`+t),coils:n(`Coils_`+e+`_`+t),pads:n(`Pads_`+e+`_`+t)}))}));return function(e,n=!1){for(let{end:t,door:i,latch:a,sash:o,cover:s}of r){let r=t===1?-1:1,c=e.cabs[t],l=n?0:c.door.progress,u=Math.max(0,(l-.12)/.88);i.rotation.y=1.49*u*u*(3-2*u),a.rotation.x=-r*.52*Math.min(1,l/.1,(1-l)/.13),o.position.x=n?0:r*(t===1?.63:.49)*c.window.fraction,s.rotation.y=n?0:r*.69*e.serviceDoors.fraction}let a=e.ride,o=n?0:a.body.height+a.vibration,s=n?0:a.frame?.grade??0,c=n?0:a.body.pitch+s,l=n?0:a.roll;t.rotation.set(l,0,c),t.position.set(c*1.18,o,n?0:a.sway.value-(l-(a.frame?(a.trucks[0].bank+a.trucks[1].bank)/2:0))*1.18),i.forEach(({pivot:t,frame:r,wheels:i,suspension:l},u)=>{let d=a.trucks[u];t.rotation.set(n?0:d.bank,n?0:d.yaw,0,`YXZ`),t.position.y=s*d.center;let f=n?0:d.pitch+s;r.rotation.z=f,r.position.set(.86*f,n?0:d.height,0),i.forEach(({wheel:t,radius:r,journal:i,front:a,rear:o},c)=>{let l=n?0:d.rail[c]+s*t.position.x;t.position.y=r+l,t.rotation.z=e.traction.axles[u*3+c].angle,i.position.y=l,a.position.set(.009*e.shoeTravel,l,0),o.position.set(-.009*e.shoeTravel,l,0)}),l.forEach(({saddle:e,coils:r,pads:a},l)=>{let u=(i[l].wheel.position.x+i[l+1].wheel.position.x)/2,f=n?0:(d.rail[l]+d.rail[l+1])/2+s*u,p=n?0:d.at(u)+s*u;e.position.y=f,d9(r,.59,.926,f,p),d9(a,1.045,1.223,p,o+c*(d.center+u)-t.position.y)})})}}(m),S=function(e){let t=[1,2].map(t=>e.getObjectByName(`Desk_`+t)),n=m9(t,-1.155,.093,`SPEED`,`km/h`,160,8),r=m9(t,-.323,.058,`MR`,`kgf/cm²`,12,6),i=m9(t,-.174,.058,`BC`,`kgf/cm²`,6,6),a=m9(t,-.025,.058,`TE`,`kN`,400,8);{let e=f9(2840,320),{text:n}=e;for(let e of[-670,820]){for(let t=0;t<10;t++){let r=1420+e-176+t*28;n(String((t+1)%10),r,268,15),n([`←`,`⚑`,`i`,`≡`,`V=0`,`V>0`,``,`☼`,`◑`,`▣`][t],r,34,t===4||t===5?10:15)}for(let t=0;t<6;t++)n([`↵`,`↓`,`↑`,`←`,`→`,`C`][t],1420+e+107,221-t*28,14);n(`SIEMENS`,1420+e+104,266,8,`#85d7c9`),n(`DIALS`,1420+e+180,97,11)}for(let[e,t]of[-1155,-323,-174,-25].entries())n([`SPEED`,`MAIN RES.`,`BRAKE CYL.`,`TRACTIVE EFF.`][e],1420+t,271,13);n(`ALERTER`,1610,124,13),n(`MU ENGINE STOP`,1610,282,13);for(let e of[433,1229])for(let t=0;t<4;t++){let r=1420+e+(t-1.5)*54;n((e===433?[`HEAD`,`CAB`,`WIPE`,`SAND`]:[`LIGHT`,`CAB`,`FAN`,`SAND`])[t],r,80,9),n([`GEN FLD`,`RUN`,`FUEL`,`RESET`][t],r,188,9)}let r=f9(2840,450);for(let e=0;e<4;e++)r.text([`HORN`,`SAND`,`RESET`,`CALL`][e],251,98+e*87,13);r.text(`REVERSER`,746,231,14);for(let[e,t]of[`R`,`N`,`F`].entries())r.text(t,664+82*e,346,16);r.text(`THROTTLE`,395,33,14);for(let e=0;e<=8;e++)r.text(e?String(e):`IDLE`,446,107+e*31.5,13);for(let[e,t]of[1120,1336].entries())r.text(e?`AUTOMATIC`:`INDEPENDENT`,t,42,15),r.text(`BRAKE`,t,62,13),r.text(`REL`,t-66,375,12),r.text(`FULL`,t+66,375,12);for(let[n,i]of t.entries()){e.plane(i,.653,0,2.653,2.84,.32),r.plane(i,.869,0,2.535,2.84,.45,!0);let t=f9(520,130);t.ctx.fillStyle=`#182326`,t.ctx.fillRect(0,0,520,130),t.ctx.strokeStyle=`#aab8ae`,t.ctx.lineWidth=4,t.ctx.strokeRect(6,6,508,118),t.text(`WDP4D    40090    CAB `+(n+1),260,66,37),t.plane(i,.736,-.68,2.496,.264,.066,!0)}}let o=function(e){let{ctx:t,map:n,text:r,plane:i,material:a}=f9(640,464);a.transparent=!1,a.depthWrite=!0,n.anisotropy=4;for(let[t,n]of e.entries())for(let[e,r]of[-.72,.77].entries())i(n,.645,r,2.662,.28,.204).name=`Dials_`+(t+1)+`_`+e;let o=`#fff18a`,s=`#ecefea`;function c(e,n,r,i,a=`#080e14`){t.fillStyle=a,t.fillRect(e,n,r,i),t.strokeStyle=`#93a2ab`,t.lineWidth=2,t.strokeRect(e,n,r,i)}let l=``;return e=>{let i=(Math.abs(e.speed)*3.6).toFixed(1),a=Math.round(e.engineRPM),u=Math.round(e.effort/1e3),d=e.coolant.toFixed(1),f=[e.reservoir.toFixed(1),e.cylinder.toFixed(1)],p=[i,a,u,d,...f,e.equalizing.toFixed(1),e.brakePipe.toFixed(1),e.automatic,e.phase,e.direction,e.notch,e.brake,e.protection,e.tractionEnabled,e.compressor,e.ready].join();if(p===l)return!1;l=p,t.fillStyle=`#030609`,t.fillRect(0,0,640,464),r(`WDP4D`,71,24,24,o),r(`40090`,319,24,24,o),r(`DIALS`,559,24,24,o);for(let e=0;e<2;e++){let n=46+92*e;c(5,n,206,86),r(e?`BC`:`MR`,38,n+27,24),r(f[e],137,n+29,38,o),t.fillStyle=`#4684ff`,t.fillRect(16,n+57,182*Number(f[e])/(e?6:10),16);for(let e=0;e<=10;e++)t.fillStyle=s,t.fillRect(16+18.2*e,n+70,2,8)}for(let e=0;e<=40;e++)t.save(),t.translate(320,139),t.rotate((e/40-.5)*p9),t.fillStyle=s,t.fillRect(-1,-92,3,e%5?6:13),t.restore();t.save(),t.translate(320,139),t.rotate((Number(i)/160-.5)*p9),t.fillStyle=`#ff764b`,t.fillRect(-3,-87,6,31),t.restore(),r(i,320,134,49,o),r(`km/h`,320,182,24);for(let[t,n]of[`RPM`,`kN`,`N`].entries())c(429,46+t*62,205,57),r(n,478,75+t*62,26),r([String(a),String(u),e.notch?String(e.notch):`IDLE`][t],569,75+t*62,32,o);let m=[e.direction?`CAB `+(e.direction<0?1:2):`NEUTRAL`,e.compressor?`COMP ON`:`COMP OFF`,e.emergency?`EMERG`:e.brake||e.cylinder>.1||e.automatic?`BRAKE`:`RELEASE`];for(let t=0;t<3;t++)c(6+t*210,242,207,48,t===2&&(e.brake||e.automatic)?`#efc743`:`#d8e1df`),r(m[t],109+t*210,267,24,`#12191e`);return c(6,302,627,106),r(e.phase.toUpperCase(),145,333,31,e.ready?`#86e89d`:o),r(d+` °C`,497,333,30,o),r(e.protection.toUpperCase()||`INDEP  `+e.brake+`%     AUTO  `+e.automatic+`%`,320,380,25,e.protection?`#ff825b`:s),r(e.tractionEnabled?`ER   `+e.equalizing.toFixed(1)+`     BP   `+e.brakePipe.toFixed(1)+`    kgf/cm²`:`TRACTION DISABLED`,320,437,25,e.tractionEnabled?`#a5d2ef`:o),n.needsUpdate=!0,!0}}(t),s=[1,2].map(t=>({cab:t,update:function(t){let n=t===1?-1:1,r=new q(n,.53,0).normalize(),i=[1,2].map(n=>e.getObjectByName(`Wiper_`+t+`_`+n)),a=e.getObjectByName(`Diffuser_`+t),o=new cd({toneMapped:!1});a.children[0].material=o;let s=new n0(0xffdfaa,0,1.85,1.6);return s.position.y=-.085,a.add(s),e=>{let a=e.cabs[t];s.intensity=a.light?4.3:0,o.color.setHex(a.light?0xfff2ce:7962227),i[0].quaternion.setFromAxisAngle(r,-n*a.angle),i[1].quaternion.setFromAxisAngle(r,n*a.angle)}}(t),lever:e.getObjectByName(`Reverser_`+t),toggles:[`field`,`run`,`fuel`,`headlight`,`cabLight`,`wipe`].map(n=>{let r=e.getObjectByName(n[0].toUpperCase()+n.slice(1)+`_`+t),i=r.children.find(e=>e instanceof Z&&e.material.name===`Lamp`),a=new cd({toneMapped:!1});return i.material=a,{name:n,pivot:r,led:a}})})),c=[1,2].map(t=>e.getObjectByName(`Throttle_`+t)),l=[1,2].map(t=>e.getObjectByName(`Automatic_`+t)),u=[1,2].map(t=>e.getObjectByName(`Independent_`+t));return e=>{for(let{cab:t,lever:n,toggles:r,update:i}of s){i(e),n.rotation.x=-e.reverser(t)*.64;for(let{name:n,pivot:i,led:a}of r){let r=n===`headlight`?e.headlights===t:n===`cabLight`?e.cabs[t].light:n===`wipe`?e.cabs[t].wipe:e.circuits[n];i.rotation.z=r?n===`wipe`&&r===1?0:.53:-.53,a.color.setHex(r?r===2?0xffba60:9633707:3223081)}}n(Math.abs(e.speed)*3.6),r(e.reservoir),i(e.cylinder),a(e.effort/1e3);for(let t of c)t.rotation.z=Math.atan((4-e.notch)*.0315/.136);for(let t of u)t.rotation.y=(e.brake/100-.5)*.72;for(let t of l)t.rotation.y=(e.automatic/100-.5)*.72;return o(e)}}(m),C=function(e){let t=function(){let e=new Uint8Array(65536).fill(255),t=40090,n=Float32Array.from({length:16384},()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296),r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=r+128*i,c=n[s]*(1-a)+n[s+1]*a,l=n[s+128]*(1-a)+n[s+128+1]*a;return c*(1-o)+l*o};for(let t=0;t<128;t++)for(let n=0;n<128;n++){let i=Math.hypot(n-64,t-64)/64,a=r(n/26,t/26)*.46+r(n/12,t/12)*.28+r(n/5,t/5)*.17+r(n/2,t/2)*.09;e[(t*128+n)*4+3]=255*(1-Ta.smoothstep(i,.08,.98))*Ta.smoothstep(a,.2,.82)}let i=new ff(e,128,128);return i.generateMipmaps=!0,i.minFilter=un,i.magFilter=cn,i.needsUpdate=!0,i}(),n=new Ts;e.add(n);let r=Array.from({length:42},(e,r)=>{let i=new td(new mu({map:t,depthWrite:!1,transparent:!0,rotation:r*2.4}));return i.visible=!1,n.add(i),{sprite:i,age:2.8,intensity:0,x:0,swirl:r*2.4}}),i=0,a=0;return{plume:n,clear(){i=0;for(let e of r)e.age=2.8,e.sprite.visible=!1},update(e,t){i+=t;let n=2.8/r.length;for(;i>=n;){if(i-=n,e.exhaust<=0)continue;let o=r[a++%r.length];o.age=i-t,o.intensity=e.exhaust,o.x=e.position-e.speed*i,o.sprite.material.color.setHex(e.phase===`Firing`?6777195:3421494)}let o=!1;for(let n of r){if(!n.sprite.visible&&n.age>=2.8)continue;let r=n.age+=t,i=n.sprite;if(i.visible=r<2.8,!i.visible)continue;o=!0;let a=r/2.8,s=r*1.9+n.swirl,c=(1.1+n.intensity)*Math.log1p(r*1.7);i.position.set(-.541+(n.x-e.position)+r*.55+.15*r*Math.cos(s),4.18+c,r*(.09+.15*Math.sin(s))),i.scale.setScalar(.46+r*(.98+n.intensity*.6)),i.material.rotation=s*.35,i.material.opacity=.39*n.intensity*(1-a)**1.4*Math.min(1,r*10)}return o}}}(m),T=[1,2].map(e=>m.getObjectByName(`Fan_`+e)),E=function(e){let t=new ru,n=new ml(new Float32Array(10800),3);t.setAttribute(`position`,n);let r=new ip({color:0xc6deed,transparent:!0,depthWrite:!1}),i=new gp(t,r);i.name=`Shower`,i.visible=!1,i.frustumCulled=!1,e.add(i);let a=Array.from({length:1800},(e,t)=>({x:y(t,150)*36,z:y(t,151)*36,y:y(t,152)*19,length:.14+.22*y(t,153)})),o=e=>e-36*Math.floor((e+18)/36);return(e,t,s,c,l,u)=>{if(i.visible=l>.01,i.visible){i.position.copy(e.position),r.opacity=.32*l;for(let[r,i]of a.entries()){let a=o(i.x-s-e.position.x+t*1.3),l=o(i.z-e.position.z+t*.94),d=u&&Math.abs(l+e.position.z)<1.85&&Math.abs(a)<16?-50:(i.y+t*11)%19-9.5;n.setXYZ(2*r,a,-d,l),n.setXYZ(2*r+1,a+(1.3-c)*i.length/11,-d-i.length,l+.085*i.length)}n.needsUpdate=!0}}}(s),D=new pb(l,o);D.enabled=!1,D.minDistance=2,D.maxDistance=76,D.maxPolarAngle=Math.PI*.5;let O,k,j=`title`,M=1,N=!1,P=0,F=``,I=!1,L=!1,ee=function(e,t,n,r,i,a){let o=0,s=0,c=0,l=0,u,d=new w0,f=new K,p={Throttle:`power`,Independent:`brake`,Automatic:`automatic`,Reverser:`reverser`,Field:`field`,Run:`run`,Fuel:`fuel`,Headlight:`headlight`,CabLight:`cabLight`,Wipe:`wipe`},m=[1,2].map(e=>Object.entries(p).map(([t,r])=>{let i=n.getObjectByName(t+`_`+e);return i.userData.action=r,i}));function h(n){if(!o||!r())return;let i=t.getBoundingClientRect();f.set(2*(n.clientX-i.left)/i.width-1,1-2*(n.clientY-i.top)/i.height),d.setFromCamera(f,e);let a=m[o-1],s=d.intersectObjects(a,!0)[0];if(s)return s.object.parent.userData.action}function g(e){let n={power:`Drag down to increase throttle, up to idle`,automatic:`Automatic brake · drag left to release, right for service`,brake:`Drag left to release, right to brake`,reverser:`Drag right for forward, centre for neutral, left for reverse`,fuel:`Control and fuel pump · engine off only`,run:`Engine run`,field:`Generator field`,headlight:`Headlights at this end`,cabLight:`Cab ceiling light`,wipe:`Wipers · off, slow, fast`};t.style.cursor=e?e===`power`?`ns-resize`:e===`automatic`||e===`brake`||e===`reverser`?`ew-resize`:`pointer`:``,t.title=e?n[e]:``}let _=[];n.traverse(e=>{e instanceof Z&&e.material.name===`Glass`&&_.push(e.material)});let v=new n0(0xfff4dd,0,2.03,1.5);n.add(v);function y(t,n=!1){if(!o)return;let r=t?.endless&&!n?t.ride.head:void 0,i=o===1?-1:1,a=Ta.smoothstep(-s,1.6,2.8);e.position.set(i*(A.estimated.cabFace-1.63+a*.19),3.176+(r?.lift.value??0),-i*(.684+a*.41)+(r?.side.value??0)),e.rotation.set(c+(r?.pitch.value??0),-i*Math.PI/2-s,0,`YXZ`),e.fov=l,e.updateProjectionMatrix(),v.position.set(i*(A.estimated.cabFace-1.19),3.18,-i*.41)}function b(){y(),a()}function x(t){c=t?-.553:-.34,s=t?.035:.115,l=t?Math.min(76,Math.max(42,76/e.aspect)):Math.min(88,Math.max(69,84/e.aspect)),b()}let S;return t.addEventListener(`pointerup`,a=>{let o=S;S=void 0;let s=r();if(!s||!o||o.pointerId!==a.pointerId||Math.hypot(o.clientX-a.clientX,o.clientY-a.clientY)>4)return;let c=t.getBoundingClientRect();f.set(2*(a.clientX-c.left)/c.width-1,1-2*(a.clientY-c.top)/c.height),d.setFromCamera(f,e);let l=d.intersectObject(n,!0)[0]?.object??null;for(;l;){let e=/^(CrewDoor|Sash|ServiceDoor)_([12])$/.exec(l.name);if(e){let t=Number(e[2]);e[1]===`CrewDoor`?s.toggleDoor(t):e[1]===`Sash`?s.toggleWindow(t):s.toggleService(),i();return}l=l.parent}}),t.addEventListener(`pointerdown`,e=>{if(S=e.isPrimary&&e.button===0&&r()?e:void 0,!o||!e.isPrimary||e.button!==0)return;t.setPointerCapture(e.pointerId);let n=h(e);n&&(S=void 0);let a=r();if(a&&(n===`headlight`||n===`cabLight`||n===`wipe`)){let e=a.cabs[o];n===`headlight`&&(a.headlights=a.headlights===o?0:o),n===`cabLight`&&(e.light=!e.light),n===`wipe`&&e.cycle(),i();return}if(a&&(n===`field`||n===`run`||n===`fuel`)){a.toggleCircuit(n),i();return}let s=a&&n===`reverser`?a.reverser(o):a?n===`power`?a.notch:n===`automatic`?a.automatic:a.brake:0;u={id:e.pointerId,x:e.clientX,y:e.clientY,lever:n,initial:s},g(n)}),t.addEventListener(`pointermove`,e=>{if(!o)return;if(!u){g(h(e));return}if(u.id!==e.pointerId)return;if(u.lever){let n=r();if(!n)return;let i=Math.max(85,t.clientHeight*.28);if(u.lever===`reverser`){let t=Math.round(u.initial+(e.clientX-u.x)/(i*.45));n.setReverser(o,Math.max(-1,Math.min(1,t)))}else u.lever===`power`?n.power(u.initial+(e.clientY-u.y)*8/i):u.lever===`automatic`?n.setAutomatic(u.initial+(e.clientX-u.x)*100/i):n.setBrake(Math.round(u.initial+(e.clientX-u.x)*100/i));return}let n=l*Math.PI/180/t.clientHeight;s=Ta.clamp(s+(u.x-e.clientX)*n,-3.12,1.91),c=Ta.clamp(c+(e.clientY-u.y)*n,-1.28,.48),u.x=e.clientX,u.y=e.clientY,b()}),t.addEventListener(`lostpointercapture`,()=>{g(void 0),u=void 0}),t.addEventListener(`wheel`,e=>{o&&(e.preventDefault(),l=Ta.clamp(l*Math.exp(e.deltaY*.0015),21,94),b())},{passive:!1}),document.getElementById(`deskView`).onclick=()=>x(!0),document.getElementById(`accessView`).onclick=()=>{s=-2.86,c=-.4,l=78,b()},document.getElementById(`switchView`).onclick=()=>{s=.81,c=-.35,l=e.aspect<1?43:27,b()},Object.assign(function(t){o=t,g(void 0),u=void 0,document.body.classList.toggle(`seated`,!!t);for(let e of[1,2])document.getElementById(`seat`+e).setAttribute(`aria-pressed`,String(t===e));for(let e of _)e.opacity=t?.078:.49;v.intensity=t?.25:0,t?(n.getObjectByName(`Cab_`+t).add(e,v),x(!1)):(n.add(v),e.removeFromParent(),e.fov=29,e.updateProjectionMatrix())},{track:y})}(l,o,m,()=>L?O:void 0,()=>{},()=>{});function te(e){j===`cab`&&ee(0),j=e,D.enabled=e===`orbit`&&L,e===`orbit`&&(l.fov=39,l.position.set(-18,4.5,13),D.target.set(-3,2,0),D.update()),e===`fixed`&&k.place(),e===`cab`&&ee(M),l.updateProjectionMatrix()}function ne(){let t=r.clientWidth,n=r.clientHeight,a=e.graphics===`Auto`;I=e.graphics===`Performance`||a&&(t<820||navigator.hardwareConcurrency<=4);let o=I?1:e.graphics===`Quality`?2:1.25;i.setPixelRatio(Math.min(devicePixelRatio,o,Math.sqrt((I?155e4:48e5)/(t*n)))),i.setSize(t,n,!1),l.aspect=t/n,l.updateProjectionMatrix(),b.economy(I)}new ResizeObserver(ne).observe(r),ne(),s.onBeforeRender=(e,t,n)=>{n===l&&(v.prepareGlass(n,F!==`day`,N),g.prepare(n,O.ride.samples,I),v.reflection(),h.root.visible&&v.reflection(h.prepare(i,s,n,I,!!O.speed)))};function re(t,n){let r=O,i=e.motion===`Reduced`,{evening:o,dark:d}=e.time===`Dynamic`?function(e){let t=240-Math.abs(240-e%480);return{evening:Ta.smoothstep(t,30,120),dark:Ta.smoothstep(t,120,195)}}(r.lineTime):{evening:Number(e.time!==`Morning`),dark:Number(e.time===`Night`)},f=o<.64;N=d>.5;let p=f?`day`:N?`night`:`dusk`;F!==p&&(F=p,u.setDusk(!f,!0),u.lineLighting(!0,N,f),g.lighting(f,N)),P+=(h9(e.weather,r.lineTime)-P)*(1-Math.exp(-t*.6));let m=(1-.71*o-.24*d)*(1-.27*P);v.surface(P,m),h.surface(P,m),x(r),T.forEach((e,t)=>e.rotation.y=r.fanAngle[t]),S(r),C.update(r,t),h.pose(r,!f,j);let y=g5.includes(j)?h.focus?.position:void 0,w=r.position+(y?.x??0),D=Ta.smoothstep(Math.sin(w/127)+.45*Math.cos(w/59),-.9,1.2);u.daylight(o,d,P,_,D),c&&(_.near=27-13*P,_.far=(222-11*D)*(1-.36*P)),g.weather(o,d,P,_.color),u.air(f,r.ride.frame.heading,D,I,y,(1-P)*(1-o)),b(r.coach&&r.headlights===2?0:r.headlights,!f,!f,!!r.coach),b.mist(Math.max(D,P)),g.update(r.position,r.ride.frame,r.freight,w,r.cars.length*24,r),j===`title`?function(t){let n=e.motion===`Reduced`?0:Math.sin(t*.14),r=l.aspect<1;l.fov=r?57:Math.max(28,Math.min(46,51/l.aspect)),l.position.set((r?-23:-21)+n*.55,1.54+n*.1,6.1+n*.16),l.lookAt(-10,r?-1.36:1.94,0),l.rotateY(r?.025:.135),l.updateProjectionMatrix()}(n):j===`cab`?ee.track(r,i):j===`ride`||j===`fixed`||j===`chase`?k.update(j,j===`fixed`,i,h.sideMount(i))&&(te(`ride`),k.update(`ride`,!1,i,h.sideMount(i))):y&&h.follow(l,j,i),E(l,j===`title`?n:r.lineTime,r.position,r.speed,P,j===`cab`||j===`window`||j===`aisle`),a(s,l,!I,t>0&&!i&&j!==`fixed`&&j!==`title`?r.speed:0,d,P)}return{draw:re,reset:function(t,n){O=t,M=1,F=``,k=function(e,t){let n=new q,r=new q,i=-1,a=0,o=new q(0,1,0);return{place:function(){a=t.position+i*36},update:function(s,c,l,u){let d=t.ride,f=d.frame;t.direction&&(i=t.direction);let p=i,m=+!l;if(c){let t=w(a),i=(e,n,r,i)=>e.set(t.x-f.x+n*t.dx-r*t.dz,t.y-f.y+i,t.z-f.z+n*t.dz+r*t.dx).applyAxisAngle(o,f.heading);i(n,0,-3.02,2.05),i(r,-p*13,0,2),e.fov=41}else if(s===`ride`&&t.coach&&u)n.set(-10.48,2.88,2.2),r.set(-26,1.38,3.32),u.localToWorld(n),u.localToWorld(r),e.fov=Math.min(72,Math.max(40,78/e.aspect));else if(s===`ride`){let t=(d.trucks[0].bank+d.trucks[1].bank)/2,i=l?t:d.roll,a=-p*9.42,o=-p*2.06;n.set(a,2.94+f.grade*a-o*i+m*(d.body.at(a)+d.head.lift.value),o+2.94*i+m*d.head.side.value),r.copy(n),r.x+=p*16,r.z-=p*1.55,r.y+=-1.85+p*16*f.grade+m*16*d.head.pitch.value,e.fov=Math.min(68,Math.max(40,78/e.aspect))}else n.set(-p*27,10.35,-p*3.8+m*d.chase.value*19),r.set(p*1.7,1.7,0),e.fov=Math.min(68,Math.max(32,43/e.aspect));return e.position.copy(n),e.lookAt(r),s===`ride`&&!c&&!l&&e.rotateZ(u&&t.coach?t.coach.lean.value*.21:-p*d.roll*.21),e.updateProjectionMatrix(),c&&Math.abs(a-t.position)>128}}}(l,t),C.clear(),P=h9(e.weather,t.lineTime),te(n?`title`:`ride`)},resize:ne,setView:te,setCab(e){M=e,te(`cab`)},get cab(){return M},get view(){return j},get economy(){return I},input(e){L=e,D.enabled=L&&j===`orbit`},listener:()=>function(e,t,n,r,i,a,o,s){let c=new q,l=r===`cab`;c.set(0,2.4,0).sub(t.position);let u=c.length(),d=a?e.speed*c.x/Math.max(1,u):0,f=t.quaternion.clone().invert();c.normalize().applyQuaternion(f);let p=e.coach&&n?n.root.children.map(e=>{let n=e.position.clone().addScaledVector(t.up,2).sub(t.position);return{distance:n.length(),pan:n.normalize().applyQuaternion(f).x}}):[];return{night:o,rain:e.endless?s:0,positions:p,passenger:r===`window`||r===`aisle`,listenerOffset:t.position.x,cab:l,end:i,sideRide:(r===`ride`||r===`entrance`)&&!a,distance:u,pan:c.x*.8,radial:d}}(O,l,h,j,M,j===`fixed`,N,P),async prepare(){t(88,`Warming up lights and reflections`);let n=e.time===`Dynamic`||e.time===`Morning`;await a.warm(s,l,!I,n,t=>{u.lineLighting(!0,e.time===`Night`,t),g.lighting(t,e.time===`Night`),b(0,!t,!t,!!O.coach)}),t(96,`Drawing the first view`),re(0,0),await new Promise(requestAnimationFrame)}}}function _9(e){let t=e.train;return t.phase===`Off`&&t.canSwitch?{step:1,prompt:`Start the diesel with the brakes on.`,action:`Start engine`}:t.phase===`Running`&&!t.ready?{step:1,prompt:`Engine running. Wait for air pressure to build.`}:t.ready?e.blocked?{step:2,prompt:e.hint||`Check the switches in Controls.`}:t.direction?t.automatic?{step:3,prompt:`Release the train brake first.`,action:`Release train brake`}:t.brake?{step:3,prompt:`Release the locomotive brake.`,action:`Release loco brake`}:t.canPower?{step:4,prompt:t.notch>=3?`Hold the throttle steady as you pull away.`:`Move the throttle to 3. Drag or press W.`}:{step:3,prompt:`Wait for brake pressure to fall.`}:t.canSelect(-1)?{step:2,prompt:`Choose the direction of travel.`,action:`Select forward`}:{step:2,prompt:`Apply full loco brake in Controls.`}:{step:1,prompt:e.hint}}var v9=[0,259,607,1148,1573,1916,2960,3822,4500];function y9(e,t,n){return e+Math.sign(t-e)*Math.min(Math.abs(t-e),n*j)}var b9=class{target=!1;progress=0;seconds;constructor(e){this.seconds=e}get moving(){return this.progress!==Number(this.target)}get open(){return this.target||this.progress>0}get fraction(){let e=this.progress;return e*e*(3-2*e)}tick(){this.progress=y9(this.progress,Number(this.target),1/this.seconds)}},x9=class{door=new b9(1.1);window=new b9(.65);get opening(){return Math.max(this.door.fraction,.78*this.window.fraction)}light=!1;wipe=0;phase=0;get sweeping(){return this.wipe!==0||this.phase!==0}get angle(){return .555*Math.cos(this.phase*2*Math.PI)}cycle(){this.wipe=(this.wipe+1)%3}tick(){this.door.tick(),this.window.tick(),this.sweeping&&(this.phase+=j*(this.wipe===2?1.05:.62),this.phase>=1&&(this.phase=this.wipe?this.phase-1:0))}},S9=class{endless;primingDuration;constructor(e=!1,t=12){this.primingDuration=t,this.endless=e,e&&(this.headlights=1,this.ride.advance(0,0,0,0,0))}service=new ge;viewCar=`B1`;cars=[];get coach(){return this.cars[0]}get sleepers(){return this.cars.filter(e=>!e.powerCar)}get passengers(){return this.cars.reduce((e,t)=>e+t.passengers,0)}get trailingMass(){return this.cars.reduce((e,t)=>e+t.mass,0)}supply=`front`;get powered(){return!!this.coach&&this.supply!==`off`}switchSupply(){this.coach&&(this.supply=this.supply===`front`&&this.coach.powerCar?`rear`:this.supply===`off`?`front`:`off`)}entries=new b9(1.6);get canCouple(){return this.endless&&this.parked&&!this.entries.open&&!this.emergency&&!this.automatic&&this.brakePipe>=4.99&&this.cars.every(e=>!e.cylinder&&e.pipe>=4.99)}couple(e){this.canCouple&&e!==!!this.coach&&this.formTrain(+!!e,0)}formTrain(e,t=54*e){if(!this.canCouple||![0,1,3,5].includes(e))return;this.viewCar=`B1`,this.service.reset(),this.cars.length=0,this.supply=`front`;let n=Array.from({length:e},(e,t)=>`B`+(t+1));e>1&&(n.unshift(`G1`),n.push(`G2`));let r=this.position,i=this.ride.frame;for(let e of n){let t=new ft(r,i,e,!this.cars.length);this.cars.push(t),r=t.station,i=t.frame}this.board(t)}board(e){if(!this.parked||!this.coach||!Number.isFinite(e))return;let t=this.sleepers,n=Math.min(t.length*z.berths,Math.max(0,Math.round(e)));t.forEach((e,r)=>e.passengers=Math.floor(n/t.length)+Number(r<n%t.length))}toggleEntries(){this.entries.target?this.service.close(this):this.service.open(this)}cabs={1:new x9,2:new x9};serviceDoors=new b9(1.35);get crewAccess(){return this.cabs[1].door.open||this.cabs[2].door.open}get movingAccess(){return this.service.dwell>0||this.entries.moving||this.serviceDoors.moving||this.cabs[1].door.moving||this.cabs[2].door.moving||this.cabs[1].window.moving||this.cabs[2].window.moving}get parked(){return this.secured&&this.direction===0}toggleDoor(e){let t=this.cabs[e].door;(this.parked||t.target)&&(t.target=!t.target)}toggleService(){let e=this.serviceDoors;(this.parked&&this.phase===`Off`||e.target)&&(e.target=!e.target)}toggleWindow(e){let t=this.cabs[e].window;t.target=!t.target}headlights=0;get wiping(){return this.cabs[1].sweeping||this.cabs[2].sweeping}phase=`Off`;seconds=0;engineRPM=0;coolant=82.6;fanStage=[0,0];fanRPM=[0,0];fanAngle=[0,0];exhaust=0;reservoir=7.6;compressor=!1;cylinder=ne;brake=100;automatic=0;equalizing=5;brakePipe=5;emergency=!1;direction=0;circuits={field:!0,run:!0,fuel:!0};notch=0;traction=new ce;ride=new st;lineTime=0;get freight(){return function(e,t){let n=17.5*t-2460-e;return n-6420*Math.round(n/6420)}(U(this.position),this.lineTime)}get passing(){if(!this.endless)return!1;let e=this.freight;return e>-285&&e<448.35+this.cars.length*z.overCouplers}get effort(){return this.traction.effort}get shoeTravel(){return Math.min(1,this.cylinder/re)}speed=0;position=0;protection=``;charged=!1;remainder=0;get starting(){return this.phase===`Priming`||this.phase===`Cranking`||this.phase===`Firing`}get ready(){return this.phase===`Running`&&this.charged}get secured(){return this.speed===0&&this.brake===100&&this.cylinder>4.9&&!this.notch}get canSwitch(){return this.secured&&!this.serviceDoors.open&&this.direction===0&&this.phase!==`Stopping`&&!this.emergency&&this.automatic===0&&this.brakePipe>=4.99&&this.circuits.fuel}get tractionEnabled(){return this.circuits.run&&this.circuits.field&&this.circuits.fuel}toggleCircuit(e){(e!==`fuel`||this.phase===`Off`)&&(this.circuits[e]=!this.circuits[e],this.tractionEnabled||(this.notch=0,this.traction.cut()))}reverser(e){return this.direction?e===2?this.direction:this.direction===1?-1:1:0}setReverser(e,t){this.select(t?e===2?t:t===1?-1:1:0)}get canPower(){return this.ready&&this.tractionEnabled&&!this.entries.open&&this.cars.every(e=>e.cylinder<.1)&&!this.crewAccess&&!this.serviceDoors.open&&this.direction!==0&&this.brake===0&&this.automatic===0&&this.brakePipe>=4.99&&!this.emergency&&this.cylinder<.1&&!this.protection}get clearance(){return this.endless?1/0:13-(this.direction||Math.sign(this.speed))*this.position}enter(e){this.phase=e,this.seconds=0}switchEngine(){this.canSwitch&&(this.protection=``,this.phase===`Off`?this.enter(`Priming`):this.enter(this.engineRPM>0?`Stopping`:`Off`))}canSelect(e){return c&&this.endless&&e&&this.service.aligned(this)?.index===(e===1?1:-70)?!1:this.secured&&(e===0||(this.service.call===void 0||this.service.aligned(this)?.index!==this.service.call)&&!this.entries.open&&!this.crewAccess&&!this.serviceDoors.open&&!this.emergency&&this.ready&&(this.endless||this.position*e<12.5))}select(e){this.canSelect(e)&&(this.direction=e,this.emergency||(this.protection=``))}setBrake(e){this.ready&&this.direction&&!this.protection&&(this.brake=Math.max(0,Math.min(100,e)),this.brake&&(this.notch=0,this.traction.cut()))}setAutomatic(e){!this.ready||this.emergency||this.service.braking&&this.speed&&e<100||(this.automatic=Math.max(0,Math.min(100,Math.round(e))),this.automatic&&(this.notch=0,this.traction.cut()))}emergencyStop(){if(this.phase===`Running`){if(this.emergency){if(!this.secured||this.direction!==0)return;this.emergency=!1,this.protection=``}else this.service.braking=!1,this.emergency=!0,this.automatic=100,this.protect(`Emergency`)}}power(e){this.notch=this.canPower?Math.min(8,Math.max(0,Math.round(e))):0}protect(e){this.traction.cut(),this.protection=e,this.brake=100,this.notch=0}advance(e){for(this.remainder+=e;this.remainder+1e-10>=j;)this.remainder-=j,this.tick()}tick(){this.entries.tick(),this.serviceDoors.tick(),this.cabs[1].tick(),this.cabs[2].tick(),this.endless&&(this.lineTime+=j,this.coach&&this.service.tick(this)),this.seconds+=j;let e=this.seconds;switch(this.phase){case`Priming`:e>=this.primingDuration-1e-9&&this.enter(`Cranking`);break;case`Cranking`:this.engineRPM=y9(this.engineRPM,95,85),e>=5.25-1e-9&&this.enter(`Firing`);break;case`Firing`:this.engineRPM=y9(this.engineRPM,200,82),e>=2-1e-9&&this.enter(`Running`);break;case`Running`:this.engineRPM=y9(this.engineRPM,_e[this.notch],76);break;case`Stopping`:this.engineRPM=y9(this.engineRPM,0,64),this.engineRPM||this.enter(`Off`)}let t=this.phase===`Running`;this.compressor=t&&(this.reservoir<=8||this.compressor&&this.reservoir<10);let n=this.automatic?.4+1.3*(this.automatic-1)/99:0,r=this.emergency?0:Math.min(this.reservoir,5-n);this.equalizing=y9(this.equalizing,r,this.emergency?3.4:.88);let i=this.brakePipe;this.brakePipe=y9(i,this.equalizing,this.emergency?2.9:i>this.equalizing?.63:.48);let a=1.8*Math.min(1,(5-this.brakePipe)/1.7),o=ne*this.brake/100,s=Math.min(this.reservoir,Math.max(a,o)),l=this.cylinder,u=s>l?2.8:2.16;this.cylinder=y9(l,s,Math.min(u,.32+5*Math.abs(s-l)));let d=this.compressor?.068*Math.min(2,this.engineRPM/269):0;this.reservoir=Math.min(10,this.reservoir+(d-(t?.002:0))*j-Math.max(0,this.cylinder-l)*.065-Math.max(0,this.brakePipe-i)*.04),!t||this.reservoir<7.5?this.charged=!1:this.reservoir>=8&&(this.charged=!0),!this.emergency&&this.direction&&!this.ready&&this.protect(`Low air`);let f=Math.abs(this.speed);!this.endless&&!this.protection&&this.direction&&(this.clearance<=this.traction.stoppingDistance(f)?this.protect(`End of run`):(f+.008333333333333333*Math.max(0,this.traction.acceleration*this.direction))*3.6>=10&&this.protect(`Speed limit`));let p=this.endless?Math.max(0,Math.min(1,(100-f*3.6)/4)):1,m=v9[this.notch]/4500*p,h=Math.sign(this.speed)||this.direction,g=0,_=0,v=this.brakePipe;for(let e of this.cars)g+=e.inertia,_+=e.retard(v,this.speed,h),v=e.pipe;c&&this.endless&&!this.automatic&&(_+=Math.max(0,Math.min(1,(f*3.6-100+4)/4))*8e4);let y=this.traction.advance(this.speed,h,this.canPower?m:0,Math.min(1,this.engineRPM/_e[this.notch]),this.cylinder,this.ride.frame?.grade,g,_);this.position+=(y+this.speed)*.5*j,this.speed=y,this.ride.advance(this.position,this.traction.acceleration,this.engineRPM,m,this.endless?y:void 0);let b=0;for(let e=this.cars.length-1;e>=0;e--)b=this.cars[e].tension(y,this.traction.acceleration,b);let x=this.position,S=this.ride.frame;for(let e of this.cars)e.advance(x,S,y,this.traction.acceleration),x=e.station,S=e.frame;let C=Math.max(0,_e[this.notch]-this.engineRPM)/685,w=this.phase===`Firing`?.85:t?.032+.22*m+.6*C:0;this.exhaust=y9(this.exhaust,w,w>this.exhaust?1.7:.55);let T=t?.014+.16*m:0;this.coolant+=(T-16e-5*(this.coolant-28)-11e-5*(this.fanRPM[0]+this.fanRPM[1]))*j;for(let e=0;e<2;e++){let n=this.coolant-e*.45,r=this.fanStage[e];!t||n<79?r=0:n>=86?r=2:(r===2?n<84:n>=82)&&(r=1),this.fanStage[e]=r,this.fanRPM[e]=y9(this.fanRPM[e],r*this.engineRPM*.56,r?65:32),this.fanAngle[e]=(this.fanAngle[e]+this.fanRPM[e]*j*Math.PI/30)%(Math.PI*2)}}},C9=class{train=new S9(!0,4);queued=0;settings;constructor(e,t=!1){this.settings=e,this.train.formTrain(e.coaches===`Light engine`?0:e.coaches===`5 coaches`?5:e.coaches===`3 coaches`?3:1),!t&&e.start===`Running`&&(this.train.switchEngine(),this.train.advance(26))}get assisted(){return this.settings.control===`Assisted`}get blocked(){let e=this.train;return!e.ready||!e.tractionEnabled||e.crewAccess||e.entries.open||e.emergency||!!e.protection||e.service.braking||e.parked&&e.service.call!==void 0&&!!e.service.aligned(e)}throttle(e){let t=this.train;this.queued=0,!e||t.canPower||!this.assisted?t.power(e):this.blocked||t.speed||(t.direction||t.select(c&&t.service.aligned(t)?.index===-70?1:-1),t.direction&&(t.setAutomatic(0),t.setBrake(0),this.queued=Math.min(8,Math.max(0,e))))}select(e){this.queued=0,this.train.select(e)}brake(e,t=!1){this.queued=0,t?this.train.setBrake(e):this.train.setAutomatic(e)}tick(e){let t=this.train;t.advance(e),this.queued&&(this.blocked||!t.direction||t.brake||t.automatic||t.notch?this.queued=0:t.canPower&&(t.power(this.queued),this.queued=0))}get aligned(){return this.train.parked&&!!this.train.service.aligned(this.train)}service(){let e=this.train;this.aligned?e.toggleEntries():this.assisted&&!c&&e.service.request(e)}get hint(){let e=this.train;return e.emergency?e.secured?e.direction?`Select neutral in Controls`:`Reset emergency in Controls`:`Emergency braking`:e.serviceDoors.open?`Close the hood covers in Controls`:e.circuits.fuel?e.phase===`Off`?`Engine off`:e.phase===`Running`?e.ready?e.crewAccess?`Close the crew door in Controls`:e.tractionEnabled?e.service.dwell?`Boarding · `+Math.ceil(e.service.dwell)+` s`:e.entries.open?e.entries.target?`Close doors to depart`:`Closing doors`:e.service.braking?`Braking for station`:this.aligned&&e.service.call!==void 0?`Ready for boarding`:e.protection?e.protection+` · Select neutral when stopped`:this.queued?`Releasing brakes`:e.automatic?e.speed?`Train brake applied`:`Release the train brake`:e.direction?e.brake?e.speed?`Locomotive brake applied`:`Release the locomotive brake`:e.canPower?!e.notch&&!e.speed?`Increase the throttle`:``:`Waiting for brake release`:this.assisted?``:`Choose a direction in Controls`:`Enable run and field in Controls`:`Charging air reservoir`:{Priming:`Priming · `+Math.ceil(e.primingDuration-e.seconds)+` s`,Cranking:`Cranking engine`,Firing:`Starting engine`,Stopping:`Shutting down`}[e.phase]:`Turn on the fuel pump in Controls`}},w9=e({launch:()=>oS}),$=e=>document.getElementById(e),T9=e=>$(e),E9=e=>$(e);function eS(e,t){$(e).textContent!==t&&($(e).textContent=t)}function tS(e,t){$(e).getAttribute(`aria-pressed`)!==String(t)&&$(e).setAttribute(`aria-pressed`,String(t))}var nS={preferences:`Audio & graphics`,help:`How to play`,journey:`Journey settings`,break:`Journey paused`,controls:`Train controls`,cameras:`Camera`,confirm:`End this run?`},rS={time:`Time of day`,weather:`Weather`,coaches:`Formation`,start:`Engine`,control:`Driving`,tutorial:`First drive guide`,graphics:`Graphics quality`,motion:`Camera motion`},iS={ride:`Side ride`,chase:`Chase`,fixed:`Trackside`,orbit:`Free camera`,coach:`Coach`,entrance:`Entrance`,window:`Window`,aisle:`Aisle`,tail:`Rear`,platform:`Platform`},aS=[[`forward`,-1],[`neutral`,0],[`reverse`,1]];async function oS(e,t){let n=function(){let e=Object.fromEntries(Object.entries(St).map(([e,t])=>[e,t[0]]));c&&Object.assign(e,{time:`Morning`,weather:`Clear`,tutorial:`Off`,start:`Running`}),matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(e.motion=`Reduced`);try{let t=JSON.parse(localStorage.getItem(Ct())??`{}`);for(let[n,r]of Object.entries(St))r.includes(t[n])&&(e[n]=t[n])}catch{}return c&&Object.assign(e,{coaches:`5 coaches`,control:`Assisted`,tutorial:`Off`}),e}(),r=c?(await o(async()=>{let{routeDisplay:e}=await import(`./map-BhsZdY8t.js`);return{routeDisplay:e}},__vite__mapDeps([0,1]),import.meta.url)).routeDisplay():void 0;xt();let i=$(`sheet`),s=function(){let e=m();return async function(t){let n=e;for(;;){t(97,`Preparing train sounds`);let e=await n;if(e)return e;t(97,`Couldn’t load the recorded sounds.`);let r=document.getElementById(`soundOptions`);r.hidden=!1;let i=await new Promise(e=>{document.getElementById(`retrySound`).onclick=()=>e(!0),document.getElementById(`skipSound`).onclick=()=>e(!1)});if(r.hidden=!0,!i)return{};n=m()}}}(),l=await g9(n,e,t),u=await s?.(e),d=new C9(n,!0),f=d.train,p=function(e,t,n){let r=e=>document.getElementById(e),i=function(){let e=window.speechSynthesis,t=``,n;function r(){n&&e.cancel(),n=void 0}return{stop:r,update:function(i,a){let o=i.service.call;if(!e||o===void 0||!i.endless||!a){r(),o===void 0&&(t=``);return}let s=me(i,o),c=i.entries.target?i.service.dwell>3?`boarding`:`departing`:i.parked||Math.abs(s.error)>300?``:`approach`;if(!c||t===c+o)return;t=c+o;let l=e.getVoices().filter(e=>e.localService&&/^en[-_]/i.test(e.lang)),u=l.find(e=>e.lang===`en-IN`)??l[0];if(!u)return;r();let d=s.name[0]+s.name.slice(1).toLowerCase(),f=c===`approach`?`Next stop, `+d+`.`:c===`boarding`?d+`. Please mind the gap.`:`Please stand clear of the doors.`,p=n=new SpeechSynthesisUtterance(f);p.voice=u,p.lang=u.lang,p.volume=Math.min(.8,a*.62),p.onend=p.onerror=()=>{n===p&&(n=void 0)},e.speak(p)}}}(),o=r(`driveMute`),s=r(`horn`),l=document.getElementById(`driveVolume`),u=document.getElementById(`rideVolume`),d=r(`enableSound`),f=document.getElementById(`worldVolume`),p=()=>({...t(),ambience:u.valueAsNumber/100,world:f.valueAsNumber/100});f.oninput=()=>{document.getElementById(`worldLevel`).textContent=f.value+`%`,M()},u.oninput=()=>{document.getElementById(`rideLevel`).textContent=u.value+`%`,M()};let m=document.getElementById(`soundSource`),h=n??{},g,_,v,y=!1,b=!1,x=!1,S=!1,C=!1,w=!1,T;function E(e){_?.port.postMessage(e)}function D(){m.textContent=S?`Audio unavailable · unmute to retry`:C?`Loading recordings…`:h.start&&h.release?`WDP-4D · recorded start, release and running loops`:h.start?`WDP-4D · recorded start and running loops`:`WDP-4D · synthesized engine`}async function O(){}function k(){document.getElementById(`rideSource`).textContent=h.ride?`Side ride · video samples`:`Side ride · synthesized`}function A(){let e=Number(l.value)/100;b&&i.stop(),v&&g&&v.gain.setTargetAtTime(b?0:e,g.currentTime,.012),o.setAttribute(`aria-pressed`,String(b)),o.title=b?`Unmute engine audio (M)`:`Mute engine audio (M)`,o.setAttribute(`aria-label`,o.title),document.getElementById(`driveLevel`).textContent=l.value+`%`}function j(){x=!1,s.setAttribute(`aria-pressed`,`false`),_&&y&&E({type:`input`,input:pt(e(),p(),!1)})}function M(){let t=e();s.disabled=!y||t.phase!==`Running`||t.reservoir<7.5,s.disabled&&x&&j(),_&&y&&(i.update(t,b||g?.state!==`running`?0:l.valueAsNumber*f.valueAsNumber/1e4),E({type:`input`,input:pt(t,p(),x)}),!t.endless&&t.phase===`Off`&&!t.fanRPM.some(Boolean)?T===void 0&&(T=window.setTimeout(()=>{T=void 0,!e().endless&&e().phase===`Off`&&g?.suspend()},550)):T!==void 0&&(clearTimeout(T),T=void 0))}function N(e){g===e&&(S=b=!0,g=_=v=void 0,e.close(),D(),A())}async function P(e=!1){if(!(!y&&!e||e&&b))try{if(g){await g.resume(),d.hidden=!0;return}let e=g=new AudioContext({sampleRate:48e3});if(await Promise.all([e.resume(),e.audioWorklet.addModule(vt)]),g!==e)return;d.hidden=!0,_=new AudioWorkletNode(e,`wdp-drive`,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),c&&E({type:`odisha`,bridges:a.bridges}),_.onprocessorerror=()=>N(e),v=e.createGain(),v.gain.value=0,_.connect(v).connect(e.destination),S=!1,D(),A(),E({type:`samples`,samples:h}),M(),y||await e.suspend()}catch{g?N(g):(S=b=!0,D(),A())}}function F(){s.disabled||x||(x=!0,s.setAttribute(`aria-pressed`,`true`),M())}function I(){y&&e().endless&&!b&&!g&&P()}function L(e){return e.key.toLowerCase()===`h`||e.target===s&&(e.key===` `||e.key===`Enter`)}return d.onclick=I,window.addEventListener(`click`,I),window.addEventListener(`keydown`,I),o.onclick=()=>{!(b=!b)&&l.value===`0`&&(l.value=l.defaultValue),A(),d.hidden=!0,!b&&(e().endless||e().phase!==`Off`)&&P()},l.oninput=()=>{!(b=l.value===`0`)&&e().endless&&P(),A()},s.onpointerdown=e=>{e.button===0&&(s.setPointerCapture(e.pointerId),F())},s.onpointerup=s.onpointercancel=s.onlostpointercapture=j,window.addEventListener(`blur`,j),window.addEventListener(`keydown`,e=>{!y||e.ctrlKey||e.metaKey||e.altKey||document.querySelector(`dialog[open]`)||(L(e)?(e.preventDefault(),e.repeat||F()):!e.repeat&&e.key.toLowerCase()===`m`&&o.click())}),window.addEventListener(`keyup`,e=>{(L(e)||x&&(e.key===` `||e.key===`Enter`))&&j()}),A(),{update:M,unlock:P,setActive:function(t){y=t,t||i.stop(),d.hidden=!y||!e().endless||!!g||b,y?(function(){if(C||w)return;if(n){w=!0,D(),k();return}C=!0,D();let e=document.getElementById(`rideSource`);e.textContent=`Loading ride sounds…`,O().catch(()=>{}).finally(k),Promise.allSettled(mt.map(async e=>{let t=new _t;if(await t.local(e),!t.tracks.has(e))return;let n=e===`Hubli`?{start:t.extract(e,ye.hubli.offset,11,.19),...t.beds()}:{birds:t.birds(),release:t.extract(e,ye.attempt2.offset+ye.attempt2.start.release,2,.14)};Object.assign(h,n),E({type:`samples`,samples:n})})).then(()=>{w=!0,C=!1,D()})}(),e().endless&&g&&!b&&P()):(j(),g?.suspend()),M()}}}(()=>f,l.listener,u),h=!1,g=``,_=``,v=!1,y=!1,b=0,x=!1,S=!1,C=0,w=()=>h&&(!g||g===`controls`)&&!document.hidden&&!x;function T(){b=0,p.setActive(w()),l.input(w()&&!g&&!v)}function E(e){if(!g&&e&&v&&j(!1),_=g===`break`?`break`:``,g=e,i.dataset.panel=e,e){eS(`heading`,nS[e]);for(let t of Object.keys(nS))$(t).hidden=t!==e;if(e===`cameras`){$(`passengerCameras`).hidden=!f.coach;let e=$(`car`);e.parentElement.hidden=f.sleepers.length<2,e.replaceChildren(...f.sleepers.map(e=>new Option(`Coach `+e.id,e.id))),e.value=f.viewCar,$(`cabViews`).hidden=l.view!==`cab`;for(let e of document.querySelectorAll(`[data-camera]`))e.setAttribute(`aria-pressed`,String(l.view===e.dataset.camera))}i.open||i.showModal(),i.scrollTop=0,T9(`back`).focus({preventScroll:!0})}else i.open&&i.close();T()}function D(){E(_)}i.oncancel=e=>{e.preventDefault(),D()},i.onclick=e=>{let t=i.getBoundingClientRect();e.target===i&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&D()},$(`back`).onclick=$(`done`).onclick=$(`cancel`).onclick=D;for(let e of document.querySelectorAll(`[data-panel]`))e.onclick=()=>E(e.dataset.panel);function O(){let e=n.time===`Dynamic`&&n.weather===`Dynamic`?`Dynamic weather`:n.time+` · `+(n.weather===`Dynamic`?`Showers`:n.weather);$(`summary`).innerHTML=[`sun`,`train`,`assist`].map((t,r)=>`<span>`+bt(t)+[e,n.coaches,n.control][r]+`</span>`).join(``)}for(let e of Object.keys(rS)){if(c&&[`control`,`coaches`,`tutorial`].includes(e))continue;let t=document.createElement(`label`);t.className=`row`,t.textContent=rS[e];let r=document.createElement(`select`);r.id=`option-`+e;for(let t of St[e])r.add(new Option(t,t));r.value=n[e],r.onchange=()=>{Object.assign(n,{[e]:r.value}),wt(n),e===`graphics`&&l.resize(),!h&&e===`coaches`&&(d=new C9(n,!0),f=d.train,l.reset(f,!0)),O(),l.draw(0,performance.now()/1e3)},t.append(r),e===`graphics`||e===`motion`?$(`preferences`).append(t):$(`done`).before(t)}for(let e of[`drive`,`ride`,`world`]){let t=E9(e+`Volume`),n=`wdp4d.`+t.id;t.addEventListener(`input`,()=>{try{localStorage.setItem(n,t.value)}catch{}});try{let e=localStorage.getItem(n);e!==null&&(t.value=e,t.dispatchEvent(new Event(`input`)))}catch{}}let k=T9(`driveMute`);function A(){k.innerHTML=bt(k.getAttribute(`aria-pressed`)===`true`?`mute`:`sound`)}function j(e){v=e,$(`hud`).hidden=e||!h,$(`utilities`).hidden=e,$(`restore`).hidden=!e,l.input(w()&&!e&&!g),e&&$(`restore`).focus()}function M(e){h=e,S=e&&n.tutorial===`On`,C=0,d=new C9(n,!e),f=d.train,l.reset(f,!e),j(!1),$(`home`).hidden=e,document.body.dataset.screen=e?`run`:`home`,O(),E(``),e&&(p.unlock(!0),ee()),l.draw(0,performance.now()/1e3)}new MutationObserver(A).observe(k,{attributes:!0,attributeFilter:[`aria-pressed`]}),A(),$(`full`).hidden=!document.fullscreenEnabled,$(`full`).onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},$(`start`).onclick=()=>M(!0),$(`pause`).onclick=()=>E(`break`),$(`resume`).onclick=()=>E(``);for(let e of[`restart`,`return`])$(e).onclick=()=>{y=e===`restart`,eS(`accept`,y?`Restart`:`End journey`),E(`confirm`)};$(`accept`).onclick=()=>M(y),$(`cinema`).onclick=()=>j(!0),$(`restore`).onclick=()=>j(!1);let N=Object.entries(iS).map(([e,t])=>`<button data-camera="`+e+`">`+t+`</button>`);$(`cameras`).insertAdjacentHTML(`beforeend`,`<div class="views">`+N.slice(0,4).join(``)+`</div><div class="views" id="passengerCameras">`+N.slice(4).join(``)+`</div>`);for(let e of document.querySelectorAll(`[data-camera]`))e.onclick=()=>{l.setView(e.dataset.camera),E(``)};for(let e of[1,2])$(`seat`+e).onclick=()=>{l.setCab(e),E(``)};$(`car`).onchange=()=>{f.viewCar=$(`car`).value},$(`cabViews`).onclick=()=>E(``);let P=E9(`throttle`);function F(e){P.disabled||(d.throttle(Math.min(8,Math.max(0,e))),ee())}function I(){S=!1,n.tutorial=`Off`;let e=$(`option-tutorial`);e.value=`Off`,wt(n)}P.oninput=()=>F(P.valueAsNumber),$(`skip`).onclick=()=>{I(),ee()},$(`depart`).onclick=()=>{S?function(e){switch(_9(e).action){case`Start engine`:e.train.switchEngine();break;case`Select forward`:e.select(-1);break;case`Release train brake`:e.brake(0);break;case`Release loco brake`:e.brake(0,!0)}}(d):f.phase===`Off`?f.switchEngine():d.throttle(c?5:4),ee()},$(`call`).onclick=()=>d.service(),$(`headlights`).onclick=()=>{f.headlights=f.headlights?0:f.direction===1&&!f.coach?2:1},E9(`automatic`).oninput=()=>d.brake(E9(`automatic`).valueAsNumber),E9(`independent`).oninput=()=>d.brake(E9(`independent`).valueAsNumber,!0);for(let[e,t]of aS)$(e).onclick=()=>{d.select(t),L()};$(`release`).onclick=()=>d.brake(0,!0),$(`fullBrake`).onclick=()=>d.brake(100,!0),$(`engine`).onclick=()=>f.switchEngine(),$(`emergency`).onclick=()=>{d.queued=0,f.emergencyStop()},$(`covers`).onclick=()=>f.toggleService(),$(`door`).onclick=()=>f.toggleDoor(l.cab),$(`wiper`).onclick=()=>f.cabs[l.cab].cycle(),$(`lamp`).onclick=()=>{let e=f.cabs[l.cab];e.light=!e.light},$(`window`).onclick=()=>f.toggleWindow(l.cab),$(`generator`).onclick=()=>f.switchSupply();for(let e of[`run`,`field`,`fuel`])$(e).onclick=()=>f.toggleCircuit(e);function L(){eS(`rpm`,f.phase+` · `+Math.round(f.engineRPM)+` rpm`),eS(`engine`,f.phase===`Off`?`Start engine`:`Stop engine`),T9(`engine`).disabled=!f.canSwitch;for(let[e,t]of aS)tS(e,f.direction===t),T9(e).disabled=!f.canSelect(t);E9(`independent`).value=String(f.brake),E9(`independent`).disabled=!f.ready||!f.direction||!!f.protection,eS(`pressure`,f.brake+`%`),T9(`release`).disabled=T9(`fullBrake`).disabled=E9(`independent`).disabled,eS(`air`,`MR `+f.reservoir.toFixed(1)+` · BP `+f.brakePipe.toFixed(1)),eS(`emergency`,f.emergency?`Reset emergency`:`Emergency brake`),T9(`emergency`).disabled=f.phase!==`Running`||f.emergency&&(!f.secured||!!f.direction);let e=f.cabs[l.cab];eS(`cabLabel`,`Cab `+l.cab),eS(`wiper`,[`Wipers`,`Slow wipe`,`Fast wipe`][e.wipe]),tS(`wiper`,!!e.wipe),tS(`window`,e.window.target),tS(`door`,e.door.target),T9(`door`).disabled=!f.parked&&!e.door.target,tS(`lamp`,e.light),$(`generator`).hidden=!f.coach,eS(`generator`,`Supply · `+f.supply);for(let e of[`run`,`field`,`fuel`])tS(e,f.circuits[e]);T9(`fuel`).disabled=f.phase!==`Off`,$(`covers`).hidden=!f.serviceDoors.open,T9(`covers`).disabled=!f.serviceDoors.target,eS(`controlHint`,d.hint||`Close controls to drive.`)}function ee(){g===`controls`&&L();let e=Math.abs(f.speed)*3.6;eS(`speed`,String(Math.round(e))),$(`arc`).style.strokeDasharray=Math.min(100,e).toFixed(1)+` 100`,eS(`direction`,f.direction<0?`Forward`:f.direction>0?`Reverse`:`Neutral`);let t=d.queued||f.notch;if(eS(`power`,t?`N`+t:`Idle`),P.dataset.notch!==String(t)&&(P.value=P.dataset.notch=String(t),P.style.setProperty(`--power`,t*12.5+`%`),P.setAttribute(`aria-valuetext`,t?`Notch `+t:`Idle`),Array.from($(`detents`).children).forEach((e,n)=>e.classList.toggle(`on`,n===t))),S&&e>=1&&(I(),C=f.lineTime+4),P.disabled=!t&&!f.canPower&&(S||!d.assisted||d.blocked||!!f.speed),E9(`automatic`).disabled=!f.ready||f.emergency||f.service.braking,E9(`automatic`).value=String(f.automatic),eS(`applied`,f.automatic+`%`),tS(`headlights`,!!f.headlights),$(`cue`).classList.toggle(`guided`,S),$(`lesson`).hidden=!S,$(`lever`).classList.toggle(`target`,S&&f.canPower&&t<3),S){let e=_9(d);eS(`step`,`First drive · `+e.step+` / 4`),eS(`prompt`,e.prompt),$(`depart`).hidden=!e.action,eS(`depart`,e.action??``),eS(`hint`,``)}else{let e=f.phase===`Off`,n=d.assisted&&!d.blocked&&!f.speed&&!t;$(`depart`).hidden=!(e&&f.canSwitch||n),eS(`depart`,e?`Start engine`:c&&f.service.aligned(f)?.index===-70?`Return to BBS`:f.direction===1?`Depart in reverse`:`Depart`),eS(`hint`,n?``:d.hint||(f.lineTime<C?`You’re moving! Slide back to 0 to coast.`:``))}if($(`station`).hidden=!f.coach,!f.coach)return;let n=f.service,i=f.entries.open,a=f.parked&&n.aligned(f),o=a||n.next(f),s=o.error*(f.direction||n.direction),l=n.call!==void 0;if(c){r?.(a?a.center:f.position+f.cars.length*12);let e=(Math.abs(o.error)/1e3).toFixed(2);eS(`destination`,(o.index===-70?`Lingaraj Temple Road`:`Bhubaneswar`)+(a?``:` · `+(Math.abs(o.error)<1e3?Math.round(Math.abs(o.error))+` m`:e+` km`))),eS(`serviceLabel`,a?i?n.dwell?`Boarding · `+Math.ceil(n.dwell)+` s`:`Platform doors`:`At platform`:n.braking?`Stopping`:`Automatic stop`),$(`station`).dataset.state=i||n.braking?`red`:a?`green`:`yellow`,T9(`call`).hidden=!a,eS(`call`,i?`Close doors`:`Board`),T9(`call`).disabled=f.emergency||!!n.dwell||i&&!f.entries.target;return}let u=d.aligned,p=!l&&s<=n.estimate+2;eS(`serviceLabel`,u?n.direction===1?`Left doors`:`Right doors`:d.assisted?n.braking?`Stopping`:l?`Stop requested`:p?`Passing`:`Next station`:`Brake distance ~`+Math.round(n.estimate)+` m`),eS(`destination`,o.name+(u?``:` · `+(s<-.5?`−`:``)+Math.abs(s).toFixed(0)+` m`)),$(`station`).dataset.state=i||n.braking?`red`:l?`yellow`:`green`,T9(`call`).hidden=!u&&(!d.assisted||p||n.braking),eS(`call`,i?`Close doors`:u?`Board`:l?`Cancel stop`:`Request stop`),T9(`call`).disabled=f.emergency||!!n.dwell||i&&!f.entries.target}if(document.addEventListener(`visibilitychange`,()=>{document.hidden&&h&&E(`break`),T()}),window.addEventListener(`keydown`,e=>{if(!h||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.key.toLowerCase();if(g){t===`p`&&g===`break`?E(``):t===`p`&&g===`controls`&&E(`break`);return}if(v){j(!1),e.preventDefault();return}let n={p:()=>E(`break`),escape:()=>E(`break`),c:()=>E(`cameras`),v:()=>j(!0),w:()=>F((d.queued||f.notch)+1),s:()=>F((d.queued||f.notch)-1),i:()=>F(0),a:()=>d.brake(100),z:()=>d.brake(0),b:()=>d.brake(100,!0),r:()=>d.brake(0,!0),l:()=>T9(`headlights`).click()};n[t]&&(e.preventDefault(),n[t]())}),document.addEventListener(`webglcontextlost`,()=>{x=!0,T()},!0),l.reset(f,!0),await l.prepare(),await document.fonts.ready,x)return;e(100,`Ready`),M(!1);let te=0;function ne(e){if(x||(requestAnimationFrame(ne),document.hidden||h&&!w()||e<te-1))return;let t=b?Math.min(.25,(e-b)/1e3):0;b=e;let n=h?l.economy?1e3/30:0:1e3/24;te=(!te||e-te>n?e:te)+n,h&&d.tick(t),l.draw(t,e/1e3),h&&(ee(),p.update())}requestAnimationFrame(ne)}export{oS as launch,pe as n,w as r,w9 as t};