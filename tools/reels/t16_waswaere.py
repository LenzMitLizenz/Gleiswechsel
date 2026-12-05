from eng2 import *
seq=[("WAS WÄRE,","WENN MONTAG","OKAY WÄRE?","#0E7490"),("WENN DEIN CHEF","DIR WIRKLICH","ZUHÖRT?","#7C3AED"),("WENN DU ABENDS","NOCH ENERGIE","HÄTTEST?","#C2410C"),("DAS IST","KEIN","TRAUM.","#111827")]
D=1.5
def draw(t):
    i=int(t/D)
    if i<len(seq):
        a,b,c,bg=seq[i]; lt=t-i*D; s=1.12-0.12*ease(lt/0.15)
        o=f'<rect width="1080" height="1920" fill="{bg}"/>'+f'<g transform="translate(540 960) scale({s:.3f})">'+txt(0,-120,a,110,"#fff",400,"middle",1,"Anton",2)+txt(0,10,b,110,"#fff",400,"middle",ease((lt-0.15)/0.1),"Anton",2)+txt(0,140,c,110,"#FDE68A",400,"middle",ease((lt-0.35)/0.1),"Anton",2)+'</g>'
        return o
    lt=t-len(seq)*D
    o='<rect width="1080" height="1920" fill="#FDE68A"/>'
    o+=txt(540,820,"Das ist ein Job,",86,"#111827",800,"middle",ease(lt/0.3),"Inter Display")+txt(540,930,"der besser passt.",86,"#111827",800,"middle",ease((lt-0.3)/0.3),"Inter Display")
    o+=txt(540,1080,"Es gibt ihn. Du musst nur anfangen.",48,"#374151",700,"middle",ease((lt-1.0)/0.4))
    o+=txt(540,1520,"@gleis.wechsel",36,"#6B7280",600,"middle",ease((lt-1.4)/0.4))
    return o
render2("t16_waswaere",len(seq)*D+4.0,draw,"#111827")
