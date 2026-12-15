import {useEffect, useRef, useState} from 'react';

// Small procedural Three.js cake. If WebGL is unavailable, the CSS cake in App remains visible.
export default function CakeScene({extinguished=false}){
 const canvasRef=useRef(null),flameRef=useRef(null),lightRef=useRef(null);const [ready,setReady]=useState(false);
 useEffect(()=>{let renderer,frame,observer,disposed=false;let scene,camera,cakeGroup,flame,flameLight;
 const start=async()=>{try{
  const THREE=await import('three');if(disposed||!canvasRef.current)return;
  const canvas=canvasRef.current;renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setSize(240,190,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(34,240/190,.1,100);camera.position.set(4.6,3.1,6.8);camera.lookAt(0,.45,0);
  scene.add(new THREE.AmbientLight(0xffe6d6,1.8));const key=new THREE.DirectionalLight(0xffd5ae,2.5);key.position.set(3,5,4);scene.add(key);const fill=new THREE.PointLight(0xd98a83,1.3,8);fill.position.set(-3,2,1);scene.add(fill);
  cakeGroup=new THREE.Group();scene.add(cakeGroup);
  const mat=(color,roughness=.52)=>new THREE.MeshStandardMaterial({color,roughness});
  const plate=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.52,.12,64),mat('#d5bca8',.28));plate.position.y=-.05;cakeGroup.add(plate);
  const lower=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.28,.72,64),mat('#9b6269'));lower.position.y=.36;cakeGroup.add(lower);
  const icing=new THREE.Mesh(new THREE.CylinderGeometry(1.27,1.28,.14,64),mat('#f1d9c9',.3));icing.position.y=.77;cakeGroup.add(icing);
  const upper=new THREE.Mesh(new THREE.CylinderGeometry(.91,.95,.58,64),mat('#d1a09a'));upper.position.y=1.12;cakeGroup.add(upper);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(.96,.96,.12,64),mat('#f3dfcf',.3));top.position.y=1.46;cakeGroup.add(top);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;const berry=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),mat('#9e5967',.3));berry.position.set(Math.cos(a)*.72,1.56,Math.sin(a)*.72);cakeGroup.add(berry)}
  const candleMat=mat('#f4e5d5',.35);const candle=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.48,16),candleMat);candle.position.set(0,1.82,0);cakeGroup.add(candle);
  flame=new THREE.Mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshBasicMaterial({color:'#ffb45e'}));flameRef.current=flame;flame.scale.set(.72,1.45,.72);flame.position.set(0,2.12,0);cakeGroup.add(flame);
  flameLight=new THREE.PointLight(0xffa34e,1.8,2.4);lightRef.current=flameLight;flameLight.position.set(0,2.1,0);cakeGroup.add(flameLight);
  setReady(true);const clock=new THREE.Clock();const animate=()=>{if(disposed)return;frame=requestAnimationFrame(animate);const t=clock.getElapsedTime();cakeGroup.rotation.y=Math.sin(t*.32)*.13;if(flame){flame.scale.y=1.35+Math.sin(t*11)*.12;flame.scale.x=.72+Math.sin(t*8)*.06}renderer.render(scene,camera)};animate();
  observer=new ResizeObserver(()=>{if(!renderer||disposed)return;const w=Math.min(canvas.parentElement?.clientWidth||240,260);renderer.setSize(w,190,false);camera.aspect=w/190;camera.updateProjectionMatrix()});observer.observe(canvas.parentElement||canvas);
 }catch(e){setReady(false)}};start();
 return()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();if(scene)scene.traverse(o=>{o.geometry?.dispose?.();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose?.()});renderer?.dispose()};
 },[]);
 useEffect(()=>{if(flameRef.current)flameRef.current.visible=!extinguished;if(lightRef.current)lightRef.current.visible=!extinguished},[extinguished,ready]);
 return <canvas ref={canvasRef} className={`cake-three ${ready?'ready':''}`} aria-label="A small three-dimensional birthday cake"/>;
}
