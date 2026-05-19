from PIL import Image

img = Image.open('image/school.png')
x = 1199
for y in range(2000, 2500, 5):
    p = img.getpixel((x, y))
    if p[0] < 20 and p[1] < 40 and p[2] < 100: # Dark blue
        print(f"Dark blue found at Y={y}: {p}")
