// Shore plants bend towards their bank before they meet a wader's
// breast. The signed fourth component tracks bank side and load.
// Use the same world positions for the lens, the reflection and play.
export const shoreBend=`
uniform vec4 waders[2];
void partLeaves(inout vec3 p,float flex){
   if(flex<=.0)return;
   for(int i=0;i<2;i++){
      vec4 w=waders[i];
      vec3 a=p-w.xyz;
      if(abs(w.w)<.001||a.y<.018||a.y>.586||abs(a.x)>.49||abs(a.z)>.49)continue;
      float side=sign(w.w);
      float lift=smoothstep(.019,.14,a.y)*(1.-smoothstep(.367,.582,a.y));
      float load=abs(w.w)*lift*flex;
      float edge=dot(a.xz,a.xz);
      float part=(1.-smoothstep(.004,.187,edge))*load;
      p.x+=side*.224*part;
      p.z+=a.z*.55*part;
      p.y-=min(.114,.744*a.y)*part;
   }
}
`;
