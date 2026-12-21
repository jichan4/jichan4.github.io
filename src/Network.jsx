import { onMount,onCleanup,createEffect } from "solid-js";
export default function Network(props){
 let host, renderer, scene, camera, group, frame, observer, disposed=false, active=true, running=true, pointer={x:0,y:0}, particles=[], last=0;
 createEffect(()=>{running=props.motion; if(!running && renderer){renderer.render(scene,camera)}});
 onMount(async()=>{
  try{
   const T=await import("three"); if(disposed)return;
   renderer=new T.WebGLRenderer({alpha:true,antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); host.appendChild(renderer.domElement);
   scene=new T.Scene(); camera=new T.PerspectiveCamera(42,1,.1,100); camera.position.z=8;
   group=new T.Group();scene.add(group);
   const globe=new T.Mesh(new T.IcosahedronGeometry(2,2),new T.MeshBasicMaterial({color:0x35e5ce,wireframe:true,transparent:true,opacity:.19}));group.add(globe);
   const core=new T.Mesh(new T.IcosahedronGeometry(1.8,1),new T.MeshBasicMaterial({color:0x102e36,transparent:true,opacity:.65}));group.add(core);
   const points=[];for(let i=0;i<36;i++){const y=1-2*(i+.5)/36, a=i*2.399963, r=Math.sqrt(1-y*y);points.push(new T.Vector3(r*Math.cos(a),y,r*Math.sin(a)).multiplyScalar(2.05))}
   const geom=new T.SphereGeometry(.055,10,10), mat=new T.MeshBasicMaterial({color:0x69ffdc}), orange=new T.MeshBasicMaterial({color:0xffa36b});
   points.forEach((p,i)=>{const n=new T.Mesh(geom,i%5===0?orange:mat);n.position.copy(p);group.add(n);const q=points[(i+7)%points.length];const line=new T.Line(new T.BufferGeometry().setFromPoints([p,q]),new T.LineBasicMaterial({color:0x4adac8,transparent:true,opacity:.28}));group.add(line);if(i%3===0){const packet=new T.Mesh(geom,orange);group.add(packet);particles.push({packet,p,q,offset:i/36})}});
   for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(2.55+i*.12,.009,6,100),new T.MeshBasicMaterial({color:i===1?0xffa36b:0x35e5ce,transparent:true,opacity:.65}));ring.rotation.set(i*.7,.6+i*.5,0);group.add(ring)}
   const resize=()=>{if(!host.clientWidth)return;renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.render(scene,camera)};observer=new ResizeObserver(resize);observer.observe(host);resize();
   const tick=(t)=>{if(disposed)return;frame=requestAnimationFrame(tick);if(!running||!active||document.hidden){last=t;return}const dt=Math.min((t-last)/1000,.05);last=t;group.rotation.y+=dt*.19;group.rotation.x+=(pointer.y*.3-group.rotation.x)*.035;group.rotation.z+=(pointer.x*.15-group.rotation.z)*.035;particles.forEach(({packet,p,q,offset})=>packet.position.lerpVectors(p,q,(t*.00035+offset)%1));renderer.render(scene,camera)};frame=requestAnimationFrame(tick);
   visibility=new IntersectionObserver(es=>{active=es[0].isIntersecting});visibility.observe(host);
   host.classList.add("webgl-ready");
  }catch(e){console.warn("3D fallback",e)}
 });
 let visibility;
 onCleanup(()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();visibility?.disconnect();scene?.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});renderer?.dispose()});
 return <div class="network" ref={host} aria-hidden="true" onPointerMove={e=>{const r=host.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5}}} onPointerLeave={()=>pointer={x:0,y:0}}><div class="network-fallback"><img src="/images/cloud.svg" alt=""/></div></div>
}
