from PIL import Image

# Load the background image
img = Image.open('image/school.png')

# The image is 2398 x 2624. The name box is around bottom 12.8%, center.
# Center X is 1199. Width is around 160*2 = 320. So X from 1000 to 1400.
# Bottom 12.8% means Y is around 2624 * (1 - 0.128) = 2288. Height is around 42*2 = 84.
# Let's crop a larger area: X: 900 to 1500, Y: 2200 to 2400.

crop = img.crop((900, 2200, 1500, 2400))
crop.save('scratch/name_box_crop.png')
print("Cropped successfully.")
