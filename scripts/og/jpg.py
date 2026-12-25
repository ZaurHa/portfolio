# /tmp/og.png -> public/images/teilen.jpg (JPEG, weil WhatsApp und LinkedIn WebP nicht überall zeigen)
from PIL import Image
import os
Image.open("/tmp/og.png").convert("RGB").save("public/images/teilen.jpg", "JPEG", quality=86, optimize=True, progressive=True)
print("public/images/teilen.jpg", os.path.getsize("public/images/teilen.jpg") // 1024, "KB")
