// Reflection and absorption are computed in world space. Sky openings
// move across the cornea when either the head or the camera turns.
export const cornea=`
vec3 forestLight(vec3 R,vec3 V,vec3 key,float fresnel,float openSky){
  float altitude=R.y+(valueN(R.xz*6.2+R.y*1.74)-.55)*.38;
  float cloud=smoothstep(-.093,.71,altitude);
  float fine=1.-smoothstep(.018,.136,length(fwidth(R)));
  float tree=valueN(R.zx*9.71+R.y*5.37)+.31*valueN(R.xy*24.7+R.z*16.);
  float opening=mix(.63,smoothstep(.38,.86,tree),fine);
  vec3 sky=mix(horizon,mix(skylight,zenith,.24),smoothstep(-.093,.989,R.y));
  vec3 leaves=mix(vec3(.019,.022,.016),fill*.498,smoothstep(-.46,.28,altitude));
  vec3 reflected=mix(leaves,sky,cloud*(.287+.713*opening));
  // A broad break in the canopy and its brighter core. Foreshortening
  // follows the normal of the curved eye, with a softened pixel footprint.
  vec3 top=normalize(V*.951+key*.424+vec3(-.267,.541,.187));
  vec3 across=normalize(cross(top,vec3(.01,1.,.11)));
  vec3 up=cross(across,top);
  vec2 glint=vec2(dot(across,R),dot(up,R));
  vec2 ellipse=glint*vec2(6.71,9.652);
  float radius=dot(ellipse,ellipse);
  float high=step(.747,dot(top,R));
  float broad=exp(-radius*.65)*high;
  float point=pow(sat(dot(R,sun)),473.);
  float strength=(.523+.477*openSky)*sunLux;
  return reflected*(.051+.161*fresnel)
       +sunlight*strength*(point*1.33+.043*pow(sat(dot(R,key)),82.))
       +vec3(1.,.982,.921)*strength*high*(.244*broad+exp(-radius*2.11)*1.646)*(.62+.38*opening);
}
`;
