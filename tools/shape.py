import os
from mh import *
def macro(P,race,muscle=1.0,weight=0.0,height=.6,ideal=1.0):
    """race: {african,asian,caucasian} weights. muscle 0..1 above average, weight -1..1"""
    for r,w in race.items(): add(P,f'macrodetails/{r}-male-young',w)
    m={'maxmuscle':muscle,'averagemuscle':1-muscle}
    w={'averageweight':1-abs(weight),('maxweight' if weight>0 else 'minweight'):abs(weight)}
    for mk,mv in m.items():
        for wk,wv in w.items():
            v=mv*wv
            if v<=0: continue
            for k,s in ((f'macrodetails/universal-male-young-{mk}-{wk}',1),(f'macrodetails/height/male-young-{mk}-{wk}-maxheight',height),(f'macrodetails/proportions/male-young-{mk}-{wk}-idealproportions',ideal)):
                if k in TT: add(P,k,v*s)
                else: print('missing',k)
BODY=[('torso/torso-vshape-incr',.62),('torso/torso-muscle-dorsi-incr',.75),('torso/torso-muscle-pectoral-incr',.55),('armslegs/@-upperarm-shoulder-muscle-incr',1.05),('armslegs/@-upperarm-muscle-incr',.95),('armslegs/@-lowerarm-muscle-incr',.8),('armslegs/@-lowerleg-muscle-incr',.8),('armslegs/@-upperleg-muscle-incr',.5),('armslegs/@-hand-scale-incr',.35),('armslegs/@-hand-fingers-length-incr',.3),('neck/neck-scale-horiz-incr',.35),('neck/neck-back-scale-depth-incr',.35)]
NB=13380
def body(race={'african':.5,'caucasian':.3,'asian':.2},extra=(),face=()):
    P=P0.copy(); macro(P,race,muscle=1.0,weight=-.08,height=.75)
    for k,w in list(BODY)+list(extra)+list(face): add(P,k,w)
    return P
