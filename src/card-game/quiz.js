// แตกโจทย์ทุกข้อด้วยโค้ดจริงใน game.js: osascript -l JavaScript quiz.js <โฟลเดอร์ bio-cards> -> [[รหัส, การ์ด, ชื่อ, ชนิด, โจทย์, ตัวเลือก (ข้อแรกถูก), เฉลย], …]
ObjC.import('Foundation');
function run([R]){
  const rd=f=>ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(R+'/card-game/'+f,$.NSUTF8StringEncoding,null)),S={},out=[],CARDS={},BYQ={},
    g=rd('game.js'),code=g.slice(g.indexOf("const VT=['กลไก'"),g.indexOf('/* เลือกคำถาม: ข้อที่ค้าง'));
  for(const s of['drug','ap','orchem','biochem'])S[s]=JSON.parse(rd(s+'.json'));
  const V=JSON.parse(rd('var.json')),N=[...S.ap,...S.orchem,...S.biochem];
  new Function('CARDS','BYQ',code+';return setV')(CARDS,BYQ)(V,S.drug,N);
  for(const s in S)for(const c of S[s]){for(const q of c.q)out.push([q[0],c.i,c.n,'main-'+s,q[2],q[3],q[4],q[1]]);
    c.vs.forEach((i,n)=>{const v=CARDS[i];v.q.forEach((q,k)=>out.push([q[0],i,v.n,'v'+V.v[c.i][n][6][k][0]+'-'+s,q[2],q[3],q[4],q[1]]))})}
  return JSON.stringify(out)}
