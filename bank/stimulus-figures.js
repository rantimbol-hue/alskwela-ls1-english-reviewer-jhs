/* JHS LS1 English stimuli v4.2.0. Original classroom facsimiles, never live messages.
   Draw in the common 320-unit coordinate space used by SVG and the study PDF. */
globalThis.ls1EnglishFigures = (() => {
  const figures=new Map();
  const navy='#153456', teal='#076963', rust='#9C3827', gold='#FFCF60', white='#FFFFFF',
        sky='#E5F2FC', mint='#DDF4EC', cream='#FFF2CE', ink='#172E42', skin='#CA8154';
  const add=(n,height,description,draw)=>figures.set('LS1E-JHS-'+String(n).padStart(3,'0'),{width:320,height,description,draw});
  const line=(g,points,stroke=navy,weight=2)=>g.path(points,{stroke,weight});
  const shape=(g,points,fill)=>g.path(points,{fill,closed:true});
  const dot=(g,x,y,r,color)=>shape(g,Array.from({length:24},(_,i)=>[x+r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12)]),color);
  function person(g,x,y,c=teal){
    g.box(x-12,y+13,24,27,c);
    dot(g,x,y,13,ink);dot(g,x,y+4,11,skin);
    g.box(x-10,y-6,20,4,ink);
    dot(g,x+5,y+3,1.6,ink);
    line(g,[[x+3,y+10],[x+8,y+9]],ink,1);
  }
  function book(g,x,y){
    shape(g,[[x-20,y-6],[x,y],[x+20,y-6],[x+20,y+11],[x,y+16],[x-20,y+11]],gold);
    line(g,[[x,y],[x,y+15]],rust);
  }
  // Approximate Arial advances also leave room for the PDF's Helvetica.
  function wrap(value,size,bold){
    const span=s=>[...s].reduce((sum,c)=>sum+(' ilI.,:;!\'|'.includes(c)?.29:'ftjr()/-'.includes(c)?.37:'MWmw%@'.includes(c)?.91:/[A-Z]/.test(c)?.7:bold?.6:.55),0)*size;
    const rows=[''];
    for(const word of value.split(' ')){
      const next=(rows.at(-1)+' '+word).trim();
      if(span(next)>280)rows.push(word);
      else rows[rows.length-1]=next;
    }
    return rows;
  }
  function banner(g,title,c){
    g.box(0,0,320,36,c);
    g.label(title,14,24,16,true,white);
    g.box(282,9,22,3,gold);g.box(282,16,22,3,gold);g.box(282,23,15,3,gold);
  }
  // Each row is a paragraph, a labeled strip (#), a headline (*) or small print (~).
  function sheet(n,title,rows,color=navy,art,alt=''){
    let y=42+(art?82:0);
    const blocks=rows.map(row=>{
      const head=row.startsWith('#'),big=row.startsWith('*'),small=row.startsWith('~');
      const size=head?14:big?21:small?13:16, bold=head||big;
      const lines=wrap(head||big||small?row.slice(1):row,size,bold);
      const top=y;
      y+=lines.length*(size+5)+10;
      return {head,big,lines,top,size,bold};
    });
    add(n,y+4,[title,alt,...rows.map(s=>s.replace(/^[#*~]/,''))].filter(Boolean).join('. '),g=>{
      g.box(0,0,320,y+4,white);
      banner(g,title,color);
      if(art){g.box(0,36,320,82,sky);art(g)}
      for(const {head,big,lines,top,size,bold} of blocks){
        if(head)g.box(5,top,310,lines.length*(size+5)+7,color===rust?cream:mint);
        lines.forEach((s,i)=>g.label(s,15,top+size+2+i*(size+5),size,bold,bold?color:ink));
      }
      g.box(0,y,320,4,color);
    });
  }
  function stage(g){
    g.box(0,36,320,82,navy);
    for(const x of [0,300])g.box(x,36,20,82,rust);
    g.box(20,111,280,7,skin);
  }
  sheet(4,'Scene excerpt',['[Floodwater rises behind two neighbors. Distant children call for help.]','Lito: We should wait for instructions.','Rina: We can move the children to higher ground while we call the rescue team.'],navy,g=>{
    stage(g);person(g,122,65);person(g,195,65,rust);
    for(let i=0;i<3;i++)line(g,Array.from({length:15},(_,k)=>[21+19.8*k,91+8*i+3*(k%2)]),'#76CCF3',5);
  },'Two neighbors on a stage with rising water');
  sheet(8,'Celebration  /  Film draft',['#Narrator over a single family scene','"Everyone in this town celebrates in exactly the same way."','#Class feedback','Different families observe different traditions.'],teal,g=>{
    line(g,[[0,40],[160,56],[320,40]]);
    for(let i=0;i<8;i++){const x=10+40*i,y=42+Math.min(i,7-i)*4;shape(g,[[x,y],[x+20,y],[x+10,y+15]],i%2?rust:gold)}
    person(g,112,75);person(g,205,75,rust);person(g,159,88,navy);g.box(70,104,180,14,skin);
  },'One family gathered at a table under bunting');
  sheet(11,'Printed modules  /  Sample',['Five published studies found that adults used printed modules at home. Three reported more evening use, while two found no clear pattern.','None examined how shift workers fit study into their day.']);
  sheet(13,'Center report  /  Draft',['The printed modules arrived on Monday.','Classes resumed on Tuesday.']);
  sheet(15,'Research team  /  Codebook',['#Regular participation','At least three learning sessions each week.','#Earlier wording','Attends often.'],teal);
  sheet(17,'Staff survey  /  Report',['#Company staff: 200 employees','#Interviewed: 15 night-shift workers','"Nearly all employees prefer night shifts."']);
  sheet(18,'Community debate',['#Group A','Refillable cups reduce disposable waste.','#Group B','Washing refillable cups uses water and electricity.'],teal);
  sheet(19,'Center attendance log',['#Saturday session','Learners present: 46','#Teacher comment','Because 46 learners attended, Saturday classes appear worth continuing.']);
  sheet(20,'Study method  /  Ad',['*This technique works for everyone!','#One student writes','"I tried it once and got a high score."'],teal,g=>{person(g,160,78);book(g,160,96)},'A student reading');
  sheet(21,'Course enrollment  /  Ad',['Everybody in our barangay is joining this course.','*Do not be the only one left behind!'],rust,g=>{
    for(let i=0;i<6;i++)person(g,51+i*43,77,i%2?teal:navy);
  },'A row of learners');
  sheet(22,'Sponsored  /  Training',['*All graduates of our training program get hired!','~Applies only to graduates who passed a separate company screening.'],navy,g=>{
    g.box(110,65,100,45,skin);line(g,[[141,65],[141,54],[179,54],[179,65]],ink,5);g.box(110,82,100,4,ink);g.box(152,80,16,10,gold);
  },'Briefcase');
  const slogan='This product is the only smart choice';
  add(23,257,'Video transcript. '+Array(8).fill(slogan).join('. '),g=>{
    banner(g,'Video  /  Full transcript',navy);
    for(let i=0;i<8;i++){
      const y=39+i*27;g.box(0,y,320,26,i%2?white:sky);
      shape(g,[[11,y+6],[21,y+13],[11,y+20]],teal);
      g.label(slogan,31,y+18,15,false,ink);
    }
  });
  sheet(24,'NOTICE  /  Weekly schedule',['All team leaders must submit the revised weekly schedule to the coordinator by Friday at 3:00 p.m.'],rust);
  sheet(25,'Learning Center News  /  Sample',['*Enrolling as an adult','Visit the learning center office to enroll. Bring your school records and proof of identity if available.','Ask the enrollment officer which documents you need.'],teal);
  sheet(26,'Neighborhood blog',['*Sorting our waste','On one street, trash fell by 60% during two days of observation.','The campaign will reduce trash by 60% in every barangay throughout the year.']);
  function table(n,title,left,right,data){
    add(n,86+data.length*37,title+'. '+left+' / '+right+'. '+data.map(r=>r.join(' ')).join(', '),g=>{
      banner(g,title,navy);
      [[left,right],...data].forEach(([name,num],i)=>{
        const y=40+i*37;
        g.box(0,y,320,36,i===0?teal:i%2?sky:white);
        g.box(166,y,1,36,white);
        g.label(name,15,y+24,16,i===0,i?ink:white);
        g.label(String(num),176,y+24,16,i===0,i?ink:white);
      });
    });
  }
  table(27,'Skills workshop','Day','Learners',[['Monday',18],['Tuesday',22],['Wednesday',17],['Thursday',30]]);
  add(28,228,'An applicant clutching many certificates strains to open a door marked Employment. A sign reads Show what you can do.',g=>{
    g.box(0,0,320,228,cream);g.box(0,204,320,24,skin);
    g.box(171,16,141,188,navy);g.box(180,25,123,179,teal);
    g.box(186,44,111,32,white);g.label('Employment',193,65,16,true,navy);
    g.box(8,12,133,55,navy);g.label('Show what',25,35,16,true,white);g.label('you can do.',25,55,16,true,white);
    line(g,[[95,151],[63,200],[50,202]],ink,10);line(g,[[95,151],[125,200],[141,201]],ink,10);
    shape(g,[[89,107],[126,118],[108,165],[67,154]],rust);
    line(g,[[119,123],[148,139],[192,120]],skin,10);dot(g,193,119,9,gold);
    dot(g,109,92,22,ink);dot(g,114,96,19,skin);g.box(93,76,36,12,ink);
    line(g,[[115,91],[123,95]],navy);dot(g,120,97,2,ink);line(g,[[119,108],[123,104],[128,105]],ink);
    for(let i=0;i<4;i++){
      const x=10+i*9,y=97+i*10;
      g.box(x,y,81,47,navy);g.box(x+2,y+2,77,43,white);
      g.label('Certificate',x+5,y+15,13,true,navy);g.box(x+6,y+22,48,2,teal);dot(g,x+66,y+31,7,rust);
    }
    line(g,[[119,140],[104,164],[81,161]],skin,9);
    for(let i=0;i<3;i++)line(g,[[142+i*9,104],[147+i*9,93]],rust,3);
  });
  sheet(32,'Street lighting  /  Draft',['*Better lighting for our streets','Our streets are the most dangerous in the country, and everyone agrees with me.','#Supporting evidence','[None supplied]']);
  sheet(34,'Parcel tracker',['#Shipment: 4582     /     Paid','Marked delivered on 5 May.','#Customer note','I have not received the parcel.','Payment receipt on file.'],teal);
  sheet(35,'Vacancy  /  Cashier',['#Hiring manager','Please send a brief formal application.','#Applicant notes','Two years assisting customers.']);
  sheet(36,'Request letter  /  Draft',['Sincerely,','Please send the program details.','Dear Training Officer:','14 May','Training Officer, Learning Center']);
  sheet(37,'Draft to a government office',['#Subject: Published application guidelines','Send me the details now.']);
  sheet(38,'Certificate  /  Draft letter',['1. Please issue a corrected copy.','2. The name on the certificate is spelled differently from the name on my enrollment record.','3. I am writing about an error in my name on the certificate.']);
  sheet(39,'Learning center  /  Corrections',['#Required information','Learner name: ____________','Document title: ____________','Specific error: ____________'],teal);

  sheet(41,'After the storm  /  Story excerpt',[
    'Ben lifted a sheet of roofing into place at the damaged school.',
    'Across town, his sister Ana collected books for children displaced by the storm.',
    'Ben finished the roof. Ana packed the books. That evening they met at the temporary learning center.'
  ]);
  sheet(43,'Opening scene',[
    'Nurse (shouting): "We have only five minutes to move the patients!"',
    '[Later in the scene]',
    'Aide: A candle set a curtain alight in the building next door.'
  ]);
  sheet(48,'Harvest play  /  Draft',['#Audience: Young learners','Farmer: Check the grain moisture content before mechanical threshing!','Narrator: How silly those families look when they celebrate differently!'],rust);
  sheet(49,'Barangay bulletin  /  Sample',['*Relief distribution','#12 June  /  Barangay hall','Families served: 65','Organizer: Local relief office'],teal);
  sheet(50,'Workplace column',['*A flexible workday','Workers should be able to choose their hours. Some worry this would make team meetings difficult.','We could reserve one meeting time on a shared weekly schedule.']);
  sheet(51,'Research report  /  Section',['*___________________','We interviewed adult learners using the same questions for each person. We grouped similar responses and counted how often each appeared.']);
  sheet(53,'Filtration study',['#Report draft','The new filtration system is super awesome and the water seems kinda okay.','#Laboratory trial','Suspended particles removed','*90%'],teal);
  sheet(57,'Reading program',['#Community post','The program doubled reading proficiency! Scores rose from 20 to 40.','#Program report','Scores were 20% and 40%. Different groups took the tests in different years.']);
  sheet(58,'School forum',['*Replace printed notices with app alerts?','#In favor','We would spend less on printing.','#Against','Some families lack reliable internet or smartphones.'],teal);
  sheet(59,'NOTICE',['The community center opens at 8:00 a.m. It is the most welcoming place in town.'],teal);
  sheet(61,'Sample post  /  Herbal drink',['*This drink cures every illness!','A popular actor endorses it. That is how we know it works.'],rust);
  sheet(62,'Energy drink  /  Ad',['#Famous athlete','"I use this energy drink, so you should choose it too."'],navy,g=>{
    person(g,138,77,rust);g.label('7',133,108,16,true,white);
    line(g,[[150,98],[173,106],[190,85]],skin,7);
    g.box(181,64,19,34,teal);g.box(181,61,19,4,navy);
    shape(g,[[192,68],[184,82],[190,82],[187,94],[198,77],[192,77]],gold);
  },'An athlete in a numbered jersey holds a drink');
  sheet(63,'Campaign leaflet',['*95% of surveyed residents approve the new project!','#Separate survey record','20 volunteers responded. All were project supporters.'],teal,g=>{
    g.box(10,64,300,24,white);g.box(10,64,285,24,teal);
  },'Approval bar filled to 95 percent');
  sheet(64,'Flood advisory',['Residents in low-lying areas should prepare an emergency bag and monitor official flood warnings.','Move to designated evacuation sites when authorities issue an evacuation order.'],rust);
  sheet(65,'Safety notice  /  Draft',['#For residents  /  From the engineer','Avoid occupancy during structural retrofitting due to potential load redistribution.'],rust,g=>{
    shape(g,[[160,42],[119,111],[201,111]],gold);g.box(157,67,6,23,ink);dot(g,160,99,4,ink);
  },'Warning triangle');
  table(66,'Library loans','Section','Books borrowed',[['Maple',18],['Narra',24],['Acacia',21]]);
  add(67,218,'Travel survey of 100 learners at one center. Jeepney 60%, walking 25%, cycling 15%.',g=>{
    banner(g,'Travel to the learning center',navy);
    g.label('100 learners surveyed at one center',13,60,16,true,ink);
    ['Jeepney','Walk','Cycle'].forEach((s,i)=>{
      const y=80+i*44,v=[60,25,15][i];
      g.label(s,12,y+18,16,true,ink);g.box(90,y,165,24,sky);g.box(90,y,1.65*v,24,teal);g.label(v+'%',264,y+18,16,true,ink);
    });
  });
  sheet(69,'Report  /  Longer library hours',['#Proposal','Keep the school library open longer.','#Interview  /  Working learner','"I finish work at 5 p.m., but the library closes at 4 p.m."']);
  sheet(70,'Cooperative newsletter',['Members of the cooperative learned to sell online. They practiced taking photos of their products.','Trainers showed them how to respond to questions from customers.','Members then put together product listings of their own.'],teal);
  sheet(71,'Learning center  /  News notes',['#Disaster preparedness workshop','Completed training: 50 learners','When: Last Saturday','Where: Municipal hall','Organizer: Local disaster office']);
  sheet(72,'Module study',['#Survey group','35 learners, all with stable internet at home.','#Draft conclusion','Online modules are better for all learners.']);
  sheet(74,'Purchase file  /  Sample',['#Receipt: 16 June','Item: Electric fan','Warranty: Active','#Delivery note','The fan arrived damaged.'],navy,g=>{
    g.box(154,76,12,33,navy);g.box(133,105,54,7,navy);dot(g,160,71,32,teal);dot(g,160,71,29,white);
    for(let i=0;i<3;i++){const a=i*2*Math.PI/3;dot(g,160+15*Math.cos(a),71+15*Math.sin(a),10,teal)}
    dot(g,160,71,6,gold);line(g,[[173,43],[168,55],[176,61],[171,72]],rust,3);
  },'Fan with a cracked cover');
  sheet(75,'Job posting',['*Applications open','In your application letter, describe your relevant computer skills and previous customer-service experience.'],teal);
  sheet(76,'Letter draft',['#Recipient: Municipal Records Officer','Name unknown','________________________','I am writing about a municipal record.']);
  sheet(77,'Application  /  Draft',['1. I have certificates in office work and computer skills.','2. I am applying for the office assistant position.','3. May I meet with you for an interview? Thank you for your time.']);
  sheet(79,'Job application',['#Employer request','A short application letter and a resume.','#Applicant notes  /  Possible extras','A certificate I did not earn.','Another applicant’s private resume as an example.']);
  sheet(80,'Delivery support  /  Sent',['#Missing parcel','My parcel has not arrived. Please check its status.','#Files available','Tracking records and proof of purchase.','#Replies: 0'],teal);

  sheet(82,'Leaving home  /  Sample poem',[
    'Ash on the road, empty homes. We carry what we can.',
    'Ash on the road, empty homes. Our families leave at dawn.',
    '#About the writer',
    'The writer lived through an evacuation during a major volcanic eruption.'
  ]);
  sheet(84,'Council meeting  /  Stage',['#Closing the free reading center','Official: "No one needs it."','[Lights reveal workers studying silently in the corner.]'],navy,g=>{
    stage(g);shape(g,[[208,36],[235,36],[298,110],[149,110]],cream);
    person(g,69,66,rust);g.box(45,83,52,28,skin);
    for(const x of [188,233,276]){person(g,x,77);book(g,x,92)}
  },'An official at a lectern beside three workers in a pool of light, each holding an open book');
  add(88,295,'ALS film storyboard. A learner plans her studies. A car race. The learner takes the ALS exam.',g=>{
    banner(g,'ALS exam  /  Film draft',navy);
    ['Study plan','Car race','ALS exam'].forEach((s,i)=>{
      const y=40+i*85;
      g.box(0,y,320,81,sky);g.box(0,y,128,81,navy);
      g.label('SCENE 0'+(i+1),12,y+31,14,true,gold);g.label(s,12,y+57,18,true,white);
      if(i===1){
        g.box(128,y+48,192,28,ink);
        for(let k=0;k<2;k++){
          const x=137+87*k,t=y+26+12*k;
          shape(g,[[x,t+23],[x,t+8],[x+13,t+8],[x+24,t-5],[x+50,t-5],[x+60,t+8],[x+75,t+12],[x+75,t+23]],k?gold:rust);
          dot(g,x+16,t+23,8,navy);dot(g,x+59,t+23,8,navy);
        }
      }else{
        person(g,177,y+28,rust);g.box(137,y+58,174,15,skin);
        g.box(216,y+5,80,66,white);g.label(i?'TEST':'PLAN',229,y+23,14,true,teal);
        for(let j=0;j<4;j++){g.box(226,y+30+9*j,5,5,teal);g.box(237,y+31+9*j,48,2,navy)}
        line(g,[[204,y+66],[237,y+48]],gold,5);
      }
    });
  });
  sheet(90,'River documentary  /  5 min',['#Interviews  /  Sample credits','L. Cruz, community leader','D. Reyes, environmental scientist','#Narration  /  Sample measurement','Our field log shows 12 kg of waste collected today.','#Final frame','Proposals: bins and cleanup days'],navy,g=>{
    g.box(0,72,320,46,'#488BBD');
    for(const x of [18,117,219]){shape(g,[[x,81],[x+16,88],[x+12,106],[x-5,98]],white);g.box(x+31,78,25,14,rust);g.box(x+56,81,6,7,gold)}
    g.label('Opening shot',12,59,15,true,navy);
  },'Discarded bottles and bags floating in the river');
  sheet(92,'Emergency announcement',['Residents near the river are advised to monitor the official water-level updates.'],rust);
  sheet(95,'Attendance study',['#Regular attendance','At least four of the five scheduled sessions in a month.'],teal);
  sheet(96,'Student election',['#Candidate for student leader','"Most learners prefer weekend review sessions."','#Poll notes','Asked: 12 friends','Center enrollment: 300 learners']);
  sheet(97,'Reading study',['#Report conclusion','The new reading app alone caused higher scores.','#During the study period','Learners used the app, received tutoring and attended extra practice sessions.']);
  sheet(98,'Community forum',['#Group 1','Replacing paper forms with digital ones always saves time.','#Group 2','Some people need help using smartphones. Processing their forms can take longer.'],teal);
  sheet(99,'School report  /  Study',['#Group: 120 learners','We gave the same group a planned reading assessment before and after the intervention. We then compared the results.']);
  sheet(100,'Bus service report',['#Arrival log  /  10 days monitored','Delayed arrivals: 6 days','#Report conclusion','The current timetable may be unreliable for early-morning workers.']);
  sheet(101,'Sponsored poster',['*If you do not buy this device today, your whole family will be in danger tomorrow!'],rust,g=>{
    g.box(136,43,48,68,ink);g.box(141,48,38,49,white);dot(g,160,104,4,gold);
    g.label('!',155,87,33,true,rust);
    for(let i of [-1,1])for(let k of [-1,0,1])line(g,[[160+i*38,77+k*13],[160+i*61,77+k*25]],rust,4);
  },'Device with an exclamation mark');
  sheet(102,'Community meeting',['#Audience','Could you answer our questions about the project?','#Speaker','Everyone who disagrees with this project is lazy and ignorant.']);
  sheet(103,'Announcement',['*The mobile library will visit Barangay Maligaya','Friday from 1:00 p.m. to 4:00 p.m.','Residents may borrow books by presenting a valid library card.'],teal,g=>{
    g.box(63,50,138,51,teal);shape(g,[[202,63],[238,63],[256,85],[256,101],[202,101]],navy);
    g.box(210,69,22,15,sky);book(g,132,69);
    for(const x of [94,224]){dot(g,x,101,13,ink);dot(g,x,101,6,white)}
  },'Bookmobile');
  sheet(104,'MEMO',['#Staffing','All department supervisors must submit the consolidated staffing schedule and approve requests before Friday.']);
  sheet(105,'Bridge traffic  /  Sample',['#Widely shared post','Bridge closed indefinitely!','#Municipal advisory  /  10 June','Only one lane will close for inspection tomorrow from 8 a.m. to noon.'],rust);
  function chart(n,title,months,values,max,linear){
    add(n,260,(linear?'Line':'Bar')+' chart. '+title+' in learners. '+months.map((m,i)=>m+' '+values[i]).join(', '),g=>{
      banner(g,title,navy);
      g.label('Learners',12,58,14,true,ink);
      for(let v=0;v<=max;v+=10){
        const y=223-v*152/max;
        g.label(String(v),9,y+5,14,false,ink);g.box(33,y,281,1,v?'#BBCBD5':ink);
      }
      const pts=values.map((v,i)=>[64+i*(linear?70:100),223-v*152/max]);
      if(linear)line(g,pts,teal,3);
      pts.forEach(([x,y],i)=>{
        if(linear)dot(g,x,y,5,teal);else g.box(x-22,y,44,223-y,teal);
        g.label(String(values[i]),x-9,y-9,16,true,ink);
        g.label(months[i],x-16,247,15,false,ink);
      });
    });
  }
  chart(106,'Monthly attendance',['June','July','Aug','Sept'],[25,31,28,36],40,true);
  chart(107,'Module 1 completions',['June','July','Aug'],[40,55,50],60,false);
  add(108,180,'Poster. 20 learners improved their scores!',g=>{
    g.box(0,0,320,180,navy);
    for(const x of [43,266])for(const y of [25,86])shape(g,[[x,y],[x+7,y+15],[x+22,y+22],[x+7,y+29],[x,y+44],[x-7,y+29],[x-22,y+22],[x-7,y+15]],gold);
    g.label('20',111,84,86,true,gold);g.label('learners',111,114,24,true,white);g.label('improved their scores!',32,153,23,true,white);
  });
  sheet(110,'Study notes',['#Original statement','Seven of ten participating learners preferred printed lessons, although the group was not randomly selected.','#Draft summary','Seventy percent of all ALS learners prefer print.']);
  sheet(111,'Editorial  /  Evidence file',['#Protect the public reading area','Maintenance reports document water leaking into the room.'],teal,g=>{
    g.box(65,40,190,76,white);g.box(74,44,9,70,skin);g.box(237,44,9,70,skin);
    line(g,[[79,74],[150,85],[157,78]],skin,7);line(g,[[166,88],[171,93],[240,73]],skin,7);
    for(let i=0;i<5;i++)g.box(89+i*11,47+i*2,9,24,i%2?rust:navy);
    for(let i=0;i<4;i++)g.box(190+i*10,58-i*3,8,24,i%2?gold:teal);
  },'Evidence photo represented by a drawing of a broken bookshelf');
  add(112,201,'Community survey draft. Two bars without labels. 70% and 30%. Findings include "Our park is the best in town!"',g=>{
    banner(g,'Community survey  /  Draft',teal);
    g.box(30,56,64,91,navy);g.box(113,108,64,39,navy);
    g.label('70%',205,87,27,true,teal);g.label('30%',205,128,27,true,teal);
    g.box(0,157,320,44,cream);g.label('Our park is the best in town!',19,185,19,true,ink);
  });
  sheet(114,'Email draft  /  To the store',['#Subject: Incomplete workbook','As requested, I am writing about my order. The workbook arrived with several pages missing.','___________________________']);
  add(115,150,'A formal letter ends with Respectfully yours, followed by a sample signature and the printed name M. Santos.',g=>{
    g.box(0,0,320,150,cream);g.box(5,5,310,140,white);
    g.label('Respectfully yours,',18,42,17,false,ink);
    line(g,[[18,96],[34,57],[29,91],[54,60],[45,95],[62,84],[75,88],[96,62],[85,59],[71,68],[95,86],[63,98],[107,80],[111,90],[122,79],[125,89],[160,83]],navy);
    g.label('M. Santos',18,126,16,true,ink);
  });
  sheet(116,'Government office  /  Reply',['#Application status','Your application is incomplete. Some required documents are missing.','#Applicant note','I believe I submitted the documents already.']);
  sheet(117,'Application draft',['#Employer asks for a short letter','My favorite film is a comedy.','I also love adventure films.','I watch old musicals on Sundays.','I enjoy mysteries with surprise endings.','I am applying for the warehouse assistant position.']);
  sheet(119,'Inbox  /  Sample email',['#From: Unknown sender','#Subject: Your certificate','We are writing from the training center. Before we release your certificate, reply with a photo of your government ID and your password.']);
  sheet(120,'Records office  /  Sample',['#Completion certificate','Name: A. M. S*****','#Valid identity document','Name: A. N. S*****','#Office message','Please provide evidence before we change the middle initial.'],teal);
  return figures;
})();

// Set D • Original simulated interfaces and records for offline practice.
(function(){
 const ink='#143653',teal='#087263',sky='#eaf4fa',white='#ffffff',mint='#d4f0e6',gold='#ffd36c',rust='#903f28'
 const figures=globalThis.ls1EnglishFigures
 function add(n,height,title,paint){
  figures.set('LS1E-JHS-'+n,{width:320,height,description:descriptions[n],draw(g){
   const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
   const T=(text,x,y,z=15,b=false,c=ink)=>g.label(text,x,y,z,b,c)
   const F=(points,fill)=>g.path(points,{fill,closed:true})
   B(0,0,320,height,sky);B(0,0,320,34,ink);T(title,12,23,16,true,white)
   paint(B,T,F)
  }})
 }
 const descriptions={
  "138": "Pickup desk log. Average wait in minutes before and after the change. Reserved pickups went from 15 to 6 minutes. Walk-ins went from 12 to 18 minutes.",
  "143": "Campaign flyer. “90% back the route change!” Survey notes unavailable to flyer readers. Ten riders who signed a petition for the change were asked. Nine said yes.",
  "144": "Repair café notice. Saturday, 9 am to noon, Hall 2. Bring one torn garment and sign in at the door. Volunteers will demonstrate simple repairs.",
  "146": "Recorded book loans by day. Monday 24, Tuesday 36, Wednesday 28 and Thursday 32.",
  "147": "Workshop results graphic. Eighteen book symbols, one per learner, appear under “18 learners read faster!”",
  "152": "Survey of 25 library visitors. Fifteen chose longer hours and ten chose weekend activities. The draft graphic reads “Our town wants longer hours!” above two bars showing 15 and 10 without category labels.",
  "154": "Delivery slip. Order N-64. Delivered on 14 May. Notebooks ordered 12. Received 9."
}

 add(138,177,'Pickup desk • Average wait in minutes',(B,T)=>{
 const x=[9,145,230,311]
 ;[['Pickup type','Before','After'],['Reserved','15','6'],['Walk-in','12','18']].forEach((r,i)=>r.forEach((t,j)=>{
 B(x[j],46+i*40,x[j+1]-x[j]-2,38,i?white:teal)
 T(t,x[j]+10,71+i*40,15,!i,i?ink:white)
 }))
 })
 add(143,216,'Route change • Campaign flyer',(B,T)=>{
 B(10,44,300,69,gold);T('90%',24,91,37,true)
 T('back the',121,72,19,true);T('route change!',121,96,19,true)
 B(10,123,300,84);T('Survey notes left off the flyer',18,144,15,true,teal)
 T('All 10 riders surveyed had signed a',18,164,15)
 T('petition for the change. Nine of them',18,183,15)
 T('said yes in the survey.',18,202,15)
 })
 add(144,209,'Community noticeboard',(B,T,F)=>{
 B(10,44,300,155);B(10,44,6,155,gold)
 T('REPAIR CAFÉ',26,74,22,true,teal)
 B(224,55,68,24,ink);B(228,59,60,16,mint)
 for(let j=0;j<6;j++)B(231+10*j,66,6,2,ink)
 T('Saturday  /  9 am to noon  /  Hall 2',26,103,15,true)
 T('Bring one torn garment.',26,130,16)
 T('Sign in at the door.',26,151,16)
 T('Volunteers will show you simple repairs.',26,182,14)
 })
 add(146,235,'Books borrowed • Daily totals',(B,T)=>{
 B(9,44,302,181)
 for(let i=0;i<=4;i++){B(39,192-i*32,256,1,'#a8bdc8');T(String(i*10),16,197-i*32,13)}
 ;[24,36,28,32].forEach((v,j)=>{
 let x=50+j*64,h=v*3.2
 B(x,192-h,36,h,teal);T(String(v),x+9,185-h,15,true)
 T(['Mon','Tue','Wed','Thu'][j],x+2,214,14,true)
 })
 B(39,192,256,2,ink)
 })
 add(147,208,'Workshop results',(B,T)=>{
 B(10,45,300,151);T('18 learners read faster!',29,75,22,true)
 for(let i=0;i<18;i++){
 const x=28+i%9*30,y=91+Math.floor(i/9)*31
 B(x,y,19,24,teal);B(x+3,y+3,15,17);B(x+5,y+4,13,15,mint)
 B(x+7,y+7,9,2,teal)
 }
 T('Each book represents one learner.',28,176,15)
 })
 add(152,254,'Library survey • Notes and draft',(B,T)=>{
 B(10,43,300,78)
 T('Survey notes  /  25 library visitors',18,63,15,true)
 T('Longer hours',18,86);T('15',271,86,15,true)
 T('More weekend activities',18,109);T('10',271,109,15,true)
 B(10,130,300,114,mint)
 T('Draft: Our town wants longer hours!',17,153,16,true)
 B(38,169,210,23,teal);T('15',256,187,15,true)
 B(38,204,140,23,teal);T('10',186,222,15,true)
 })
 add(154,190,'Delivery slip • Order N-64',(B,T)=>{
 B(10,43,300,136);T('Delivery date',20,67);T('14 May',224,67,15,true)
 B(18,80,282,29,teal)
 ;['Item','Ordered','Received'].forEach((v,i)=>T(v,[25,124,214][i],100,14,true,white))
 T('Notebooks',25,135);T('12',144,135);T('9',236,135)
 B(18,149,282,1,ink);T('Checked at delivery',23,170,13)
 })
})();
