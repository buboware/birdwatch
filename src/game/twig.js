export const twig=`
 uniform vec4 occupants[16];
 vec3 woodFinish(vec3 p,vec3 N0,vec3 look,float shade,float fuzz){
   vec2 uv=vec2(p.z*1.38-p.x*.31+p.y*1.21,p.x*.78+p.y*.078);
   vec3 bark=texture2D(tbark,uv).rgb;
   vec3 lichens=mossPatch(tmoss,uv*1.58);
   vec3 detail=texture2D(tnormalBark,uv).rgb*2.-1.;
   float breakUp=texture(density3,p*.451).r;
   float freckle=texture(density3,p*2.57).r;
   vec3 n=normalize(N0+vec3(detail.y,detail.x*.73,detail.x*.6)*.536);
   float patchiness=breakUp*.71+freckle*.29+n.y*.242;
   float velour=smoothstep(.58,.88,patchiness)+fuzz*.196;
   vec3 knots=texture2D(tbark,uv*2.435+vec2(.391,.0451)).rgb;
   bark=mix(bark,knots,.29)*(.595+.388*breakUp);
   vec3 c=mix(bark*vec3(.779,.709,.654),lichens*vec3(.533,.616,.433),sat(velour));
   float sunlit=sunMask(p,1.);
   float bounce=max(.0,dot(n,normalize(vec3(-.66,.49,.54))));
   float silver=pow(sat(dot(reflect(-sun,n),look)),31.);
   vec3 indirect=skylight*(.57+.24*n.y)+fill*vec3(.62,.54,.32);
   vec3 direct=sunlight*sunLux*(sunlit*(.13+sat(dot(n,sun)))*1.19+.638*bounce+.068);
   vec3 color=c*c*(indirect+direct)*(.81+.52*freckle);
   color*=mix(.39,1.,shade);
   color+=vec3(.253,.286,.184)*.016;
   color+=sunlight*sunlit*sunLux*silver*.106;
   float cover=0.;
   for(int i=0;i<16;i++){
     vec4 b=occupants[i];if(b.w<.001)continue;
     vec3 o=p-b.xyz;
     cover=max(cover,1.-smoothstep(.081,1.,dot(o,o)/(b.w*b.w)));
   }
   return film(color*(1.-.582*cover));
 }
`;
