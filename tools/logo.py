# =====================================================================
# Genera el logo de Alba a partir de su cara en www/img/alba-calle.jpg:
#   - web: cara recortada de la cabecera, favicon e iconos de la web instalable (PWA)
#   - APK: icono y pantalla de carga (apk/iconos/, los usa el CI con @capacitor/assets)
# Uso: python3 tools/logo.py   (necesita Pillow: pip install pillow)
# =====================================================================
from PIL import Image, ImageDraw
import os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = Image.open('www/img/alba-calle.jpg').convert('RGB')
CX, CY, S = 420, 272, 370                 # centro y lado del recorte de la cara
face = SRC.crop((CX - S // 2, CY - S // 2, CX + S // 2, CY + S // 2))
TERRA = (224, 122, 95, 255)               # aro terracota del logo
CALIDO = (255, 216, 168)                  # fondo cálido del icono y del splash (#ffd8a8)
WEB, APK = 'www/img/', 'apk/iconos/'


def circle(size, inner=1.0, ring=0.06):
    """Logo circular: cara en un círculo con aro terracota y fuera transparente.
    inner = parte del lienzo que ocupa el círculo; ring = grosor del aro."""
    s4 = size * 4                         # se dibuja a 4× y se reduce, para que el borde quede suave
    can = Image.new('RGBA', (s4, s4), (0, 0, 0, 0))
    d = int(s4 * inner); off = (s4 - d) // 2; r = int(d * ring)
    m = Image.new('L', (s4, s4), 0); ImageDraw.Draw(m).ellipse((off, off, off + d - 1, off + d - 1), fill=255)
    can = Image.composite(Image.new('RGBA', (s4, s4), TERRA), can, m)
    fd = d - 2 * r
    f = face.resize((fd, fd), Image.LANCZOS).convert('RGBA')
    fm = Image.new('L', (fd, fd), 0); ImageDraw.Draw(fm).ellipse((0, 0, fd - 1, fd - 1), fill=255)
    can.paste(f, (off + r, off + r), fm)
    return can.resize((size, size), Image.LANCZOS)


# --- Web ---
face.resize((340, 340), Image.LANCZOS).save(WEB + 'alba-calle-cara.jpg', quality=88)
circle(512).save(WEB + 'icon-512.png', optimize=True)
circle(192).save(WEB + 'icon-192.png', optimize=True)
circle(180).save(WEB + 'apple-touch-icon.png', optimize=True)
circle(512, inner=414 / 512).save(WEB + 'icon-maskable-512.png', optimize=True)   # zona segura de Android
circle(64).save('www/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

# --- APK: pantalla de carga (logo centrado sobre fondo cálido) ---
sp = Image.new('RGB', (2732, 2732), CALIDO)
c = circle(896); sp.paste(c, (918, 918), c)
sp.save(APK + 'splash.png', optimize=True)

# --- APK: icono adaptativo de Android. La cara LLENA el icono y Android le da la forma
# (redondeada, círculo…). Recorte más amplio para que la cara quede en la zona segura
# central (66 de 108 dp) sin verse diminuta.
S2 = 560
wide = SRC.crop((CX - S2 // 2, CY - S2 // 2 + 20, CX + S2 // 2, CY + S2 // 2 + 20)).resize((1024, 1024), Image.LANCZOS)
wide.convert('RGBA').save(APK + 'icon-foreground.png', optimize=True)
Image.new('RGBA', (1024, 1024), CALIDO + (255,)).save(APK + 'icon-background.png', optimize=True)
# Icono clásico (móviles antiguos): cuadrado con esquinas redondeadas y la cara a sangre
m = Image.new('L', (4096, 4096), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 4095, 4095), radius=900, fill=255)
legacy = Image.new('RGBA', (4096, 4096), (0, 0, 0, 0)); legacy.paste(wide.resize((4096, 4096), Image.LANCZOS), (0, 0), m)
legacy.resize((1024, 1024), Image.LANCZOS).save(APK + 'icon-only.png', optimize=True)
