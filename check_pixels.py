from PIL import Image

img = Image.open('scratch/name_box_crop.png')
# Center of the crop should be the center of the name box
width, height = img.size
cx, cy = width // 2, height // 2

# Sample some pixels horizontally across the center
for x in range(cx - 50, cx + 50, 10):
    print(f"Pixel at {x}, {cy}: {img.getpixel((x, cy))}")
