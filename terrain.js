// Terrain difficulty (movement) and defensibility (defender advantage), 0-100. Game design values.
var TERRAIN={Plains:{d:10,f:10},Hills:{d:35,f:40},Forests:{d:40,f:40},Marshes:{d:60,f:45},Deserts:{d:50,f:20},Mountains:{d:75,f:80},'Urban areas':{d:45,f:70}};
// Later systems (weather, infrastructure, forts, supply) push functions returning {d,f} adjustments here
var TERRAIN_MODIFIERS=[];
function classifyTerrain(e){
if(!e)return null;
if(e.ub>=40)return'Urban areas';
if(e.ds>=40)return'Deserts';
if(e.wt>=30)return'Marshes';
if(e.rg>=25||(e.mt>=50&&e.rg>=15))return'Mountains';
if(e.rg>=8)return'Hills';
return'Plains';
}
function terrainScores(e,context){
var type=classifyTerrain(e);if(!type)return null;
var d=TERRAIN[type].d,f=TERRAIN[type].f;
TERRAIN_MODIFIERS.forEach(function(m){var x=m(e,context)||{};d+=x.d||0;f+=x.f||0;});
return{type:type,difficulty:Math.max(0,Math.min(100,d)),defensibility:Math.max(0,Math.min(100,f))};
}
