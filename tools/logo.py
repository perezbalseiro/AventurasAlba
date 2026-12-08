# Genera el logo circular de Alba (cabecera, favicon, iconos PWA, icono y splash de la APK)
# a partir de la cara de www/img/alba-calle.jpg. Uso: python3 tools/logo.py
from PIL import Image, ImageDraw
import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = Image.open('www/img/alba-calle.jpg').convert('RGB')
CX, CY, S = 420, 272, 370          # centro y lado del recorte de la cara
face = SRC.crop((CX - S//2, CY - S//2, CX + S//2, CY + S//2))
TERRA = (224, 122, 95, 255)
W = 'www/img/'
def circle(size, inner=1.0, ring=0.06):
    """Logo circular: cara en círculo con aro terracota; fuera, transparente. inner = fracción del lienzo que ocupa."""
    S4 = size * 4
    can = Image.new('RGBA', (S4, S4), (0, 0, 0, 0))
    d = int(S4 * inner); off = (S4 - d) // 2
    r = int(d * ring)
    m = Image.new('L', (S4, S4), 0); ImageDraw.Draw(m).ellipse((off, off, off + d - 1, off + d - 1), fill=255)
    ring_img = Image.new('RGBA', (S4, S4), TERRA)
    can = Image.composite(ring_img, can, m)
    fd = d - 2 * r
    f = face.resize((fd, fd), Image.LANCZOS).convert('RGBA')
    fm = Image.new('L', (fd, fd), 0); ImageDraw.Draw(fm).ellipse((0, 0, fd - 1, fd - 1), fill=255)
    can.paste(f, (off + r, off + r), fm)
    return can.resize((size, size), Image.LANCZOS)
face.resize((340, 340), Image.LANCZOS).save(W + 'alba-calle-cara.jpg', quality=88)
circle(512).save(W + 'icon-512.png', optimize=True)
circle(192).save(W + 'icon-192.png', optimize=True)
circle(180).save(W + 'apple-touch-icon.png', optimize=True)
circle(64).save(W + 'logo-64.png', optimize=True)
circle(512, inner=414/512).save(W + 'icon-maskable-512.png', optimize=True)
circle(256).save('www/favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])
circle(1024).save('assets/icon-only.png', optimize=True)
circle(1024, inner=681/1024).save('assets/icon-foreground.png', optimize=True)
sp = Image.new('RGB', (2732, 2732), (255, 216, 168))
c = circle(896); sp.paste(c, (918, 918), c)
sp.save('assets/splash.png', optimize=True); sp.save('assets/splash-dark.png', optimize=True)

# Icono de la APK (icono adaptativo de Android): la cara LLENA todo el icono y el propio
# Android le da la forma (redondeada, círculo...). Recorte más amplio para que la cara
# quede dentro de la zona segura central (66 de 108 dp) sin verse diminuta.
S2 = 560
wide = SRC.crop((CX - S2//2, CY - S2//2 + 20, CX + S2//2, CY + S2//2 + 20)).resize((1024, 1024), Image.LANCZOS)
wide.convert('RGBA').save('assets/icon-foreground.png', optimize=True)
Image.new('RGBA', (1024, 1024), (255, 216, 168, 255)).save('assets/icon-background.png', optimize=True)
# Icono clásico (móviles antiguos): cuadrado con esquinas redondeadas y la cara a sangre
m = Image.new('L', (4096, 4096), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 4095, 4095), radius=900, fill=255)
legacy = Image.new('RGBA', (4096, 4096), (0, 0, 0, 0)); legacy.paste(wide.resize((4096, 4096), Image.LANCZOS), (0, 0), m)
legacy.resize((1024, 1024), Image.LANCZOS).save('assets/icon-only.png', optimize=True)
