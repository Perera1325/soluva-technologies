import bpy, bmesh, math, os, sys
from mathutils import Vector

def lin(h):
    def c(v):
        v/=255; return v/12.92 if v<=0.04045 else ((v+0.055)/1.055)**2.4
    return (c(int(h[1:3],16)),c(int(h[3:5],16)),c(int(h[5:7],16)),1)

def mat(name,col,rough=0.3,metal=0.0,emit=0.0,coat=0.0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(col)
    b.inputs['Roughness'].default_value=rough
    b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat
    if emit:
        b.inputs['Emission Color'].default_value=lin(col)
        b.inputs['Emission Strength'].default_value=emit
    return m

def finish(o,m):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    return o

def sphere(loc,scale,m,rot=(0,0,0),seg=96):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=loc,rotation=rot)
    o=bpy.context.object; o.scale=scale; return finish(o,m)

def tube(pts,r,m,caps=True):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=12; c.resolution_u=24
    s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for i,p in enumerate(pts):
        bp=s.bezier_points[i]; bp.co=p; bp.handle_left_type=bp.handle_right_type='AUTO'
    o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); c.materials.append(m)
    if caps:
        for p in (pts[0],pts[-1]): sphere(p,(r,r,r),m,seg=32)
    return o

def box(loc,size,m,bev=0.08,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot)
    o=bpy.context.object; o.scale=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    md=o.modifiers.new('b','BEVEL'); md.width=bev; md.segments=6
    return finish(o,m)

def torus(loc,R,r,m,rot=(0,0,0),scale=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(location=loc,major_radius=R,minor_radius=r,major_segments=96,minor_segments=24,rotation=rot)
    o=bpy.context.object; o.scale=scale; return finish(o,m)

HA,HB,HC,HZ=1.22,1.0,0.98,2.45
def front(x,z,off=1.0):
    return -HB*off*math.sqrt(max(0.0,1-(x/HA/off)**2-((z-HZ)/HC/off)**2))

def visor(m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=384,ring_count=192)
    o=bpy.context.object
    bm=bmesh.new(); bm.from_mesh(o.data)
    def keep(v):
        x,z=v.co.x*HA,v.co.z*HC
        return v.co.y<0 and abs(x/0.93)**3.2+abs((z+0.03)/0.62)**3.2<1
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not keep(v)],context='VERTS')
    # relax the jagged rim
    for _ in range(40):
        new={}
        for v in bm.verts:
            if v.is_boundary:
                n=[e.other_vert(v) for e in v.link_edges if e.is_boundary]
                if len(n)==2: new[v]=(v.co*2+n[0].co+n[1].co)/4
        for v,c in new.items(): v.co=c.normalized()
    bm.to_mesh(o.data); bm.free()
    o.scale=(HA*1.018,HB*1.018,HC*1.018); o.location=(0,0,HZ)
    return finish(o,m)

def build(role):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    white=mat('white','#EEF1F8',0.24,coat=0.6)
    dark=mat('visor','#0B0F14',0.08,coat=1.0)
    joint=mat('joint','#313B48',0.35,0.4)
    blue=mat('blue','#5CAB2A',0.25,coat=0.5)
    lav=mat('lav','#9FD06C',0.28,coat=0.5)
    glow=mat('glow','#55D028',0.3,emit=2.4)
    glowl=mat('glowl','#8EE053',0.3,emit=1.8)
    accent={'solu':blue,'data':lav,'logi':blue,'hr':lav,'support':blue}[role]

    sphere((0,0,HZ),(HA,HB,HC),white)
    visor(dark)
    # eyes
    for sx in (-1,1):
        x=sx*0.36
        if role in ('solu','support'):
            sphere((x,front(x,2.5,1.035),2.5),(0.145,0.05,0.195),glow,rot=(0,0,sx*0.3))
        elif role=='hr':
            pts=[(x+dx,front(x+dx,2.45+dz,1.045),2.45+dz) for dx,dz in ((-0.16,0),(0,0.15),(0.16,0))]
            tube(pts,0.045,glow)
        else:
            sphere((x,front(x,2.5,1.035),2.5),(0.16,0.05,0.16),glow,rot=(0,0,sx*0.3))
    mouth=[(dx,front(dx,2.13+dz,1.045),2.13+dz) for dx,dz in ((-0.13,0.035),(0,-0.035),(0.13,0.035))]
    tube(mouth,0.022,glow)
    # ears
    for sx in (-1,1):
        sphere((sx*1.2,0,HZ),(0.17,0.34,0.34),accent)
        torus((sx*1.355,0,HZ),0.19,0.025,glow,rot=(0,math.pi/2,0))
    # neck + body
    sphere((0,0,1.5),(0.34,0.34,0.2),joint)
    sphere((0,0,0.78),(0.74,0.66,0.76),white)
    torus((0,0,1.34),0.42,0.05,accent)
    torus((0,-0.66,0.86),0.17,0.035,glow,rot=(math.pi/2,0,0))
    sphere((0,-0.645,0.86),(0.07,0.04,0.07),glow)
    # feet
    for sx in (-1,1):
        sphere((sx*0.36,-0.05,0.02),(0.27,0.36,0.2),white)
        sphere((sx*0.36,-0.05,0.17),(0.17,0.17,0.08),joint)

    def arm(sx,hand):
        sh=Vector((sx*0.78,0,1.12)); h=Vector(hand)
        mid=(sh+h)/2+Vector((sx*0.22,0,-0.08))
        sphere((sx*0.7,0,1.14),(0.17,0.17,0.17),joint)
        tube([sh,mid,h],0.13,white)
        sphere(tuple(h),(0.21,0.2,0.21),white)

    if role=='solu':
        arm(-1,(-1.05,-0.25,0.55)); arm(1,(1.55,-0.55,1.75))
        sphere((1.72,-0.7,1.93),(0.075,0.075,0.075),glow)
        tube([(0,0,3.38),(0,0,3.72)],0.035,joint)
        sphere((0,0,3.84),(0.15,0.15,0.15),glowl)
    elif role=='data':
        arm(-1,(-1.05,-0.25,0.55)); arm(1,(1.35,-0.5,1.05))
        box((1.45,-0.62,1.3),(0.92,0.42,0.1),white,0.04)
        for i,(h,m) in enumerate(((0.35,lav),(0.6,blue),(0.95,glow))):
            box((1.15+i*0.3,-0.62,1.36+h/2),(0.21,0.24,h),m,0.05)
        for x,h in ((-0.3,3.55),(0,3.72),(0.3,3.55)):
            tube([(x,0,3.3),(x,0,h)],0.03,joint,False); sphere((x,0,h),(0.09,0.09,0.09),glowl)
    elif role=='logi':
        arm(-1,(-0.64,-0.92,0.82)); arm(1,(0.64,-0.92,0.82))
        card=mat('card','#C99A6B',0.75); tape=mat('tape','#5CAB2A',0.4)
        box((0,-1.05,0.86),(1.05,0.62,0.68),card,0.05)
        box((0,-1.05,0.86),(0.18,0.635,0.695),tape,0.01)
        cap=sphere((0,0,3.02),(1.02,0.88,0.55),blue)
        bm=bmesh.new(); bm.from_mesh(cap.data)
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<0],context='VERTS'); bm.to_mesh(cap.data); bm.free()
        torus((0,0,3.04),1.0,0.065,blue,scale=(1.02,0.89,1))
        box((0,0,3.56),(0.2,0.75,0.08),white,0.035)
    elif role=='hr':
        arm(-1,(-1.3,-0.4,1.5)); arm(1,(0.95,-0.65,0.95))
        box((1.0,-0.86,1.2),(0.68,0.08,0.88),white,0.06,rot=(0,0.12,0))
        box((1.035,-0.91,1.55),(0.66,0.03,0.14),lav,0.01,rot=(0,0.12,0))
        sphere((1.01,-0.915,1.29),(0.12,0.03,0.12),joint)
        sphere((0.995,-0.915,1.1),(0.19,0.03,0.09),joint)
        box((0.97,-0.915,0.9),(0.42,0.02,0.05),blue,0.01,rot=(0,0.12,0))
        sphere((0.45,-0.2,3.33),(0.2,0.2,0.11),lav)
        sphere((0.68,-0.2,3.32),(0.2,0.15,0.1),lav,rot=(0,0.5,0))
        sphere((0.23,-0.2,3.35),(0.2,0.15,0.1),lav,rot=(0,-0.5,0))
    elif role=='support':
        arm(-1,(-1.05,-0.25,0.55)); arm(1,(1.4,-0.45,1.55))
        band=[(1.34*math.cos(a),0,HZ+1.12*math.sin(a)) for a in [math.pi*i/8 for i in range(9)]]
        tube(band,0.075,joint)
        for sx in (-1,1): sphere((sx*1.34,0,HZ),(0.19,0.4,0.4),blue)
        tube([(1.4,-0.3,2.25),(1.2,-0.95,1.95),(0.55,-1.12,1.86)],0.035,joint)
        sphere((0.5,-1.12,1.86),(0.13,0.09,0.09),lav)

    sc=bpy.context.scene
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,-0.34))
    bpy.context.object.is_shadow_catcher=True
    cam=bpy.data.cameras.new('c'); cam.lens=85
    co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
    target=Vector((0.08,0,1.82)); co.location=Vector((2.6,-12.6,3.5))
    co.rotation_euler=(target-co.location).to_track_quat('-Z','Y').to_euler()
    def area(loc,e,size,col):
        l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=size; l.color=lin(col)[:3]
        o=bpy.data.objects.new('a',l); sc.collection.objects.link(o); o.location=loc
        o.rotation_euler=(Vector((0,0,1.7))-o.location).to_track_quat('-Z','Y').to_euler()
    area((-4,-5,6),330,4,'#FFFFFF')
    area((6,-3,2),90,4,'#F0F6EC')
    area((3.5,4,4),500,2,'#D8F5C8')
    area((-4.5,3,2.5),350,2,'#EAF7E0')
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True
    bg=w.node_tree.nodes['Background']; bg.inputs['Color'].default_value=lin('#D5DCD3'); bg.inputs['Strength'].default_value=0.4
    sc.render.engine='CYCLES'; sc.cycles.samples=56; sc.cycles.use_denoising=True
    sc.render.film_transparent=True
    sc.render.resolution_x=900; sc.render.resolution_y=960
    sc.view_settings.view_transform='Standard'
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    sc.render.filepath=os.path.abspath(f'{role}.png')
    bpy.ops.render.render(write_still=True)

for r in sys.argv[1:]: build(r)
