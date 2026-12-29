  var xw = "varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}",
    xa = class {
      constructor(t, e) {
        ((this.r = t), (this.q = e));
        let n = { type: e.byte ? vi : us };
        ((this.main = new jn(4, 4, { ...n, samples: e.msaa, ...(e.nodepth ? {} : { depthTexture: new Yr(4, 4) }) })),
          (this.mip = Array.from({ length: 6 }, () => new jn(4, 4, n))),
          (this.up = Array.from({ length: 5 }, () => new jn(4, 4, n))),
          (this.cam = new Ws(-1, 1, 1, -1, 0, 1)),
          (this.quad = new yt(new fn(2, 2))),
          (this.quad.frustumCulled = !1),
          (this.sc = new qr()),
          this.sc.add(this.quad));
        let s = (o, l) =>
            new sn({
              uniforms: o,
              vertexShader: xw,
              fragmentShader:
                `varying vec2 vU;
` + l,
              depthTest: !1,
              depthWrite: !1,
            }),
          r = () => ({ value: new Tt() });
        ((this.down = s(
          { t: { value: null }, px: r(), first: { value: 0 } },
          `uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){vec3 c=texture2D(t,vU+o*px).rgb; if(!(c.r+c.g+c.b>=0.&&c.r+c.g+c.b<1e5)) c=vec3(0.); if(first>.5){c=min(c,vec3(24.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(mix(.75,2.6,first-1.),mix(2.2,6.,first-1.),l);  c/=1.+.04*l;} return c;}
 void main(){vec3 c=s(vec2(0.))*.25; c+=(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125; c+=(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625; gl_FragColor=vec4(c,1.);}`,
        )),
          (this.join = s(
            { t: { value: null }, b: { value: null }, px: r(), k: { value: 1 } },
            "uniform sampler2D t,b; uniform vec2 px; uniform float k; vec3 s(float x,float y){return texture2D(b,vU+vec2(x,y)*px).rgb;} void main(){vec3 c=s(0.,0.)*4.+(s(1.,0.)+s(-1.,0.)+s(0.,1.)+s(0.,-1.))*2.+s(1.,1.)+s(-1.,1.)+s(1.,-1.)+s(-1.,-1.); gl_FragColor=vec4(texture2D(t,vU).rgb+c/16.*k,1.);}",
          )),
          (this.final = s(
            {
              t: { value: null },
              z: { value: null },
              bl: { value: null },
              px: r(),
              dof: { value: 0 },
              foc: { value: 10 },
              nf: r(),
              tm: { value: 0 },
              ex: { value: 1 },
              asp: { value: 1 },
              fade: { value: 0 },
              sp: { value: 0 },
              sc: { value: new Tt(0.5, 0.5) },
              fl: { value: 0 },
              mono: { value: 0 },
              lk: { value: 0 },
              nat: { value: 0 },
            },
            `
uniform sampler2D t,z,bl; uniform vec2 px,nf,sc; uniform float dof,foc,tm,ex,asp,fade,sp,fl,mono,lk,nat;
// 계산이 깨진 점(NaN) 하나가 흰 별처럼 번지지 않게 막는다
vec3 tx(vec2 u){vec3 c=texture2D(t,u).rgb; return (c.r+c.g+c.b>=0.&&c.r+c.g+c.b<1e5)?c:vec3(.03);}
float dep(vec2 u){float d=texture2D(z,u).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));} float coc(float d){return clamp((d-foc)/d,-.8,1.)*dof;}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v=a*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(b*v,0.,1.);}
void main(){vec2 dir=vU-sc; vec3 c=tx(vU).rgb; float jit=rnd(gl_FragCoord.xy+tm);
 if(dof>.0002){float d0=dep(vU),c0=abs(coc(d0)),w=1.; vec3 s=min(c,vec3(14.)); for(int i=1;i<${e.low ? 16 : 40};i++){float r=sqrt((float(i)-.5)/${e.low ? 16 : 40}.),a=float(i)*2.39996+jit*.8; vec2 u=vU+vec2(cos(a),sin(a)*asp)*r*dof; float d=dep(u),k=abs(coc(d)); if(d>d0+.15) k=min(k,c0*1.6); float m=smoothstep(r*dof*.80,r*dof*1.02+.0002,k); s+=min(tx(u).rgb,vec3(14.))*m; w+=m;} c=s/w;}
 if(sp>.001){vec3 s=c; float w=1.; for(int i=1;i<9;i++){float k=(float(i)+jit-.5)/8.; s+=min(tx(vU-dir*k*sp).rgb,vec3(14.)); w+=1.;} float e=smoothstep(.10,.55,length(dir*vec2(1.,1./asp))); c=mix(c,s/w,e);}
 else if(dof<=.0002){vec3 n=(tx(vU+vec2(px.x,0.)).rgb+tx(vU-vec2(px.x,0.)).rgb+tx(vU+vec2(0.,px.y)).rgb+tx(vU-vec2(0.,px.y)).rgb)*.25; c=max(c+(min(c,vec3(2.))-min(n,vec3(2.)))*.22,0.);}
 c+=texture2D(bl,vU).rgb*mix(.115,.050,lk); c*=ex; float g;
 // nat: 한낮과 노을 코트. 색을 바꾸지 않고 아주 밝은 곳만 부드럽게 누른다
 if(nat>.5){ vec3 k=max(c-.72,0.); c=min(c,.72)+.28*(1.-exp(-k/.28)); g=dot(c,vec3(.3,.59,.11)); }
 else { float l=dot(c,vec3(.25,.65,.1)); c=mix(vec3(l),c,mix(1.12,1.04,lk)); c=aces(c*mix(1.35,1.16,lk)); g=dot(c,vec3(.3,.59,.11)); c=mix(c,c*vec3(.90,.98,1.12),(1.-smoothstep(0.,.45,g))*mix(.65,.25,lk)); c=mix(c,c*vec3(1.05,1.,.95),smoothstep(.45,1.,g)*mix(.6,.15,lk)); }
 c=mix(c,vec3(g)*vec3(1.02,1.,1.06),mono);
 vec2 q=vU-.5; c*=1.-dot(q,q)*mix(mix(.62,.30,lk),.20,nat); c=pow(max(c,0.),vec3(1./2.2)); c+=fl; c+=(rnd(gl_FragCoord.xy+tm*61.)-.5)*mix(.020,.009,lk); gl_FragColor=vec4(c*(1.-fade),1.);}`,
          )));
      }
      size(t, e, n) {
        let s = Math.max(8, Math.round(t * n)),
          r = Math.max(8, Math.round(e * n));
        (s === this.W && r === this.H) ||
          ((this.W = s),
          (this.H = r),
          this.main.setSize(s, r),
          this.mip.forEach((o, l) => o.setSize(Math.max(2, s >> (l + 1)), Math.max(2, r >> (l + 1)))),
          this.up.forEach((o, l) => o.setSize(Math.max(2, s >> (l + 1)), Math.max(2, r >> (l + 1)))));
      }
      dispose() {
        for (let t of [this.main, ...this.mip, ...this.up]) (t.depthTexture?.dispose(), t.dispose());
        for (let t of [this.down, this.join, this.final]) t.dispose();
      }
      pass(t, e) {
        ((this.quad.material = t), this.r.setRenderTarget(e), this.r.render(this.sc, this.cam));
      }
      render(t, e, n) {
        let s = this.r;
        (s.setRenderTarget(this.main), s.clear(), s.render(t, e));
        let r = this.main;
        this.mip.forEach((l, a) => {
          let c = this.down.uniforms;
          ((c.t.value = r.texture),
            c.px.value.set(1 / r.width, 1 / r.height),
            (c.first.value = a ? 0 : 1 + Math.min(1, n.look || 0)), // 중계 화면에서는 전광판과 조명만 번진다
            this.pass(this.down, l),
            (r = l));
        });
        for (let l = 4; l >= 0; l--) {
          let a = this.join.uniforms,
            c = l === 4 ? this.mip[5] : this.up[l + 1];
          ((a.t.value = this.mip[l].texture),
            (a.b.value = c.texture),
            a.px.value.set(1 / c.width, 1 / c.height),
            (a.k.value = 1.05),
            this.pass(this.join, this.up[l]));
        }
        let o = this.final.uniforms;
        ((o.t.value = this.main.texture),
          (o.z.value = this.main.depthTexture),
          (o.bl.value = this.up[0].texture),
          o.px.value.set(1 / this.W, 1 / this.H),
          (o.dof.value = this.q.nodepth ? 0 : n.dof || 0),
          (o.foc.value = n.focus || 10),
          o.nf.value.set(e.near, e.far),
          (o.tm.value = n.time % 10),
          (o.asp.value = this.W / this.H),
          (o.fade.value = n.fade || 0),
          (o.ex.value = n.ex || 1),
          (o.sp.value = n.speed || 0),
          o.sc.value.set(n.sx ?? 0.5, n.sy ?? 0.5),
          (o.fl.value = n.flash || 0),
          (o.mono.value = n.mono || 0),
          (o.lk.value = Math.min(1, n.look || 0)),
          (o.nat.value = n.look > 1 ? 1 : 0),
          this.pass(this.final, null));
      }
    };
