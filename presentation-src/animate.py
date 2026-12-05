import re, sys, zipfile, shutil, os
from collections import OrderedDict

src, dst = sys.argv[1], sys.argv[2]

P14 = 'xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main"'
MC = 'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"'

def trans(p14_el, fallback, dur):
    return (f'<mc:AlternateContent {MC}><mc:Choice {P14} Requires="p14">'
            f'<p:transition spd="slow" p14:dur="{dur}">{p14_el}</p:transition></mc:Choice>'
            f'<mc:Fallback><p:transition spd="slow">{fallback}</p:transition></mc:Fallback></mc:AlternateContent>')

FADE = trans('<p:fade/>', '<p:fade/>', 1000)
GALLERY = trans('<p14:gallery dir="l"/>', '<p:push dir="l"/>', 1400)
PUSH = trans('<p:push dir="l"/>', '<p:push dir="l"/>', 800)
PUSHUP = trans('<p:push dir="u"/>', '<p:push dir="u"/>', 800)
PRISM = trans('<p14:prism isContent="1"/>', '<p:fade/>', 1200)
REVEAL = trans('<p14:reveal thruBlk="1"/>', '<p:fade thruBlk="1"/>', 1600)

TRANSITIONS = {
    1: FADE, 2: GALLERY, 3: PUSH, 4: PUSH, 5: PRISM, 6: PUSH, 7: PUSH, 8: PUSH, 9: PUSH,
    10: GALLERY, 11: PUSH, 12: PUSHUP, 13: PUSH, 14: PRISM, 15: PUSH, 16: PRISM, 17: REVEAL,
}

STEP_MS = 180
DUR_MS = 500

def effect(ids, spid, first, delay):
    a, b, c, d = ids
    node = "afterEffect" if first else "withEffect"
    return (f'<p:par><p:cTn id="{a}" presetID="42" presetClass="entr" presetSubtype="0" fill="hold" nodeType="{node}">'
            f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            f'<p:set><p:cBhvr><p:cTn id="{b}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
            f'<p:to><p:strVal val="visible"/></p:to></p:set>'
            f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{c}" dur="{DUR_MS}"/>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
            f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{d}" dur="{DUR_MS}" decel="100000" fill="hold"/>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr>'
            f'<p:tavLst><p:tav tm="0"><p:val><p:strVal val="#ppt_y+.05"/></p:val></p:tav>'
            f'<p:tav tm="100000"><p:val><p:strVal val="#ppt_y"/></p:val></p:tav></p:tavLst></p:anim>'
            f'</p:childTnLst></p:cTn></p:par>')

def timing(groups):
    nid = [3]
    def take():
        nid[0] += 1
        return nid[0]
    pars = []
    t = 0
    for gi, spids in enumerate(groups.values()):
        gid = take()
        effs = "".join(effect((take(), take(), take(), take()), sp, gi == 0 and k == 0, t) for k, sp in enumerate(spids))
        pars.append(f'<p:par><p:cTn id="{gid}" fill="hold"><p:stCondLst><p:cond delay="{t}"/></p:stCondLst>'
                    f'<p:childTnLst>{effs}</p:childTnLst></p:cTn></p:par>')
        t += STEP_MS if gi else 250
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>'
            '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            + "".join(pars) +
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>'
            '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>'
            '</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')

zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(dst + ".tmp", "w", zipfile.ZIP_DEFLATED)
for item in zin.infolist():
    data = zin.read(item.filename)
    m = re.fullmatch(r"ppt/slides/slide(\d+)\.xml", item.filename)
    if m:
        n = int(m.group(1))
        xml = data.decode("utf8")
        groups = OrderedDict()
        for sid, name in re.findall(r'<p:cNvPr id="(\d+)" name="(g\d+)\|', xml):
            groups.setdefault(int(name[1:]), []).append(sid)
        groups = OrderedDict(sorted(groups.items()))
        extra = TRANSITIONS.get(n, PUSH)
        if groups:
            extra += timing(groups)
        assert "</p:clrMapOvr>" in xml
        xml = xml.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + extra, 1)
        data = xml.encode("utf8")
    zout.writestr(item, data)
zout.close()
os.replace(dst + ".tmp", dst)
print("animated", dst)
