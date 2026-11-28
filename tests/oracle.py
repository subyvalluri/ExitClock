# Independent reference (written separately from the JS core) for statutory tax arithmetic and break-even.
def tax(G,e,K=float('inf')):
    if G<=0: return 0.0
    if e==0: return 0.238*G
    elig=min(G,max(K,0)); excl=e*elig
    sec1202_gain=elig-excl            # §1(h)(7): would-be-excluded-at-100% minus excluded
    above=G-elig
    return 0.28*sec1202_gain+0.20*above+0.038*(G-excl)
cases={'C1':(800e3,1,500e3,71400),'C2':(800e3,.75,500e3,111150),'C3':(800e3,.5,500e3,150900),'C4':(800e3,.75,float('inf'),63600),'C6':(800e3,0,500e3,190400)}
ok=all(abs(tax(G,e,K)-w)<0.5 for G,e,K,w in cases.values())
# closed-form break-even (e_T=1, no cap, F=0): P*=[V0(1+r)^T-(1-p)R]/[p(1-c)]
V0=1e6-tax(800e3,0); Ps=lambda r,p,R,c=0:(V0*(1+r)**.5-(1-p)*R)/(p*(1-c))
ok&=abs(Ps(.15,1,0)-868199)<1 and abs(Ps(.15,.6,5e5)-1113665)<1
# v1.2 independent checks
# uncertain e_T: A(P)=0.5*P+0.5*(P-0.238*(P-200k)); solve A(P)=V0*1.15**.5
need=V0*1.15**.5; Pu=(need-0.5*0.238*200e3)/(1-0.5*0.238); ok&=abs(Pu-958455)<2
ok&=abs((0.5*(1e6-0.238*800e3)+0.5*1e6)-904800)<0.5
dist=1e6-10e3-0.2*800e3; ok&=abs((900e3-dist)-70e3)<0.5
lim=lambda d,prior,b: max(max(0,d-prior),10*b); ok&= lim(15e6,4e6,2e5)==11e6 and lim(10e6,9.5e6,1e5)==1e6 and lim(15e6,20e6,0)==0
print('oracle agrees' if ok else 'MISMATCH')
