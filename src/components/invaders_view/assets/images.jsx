const imageFiles = [
  'explosion',
  'ship',
  'ship_bullet',
  'intro',
  'red_invader',
  'alien_bullet',
  'green_invader',
  'rock',
  'gameover'
];

const Images = {
  loadImages(ctx) {
    if (ctx) {
      ctx.fillText("LOADING...", 350, 300);
    }

    const promises = imageFiles.map((imageName) => {
      return new Promise((resolve, reject) => {
        // Return immediately if already loaded on a React Strict Mode remount
        if (Images[imageName]) {
          resolve(Images[imageName]);
          return;
        }

        const img = new Image();
        img.onload = () => {
          Images[imageName] = img;
          resolve(img);
        };
        img.onerror = () => {
          reject(new Error(`Failed to load image: ${imageName}.png`));
        };
        img.src = `src/components/invaders_view/assets/images/${imageName}.png`;
      });
    });
    return Promise.all(promises);
  }
};

export default Images;