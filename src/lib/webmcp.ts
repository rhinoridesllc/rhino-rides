import { EMAIL, EMAIL_MAILTO, HOURS_LINE, PACKAGES, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

/** Inline bootstrap so in-browser agents see registerTool in the first HTML response. */
export function webMcpBootstrap(): string {
  const catalog = PACKAGES.map((pkg) => ({
    id: pkg.id,
    name: pkg.name,
    subtitle: pkg.subtitle,
    prices: pkg.prices,
    bookUrl: pkg.bookUrl,
  }));
  const business = {
    name: "Rhino Rides LLC",
    phone: PHONE_DISPLAY,
    phoneTel: PHONE_TEL,
    email: EMAIL,
    emailMailto: EMAIL_MAILTO,
    hours: HOURS_LINE,
    website: "https://rhinoridesllc.com/",
    areas: ["Chesapeake", "Virginia Beach", "Norfolk", "Portsmouth", "Hampton", "Suffolk", "Portions of North Carolina"],
  };

  return `(function(){
if(window.__rhinoWebMcp)return;
function register(){
var mc=navigator.modelContext;
if(!mc||typeof mc.registerTool!=="function")return;
window.__rhinoWebMcp=true;
var business=${JSON.stringify(business)};
var catalog=${JSON.stringify(catalog)};
var tools=[
{
name:"get_business_info",
description:"Phone, email, hours, and service area for Rhino Rides mobile auto detailing in Chesapeake, VA.",
inputSchema:{type:"object",properties:{},additionalProperties:false},
execute:function(){return business;}
},
{
name:"list_packages",
description:"List Rhino Rides detailing packages and the price for a vehicle size. Sizes are small, medium, large, and xl.",
inputSchema:{type:"object",properties:{size:{type:"string",enum:["small","medium","large","xl"],description:"Vehicle size. Defaults to small."}},additionalProperties:false},
execute:function(input){
var size=(input&&input.size)||"small";
if(["small","medium","large","xl"].indexOf(size)<0)size="small";
return catalog.map(function(pkg){return {id:pkg.id,name:pkg.name,subtitle:pkg.subtitle,size:size,price:pkg.prices[size],bookUrl:pkg.bookUrl};});
}
},
{
name:"get_booking_link",
description:"Get the Jobber booking URL for one Rhino Rides package: recharge, reset, armor, cabin, or refresh.",
inputSchema:{type:"object",properties:{packageId:{type:"string",description:"Package id: recharge, reset, armor, cabin, or refresh."}},required:["packageId"],additionalProperties:false},
execute:function(input){
var id=String((input&&input.packageId)||"").toLowerCase();
var match=catalog.filter(function(pkg){return pkg.id===id||pkg.name.toLowerCase()===id;})[0];
if(!match)return {error:"Unknown package. Use recharge, reset, armor, cabin, or refresh."};
return {name:match.name,bookUrl:match.bookUrl};
}
}
];
for(var i=0;i<tools.length;i++){
try{navigator.modelContext.registerTool(tools[i]);}catch(e){}
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",register);
else register();
})();`;
}
