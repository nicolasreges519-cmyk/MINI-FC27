// Independent free-ball physics. Units follow the existing pitch.
export function stepBall(p,v,vertical,spin,dt,weather,shot){
 const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;
 for(let i=0;i<n;i++){
  if(shot&&Math.abs(spin)>.01){const a=spin*h*.35,x=v.x,z=v.z;v.x=x*Math.cos(a)-z*Math.sin(a);v.z=x*Math.sin(a)+z*Math.cos(a);spin*=Math.exp(-h*1.2);}
  v.x+=(weather.wind||0)*h*.012;
  const air=p.y>.371||vertical>0;
  const drag=air?.16:(shot?.24:1.25)*Math.max(.2,1-(weather.wetness||0)*.3+(weather.snow||0)*.25);
  p.x+=v.x*h;p.z+=v.z*h;
  if(air||vertical!==0){vertical-=9.81*h;p.y+=vertical*h;if(p.y<=.37){p.y=.37;vertical=vertical< -1.4?-vertical*.42:0;}}
  else p.y=.37;
  const damping=Math.exp(-drag*h);v.x*=damping;v.z*=damping;
 }
 return {vertical,spin};
}
