import { listings } from "./workshop-listings";

const extraPhotos = [
  { name: "knitting", height: 2000, alt: "Hands knitting with blue, pink and cream yarn.", caption: "Working a row of multicoloured stitches." },
  { name: "guitar", height: 2400, alt: "A hand presses the strings of an acoustic guitar below a capo.", caption: "Practising chords on an acoustic guitar." },
  { name: "flowers", height: 2400, alt: "A person trims stems beside a woven basket of white flowers.", caption: "Arranging fresh flowers in a basket." },
  { name: "pasta", height: 1067, alt: "An egg in a well of flour beside ribbons of fresh pasta.", caption: "Mixing pasta dough by hand." },
  { name: "writing", height: 1066, alt: "A hand holding a pen over a lined notebook.", caption: "Putting ideas down on paper." },
];

export const photos = [
  ...listings.map(({ image, alt, caption }, i) => ({
    preview: { src: image, width: 720, height: 450 }, alt, image: image.replace("card-", "us-"),
    width: 2400, height: [3600, 1602, 1600, 3200][i], caption,
  })),
  ...extraPhotos.map(({ name, height, alt, caption }) => ({
    image: `/images/us-${name}.jpg`, width: 1600, height, alt, caption,
    preview: { src: `/images/us-${name}.jpg`, width: 720, height: 450 },
  })),
];
