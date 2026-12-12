export function calculate({hours,rate,expenses,buffer,margin}) {
 const limits={hours:[0.5,10000],rate:[1,10000000],expenses:[0,100000000],buffer:[0,100],margin:[0,80]};
 for(const [key,value] of Object.entries({hours,rate,expenses,buffer,margin})) if(!Number.isFinite(value)||value<limits[key][0]||value>limits[key][1]) throw new RangeError('Enter a valid '+key+' within the shown limits.');
 const labor=hours*rate, reserve=(labor+expenses)*buffer/100, floor=labor+expenses+reserve;
 const quote=Math.ceil(floor/(1-margin/100));
 return {labor,reserve,floor,quote,profit:quote-floor,effective:quote/hours,actualMargin:(quote-floor)/quote*100};
}
