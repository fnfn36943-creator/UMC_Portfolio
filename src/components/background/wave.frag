uniform float uTime, uScrollProgress, uSkillsTop;
uniform vec2 uResolution, uPointer;
uniform vec4 uTextBounds[3];

vec3 ribbon(vec2 p, float phase, float width, vec3 tint) {
  float t = uTime * .17 + phase;
  float x = p.x;
  float axis = .42*x + .23*sin(3.7*x+t) + .06*sin(6.*x-t);
  float fold = sin(x*3.2-t*.73+phase);
  float span = width*(.18+abs(fold));
  float v = (p.y-axis)/span;
  float rim = abs(abs(v)-1.);
  float face = 1.-smoothstep(.97,1.01,abs(v));
  float bend = v+.63*sin(4.*x+t+v*.68);
  float glint = pow(max(0.,cos(x*5.-t+v*.9)),6.);
  vec3 color = tint*(.07+.46*pow(abs(clamp(v,-1.,1.)),4.)+.32*exp(-9.*abs(bend)))*face;
  color += mix(tint,vec3(.84,.94,1.),glint)*(.52+glint)*exp(-rim*span*490.);
  color += tint*(.3+.64*glint)*exp(-rim*span*56.);
  color += tint*.15*exp(-abs(p.y-axis)*5.);
  color += face*tint*.12*pow(.5+.5*cos(36.*bend+5.*x),8.);
  return color;
}
void main(){
 vec2 uv = gl_FragCoord.xy/uResolution;
 vec2 p = uv-.5;
 p.x *= mix(1.,uResolution.x/uResolution.y,.45);
 p -= .05*uPointer;
 float s = clamp(uScrollProgress,0.,1.);
 vec3 col = mix(vec3(.027,.027,.046),vec3(.115,.145,.205),s);
 vec3 blue = vec3(.13,.52,.98);
 vec3 violet = vec3(.41,.29,1.);
 vec3 glass = ribbon(p+vec2(.02,.16),.3,.19,mix(blue,violet,uv.x));
 glass += ribbon(vec2(p.x,p.y-.13),2.7,.125,mix(violet,blue,uv.x))*.8;
 glass += ribbon(vec2(-p.x,p.y+.1),4.5,.14,violet)*.36;
 float mask = smoothstep(.14,.54,length((uv-.5)*vec2(.87,1.3)));
 col += glass*(.14+.86*mask)*(1.-.73*s);
 float peak = max(col.r,max(col.g,col.b));
 float limit = mix(.39,1.25,smoothstep(.21,.43,abs(uv.y-.5)));
 // Keep text readable as the rest of the portfolio scrolls over the ribbons.
 limit = mix(limit, min(limit,.34), smoothstep(.0,.045,s));
 for (int i=0; i<3; i++) {
   vec4 box = uTextBounds[i];
   vec2 gap = max(max(box.xy-uv, uv-box.zw), vec2(0.));
   float fade = smoothstep(.012,.09,length(gap*uResolution)/min(uResolution.x,uResolution.y));
   limit = min(limit, mix(i==1 ? .35 : .42, 1.25, fade));
 }
 col *= min(1.,limit/max(peak,.001));
 // Shade each pixel by its position relative to the start of Skills.
 float daylight = smoothstep(-.22, .22, 1. - uv.y - uSkillsTop);
 vec3 sky = mix(vec3(.37,.49,.81),vec3(.60,.53,.84),uv.x);
 vec3 lit = sky + glass * vec3(2.4,1.7,1.2) + .42*glass.b;
 col = mix(col, min(lit,vec3(1.)), daylight);
 gl_FragColor=vec4(col,1.);
}
