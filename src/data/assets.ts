/** Paths are relative to public/ and work with Vite's configured base URL. */
export const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const assets = {
  botanicalArtwork: publicAsset('images/home/botanical-oil.png'),
  portraits: [
    { src: publicAsset('images/about/portrait4-display.webp'), alt: 'Portrait of Astha in front of a brick wall' },
    { src: publicAsset('images/about/portrait1.png'), alt: 'Astha standing in front of forested mountains' },
    { src: publicAsset('images/about/portrait2.webp'), alt: 'Astha looking across a mountain lake' },
    { src: publicAsset('images/about/portrait3.webp'), alt: 'Astha at an outdoor concert' },
  ],
  resumes: {
    // The existing general resume remains the default for the site's links.
    embeddedSoftware: publicAsset('resumes/AsthaPatelResume.pdf'),
    // Set to publicAsset('resumes/your-file.pdf') after adding the second PDF.
    dataSoftwareEngineering: undefined as string | undefined,
  },
}
