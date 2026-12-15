import fs from 'node:fs';import assert from 'node:assert/strict';import vm from 'node:vm';
const source='// Synchronous'+fs.readFileSync('src/components/ThemeBootstrap.astro','utf8').split('>\n// Synchronous')[1].split('</script>')[0];
const chapelThemes=['candlelit-abbey','moonlit-cathedral','overgrown-chapel','astral-basilica'].map(id=>({id,enabled:id!=='astral-basilica',palette:{background:'#000000'},environment:{src:'/test.webp'},composition:'test'}));
for(const[query,saved,expected]of[['?chapel=candlelit-abbey','overgrown-chapel','candlelit-abbey'],['','overgrown-chapel','overgrown-chapel'],['',null,'moonlit-cathedral'],['?chapel=invalid','overgrown-chapel','moonlit-cathedral'],['?chapel=astral-basilica',null,'moonlit-cathedral']]){
 const context={chapelThemes,defaultChapel:'moonlit-cathedral',URL,Map,location:{href:'https://example.invalid/'+query},localStorage:{getItem:()=>saved},document:{documentElement:{dataset:{},style:{setProperty(){}}},querySelector:()=>null},window:{}};vm.runInNewContext(source,context);assert.equal(context.window.ggwTheme.state.id,expected);
}
const context={chapelThemes,defaultChapel:'moonlit-cathedral',URL,Map,location:{href:'https://example.invalid/'},localStorage:{getItem(){throw Error('blocked storage')}},document:{documentElement:{dataset:{},style:{setProperty(){}}},querySelector:()=>null},window:{}};vm.runInNewContext(source,context);assert.equal(context.window.ggwTheme.state.id,'moonlit-cathedral');
console.log('PASS: explicit URL precedence, saved/default resolution, invalid/unavailable IDs and blocked storage.');
