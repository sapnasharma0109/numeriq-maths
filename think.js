'use strict';
// Original, curriculum-informed contextual tasks. Every available subtopic has
// an explicit context. Higher difficulty bands introduce inverse steps,
// additional constraints, comparisons and multi-stage reasoning.
function thinkQuestion(y,l,g,s,r=Math.random,i=0){
 const n=(a,b)=>a+Math.floor(r()*(b-a+1)), t=Math.ceil(l/2), early=y<=2;
 const a=n(2,early?Math.min(5,2+t):Math.min(100,4+y*l)), b=n(2,early?Math.min(5,2+t):Math.min(40,3+y*l)),
 k=n(2,Math.min(y<=3?5:12,2+l)), x=n(2,Math.min(y<=3?6:24,3+l*2)), c=n(1,early?2:2+t), total=a+b;
 const choose=(arr)=>arr[(i+n(0,arr.length-1))%arr.length];
 const child=choose(['Mia','Noah','Ava','Leo','Zara','Ravi']);
 const place=choose(['school fair','library','community garden','sports carnival','school camp','art exhibition']);
 const q=(p,v,e='')=>Q(p,v,e);
 const story=(p,v,e)=>q(p,v,e);
 let p,v,base,den,part;
 // Alternative application and reverse-reasoning contexts, interleaved within focused sets.
 if(y>=8&&t>=3){
  if(g==='Percentages'&&s==='Discounts'&&i%2){
   const original=20*x,rate=5*n(1,8),sale=original*(100-rate)/100;
   return q('At a sports store, a pair of shoes is advertised for $'+sale+' after a '+rate+'% discount. '+(t>=5?'A customer also uses a $'+c+' voucher at checkout. The advertised price excludes the voucher. ':'')+'Determine the original price in dollars.',original);
  }
  if(g==='Percentages'&&s==='Percentage increase'&&i%2){
   const rate=5*n(1,8),original=20*x,newCount=original*(100+rate)/100;
   return q('The number of bookings for a school production increased by '+rate+'% to '+newCount+'. Determine the number of bookings before the increase.',original);
  }
  if(g==='Algebra'&&s==='Linear equations'&&i%2){
   return q('A charity sells '+k+' identical mystery bags and receives an additional donation of $'+a+'. After paying an expense of $'+c+', it has $'+(k*x+a-c)+'. Determine the selling price of one mystery bag in dollars.',x);
  }
  if(g==='Measurement'&&s==='Time'&&i%2){
   const minutes=x*60+5*c;
   return q('A rehearsal begins at 9:00 am and lasts '+minutes+' minutes. A '+(5*c)+'-minute break is included. Determine the duration of active rehearsal in hours.',x);
  }
  if(g==='Statistics'&&s==='Mean'&&i%2){
   const mean=a+2*k, scores=[a,a+2*k,a+3*k];const target=mean*4;
   return q('An athlete wants an average score of '+mean+' points over four rounds. The first three scores are '+scores.join(', ')+'. Determine the required fourth score.',target-scores.reduce((sum,v)=>sum+v,0));
  }
  if(g==='Probability'&&s==='Simple probability'&&i%2){
   return q('A prize wheel has '+(k+x)+' equal sectors, of which '+x+' are winning sectors. The organisers replace '+Math.min(c,x)+' winning sectors with non-winning sectors. Determine the probability of winning after the change, as an exact fraction or decimal.',(x-Math.min(c,x))+'/'+(k+x));
  }
  if(g==='Perimeter'&&i%2){
   return q('A rectangular playground requires '+2*(k+x)+' metres of fencing. Its width is '+k+' m. Determine its length in metres.',x);
  }
  if(g==='Area'&&s==='Rectangles'&&i%2){
   return q('A rectangular solar panel array has an area of '+k*x+' m² and width '+k+' m. The array is extended by '+c+' m along its length. Determine its new length in metres.',x+c);
  }
  if(g==='Pythagoras'&&s==='Hypotenuse'&&i%2){
   return q('A rescue team travels '+3*k+' km east, then '+4*k+' km north. Calculate the straight-line distance back to its starting point in kilometres.',5*k);
  }
  if(g==='Volume'&&s==='Rectangular prisms'&&i%2){
   return q('An aquarium holds '+k*x*b+' cm³ of water when completely full. Its rectangular base is '+k+' cm by '+x+' cm. Calculate the height of water when the aquarium is half full, in centimetres.',b/2);
  }
 }
 switch(g){
 case 'Number':
  if(['Counting','Picture counting'].includes(s)){
   let left=n(1,Math.min(5,2+t)),right=n(1,Math.max(1,Math.min(5-left,t)));
   if(t===1||y===0&&t===2)return visual(child+' collects these shells at the beach. Count the shells collected.',left,'Count each shell once.',dots(left));
   if(t<=3)return q(child+' has '+left+' shells and finds '+right+' more. Determine the total number of shells.',left+right);
   return q(child+' puts '+left+' shells in a box. There are '+(left+right)+' shells altogether after a friend adds some. Determine how many shells the friend adds.',right);
  }
  if(s==='Comparing'){
   const more=a+c,goal=more+n(1,early?3:5);return t<=2?q('Two children collect '+a+' and '+more+' stickers. Determine the larger number of stickers.',more):t<=4?q('One basket contains '+a+' apples. The other contains '+more+'. Determine how many more apples the second basket contains.',c):q(child+' needs '+goal+' stickers for a prize. The larger of two collections contains '+more+' stickers. Determine how many additional stickers are needed.',goal-more);
  }
  if(s==='Before and after')return t<=2?q('Ticket number '+a+' is called at the '+place+'. Determine the ticket number called '+(i%2?'immediately before':'next')+'.',a+(i%2?-1:1)):q('Tickets are numbered consecutively. '+child+' has ticket '+(a+c)+'. Determine the ticket number '+c+' places earlier.',a);
  if(s==='Missing number line')return t<=2?q('A route has markers every '+k+' metres. The first marker is at '+a+' m and the next is at '+(a+k)+' m. Determine the distance marked on the third marker.',a+2*k):q('Three equally spaced markers are placed along a path. The first is at '+a+' m and the third is at '+(a+2*k)+' m. Determine the position of the middle marker in metres.',a+k);
  if(s==='Place value'){let num=100*k+10*(x%10)+c%10;return t<=2?q('A library labels a box '+num+'. Determine the value of the tens digit in this label.',Math.floor(num/10)%10*10):q('A school records '+num+' visitors. The number is increased by '+(t*10)+'. Determine the value of the tens digit in the new total.',Math.floor((num+t*10)/10)%10*10)}
  if(s==='Rounding'){let num=100*k+10*x+c;let unit=t<=2?10:100;return q('The organisers count '+num+' visitors'+(t>=4?' on Friday and '+a+' on Saturday':'')+'. Estimate the '+(t>=4?'combined ':'')+'attendance by rounding '+(t>=4?'the total':'the count')+' to the nearest '+unit+'.',Math.round((num+(t>=4?a:0))/unit)*unit)}
  if(s==='Factors and multiples')return t<=2?q('A bakery packs rolls into bags of '+k+'. Determine the number of rolls in '+x+' full bags.',k*x):q('A bakery has '+(k*x+c)+' rolls and sells only full bags of '+k+' rolls. Determine the number of rolls needed for '+(Math.floor((k*x+c)/k)+1)+' full bags.',k*(Math.floor((k*x+c)/k)+1));
  if(s==='Rational or irrational'){let m=x*x+(i%2?1:0);return q('A square garden has an area of '+m+' m². Its side length is expressed exactly as √'+m+' metres. Determine whether the side length is rational. Enter 1 if rational or 0 if irrational.',i%2?0:1)}
  if(s==='Scientific notation'){let exp=2+t, coeff=n(2,9), val=coeff*10**exp;return t<=2?q('A research team estimates that a lake contains '+coeff+' × 10^'+exp+' microorganisms per litre. Express the estimate as an ordinary whole number.',val):q('A laboratory stores '+k+' identical samples. Each initially contains '+coeff+' × 10^'+exp+' cells. '+(t>=4?'Half of all the cells are removed. ':'')+'Determine the '+(t>=4?'remaining':'combined')+' number of cells as an ordinary whole number.',val*k/(t>=4?2:1))}
  break;
 case 'Addition':case 'Subtraction':case 'Multiplication':case 'Division':case 'Word Problems':{
  let m=early?Math.min(5,a):a, z=early?Math.min(4,b):b, miss=s==='Missing number';
  if(g==='Addition')return miss||t>=4?q('At the '+place+', '+child+' records '+m+' tickets before lunch. After lunch, the total is '+(m+z+c)+'. '+c+' of the additional tickets were bought by teachers. Determine how many additional tickets were bought by others.',z):q(child+' collects '+m+' cards on Monday and '+z+' on Tuesday. '+(t>=3?'A friend contributes '+c+' more. ':'')+'Calculate the total number of cards.',m+z+(t>=3?c:0));
  if(g==='Subtraction')return miss||t>=4?q('The art room had some pencils. '+m+' were used in one class'+(t>=4?' and '+c+' more in another':'')+'. '+z+' remain. Determine the original number of pencils.',m+z+(t>=4?c:0)):q('A basket contains '+(m+z+c)+' apples. '+m+' apples are distributed'+(t>=3?' and '+c+' are set aside':'')+'. Calculate the number remaining.',z+(t>=3?0:c));
  if(g==='Multiplication'||g==='Word Problems'){
   if(miss||t>=4)return q('At the '+place+', '+k+' identical boxes contain '+(k*x)+' badges altogether. '+(t>=4?c+' more badges are then placed in each box. Determine the new number in each box.':'Determine the number in each box.'),x+(t>=4?c:0));
   return q('A hall contains '+k+' rows of '+x+' seats. '+(t>=3?'There are also '+c+' spare seats in the foyer. ':'')+'Calculate the total number of seats.',k*x+(t>=3?c:0));
  }
  if(s==='Remainders'){let rem=n(1,k-1);return q('A volunteer has '+(k*x+rem)+' seedlings to pack into trays of '+k+'. Only full trays can be sold.'+(t>=3?' The remaining seedlings will be planted at school.':'')+' Determine the number of seedlings left unpacked.',rem)}
  if(miss||t>=4)return q('Each group receives '+x+' craft items. '+(t>=4?c+' additional items are reserved for the teacher. ':'')+'There are '+(k*x+(t>=4?c:0))+' items altogether. Determine the number of groups.',k);
  return q('A teacher shares '+(k*x+(t>=3?k*c:0))+' pencils among '+k+' groups. '+(t>=3?'Each group returns '+c+' pencils for the next class. ':'')+'Calculate how many pencils each group '+(t>=3?'keeps':'receives')+'.',x);
 }
 case 'Integers':{
  let A=a+c,B=b+c;
  if(s==='Addition')return q('At dawn the temperature is −'+A+'°C. It rises by '+B+'°C'+(t>=3?' and later falls by '+c+'°C':'')+'. Calculate the final temperature in degrees Celsius.',-A+B-(t>=3?c:0));
  if(s==='Subtraction')return q('A submarine is at −'+A+' m relative to sea level. It descends to −'+(A+B)+' m'+(t>=4?', then rises '+c+' m':'')+'. Determine its net change in position (metres, signed).',-B+(t>=4?c:0));
  if(s==='Multiplication')return q('A business records a loss of $'+A+' each day for '+k+' days'+(t>=3?', followed by a gain of $'+B:'')+'. Determine the overall change in its balance in dollars, using a signed number.',-A*k+(t>=3?B:0));
  return q('A freezer changes temperature by −'+(k*x)+'°C over '+k+' equal time intervals'+(t>=3?', after which it is held steady':'')+'. Determine the signed change per interval in degrees Celsius.',-x);
 }
 case 'Fractions':{
  den=y<=3?choose([2,4]):k;part=n(1,den-1);
  if(s==='Shaded fractions'||s==='Fractions of quantities'){
   const N=den*x, left=(den-part)*x, used=Math.min(c,left);
   if(s==='Shaded fractions'){const remaining=t>=4?den-part:part;return visual('A garden plan is divided into '+den+' equal sections. The shaded sections represent vegetables. Determine the fraction '+(t>=4?'not planted with vegetables':'planted with vegetables')+'. Give a fraction.',remaining+'/'+den,'',bar(den,part));}
   if(t<=2)return q('A tray holds '+N+' pieces of fruit. '+part+'/'+den+' are oranges. Calculate the number of oranges.',part*x);
   return q('A tray holds '+N+' pieces of fruit. '+part+'/'+den+' are oranges and the remainder are apples.'+(t>=4?' '+used+' apples are eaten.':'')+' Calculate the number of apples '+(t>=4?'remaining':'on the tray')+'.',left-(t>=4?used:0));
  }
  if(s==='Equivalent fractions')return q('A recipe requires '+part+'/'+den+' of a cup. The measuring cup is marked in '+(den*x)+' equal parts. Determine how many of these parts are required.',part*x);
  if(s==='Simplifying')return q('A class plants '+(part*x)+' native seedlings out of '+(den*x)+' seedlings altogether. Express the fraction of native seedlings in simplest form.',part+'/'+den);
  if(s==='Addition'||s==='Subtraction'){let d=t<=2?den:den+1,N=t<=2?den:den*d;let aa=part*d,bb=den;let num=t<=2?part+1:aa+bb;if(s==='Subtraction'){num=t<=2?den-part:N-aa;return q('A water tank is full. A gardener uses '+(t<=2?part+'/'+den:aa+'/'+N)+' of its capacity. '+(t>=4?'Another '+1+'/'+N+' of its capacity is used later. ':'')+'Determine the fraction of capacity left.',(num-(t>=4?1:0))+'/'+N)}
   return q('A cook uses '+part+'/'+den+' kg of flour and '+1+'/'+d+' kg of oats. Calculate the combined mass in kilograms as a fraction.',num+'/'+N)}
  if(s==='Multiplication')return q('A community garden uses '+part+'/'+den+' of its area for vegetables. '+1+'/'+x+' of the vegetable area is planted with beans. Determine the fraction of the whole garden used for beans.',part+'/'+(den*x));
  if(s==='Division')return q('A baker has '+x+'/'+den+' kg of flour. Each batch requires '+part+'/'+den+' kg. Determine the number of batches the flour represents, allowing a fractional part of a batch.',x+'/'+part);
  break;
 }
 case 'Decimals':{
  let A=a/10,B=b/10,C=c/10;
  if(s==='Addition')return q('A hiker walks '+A.toFixed(1)+' km in the morning and '+B.toFixed(1)+' km after lunch.'+(t>=3?' The final stretch is '+C.toFixed(1)+' km.':'')+' Calculate the total distance in kilometres.',(a+b+(t>=3?c:0))/10);
  if(s==='Subtraction')return q('A tank contains '+((a+b+c)/10).toFixed(1)+' L. '+A.toFixed(1)+' L is used'+(t>=3?' and '+C.toFixed(1)+' L is lost through a leak':'')+'. Calculate the volume remaining in litres.',(b+(t>=3?0:c))/10);
  if(s==='Multiplication')return q('A rectangular mat measures '+A.toFixed(1)+' m by '+B.toFixed(1)+' m. '+(t>=3?'Calculate the total area of '+k+' identical mats in square metres.':'Calculate its area in square metres.'),(a*b*(t>=3?k:1))/100);
  return q('A '+(k*x/10).toFixed(1)+' kg bag of rice is distributed equally among '+k+' families. Determine the mass received by each family in kilograms.',x/10);
 }
 case 'Percentages':{
  let rate=5*n(1,8),price=20*x,discount=price*rate/100;
  if(s==='Conversions')return q('A survey reports that '+rate+'% of respondents travel by bicycle. Determine this proportion as a decimal.',rate/100);
  if(s==='Percentage of a quantity')return q('The school orders '+price+' plants. '+rate+'% are native species.'+(t>=4?' '+c+' more native plants are then donated.':'')+' Determine the number of native plants.',discount+(t>=4?c:0));
  if(s==='Discounts')return q('A backpack costs $'+price+'. During a sale its price is reduced by '+rate+'%.'+(t>=3?' Delivery costs $'+c+'.':'')+' Calculate the total amount paid in dollars.',price-discount+(t>=3?c:0));
  return q('A club has '+price+' members. Membership increases by '+rate+'%'+(t>=4?' and subsequently by '+rate+'% of the new total':'')+'. Calculate the '+(t>=4?'final membership estimate, rounded to the nearest whole number':'new number of members')+'.',Math.round(price*(1+rate/100)**(t>=4?2:1)));
 }
 case 'Ratio and Rates':
  if(s==='Sharing'){let A=k,B=x,N=(A+B)*a;return q('A grant of $'+N+' is shared between two clubs in the ratio '+A+':'+B+'. '+(t>=4?'The first club spends $'+Math.min(c,A*a)+' on supplies. Determine its remaining money in dollars.':'Determine the amount received by the first club in dollars.'),A*a-(t>=4?Math.min(c,A*a):0))}
  return q('A shop sells '+k+' notebooks for $'+k*x+'. '+(t>=3?'Determine the cost of '+(k+c)+' notebooks at the same rate, in dollars.':'Calculate the cost of one notebook in dollars.'),x*(t>=3?k+c:1));
 case 'Financial Maths':
  if(s==='Money and change')return q(child+' has $'+(a+b+c)+'. A book costs $'+a+' and '+(t>=3?'lunch costs $'+b+'.':'a friend offers to pay for lunch.')+' Determine the amount of money remaining in dollars.',b+c-(t>=3?b:0));
  if(s==='Simple interest')return q('A savings account contains $'+(100*a)+' and earns simple interest at '+k+'% per annum for '+t+' years. '+(t>=3?'Calculate the final balance in dollars.':'Calculate the interest earned in dollars.'),a*k*t+(t>=3?100*a:0));
  return q('A savings account contains $'+(100*a)+'. Interest of '+k+'% is compounded annually for '+(t+1)+' years. '+(t>=4?'A withdrawal of $'+b+' is made at the end. ':'')+'Calculate the final balance in dollars, rounded to two decimal places.',Number((100*a*(1+k/100)**(t+1)-(t>=4?b:0)).toFixed(2)));
 case 'Algebra':
  if(s==='Substitution')return q('A taxi company charges $'+a+' plus $'+k+' per kilometre. A trip is '+x+' km long. '+(t>=3?'A booking fee of $'+c+' also applies. ':'')+'Evaluate the total fare in dollars.',a+k*x+(t>=3?c:0));
  if(s==='Expanding: coefficient')return q('The '+place+' has '+k+' identical stalls. Each sells '+x+' items per hour and has '+b+' items sold in advance. After h hours, total sales are represented by '+k+'('+x+'h + '+b+'). Expand the expression and determine the coefficient of h.',k*x);
  if(s==='Factorising: common factor')return q('A club orders '+k*x+' pencils and '+k*(x+1)+' erasers. Identical prize packs must contain the same quantities, with no items left over. Determine the greatest possible number of packs.',k);
  if(s==='Simultaneous equations'){let P=x,Q=k, total=a*P+b*Q, count=P+Q;return q('A cinema sells '+count+' tickets. Adult tickets cost $'+(a+b)+' and child tickets cost $'+b+'. Total revenue is $'+((a+b)*P+b*Q)+'. Determine the number of adult tickets.',P)}
  if(s==='Variables on both sides')return q('Two suppliers quote for the same number of books. Supplier A charges $'+(k+1)+' per book plus $'+b+' delivery. Supplier B charges $'+k+' per book plus $'+(b+x)+' delivery. Determine the number of books for which their costs are equal.',x);
  if(s==='Three-operation equations')return q('A group buys '+k+' identical activity packs. Each pack contains the same unknown number of badges and '+b+' stickers. After '+c+' items are removed, '+(k*(x+b)-c)+' items remain. Determine the number of badges in one pack.',x);
  return t<=2?q('A ticket costs $'+k+'. A family spends $'+k*x+' on tickets. Determine how many tickets are purchased.',x):q('A club charges a joining fee of $'+b+' and $'+k+' per session.'+(t>=4?' A voucher reduces the bill by $'+c+'.':'')+' A member pays $'+(k*x+b-(t>=4?c:0))+'. Determine the number of sessions attended.',x);
 case 'Patterns':
  if(s==='Repeating shapes'){const patterns=[['circle','square'],['circle','circle','square'],['square','circle','square','square']];const pat=patterns[Math.min(2,Math.floor((t-1)/2))],len=Math.min(7,t+2);return q(child+' decorates a strip using a repeating pattern: '+pat.join(', ')+'. The first '+len+' shapes have been drawn. Determine the next shape. Enter 1 for a circle or 2 for a square.',pat[len%pat.length]==='circle'?1:2)}
  if(s==='Nth term')return t<=2?q('The first row of a hall has '+(k+b)+' chairs. Each successive row has '+k+' additional chairs. Determine the number in row '+x+'.',k*x+b):q('Rows of chairs follow the rule '+k+'n + '+b+', where n is the row number. A row has '+(k*x+b)+' chairs. Determine its row number.',x);
  return t<=2?q('A gardener plants '+a+' seedlings in the first row, '+(a+k)+' in the second and '+(a+2*k)+' in the third. The pattern continues. Determine the number in the fourth row.',a+3*k):q('A row of tiles begins with '+a+' tiles. Every subsequent row contains '+k+' more tiles than the preceding row. Determine the number of tiles in row '+(x+2)+'.',a+(x+1)*k);
 case 'Indices and Surds':
  if(s==='Powers')return q('A square display contains '+k+' rows of '+k+' lights. '+(t>=3?'There are '+x+' identical displays. Determine the combined number of lights.':'Calculate the number of lights in the display.'),k*k*(t>=3?x:1));
  return q('A square courtyard covers '+(x*x)+' m². '+(t>=3?'A border '+c+' m wide is added along every edge. Determine the new outside side length in metres.':'Determine its side length in metres.'),x+(t>=3?2*c:0));
 case 'Linear Relationships':
  if(s==='Gradient')return q('A road rises '+k*x+' m for every '+x+' m of horizontal distance. '+(t>=3?'Another road rises at a gradient of '+(k+c)+'. Determine the difference between the gradients.':'Calculate the gradient of the road.'),t>=3?c:k);
  if(s==='Intercepts')return q('A water tank contains '+b+' litres before a pump begins adding '+k+' litres per minute. Its volume is modelled by V = '+k+'t + '+b+'. Determine the V-intercept of this relationship.',b);
  return q('On a map, two emergency stations are located at ('+a+', '+k+') and ('+(a+2*x)+', '+(k+2*c)+'). A new station is to be built exactly halfway between them. Determine its x-coordinate.',a+x);
 case 'Quadratics':
  if(s==='Two roots: negative root')return q('A model uses x² = '+x*x+' to describe horizontal positions relative to a centre point. The western position has a negative x-coordinate. Determine this coordinate.',-x);
  return q('A square courtyard has an area of '+x*x+' m². Its side length is a positive solution of x² = '+x*x+'. '+(t>=4?'A second courtyard has sides '+c+' m longer. Determine the side length of the second courtyard.':'Determine the side length.')+' Give the answer in metres.',x+(t>=4?c:0));
 case 'Geometry':
  if(['Shape properties','Identify polygon sides'].includes(s)){const [name,sides]=choose([['triangle',3],['square',4],['pentagon',5],['hexagon',6]]);return t<=2?q(child+' chooses a '+name+' tile for an artwork. Determine the number of sides it has.',sides):q('An artwork uses '+(early?2:k)+' separate '+name+' tiles. Determine the total number of sides when no tiles share an edge.',sides*(early?2:k))}
  if(s==='Angles on a line'){let ang=20+a%100;return q('Two adjacent angles lie on a straight path. One measures '+ang+'°.'+(t>=4?' A third ray divides the remaining angle into two equal parts.':'')+' Calculate '+(t>=4?'one of the equal angles':'the other angle')+' in degrees.',(180-ang)/(t>=4?2:1))}
  let A=30+a%40,B=30+b%40;return q('A designer draws a triangular support with interior angles of '+A+'° and '+B+'°. '+(t>=4?'An external angle is formed by extending the side at the third vertex. Calculate this exterior angle.':'Calculate the third interior angle.')+' Give the answer in degrees.',t>=4?A+B:180-A-B);
 case 'Measurement':
  if(s==='Analogue clocks'){let h=n(1,9),dur=Math.min(3,t);return q('The library opens at '+h+':00 am. '+child+' returns '+dur+' hour'+(dur===1?'':'s')+' later. Determine the hour shown on the clock. Enter the hour from 1 to 12.',(h+dur-1)%12+1)}
  if(s==='Time')return q('A swimming carnival lasts '+x+' hours'+(t>=3?' and '+(5*c)+' minutes':'')+'. Calculate its duration in minutes.',60*x+(t>=3?5*c:0));
  {let unit=s==='Length conversions'?'metres':s==='Mass conversions'?'kilograms':'litres',small=s==='Length conversions'?'centimetres':s==='Mass conversions'?'grams':'millilitres',factor=s==='Length conversions'?100:1000;return q('For the '+place+', a supplier provides '+x+' '+unit+' of '+(unit==='metres'?'ribbon':unit==='kilograms'?'rice':'juice')+'. '+(t>=3?c+' '+unit+' more are supplied. ':'')+'Express the '+(t>=3?'combined ':'')+'quantity in '+small+'.',(x+(t>=3?c:0))*factor)}
 case 'Perimeter':return q('A rectangular garden measures '+(x+k)+' m by '+k+' m. '+(t>=3?'A '+c+' m gate replaces part of the fence. ':'')+'Calculate the length of fencing required in metres.',2*(x+2*k)-(t>=3?c:0));
 case 'Area':
  if(s==='Circles')return q('A circular pond has a radius of '+k+' m. '+(t>=3?'A circular border increases its outside radius by '+c+' m. Calculate the area of the border.':'Calculate the area of the pond.')+' Use π = 3.14 and give the answer in square metres to two decimal places.',Number((3.14*(t>=3?(k+c)**2-k*k:k*k)).toFixed(2)));
  if(s==='Triangles')return q('A triangular sail has a base of '+2*k+' m and perpendicular height '+x+' m. '+(t>=3?'Calculate the combined area of '+c+' identical sails.':'Calculate the area of the sail.')+' Give the answer in square metres.',k*x*(t>=3?c:1));
  return q('A rectangular stage measures '+(x+k)+' m by '+k+' m.'+(t>=3?' A section '+x+' m by 1 m is reserved for equipment.':'')+' Calculate the '+(t>=3?'remaining usable':'total')+' area in square metres.',(x+k)*k-(t>=3?x:0));
 case 'Volume':
  if(s==='Cylinders')return q('A cylindrical water container has radius '+k+' cm and height '+x+' cm. '+(t>=3?'It is filled to half its capacity. Calculate the volume of water.':'Calculate its capacity.')+' Use π = 3.14 and give the volume in cubic centimetres to two decimal places.',Number((3.14*k*k*x/(t>=3?2:1)).toFixed(2)));
  return q('A rectangular storage box measures '+k+' cm by '+x+' cm by '+b+' cm. '+(t>=3?'Calculate the combined capacity of '+c+' identical boxes.':'Calculate its volume.')+' Give the answer in cubic centimetres.',k*x*b*(t>=3?c:1));
 case 'Surface Area':return q('A cubic gift box has edges of '+k+' cm. '+(t>=3?'The top face is left unpainted. Calculate the area of the five painted faces.':'Calculate its total surface area.')+' Give the answer in square centimetres.',(t>=3?5:6)*k*k);
 case 'Pythagoras':
  if(s==='Missing leg'||s==='Diagram missing side'&&i%2===0)return q('A '+5*k+' m ladder rests against a vertical wall. The foot of the ladder is '+3*k+' m from the wall. '+(t>=3?'A shelf is '+c+' m below the point reached by the ladder. Determine the height of the shelf.':'Calculate the height reached by the ladder.')+' Give the answer in metres.',4*k-(t>=3?c:0));
  return q('A rectangular field is '+3*k+' m long and '+4*k+' m wide. '+(t>=3?'A runner crosses diagonally and returns along the two edges. Calculate the total distance travelled.':'Calculate its diagonal length.')+' Give the answer in metres.',(t>=3?12:5)*k);
 case 'Trigonometry':{
  let angle=choose([30,35,40,45,50,55,60]),rad=angle*Math.PI/180,ratio=s==='Sine ratio'?Math.sin(rad):s==='Cosine ratio'?Math.cos(rad):Math.tan(rad),len=5*x;
  if(t<=2){let opp=a,adj=b,hyp=Math.hypot(a,b);return q('A right-angled ramp rises '+opp+' m over a horizontal distance of '+adj+' m. Its sloping length is √'+(a*a+b*b)+' m. Determine '+(s==='Sine ratio'?'sin':s==='Cosine ratio'?'cos':'tan')+' θ, where θ is the angle with the horizontal. Round to three decimal places.',Number((s==='Sine ratio'?opp/hyp:s==='Cosine ratio'?adj/hyp:opp/adj).toFixed(3)))}
  return q('A surveyor measures an angle of elevation of '+angle+'° to the top of a tower. '+(s==='Sine ratio'?'The line of sight is '+len+' m long. Calculate the vertical height above the surveyor.':s==='Cosine ratio'?'The line of sight is '+len+' m long. Calculate the horizontal distance.':'The surveyor stands '+len+' m from the base. Calculate the vertical height above the surveyor.')+' '+(t>=4&&s!=='Cosine ratio'?'The eye height is '+c+' m; include it in the height of the tower. ':'')+'Give the answer in metres to two decimal places.',Number((len*ratio+(t>=4&&s!=='Cosine ratio'?c:0)).toFixed(2)));
 }
 case 'Statistics':
  if(s==='Picture graph'||s==='Bar graph totals'){let A=early?n(1,4):a,B=early?n(1,4):b;return t<=2?q('A class votes for two activities. '+A+' students choose drawing and '+B+' choose gardening. Determine how many students voted.',A+B):q('A class records '+A+' votes for drawing and '+B+' votes for gardening. '+(t>=4?'Another '+c+' students vote for gardening. ':'')+'Determine the difference between the two vote totals.',Math.abs(A-B-(t>=4?c:0)))}
  if(s==='Mean'){let d=a+k;return t<=2?q('A team scores '+a+', '+d+' and '+(a+2*k)+' points in three games. Calculate its mean score.',d):q('A team needs a mean of '+d+' points over four games. Its first three scores are '+a+', '+d+' and '+(a+2*k)+'. Determine the score required in the fourth game.',d)}
  if(s==='Median')return q('A group records these delivery times in minutes: '+(a+2*k)+', '+a+', '+(a+4*k)+', '+(a+k)+', '+(a+3*k)+'. '+(t>=4?'The largest value is removed. Calculate the new median.':'Calculate the median time.'),a+(t>=4?1.5:2)*k);
  if(s==='Mode')return q('A shop records these shoe sizes: '+a+', '+(a+k)+', '+a+', '+(a+2*k)+', '+(a+k)+', '+a+'. '+(t>=4?'Two more customers purchase size '+(a+k)+'. Determine the new mode.':'Determine the modal shoe size.'),t>=4?a+k:a);
  return q('Temperature readings over three days are '+a+'°C, '+(a+k)+'°C and '+(a+2*k)+'°C.'+(t>=3?' A fourth reading is '+(a+3*k)+'°C.':'')+' Calculate the range in degrees Celsius.',k*(t>=3?3:2));
 case 'Probability':
  if(s==='Two independent events')return q('A game uses two independent fair spinners. Each has '+k+' equal sectors and exactly one winning sector. '+(t>=3?'Determine the probability of winning on at least one spinner.':'Determine the probability of winning on both spinners.')+' Give an exact fraction or decimal.',t>=3?(2*k-1)+'/'+(k*k):'1/'+(k*k));
  if(s==='Complementary events')return q('A bag contains '+x+' blue counters and '+k+' yellow counters. One counter is selected at random.'+(t>=3?' Before selection, '+c+' yellow counters are added.':'')+' Determine the probability of not selecting blue. Give an exact fraction or decimal.',(k+(t>=3?c:0))+'/'+(x+k+(t>=3?c:0)));
  return q('At the '+place+', '+x+' of '+(x+k)+' raffle tickets win a prize.'+(t>=3?' '+c+' additional non-winning tickets are added.':'')+' If one ticket is selected at random, determine the probability of winning. Give an exact fraction or decimal.',x+'/'+(x+k+(t>=3?c:0)));
 }
 throw new Error('Unmapped ThinkIQ subtopic: '+g+' / '+s);
}
function thinkSet(y,l,g,s,r=Math.random){
 const out=[],seen=new Set();
 for(let i=0;i<4;i++){
  let q;
  for(let tries=0;tries<40;tries++){
   const gs=g==='Mixed'?available(y):[g], group=gs[Math.floor(r()*gs.length)];
   const ss=skills(y,group),skill=ss.find(z=>z.name===s)||ss[Math.floor(r()*ss.length)];
   q=thinkQuestion(y,l,group,skill.name,r,i);
   if(!seen.has(q.p))break;
  }
  seen.add(q.p);out.push(q);
 }
 return out;
}
